-- The bag now asks for a delivery address instead of just a city.
-- Renames orders.city to orders.address (existing values are kept) and allows a longer value.

alter table public.orders rename column city to address;

alter table public.orders drop constraint if exists orders_city_check;
alter table public.orders
  add constraint orders_address_check check (char_length(address) <= 300);
