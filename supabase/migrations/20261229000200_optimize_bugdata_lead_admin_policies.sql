drop policy if exists "BugData admins can delete website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can delete website enquiries"
  on public.bugdata_website_leads for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "BugData admins can read website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can read website enquiries"
  on public.bugdata_website_leads for select to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "BugData admins can update website enquiries" on public.bugdata_website_leads;
create policy "BugData admins can update website enquiries"
  on public.bugdata_website_leads for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
