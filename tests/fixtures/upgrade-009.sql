-- Disposable loopback database only, after local reset to 009.
do $$
declare
  owner_id uuid := '00000000-0000-4000-8000-000000000001';
begin
  if (select max(version) from supabase_migrations.schema_migrations) is distinct from '009'
     or exists (select from auth.users) then
    raise exception 'Expected an empty disposable project at 009';
  end if;
  insert into auth.users(id, email, raw_user_meta_data) values (owner_id, 'rehearsal@example.invalid', '{}');
  update public.profiles set subscription_tier = 'plus', stripe_customer_id = 'cus_local_upgrade'
    where id = owner_id;
  insert into public.saved_meals(user_id, slug, title, meal_data)
    values (owner_id, 'legacy-pasta', 'Legacy pasta', '{"servings":2}');
  insert into public.weekly_plans(user_id, week_of, plan)
    values (owner_id, '2026-12-14', '[{"name":"Legacy pasta"}]');
  insert into public.pantry_items(user_id, name, quantity, unit)
    values (owner_id, 'tofu', 300, 'g');
end $$;
