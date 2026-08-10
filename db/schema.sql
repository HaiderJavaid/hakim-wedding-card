-- Run once in Supabase SQL Editor before enabling the RSVP form.
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(guest_name) between 2 and 100),
  phone text not null unique check (char_length(phone) between 8 and 22),
  attendance text not null check (attendance in ('hadir', 'tidak_hadir')),
  pax smallint not null default 0 check (pax between 0 and 10),
  message text not null default '' check (char_length(message) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((attendance = 'hadir' and pax >= 1) or (attendance = 'tidak_hadir' and pax = 0))
);

alter table public.rsvps enable row level security;
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
-- After creating the owner in Supabase Authentication, allow that exact email, for example:
-- insert into public.admin_users (email) values ('owner@example.com');
-- The public server API writes using service role; browsers never receive this privilege.
-- A security-definer check is required because admin_users itself is not readable by clients.
create or replace function public.is_rsvp_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where email = (auth.jwt() ->> 'email'));
$$;
revoke all on function public.is_rsvp_admin() from public;
grant execute on function public.is_rsvp_admin() to authenticated;

drop policy if exists "Authenticated owners can read RSVP" on public.rsvps;
drop policy if exists "Authenticated owners can update RSVP" on public.rsvps;
drop policy if exists "Authenticated owners can delete RSVP" on public.rsvps;
create policy "Authenticated owners can read RSVP" on public.rsvps for select to authenticated using (public.is_rsvp_admin());
create policy "Authenticated owners can update RSVP" on public.rsvps for update to authenticated using (public.is_rsvp_admin()) with check (public.is_rsvp_admin());
create policy "Authenticated owners can delete RSVP" on public.rsvps for delete to authenticated using (public.is_rsvp_admin());

create or replace function public.set_updated_at() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists rsvps_updated_at on public.rsvps;
create trigger rsvps_updated_at before update on public.rsvps for each row execute function public.set_updated_at();

-- Makes authenticated dashboard subscriptions receive new RSVP rows immediately.
alter table public.rsvps replica identity full;
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'rsvps') then
    alter publication supabase_realtime add table public.rsvps;
  end if;
end $$;
