-- Supabase schema and demo data for GRP Store
-- Run this in Supabase SQL editor

create table if not exists users (
  id text primary key,
  username text unique,
  password text,
  phone text,
  is_admin boolean default false
);

create table if not exists orders (
  id text primary key,
  user_id text,
  items json,
  status text,
  created_at timestamptz default now(),
  updated_at timestamptz
);

-- Demo data (for testing only)
insert into users (id, username, password, phone, is_admin) values
  ('user-1','pavithra','password123','918056645757', true)
  on conflict (id) do nothing;

insert into users (id, username, password, phone, is_admin) values
  ('user-2','customer1','pass','919000000000', false)
  on conflict (id) do nothing;

insert into orders (id, user_id, items, status) values
  ('order-1','user-2', '[{"name":"Sample item","qty":1}]', 'placed')
  on conflict (id) do nothing;
