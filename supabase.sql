-- Run this SQL in your Supabase project SQL editor to store user profile data.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid not null primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Allow authenticated users to insert their own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

create policy "Allow authenticated users to select their own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

create policy "Allow authenticated users to update their own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Allow authenticated users to delete their own profile"
  on public.profiles
  for delete
  using (auth.uid() = id);
