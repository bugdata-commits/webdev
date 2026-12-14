import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ALLOWED_ORIGINS = new Set([
  'https://bugdata.co.zw',
  'https://www.bugdata.co.zw',
  'https://bugdata-commits.github.io',
  'http://localhost:3000',
  'http://127.0.0.1:3000'
]);
const PRODUCTS = {
  'website-design-zw': { title: 'Website design + eligible Zimbabwean domain', priceCents: 2499, currency: 'USD' },
  'website-design-com': { title: 'Website design + .com domain', priceCents: 5000, currency: 'USD' }
} as const;

type ProductId = keyof typeof PRODUCTS;
type RateWindow = { startedAt: number; count: number };
const ipWindows = new Map<string, RateWindow>();
const emailWindows = new Map<string, RateWindow>();
const RATE_WINDOW_MS = 10 * 60 * 1000;

function corsHeaders(origin: string | null): HeadersInit {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function json(body: unknown, status = 200, origin: string | null = null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

function hitRateLimit(store: Map<string, RateWindow>, key: string, maximum: number): boolean {
  const now = Date.now();
  const window = store.get(key);
  if (!window || now - window.startedAt >= RATE_WINDOW_MS) {
    store.set(key, { startedAt: now, count: 1 });
    return false;
  }
  window.count += 1;
  return window.count > maximum;
}

function cleanContactName(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const cleaned = value.trim().replace(/\s+/g, ' ');
  return cleaned.length >= 1 && cleaned.length <= 160 ? cleaned : null;
}

function cleanEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const cleaned = value.trim().toLowerCase();
  if (cleaned.length < 3 || cleaned.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) return null;
  return cleaned;
}

function normalizeItems(items: unknown): { lineItems: Array<{ id: ProductId; quantity: number; title: string; unitPriceCents: number; lineTotalCents: number }>; totalCents: number } | null {
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) return null;
  const quantities = new Map<ProductId, number>();
  for (const item of items) {
    if (!item || typeof item !== 'object') return null;
    const candidate = item as { id?: unknown; quantity?: unknown };
    if (typeof candidate.id !== 'string' || !Object.hasOwn(PRODUCTS, candidate.id)) return null;
    if (!Number.isInteger(candidate.quantity) || Number(candidate.quantity) < 1 || Number(candidate.quantity) > 20) return null;
    const id = candidate.id as ProductId;
    quantities.set(id, (quantities.get(id) ?? 0) + Number(candidate.quantity));
  }
  if ([...quantities.values()].some((quantity) => quantity > 20)) return null;
  const lineItems = [...quantities.entries()].map(([id, quantity]) => ({
    id,
    quantity,
    title: PRODUCTS[id].title,
    unitPriceCents: PRODUCTS[id].priceCents,
    lineTotalCents: PRODUCTS[id].priceCents * quantity
  }));
  return { lineItems, totalCents: lineItems.reduce((sum, item) => sum + item.lineTotalCents, 0) };
}

function getClientIp(request: Request): string | null {
  const raw = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || '';
  const candidate = raw.trim();
  return candidate.length > 0 && candidate.length <= 100 ? candidate : null;
}

Deno.serve(async (request) => {
  const origin = request.headers.get('Origin');
  if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: 'Checkout is only available on Bugdata’s website.' }, 403, origin);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (request.method !== 'POST') return json({ error: 'Only POST is supported.' }, 405, origin);

  let payload: { items?: unknown; customer_name?: unknown; customer_email?: unknown };
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return json({ error: 'The checkout details could not be read. Please try again.' }, 400, origin);
    payload = parsed as { items?: unknown; customer_name?: unknown; customer_email?: unknown };
  } catch {
    return json({ error: 'The checkout details could not be read. Please try again.' }, 400, origin);
  }
  const customerName = cleanContactName(payload.customer_name);
  const customerEmail = cleanEmail(payload.customer_email);
  if (!customerName) return json({ error: 'Enter your name (up to 160 characters).' }, 400, origin);
  if (!customerEmail) return json({ error: 'Enter a valid email address for your order receipt and follow-up.' }, 400, origin);
  const normalized = normalizeItems(payload.items);
  if (!normalized) return json({ error: 'Your cart is empty or contains an invalid item or quantity.' }, 400, origin);

  const ip = getClientIp(request);
  if (ip && hitRateLimit(ipWindows, ip, 10)) return json({ error: 'Too many checkout attempts. Please wait a few minutes and try again.' }, 429, origin);
  if (hitRateLimit(emailWindows, customerEmail, 5)) return json({ error: 'Too many checkout attempts for this email. Please wait a few minutes and try again.' }, 429, origin);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) return json({ error: 'Guest checkout is temporarily unavailable. Please try again later or contact Bugdata.' }, 503, origin);
  const serviceClient = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });

  let clientId: string | null = null;
  const authorization = request.headers.get('Authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  const anonymousKeys = new Set([Deno.env.get('SUPABASE_ANON_KEY')?.trim(), Deno.env.get('SUPABASE_PUBLISHABLE_KEY')?.trim()].filter(Boolean));
  if (token && token.split('.').length === 3 && !anonymousKeys.has(token)) {
    const { data, error } = await serviceClient.auth.getUser(token);
    if (!error && data.user) clientId = data.user.id;
  }

  const reference = `BD-${crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`;
  const description = normalized.lineItems.map((item) => `${item.title} × ${item.quantity}`).join('; ');
  const amount = (normalized.totalCents / 100).toFixed(2);
  const { data: order, error: orderError } = await serviceClient.from('orders').insert({
    client_id: clientId,
    customer_name: customerName,
    customer_email: customerEmail,
    description,
    items: normalized.lineItems.map(({ id, quantity, unitPriceCents }) => ({ id, quantity, unit_price_cents: unitPriceCents })),
    amount,
    currency: 'USD',
    status: 'pending',
    paynow_reference: reference
  }).select('id,amount,currency,status,paynow_reference').single();
  if (orderError || !order) {
    console.error('[create-order] Order insert failed:', orderError?.code || 'unknown');
    return json({ error: 'We could not create your order. Your cart has been kept; please try again.' }, 500, origin);
  }

  const { error: paymentError } = await serviceClient.from('payments').insert({
    order_id: order.id,
    provider: 'paynow',
    provider_reference: reference,
    status: 'awaiting',
    amount: order.amount,
    currency: order.currency
  });
  if (paymentError) {
    await serviceClient.from('orders').delete().eq('id', order.id);
    console.error('[create-order] Payment record insert failed:', paymentError.code || 'unknown');
    return json({ error: 'We could not prepare your payment reference. Your cart has been kept; please try again.' }, 500, origin);
  }

  return json({
    order_id: order.id,
    reference: order.paynow_reference,
    amount: order.amount,
    currency: order.currency,
    status: 'awaiting',
    payment_mode: 'manual',
    paynow_url: 'https://www.paynow.co.zw/bug'
  }, 201, origin);
});
