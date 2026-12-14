-- Stop before changing a database with a divergent migration ledger.
do $$
begin
  if to_regclass('public.meal_plans') is null or to_regclass('public.meal_plan_days') is null
     or to_regclass('public.grocery_lists') is null or to_regclass('public.grocery_items') is null
     or to_regclass('public.grocery_item_sources') is null then
    raise exception 'Missing normalized models. Reconcile the historical 021a migration first.';
  end if;
  if not exists (select 1 from information_schema.columns where table_schema = 'public'
      and table_name = 'copilot_weekly_instructions' and column_name = 'user_id' and data_type = 'uuid')
      or not exists (select 1 from information_schema.columns where table_schema = 'public'
      and table_name = 'copilot_weekly_instructions' and column_name = 'instruction_type') then
    raise exception 'Reconcile legacy free-text 030 instructions before upgrading. Preserve original rows.';
  end if;
end $$;

alter table public.copilot_weekly_instructions
  add column if not exists is_active boolean not null default true;

-- Old favorites retain their JSON payload and have no inferred attribution.
alter table public.saved_meals
  add column if not exists pillar_source text,
  add column if not exists tags text[],
  add column if not exists image_url text,
  add column if not exists cost_estimate numeric,
  add column if not exists grocery_data jsonb;

alter policy "Service role full access" on public.meal_suggestions_log to service_role;
