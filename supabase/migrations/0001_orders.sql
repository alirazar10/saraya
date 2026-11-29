-- SARAYA orders.
-- Run once in the Supabase dashboard: SQL Editor → New query → paste this file → Run.
--
-- Security model:
--   * The website inserts orders from the server with the secret (service-role) key, which
--     bypasses Row Level Security. Visitors never talk to this table directly.
--   * Signed-in users listed in public.admins can read and update orders (the /admin page).
--   * Nobody else can read anything: RLS is on and there are no public policies.

create type public.order_status as enum ('new', 'confirmed', 'making', 'ready', 'delivered', 'cancelled');

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  -- Human-friendly order number, shown as SAR-1001, SAR-1002, …
  number bigint generated always as identity (start with 1001) unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status public.order_status not null default 'new',

  customer_name text check (char_length(customer_name) <= 120),
  city text check (char_length(city) <= 120),
  note text check (char_length(note) <= 1000),

  -- Snapshot of what was ordered, priced on the server at order time:
  -- [{ slug, name, option, quantity, unit_price, availability }]
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 30),
  total numeric(12, 2) not null default 0,
  has_unpriced_items boolean not null default false,
  currency text not null,
  payment_method text not null default 'cash_on_delivery',

  -- Private note for the shop (not shown to customers).
  admin_note text check (char_length(admin_note) <= 2000)
);

create index orders_created_at_idx on public.orders (created_at desc);
create index orders_status_idx on public.orders (status);

-- Keep updated_at current.
create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger orders_set_updated_at before update on public.orders
  for each row execute function public.set_updated_at();

-- Who may use /admin. Add the shop owner after creating her user (see README step in CLAUDE.md):
--   insert into public.admins (user_id) select id from auth.users where email = 'owner@example.com';
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

alter table public.orders enable row level security;
alter table public.admins enable row level security;

create policy "Admins can read orders" on public.orders
  for select to authenticated using ((select public.is_admin()));

create policy "Admins can update orders" on public.orders
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Admins can see their own admin row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));
