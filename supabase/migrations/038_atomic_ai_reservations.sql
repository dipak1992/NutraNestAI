-- Called by the application server only, after resolving the user and tier.
-- Preserve the existing usage tables, window definitions and legacy increment RPC.
create or replace function public.reserve_tonight_swap(p_user_id uuid, p_limit integer)
returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  if p_limit is null or p_limit < 1 then return false; end if;
  insert into public.feature_usage as usage (user_id, feature_key, usage_date, usage_count)
  values (p_user_id, 'tonight_meal_swap', (now() at time zone 'UTC')::date, 1)
  on conflict (user_id, feature_key, usage_date)
    do update set usage_count = usage.usage_count + 1, updated_at = now()
    where usage.usage_count < p_limit;
  return found;
end;
$$;

create or replace function public.reserve_scan(
  p_user_id uuid, p_type text, p_start timestamptz, p_limit integer
) returns boolean language plpgsql security invoker set search_path = '' as $$
begin
  if p_start is null or p_limit is null or p_limit < 1 then return false; end if;
  -- Serialize only competing reservations for this account and scan type.
  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || p_type, 0));
  if (select count(*) from public.scan_usage
      where user_id = p_user_id and scan_type = p_type and created_at >= p_start) >= p_limit
  then return false; end if;
  insert into public.scan_usage(user_id, scan_type) values (p_user_id, p_type);
  return true;
end;
$$;

revoke all on function public.reserve_tonight_swap(uuid, integer) from public, anon, authenticated;
revoke all on function public.reserve_scan(uuid, text, timestamptz, integer) from public, anon, authenticated;
grant execute on function public.reserve_tonight_swap(uuid, integer) to service_role;
grant execute on function public.reserve_scan(uuid, text, timestamptz, integer) to service_role;
