-- COD MAKASSAR initial schema. Apply in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
drop policy if exists "Admins can read admin list" on public.admin_users;
create policy "Admins can read admin list" on public.admin_users
for select to authenticated using (user_id = auth.uid());

create or replace function public.is_store_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.admin_users where user_id = auth.uid()); $$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  image_url text,
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  brand text not null,
  category_id uuid references public.categories(id) on delete set null,
  size text not null,
  condition text not null check (condition in ('Sangat baik','Baik','Cukup baik')),
  price numeric(12,2) not null check (price >= 0),
  description text not null default '',
  status text not null default 'available' check (status in ('available','sold')),
  featured boolean not null default false,
  shopee_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories" on public.categories for select using (true);
drop policy if exists "Admin manage categories" on public.categories;
create policy "Admin manage categories" on public.categories for all to authenticated using (public.is_store_admin()) with check (public.is_store_admin());

drop policy if exists "Public read published products" on public.products;
create policy "Public read published products" on public.products for select using (is_published = true);
drop policy if exists "Admin manage products" on public.products;
create policy "Admin manage products" on public.products for all to authenticated using (public.is_store_admin()) with check (public.is_store_admin());

drop policy if exists "Public read product images" on public.product_images;
create policy "Public read product images" on public.product_images for select using (
  exists(select 1 from public.products p where p.id = product_id and p.is_published = true)
);
drop policy if exists "Admin manage product images" on public.product_images;
create policy "Admin manage product images" on public.product_images for all to authenticated using (public.is_store_admin()) with check (public.is_store_admin());

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public view product images" on storage.objects;
create policy "Public view product images" on storage.objects for select using (bucket_id='product-images');
drop policy if exists "Admin upload product images" on storage.objects;
create policy "Admin upload product images" on storage.objects for insert to authenticated with check (bucket_id='product-images' and public.is_store_admin());
drop policy if exists "Admin update product images" on storage.objects;
create policy "Admin update product images" on storage.objects for update to authenticated using (bucket_id='product-images' and public.is_store_admin()) with check (bucket_id='product-images' and public.is_store_admin());
drop policy if exists "Admin delete product images" on storage.objects;
create policy "Admin delete product images" on storage.objects for delete to authenticated using (bucket_id='product-images' and public.is_store_admin());

create index if not exists products_status_idx on public.products(status);
create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_created_idx on public.products(created_at desc);
create index if not exists product_images_product_idx on public.product_images(product_id,sort_order);

-- After creating the first admin account in Supabase Authentication, run:
-- insert into public.admin_users(user_id) values ('AUTH_USER_UUID_HERE');
