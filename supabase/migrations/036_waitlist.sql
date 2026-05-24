create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text default 'exit_intent',
  created_at timestamptz default now()
);

alter table public.waitlist enable row level security;
-- No RLS policies needed — only service role writes
