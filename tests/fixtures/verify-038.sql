-- Verify the populated local upgrade before a separate fresh reset.
do $$
begin
  if (select count(*) from supabase_migrations.schema_migrations) <> 38
     or not exists (
       select from public.profiles p
       join public.pantry_items i on i.user_id = p.id
       join public.saved_meals s on s.user_id = p.id
       join public.weekly_plans w on w.user_id = p.id
       where p.id = '00000000-0000-4000-8000-000000000001'
         and p.subscription_tier = 'pro' and p.stripe_customer_id = 'cus_local_upgrade'
         and s.slug = 'legacy-pasta' and not s.is_public and s.meal_data = '{"servings":2}'
         and i.name = 'tofu' and i.quantity = 300 and i.unit = 'g'
         and w.week_of = '2026-12-14' and w.plan = '[{"name":"Legacy pasta"}]'
     ) then raise exception 'Synthetic upgrade invariant failed'; end if;
end $$;
