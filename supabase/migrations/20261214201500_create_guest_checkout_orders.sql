CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name text NOT NULL CHECK (char_length(btrim(customer_name)) BETWEEN 1 AND 160),
  customer_email text NOT NULL CHECK (char_length(btrim(customer_email)) BETWEEN 3 AND 254),
  description text NOT NULL CHECK (char_length(btrim(description)) BETWEEN 1 AND 1000),
  items jsonb NOT NULL CHECK (jsonb_typeof(items) = 'array'),
  amount numeric(12, 2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'cancelled', 'refunded')),
  paynow_reference text NOT NULL UNIQUE CHECK (char_length(btrim(paynow_reference)) BETWEEN 1 AND 64),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX orders_client_created_at_idx ON public.orders (client_id, created_at DESC);
CREATE INDEX orders_customer_email_created_at_idx ON public.orders (lower(customer_email), created_at DESC);

CREATE TABLE public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  provider text NOT NULL DEFAULT 'paynow' CHECK (provider = 'paynow'),
  provider_reference text NOT NULL UNIQUE CHECK (char_length(btrim(provider_reference)) BETWEEN 1 AND 64),
  status text NOT NULL DEFAULT 'awaiting' CHECK (status IN ('created', 'awaiting', 'paid', 'failed', 'cancelled', 'refunded')),
  amount numeric(12, 2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX payments_order_created_at_idx ON public.payments (order_id, created_at DESC);
CREATE INDEX payments_status_created_at_idx ON public.payments (status, created_at DESC);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.orders, public.payments TO authenticated;
GRANT UPDATE (status) ON public.orders, public.payments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders, public.payments TO service_role;

CREATE POLICY orders_select_owner_or_admin
  ON public.orders FOR SELECT TO authenticated
  USING (
    client_id = (SELECT auth.uid())
    OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

CREATE POLICY orders_update_admin
  ON public.orders FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE POLICY payments_select_owner_or_admin
  ON public.payments FOR SELECT TO authenticated
  USING (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    OR EXISTS (
      SELECT 1
      FROM public.orders AS order_row
      WHERE order_row.id = payments.order_id
        AND order_row.client_id = (SELECT auth.uid())
    )
  );

CREATE POLICY payments_update_admin
  ON public.payments FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

COMMENT ON TABLE public.orders IS 'Bugdata website checkout orders. Guest orders have a null client_id and are accessed only by service-role code and authorized administrators.';
COMMENT ON TABLE public.payments IS 'Payment records for Bugdata orders. PayNow manual orders remain awaiting until an administrator reconciles payment.';
