# Supabase Setup Guide for Fun Flips Careers & HR Portal

To connect your live Supabase database:

1. **Environment Variables**:
Create a `.env` or `.env.local` file in the project root folder:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key
```

2. **SQL Table Creation**:
Run the following SQL snippet in your **Supabase Dashboard > SQL Editor**:

```sql
-- 1. Jobs Table
create table public.jobs (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  department text default 'General',
  location text default 'India',
  type text default 'Full Time',
  experience text default '1-3 Years',
  expires_at timestamp with time zone,
  description text,
  responsibilities text,
  skills text
);

-- 2. Candidate Job Applications Table
create table public.job_applications (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  job_id text,
  job_title text not null,
  applicant_name text not null,
  applicant_email text not null,
  applicant_phone text,
  experience text,
  notes text,
  resume_path text
);

-- 3. What's New / Marketing Posts Table
create table public.whats_new_posts (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text not null,
  image_url text not null,
  starts_at timestamp with time zone default timezone('utc'::text, now()),
  expires_at timestamp with time zone
);

-- Row Level Security (RLS) Policies
alter table public.jobs enable row level security;
alter table public.job_applications enable row level security;
alter table public.whats_new_posts enable row level security;

create policy "Allow public read jobs" on public.jobs for select using (true);
create policy "Allow insert jobs" on public.jobs for insert with check (true);
create policy "Allow delete jobs" on public.jobs for delete using (true);

create policy "Allow public read applications" on public.job_applications for select using (true);
create policy "Allow submit applications" on public.job_applications for insert with check (true);
create policy "Allow delete applications" on public.job_applications for delete using (true);

create policy "Allow public read whats_new_posts" on public.whats_new_posts for select using (true);
create policy "Allow insert whats_new_posts" on public.whats_new_posts for insert with check (true);
create policy "Allow delete whats_new_posts" on public.whats_new_posts for delete using (true);

-- 4. Storage Bucket Setup for What's New Images (whats-new-images)
-- Create bucket in Supabase Dashboard > Storage > Create Bucket "whats-new-images" (Public: ON)
insert into storage.buckets (id, name, public)
values ('whats-new-images', 'whats-new-images', true)
on conflict (id) do nothing;

-- 5. Company Users Table (Role-Based Authorization)
create table public.company_users (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text not null unique,
  name text,
  role text not null check (role in ('hr', 'marketing', 'admin'))
);

alter table public.company_users enable row level security;
create policy "Allow public read company_users" on public.company_users for select using (true);
```



