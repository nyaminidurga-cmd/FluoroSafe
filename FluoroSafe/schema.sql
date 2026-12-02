-- Run this in Supabase -> SQL Editor
create table if not exists water_tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  location text,
  ph numeric,
  fluoride numeric not null,
  risk text,
  status text,
  created_at timestamptz default now()
);

alter table water_tests enable row level security;

create policy "own rows: select" on water_tests for select using (auth.uid() = user_id);
create policy "own rows: insert" on water_tests for insert with check (auth.uid() = user_id);
create policy "own rows: delete" on water_tests for delete using (auth.uid() = user_id);
