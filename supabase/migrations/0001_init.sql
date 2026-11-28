-- TMP Travel — initial schema (Phase 1)
-- Supabase PostgreSQL. Run via `supabase db push` or the SQL editor.
-- RLS: customers can only read their own bookings; admins manage everything.
-- Admin role is granted via the `is_admin` flag on profiles (set it manually
-- in the dashboard for the first admin, or via a secure server-side check).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -------------------------------------------------------------- categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_vi text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------ destinations
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_vi text not null,
  image_url text,
  blurb_en text,
  blurb_vi text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  slug_vi text not null unique,
  category_id uuid references public.categories (id),
  destination_id uuid references public.destinations (id),
  name_en text not null,
  name_vi text not null,
  short_en text,
  short_vi text,
  description_en text,
  description_vi text,
  price_vnd integer, -- null = contact for quote
  price_kind text not null default 'from' check (price_kind in ('fixed','from','quote')),
  price_unit text not null default 'person' check (price_unit in ('person','group','leg','day','hour')),
  duration_en text,
  duration_vi text,
  cancellation_en text,
  cancellation_vi text,
  is_demo boolean not null default true,
  featured boolean not null default false,
  best_seller boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_products_category on public.products (category_id);
create index if not exists idx_products_destination on public.products (destination_id);
create index if not exists idx_products_price on public.products (price_vnd);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  image_url text not null,
  alt_en text,
  alt_vi text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_product_images_product on public.product_images (product_id);

create table if not exists public.product_options (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name_en text not null,
  name_vi text not null,
  price_delta_vnd integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.product_availability (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  date date not null,
  time_slot text,
  capacity int not null default 0,
  booked int not null default 0,
  created_at timestamptz not null default now(),
  unique (product_id, date, time_slot)
);
create index if not exists idx_product_availability_date on public.product_availability (product_id, date);

-- --------------------------------------------------------------- vehicles
create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_vi text not null,
  seats_total int not null, -- "chỗ": total seats incl. driver; pax = seats_total - 1
  luggage_capacity int not null default 0,
  image_url text,
  status text not null default 'active' check (status in ('active','maintenance','inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_routes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  slug_vi text not null unique,
  from_en text not null,
  from_vi text not null,
  to_en text not null,
  to_vi text not null,
  duration_en text,
  duration_vi text,
  image_url text,
  is_demo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_pricing (
  id uuid primary key default gen_random_uuid(),
  route_id uuid not null references public.vehicle_routes (id) on delete cascade,
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  price_vnd integer, -- null = quote
  price_kind text not null default 'from' check (price_kind in ('fixed','from','quote')),
  created_at timestamptz not null default now(),
  unique (route_id, vehicle_id)
);

create table if not exists public.vehicle_availability (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  date date not null,
  status text not null default 'available' check (status in ('available','booked','maintenance')),
  booking_id uuid,
  created_at timestamptz not null default now(),
  unique (vehicle_id, date)
);
create index if not exists idx_vehicle_availability_date on public.vehicle_availability (vehicle_id, date);

-- --------------------------------------------------------------- customers
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles (id),
  full_name text not null,
  email text,
  phone text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_customers_phone on public.customers (phone);

-- --------------------------------------------------------------- bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  code text not null unique, -- TMP-YYYYMMDD-XXXX
  customer_id uuid references public.customers (id),
  profile_id uuid references public.profiles (id),
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  notes text,
  total_vnd integer not null,
  status text not null default 'pending'
    check (status in ('pending','awaiting_payment','paid','confirmed','cancelled','completed','refunded')),
  payment_method text,
  locale text not null default 'en' check (locale in ('en','vi')),
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_bookings_code on public.bookings (code);
create index if not exists idx_bookings_profile on public.bookings (profile_id);
create index if not exists idx_bookings_status on public.bookings (status);

create table if not exists public.booking_items (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  product_id uuid references public.products (id),
  route_id uuid references public.vehicle_routes (id),
  date date not null,
  time_slot text,
  guests int not null default 1,
  quantity int not null default 1,
  unit_price_vnd integer,
  trip_type text check (trip_type in ('one_way','round_trip','hourly','daily')),
  pickup text,
  dropoff text,
  vehicle_id uuid references public.vehicles (id),
  luggage int,
  created_at timestamptz not null default now()
);
create index if not exists idx_booking_items_booking on public.booking_items (booking_id);

-- --------------------------------------------------------------- payments
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete cascade,
  provider text not null, -- vnpay | momo | zalopay | stripe | bank_transfer | pay_on_arrival
  amount_vnd integer not null,
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded')),
  provider_reference text,
  sandbox boolean not null default true,
  raw_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_payments_booking on public.payments (booking_id);

-- -------------------------------------------------------- coupons / promos
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_pct int not null check (discount_pct between 0 and 100),
  valid_until date,
  max_uses int,
  uses int not null default 0,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_vi text not null,
  discount_pct int not null default 0,
  valid_until date,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- reviews
-- Reviews must only ever come from real completed bookings. No seed reviews.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  booking_id uuid references public.bookings (id),
  profile_id uuid references public.profiles (id),
  rating int not null check (rating between 1 and 5),
  title text,
  body text,
  verified_booking boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists idx_reviews_product on public.reviews (product_id);

-- ============================================================ RLS
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.destinations enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_options enable row level security;
alter table public.product_availability enable row level security;
alter table public.vehicles enable row level security;
alter table public.vehicle_routes enable row level security;
alter table public.vehicle_pricing enable row level security;
alter table public.vehicle_availability enable row level security;
alter table public.customers enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_items enable row level security;
alter table public.payments enable row level security;
alter table public.coupons enable row level security;
alter table public.promotions enable row level security;
alter table public.reviews enable row level security;

-- Public catalogue is readable by everyone (anon).
create policy "public read categories" on public.categories for select using (true);
create policy "public read destinations" on public.destinations for select using (true);
create policy "public read products" on public.products for select using (true);
create policy "public read product_images" on public.product_images for select using (true);
create policy "public read product_options" on public.product_options for select using (true);
create policy "public read product_availability" on public.product_availability for select using (true);
create policy "public read vehicles" on public.vehicles for select using (true);
create policy "public read vehicle_routes" on public.vehicle_routes for select using (true);
create policy "public read vehicle_pricing" on public.vehicle_pricing for select using (true);
create policy "public read promotions" on public.promotions for select using (true);
create policy "public read reviews" on public.reviews for select using (true);

-- Customers see only their own bookings/payments; anyone (incl. guests via
-- the server API with the service-role key) may insert a booking.
create policy "own bookings read" on public.bookings
  for select using (auth.uid() = profile_id);
create policy "own bookings insert" on public.bookings
  for insert with check (true);
create policy "own payments read" on public.payments
  for select using (
    exists (select 1 from public.bookings b where b.id = payments.booking_id and b.profile_id = auth.uid())
  );

-- Profiles: users read/update only their own row.
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- NOTE: admin write access is enforced in the app layer via the service-role
-- key (server only) plus `profiles.is_admin`. Do NOT expose the service-role
-- key to the browser. Add service-role-only policies per table as needed
-- when the admin UI writes through Supabase directly.
