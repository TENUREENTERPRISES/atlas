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
  icon_url text,
  image_url text,
  website_url text,
  download_url text,
  developer_id uuid references public.profiles(id) on delete set null,
  developer_name text not null default 'Independent Studio',
  developer_username text not null default 'creator',
  rating_avg numeric(3, 2) not null default 5.00,
  review_count integer not null default 0,
  likes_count integer not null default 0,
  saves_count integer not null default 0,
  views_count integer not null default 0,
  growth_rate integer not null default 100,
  rank_position integer,
  previous_rank integer,
  is_sponsored boolean not null default false,
  sponsor_tier text check (sponsor_tier in ('spotlight', 'category', 'global')),
  status text not null default 'approved' check (status in ('pending', 'approved', 'rejected')),
  pricing text not null default 'Free app',
  platforms text[] not null default '{Web}',
  accent_color text not null default '#1D4ED8',
  cta_text text,
  subscription jsonb,
  created_at timestamptz not null default now()
);

-- 3. VIDEOS (Vertical Feed Showcases)
create table if not exists public.videos (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  creator_id uuid references public.profiles(id) on delete set null,
  title text not null,
  caption text not null,
  video_url text,
  image_url text,
  poster_url text,
  visual_theme text not null default 'neural',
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
  not_helpful_count integer not null default 0,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);

-- 4b. REVIEW VOTES (Helpful / Not Helpful)
create table if not exists public.review_votes (
  user_id uuid references public.profiles(id) on delete cascade not null,
  review_id uuid references public.reviews(id) on delete cascade not null,
  vote text not null check (vote in ('helpful', 'not_helpful')),
  created_at timestamptz not null default now(),
  primary key (user_id, review_id)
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

-- 8. AUTO-CREATE PROFILE ON SIGNUP
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 9. STORAGE BUCKET FOR THEATRE VIDEOS & ICONS
insert into storage.buckets (id, name, public)
values ('theatre-media', 'theatre-media', true)
on conflict (id) do nothing;

-- ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.videos enable row level security;
alter table public.reviews enable row level security;
alter table public.review_votes enable row level security;
alter table public.comments enable row level security;
alter table public.video_likes enable row level security;
alter table public.product_saves enable row level security;
alter table public.follows enable row level security;
alter table public.sponsorship_campaigns enable row level security;

-- Public read & authenticated write policies
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Approved products are viewable by everyone" on public.products for select using (status = 'approved' or auth.uid() = developer_id);
create policy "Authenticated users can submit products" on public.products for insert with check (auth.role() = 'authenticated');
create policy "Owners can update own products" on public.products for update using (auth.uid() = developer_id);
create policy "Admins can update any product" on public.products for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

create policy "Videos are viewable by everyone" on public.videos for select using (true);
create policy "Authenticated users can publish videos" on public.videos for insert with check (auth.role() = 'authenticated');

create policy "Reviews are viewable by everyone" on public.reviews for select using (true);
create policy "Authenticated users can write reviews" on public.reviews for insert with check (auth.uid() = user_id);

create policy "Review votes viewable by everyone" on public.review_votes for select using (true);
create policy "Users manage own review votes" on public.review_votes for all using (auth.uid() = user_id);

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

-- Storage policies for theatre-media bucket
create policy "Public read theatre media" on storage.objects for select using (bucket_id = 'theatre-media');
create policy "Authenticated upload theatre media" on storage.objects for insert with check (bucket_id = 'theatre-media' and auth.role() = 'authenticated');

-- Auto-create profile row on Email or OAuth signup (Google, Apple, Microsoft, GitHub, etc.)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  base_username text;
  final_username text;
  display text;
begin
  display := coalesce(
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'name',
    new.raw_user_meta_data->>'display_name',
    split_part(coalesce(new.email, 'member'), '@', 1),
    'PLAZZA Member'
  );
  base_username := regexp_replace(
    lower(coalesce(
      new.raw_user_meta_data->>'username',
      new.raw_user_meta_data->>'user_name',
      new.raw_user_meta_data->>'preferred_username',
      split_part(coalesce(new.email, 'member'), '@', 1)
    )),
    '[^a-z0-9_]+',
    '_',
    'g'
  );
  if length(base_username) < 2 then
    base_username := 'member';
  end if;
  final_username := base_username || '_' || substr(replace(new.id::text, '-', ''), 1, 6);

  insert into public.profiles (id, username, display_name, avatar_url, verified)
  values (
    new.id,
    final_username,
    display,
    new.raw_user_meta_data->>'avatar_url',
    true
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 180-day Theatre video retention cleanup helper (only expires free/non-sponsored videos)
create or replace function public.cleanup_expired_videos()
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  deleted_count integer;
begin
  delete from public.videos
  where is_sponsored = false
    and created_at < now() - interval '180 days';
  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

-- 10. MAGAZINE DESIGNS (Canva-style Magazine Editor)
create table if not exists public.magazine_designs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  author_name text default 'PLAZZA Builder',
  title text not null,
  subtitle text default '',
  category text not null default 'AI',
  product_type text not null default 'app' check (product_type in ('app', 'website')),
  website_url text,
  background jsonb not null default '{"type":"gradient","value":"linear-gradient(135deg, #0B1220 0%, #13294B 52%, #1D4ED8 100%)"}'::jsonb,
  elements jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  views_count integer not null default 120,
  likes_count integer not null default 12,
  saves_count integer not null default 4,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.magazine_designs enable row level security;

create policy "Published magazines viewable by everyone" on public.magazine_designs
  for select using (status = 'published' or auth.uid() = user_id);
create policy "Authenticated users can create magazines" on public.magazine_designs
  for insert with check (auth.role() = 'authenticated');
create policy "Owners can update own magazines" on public.magazine_designs
  for update using (auth.uid() = user_id);
create policy "Owners can delete own magazines" on public.magazine_designs
  for delete using (auth.uid() = user_id);

grant select, insert, update, delete on public.magazine_designs to anon, authenticated;

