create table if not exists public.bugdata_website_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_name text not null default '',
  email text not null,
  phone text not null default '',
  service_interest text not null default '',
  message text not null default '',
  bottleneck text not null default '',
  team_size text not null default '',
  source text not null default 'contact' check (source in ('contact', 'diagnosis')),
  status text not null default 'new' check (status in ('new', 'contacted', 'proposal', 'won', 'lost')),
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists bugdata_website_leads_created_at_idx
  on public.bugdata_website_leads (created_at desc);
create index if not exists bugdata_website_leads_status_idx
  on public.bugdata_website_leads (status);

alter table public.bugdata_website_leads enable row level security;

drop policy if exists "Public can submit BugData website enquiries" on public.bugdata_website_leads;
create policy "Public can submit BugData website enquiries"
  on public.bugdata_website_leads for insert to anon, authenticated
  with check (
    length(trim(full_name)) > 0
    and length(trim(email)) >= 3
    and admin_notes = ''
    and source in ('contact', 'diagnosis')
    and status = 'new'
  );

drop policy if exists "BugData admins can read website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can read website enquiries"
  on public.bugdata_website_leads for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "BugData admins can update website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can update website enquiries"
  on public.bugdata_website_leads for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "BugData admins can delete website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can delete website enquiries"
  on public.bugdata_website_leads for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
