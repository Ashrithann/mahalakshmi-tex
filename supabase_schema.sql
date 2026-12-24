-- =========================================================
-- MAHALAKSHMI TEXTILES - SUPABASE DATABASE SCHEMA
-- Run this in Supabase SQL Editor to set up real-time sync
-- =========================================================

-- 1. Profiles (extends Supabase Auth users with roles)
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  role text not null check (role in ('admin', 'staff')) default 'staff',
  created_at timestamptz default now()
);

-- 2. Raw Material Purchases (PURCHASE PAVU-NOOL-PAKKA)
create table if not exists raw_material_purchases (
  id bigint generated always as identity primary key,
  month text not null,
  entry_date date not null default current_date,
  material_type text not null, -- PAVUU, POLY YARN, NOOL, DYEING, PRINT, FOLDING, PASAI
  party_name text not null,
  bill_no text,
  colour text,
  border text,
  quantity numeric(12,2) not null default 0,
  total_cost numeric(12,2) not null default 0,
  entered_by text,
  created_at timestamptz default now()
);

-- 3. Saree Purchases / In-house Mfg (PURCHASE -SAREE)
create table if not exists saree_purchases (
  id bigint generated always as identity primary key,
  month text not null,
  entry_date date not null default current_date,
  bill_no text,
  source_type text not null check (source_type in ('INHOUSE MFG', 'OUTSOURCE')),
  gst_applicable boolean default false,
  rate numeric(12,2) not null default 0,
  quantity integer not null default 0,
  total_cost numeric(12,2) not null default 0,
  remark text,
  entered_by text,
  created_at timestamptz default now()
);

-- 4. Saree Sales (SAREE SALES)
create table if not exists saree_sales (
  id bigint generated always as identity primary key,
  month text not null,
  entry_date date not null default current_date,
  bill_no text,
  gst_type text check (gst_type in ('GST', 'W/O')) default 'GST',
  customer_name text not null,
  location text,
  saree_count integer not null default 0,
  sales_amount numeric(12,2) not null default 0,
  remark text,
  entered_by text,
  created_at timestamptz default now()
);

-- 5. Nool Stock by Colour (NOOL STOCK)
create table if not exists nool_stock (
  id bigint generated always as identity primary key,
  colour text unique not null,
  opening_stock numeric(10,2) default 0,
  stock_in numeric(10,2) default 0,
  stock_out numeric(10,2) default 0,
  remaining numeric(10,2) generated always as (opening_stock + stock_in - stock_out) stored,
  updated_at timestamptz default now()
);

-- 6. Other Expenses (OTHER EXPENSES)
create table if not exists other_expenses (
  id bigint generated always as identity primary key,
  month text not null,
  entry_date date not null default current_date,
  category text not null,
  description text,
  bill_no text,
  amount numeric(12,2) not null default 0,
  entered_by text,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table raw_material_purchases enable row level security;
alter table saree_purchases enable row level security;
alter table saree_sales enable row level security;
alter table nool_stock enable row level security;
alter table other_expenses enable row level security;

-- Basic authenticated policies (Staff can INSERT, Admin can SELECT/UPDATE/DELETE)
create policy "Authenticated users can insert raw materials" on raw_material_purchases for insert to authenticated with check (true);
create policy "Authenticated users can view raw materials" on raw_material_purchases for select to authenticated using (true);

create policy "Authenticated users can insert saree purchases" on saree_purchases for insert to authenticated with check (true);
create policy "Authenticated users can view saree purchases" on saree_purchases for select to authenticated using (true);

create policy "Authenticated users can insert sales" on saree_sales for insert to authenticated with check (true);
create policy "Authenticated users can view sales" on saree_sales for select to authenticated using (true);

create policy "Authenticated users can manage nool stock" on nool_stock for all to authenticated using (true) with check (true);

create policy "Authenticated users can insert expenses" on other_expenses for insert to authenticated with check (true);
create policy "Authenticated users can view expenses" on other_expenses for select to authenticated using (true);
