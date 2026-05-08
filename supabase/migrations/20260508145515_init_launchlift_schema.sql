create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  plan text not null default 'free',
  onboarding_complete boolean not null default false,
  tiktok_open_id text,
  tiktok_scope text,
  tiktok_access_token text,
  tiktok_refresh_token text,
  tiktok_token_expires_at timestamptz,
  stripe_customer_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text not null,
  product_type text not null check (product_type in ('app', 'website', 'both')),
  product_url text,
  niche text,
  audience text not null,
  pain text,
  promise text not null,
  price_point text,
  tiktok_handle text,
  target_region text,
  product_stage text,
  content_comfort text,
  competitors text,
  proof_assets text,
  ai_ugc_preference text,
  goal text not null default 'first_revenue',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_ideas (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  hook text not null,
  angle text not null,
  script text not null,
  caption text not null,
  cta text not null,
  score int not null default 70,
  status text not null default 'queued',
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  tiktok_video_id text,
  url text,
  title text,
  views int not null default 0,
  likes int not null default 0,
  comments int not null default 0,
  shares int not null default 0,
  posted_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.content_ideas enable row level security;
alter table public.posts enable row level security;

create policy "profiles are self readable"
on public.profiles for select
using (auth.uid() = id);

create policy "profiles are self editable"
on public.profiles for update
using (auth.uid() = id);

create policy "projects are owned by user"
on public.projects for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "ideas follow project ownership"
on public.content_ideas for all
using (
  exists (
    select 1 from public.projects
    where public.projects.id = public.content_ideas.project_id
    and public.projects.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.projects
    where public.projects.id = public.content_ideas.project_id
    and public.projects.user_id = auth.uid()
  )
);

create policy "posts follow project ownership"
on public.posts for all
using (
  exists (
    select 1 from public.projects
    where public.projects.id = public.posts.project_id
    and public.projects.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.projects
    where public.projects.id = public.posts.project_id
    and public.projects.user_id = auth.uid()
  )
);
