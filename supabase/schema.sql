create extension if not exists pgcrypto;

create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null,
  contact_name text,
  business_email text not null,
  whatsapp text,
  country text not null,
  customer_type text,
  product_category text not null,
  product_slug text,
  part_numbers text,
  quantity text not null,
  target_price text,
  destination_port text,
  packing_requirement text,
  message text,
  source_page text,
  user_agent text,
  ip_hash text,
  status text not null default 'new'
);

alter table inquiries enable row level security;

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_status_idx on inquiries (status);
