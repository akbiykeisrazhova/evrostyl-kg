-- EVROSTYL KG — схема базы данных Supabase
-- Выполните целиком в Supabase: SQL Editor -> New query -> Run.
-- Потом выполните supabase/seed.sql (стартовые товары).

create extension if not exists "pgcrypto";

-- ---------- Таблицы ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  description text not null default '',
  specs jsonb not null default '[]'::jsonb,
  price numeric(12,2),
  old_price numeric(12,2),
  unit text not null default 'шт.',
  min_order text not null default '',
  image_url text not null default '',
  is_promo boolean not null default false,
  promo_note text not null default '',
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null default '',
  quantity text not null default '',
  comment text not null default '',
  status text not null default 'new' check (status in ('new', 'processed'))
);

create index if not exists products_category_idx on public.products(category_id);
create index if not exists orders_created_idx on public.orders(created_at desc);

-- ---------- Защита строк (RLS) ----------
alter table public.categories enable row level security;
alter table public.products   enable row level security;
alter table public.orders     enable row level security;

-- Категории: читают все, меняет только вошедший админ
drop policy if exists "categories read" on public.categories;
create policy "categories read" on public.categories for select using (true);
drop policy if exists "categories admin" on public.categories;
create policy "categories admin" on public.categories for all to authenticated using (true) with check (true);

-- Товары: посетители видят только активные, админ — все и может менять
drop policy if exists "products read" on public.products;
create policy "products read" on public.products for select
  using (is_active = true or auth.role() = 'authenticated');
drop policy if exists "products admin" on public.products;
create policy "products admin" on public.products for all to authenticated using (true) with check (true);

-- Заявки: любой посетитель может отправить, читает и обрабатывает только админ
drop policy if exists "orders insert" on public.orders;
create policy "orders insert" on public.orders for insert to anon, authenticated
  with check (
    status = 'new'
    and char_length(name) between 1 and 200
    and char_length(phone) between 5 and 50
    and char_length(comment) <= 2000
  );
drop policy if exists "orders admin" on public.orders;
create policy "orders admin" on public.orders for all to authenticated using (true) with check (true);

-- ---------- Хранилище фото ----------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product images read" on storage.objects;
create policy "product images read" on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "product images insert" on storage.objects;
create policy "product images insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "product images update" on storage.objects;
create policy "product images update" on storage.objects for update to authenticated
  using (bucket_id = 'product-images');

drop policy if exists "product images delete" on storage.objects;
create policy "product images delete" on storage.objects for delete to authenticated
  using (bucket_id = 'product-images');
