-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES / USERS (Handled by Supabase Auth, but we can have a public profile table if needed)
-- For this MVP, we will just use auth.users directly or assume a trigger creates a public profile if we needed one. 
-- But keeping it simple, we will just store user data in tables linked to auth.uid()

-- CROP PLANS
create table plans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  crop_name text not null,
  location text not null,
  soil_data jsonb not null,
  suitability_score integer,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- HEALTH LOGS (Disease Detection History)
create table health_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null, /* Linked to user for easy fetching */
  image_url text not null,
  diagnosis text,
  confidence number,
  treatment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- LISTINGS (Marketplace)
create table listings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  crop_type text not null,
  quantity text not null,
  price numeric not null, /* Price per unit */
  location_lat float,
  location_lng float,
  image_url text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES (Simple for Hackathon)
alter table plans enable row level security;
create policy "Users can view own plans" on plans for select using (auth.uid() = user_id);
create policy "Users can insert own plans" on plans for insert with check (auth.uid() = user_id);

alter table health_logs enable row level security;
create policy "Users can view own logs" on health_logs for select using (auth.uid() = user_id);
create policy "Users can insert own logs" on health_logs for insert with check (auth.uid() = user_id);

alter table listings enable row level security;
create policy "Anyone can view listings" on listings for select using (true);
create policy "Users can insert own listings" on listings for insert with check (auth.uid() = user_id);

-- STORAGE BUCKETS
-- You need to create a bucket named 'images' in Supabase Storage and make it public.
