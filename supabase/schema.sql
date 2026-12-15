-- ATLAS Global Digital Discovery Platform
-- Supabase PostgreSQL Schema & Row-Level Security Policies

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  bio text default '',
  role text not null default 'user' check (role in ('user', 'developer', 'admin')),
  verified boolean not null default false,
  followers_count integer not null default 0,
  following_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. PRODUCTS (Apps & Websites)
create table if not exists public.products (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  name text not null,
  tagline text not null,
  description text not null,
  type text not null check (type in ('app', 'website')),
  category text not null,
  logo_url text,
  website_url text,
  download_url text,
  developer_id uuid references public.profiles(id) on delete set null,
  developer_name text not null default 'Independent Studio',
  rating_avg numeric(3, 2) not null default 0.00,
  review_count integer not null default 0,
  likes_count integer not null default 0,
  saves_count integer not null default 0,
  views_count integer not null default 0,
  growth_rate integer not null default 0, -- percentage 30d growth
  rank_position integer,
  previous_rank integer,
  is_sponsored boolean not null default false,
  sponsor_tier text check (sponsor_tier in ('spotlight', 'category', 'global')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- 3. VIDEOS (Vertical Feed Showcases)
create table if not exists public.videos (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  creator_id uuid references public.profiles(id) on delete set null,
  title text not null,
  caption text not null,
  video_url text not null,
  poster_url text,
  duration_seconds integer not null default 30,
  likes_count integer not null default 0,
  comments_count integer not null default 0,
  shares_count integer not null default 0,
  saves_count integer not null default 0,
  is_sponsored boolean not null default false,
  feed_tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 4. REVIEWS
create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  rating integer not null check (rating between 1 and 5),
  title text not null,
  body text not null,
  helpful_count integer not null default 0,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);

-- 5. VIDEO COMMENTS
create table if not exists public.comments (
  id uuid default uuid_generate_v4() primary key,
  video_id uuid references public.videos(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  body text not null,
  likes_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 6. ENGAGEMENT TABLES (Likes, Saves, Follows)
create table if not exists public.video_likes (
  user_id uuid references public.profiles(id) on delete cascade not null,
  video_id uuid references public.videos(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  primary key (user_id, video_id)
);

create table if not exists public.product_saves (
  user_id uuid references public.profiles(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table if not exists public.follows (
  follower_id uuid references public.profiles(id) on delete cascade not null,
  following_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id)
);

-- 7. SPONSORSHIP CAMPAIGNS
create table if not exists public.sponsorship_campaigns (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade,
  product_name text not null,
  sponsor_name text not null,
  contact_email text not null,
  tier text not null check (tier in ('spotlight', 'category', 'global')),
  budget_usd integer not null,
  impressions integer not null default 0,
  clicks integer not null default 0,
  status text not null default 'pending' check (status in ('pending', 'active', 'completed', 'paused')),
  start_date date not null default current_date,
  end_date date not null default (current_date + interval '30 days'),
  created_at timestamptz not null default now()
);

-- ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.videos enable row level security;
alter table public.reviews enable row level security;
alter table public.comments enable row level security;
alter table public.video_likes enable row level security;
alter table public.product_saves enable row level security;
alter table public.follows enable row level security;
alter table public.sponsorship_campaigns enable row level security;

-- Public read policies
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Approved products are viewable by everyone" on public.products for select using (status = 'approved' or auth.uid() = developer_id);
create policy "Authenticated users can submit products" on public.products for insert with check (auth.role() = 'authenticated');
create policy "Admins can update any product" on public.products for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

create policy "Videos are viewable by everyone" on public.videos for select using (true);
create policy "Reviews are viewable by everyone" on public.reviews for select using (true);
create policy "Authenticated users can write reviews" on public.reviews for insert with check (auth.uid() = user_id);

create policy "Comments are viewable by everyone" on public.comments for select using (true);
create policy "Authenticated users can post comments" on public.comments for insert with check (auth.uid() = user_id);

create policy "Likes viewable by everyone" on public.video_likes for select using (true);
create policy "Users manage own likes" on public.video_likes for all using (auth.uid() = user_id);

create policy "Saves viewable by owner" on public.product_saves for select using (auth.uid() = user_id);
create policy "Users manage own saves" on public.product_saves for all using (auth.uid() = user_id);

create policy "Follows viewable by everyone" on public.follows for select using (true);
create policy "Users manage own follows" on public.follows for all using (auth.uid() = follower_id);

create policy "Authenticated users can submit sponsorship" on public.sponsorship_campaigns for insert with check (auth.role() = 'authenticated');
create policy "Admins view all sponsorships" on public.sponsorship_campaigns for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
