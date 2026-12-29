import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { persistNormalizedPlanAndGrocery } from '@/lib/planner/persistence'
import { ensureHousehold, getHouseholdForUser } from '@/lib/family/service'

import { accountProfile } from '@/lib/paywall/profile'
import { addGroceryItem } from '@/lib/planner/custom-item'
import type { GroceryList } from '@/lib/planner/types'

const additionsSchema = z
  .object({
    weekStart: z.string().date(),
    dinnerItems: z
      .array(
        z
          .object({
            name: z.string().trim().min(1).max(120),
            quantity: z.number().positive().max(100000),
            unit: z.string().max(40),
            note: z.string().max(200),
          })
          .strict(),
      )
      .min(1)
      .max(50),
  })
  .strict()

const grocerySaveSchema = z
  .object({
    weekStart: z.string().min(8).max(16),
    groceryList: z.unknown(),
  })
  .strict()

function getWeekStart(): string {
  const d = new Date()
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d.toISOString().split('T')[0]
}

function isSchemaError(error: { code?: string; message?: string } | null | undefined) {
  if (!error) return false
  const message = error.message?.toLowerCase() ?? ''
  return (
    error.code === '42P01' ||
    error.code === '42703' ||
    error.code === 'PGRST204' ||
    message.includes('does not exist') ||
    message.includes('could not find') ||
    message.includes('schema cache')
  )
}

async function getHouseholdSafely(supabase: Awaited<ReturnType<typeof createClient>>, userId: string) {
  try {
    return (await getHouseholdForUser(supabase, userId)) ?? (await ensureHousehold(supabase, userId))
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown household lookup error'
    console.warn('[grocery-list/household/fallback]', message)
    return null
  }
}

export async function GET(req: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const url = new URL(req.url)
  const weekStart = url.searchParams.get('weekStart') ?? getWeekStart()
  const household = await getHouseholdSafely(supabase, user.id)
  const baseQuery = supabase
    .from('weekly_plans')
    .select(
      'week_of, planner_payload, grocery_list, updated_at, household_id, last_edited_by, approval_status, approved_at',
    )
    .eq('week_of', weekStart)
    .order('updated_at', { ascending: false })
    .limit(1)

  const { data, error } = await (
    household?.id
      ? baseQuery.or(`user_id.eq.${user.id},household_id.eq.${household.id}`)
      : baseQuery.eq('user_id', user.id)
  ).maybeSingle()

  if (error) {
    if (isSchemaError(error)) {
      const { data: legacyData, error: legacyError } = await supabase
        .from('weekly_plans')
        .select('week_of, plan, updated_at')
        .eq('user_id', user.id)
        .eq('week_of', weekStart)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (!legacyError) {
        return NextResponse.json({
          weekStart,
          plan: legacyData?.plan ?? null,
          groceryList: null,
          updatedAt: legacyData?.updated_at ?? null,
          household,
          approvalStatus: 'draft',
          approvedAt: null,
          schemaWarning: 'weekly_plans is missing persisted grocery list columns',
        })
      }

      if (isSchemaError(legacyError)) {
        return NextResponse.json({
          weekStart,
          plan: null,
          groceryList: null,
          updatedAt: null,
          household,
          approvalStatus: 'draft',
          approvedAt: null,
          schemaWarning: 'weekly_plans table is not available yet',
        })
      }
    }

    console.error('[grocery-list/get]', error.message)
    return NextResponse.json({ error: 'Could not load grocery list' }, { status: 500 })
  }

  return NextResponse.json({
    weekStart,
    plan: data?.planner_payload ?? null,
    groceryList: data?.grocery_list ?? null,
    updatedAt: data?.updated_at ?? null,
    household,
    approvalStatus: data?.approval_status ?? 'draft',
    approvedAt: data?.approved_at ?? null,
  })
}

export async function PATCH(req: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const parsed = additionsSchema.or(grocerySaveSchema).safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid grocery list payload' }, { status: 400 })
  }

  const { weekStart } = parsed.data
  const additions = 'dinnerItems' in parsed.data ? parsed.data.dinnerItems : null
  let groceryList: unknown = 'groceryList' in parsed.data ? parsed.data.groceryList : undefined
  if (additions) {
    const profile = await accountProfile(supabase, user.id).catch(() => null)
    if (!profile) return NextResponse.json({ error: 'Cannot verify plan' }, { status: 503 })
    if (!profile.paid) return NextResponse.json({ error: 'Requires Plus' }, { status: 402 })
  } else if (!groceryList) return NextResponse.json({ error: 'Missing list' }, { status: 400 })
  const household = await getHouseholdSafely(supabase, user.id)
  const existingQuery = supabase
    .from('weekly_plans')
    .select('id,updated_at,grocery_list')
    .eq('week_of', weekStart)
    .order('updated_at', { ascending: false })
    .limit(1)

  const { data: existingPlan, error: existingError } = await (
    household?.id ? existingQuery.eq('household_id', household.id) : existingQuery.eq('user_id', user.id)
  ).maybeSingle()

  if (existingError && isSchemaError(existingError)) {
    return NextResponse.json({
      ok: true,
      schemaWarning: 'weekly_plans is not ready for grocery persistence',
    })
  }

  if (existingError) return NextResponse.json({ error: 'Could not load grocery list' }, { status: 503 })
  if (additions) {
    const list: GroceryList | null = existingPlan?.grocery_list ?? null
    if (list && (list.weekStart !== weekStart || !Array.isArray(list.items)))
      return NextResponse.json({ error: 'Check your saved list' }, { status: 409 })
    groceryList = additions.reduce<GroceryList | null>(
      (current, item) => addGroceryItem(current, weekStart, 'standard', { ...item, category: 'other' }),
      list,
    )
  }

  const payload = {
    user_id: household?.owner_user_id ?? user.id,
    household_id: household?.id ?? null,
    last_edited_by: user.id,
    week_of: weekStart,
    grocery_list: groceryList,
    status: 'active',
    approval_status: 'needs_review',
    updated_at: new Date().toISOString(),
  }

  const { error, data: changed } =
    additions && existingPlan?.id
      ? await supabase
          .from('weekly_plans')
          .update({
            grocery_list: groceryList,
            updated_at: payload.updated_at,
            last_edited_by: user.id,
            approval_status: 'needs_review',
          })
          .eq('id', existingPlan.id)
          .eq('updated_at', existingPlan.updated_at)
          .select('id')
          .maybeSingle()
      : existingPlan?.id
        ? await supabase.from('weekly_plans').update(payload).eq('id', existingPlan.id)
        : await supabase.from('weekly_plans').insert(payload)

  if (error) {
    if (isSchemaError(error)) {
      console.warn('[grocery-list/patch/schema-fallback]', error.message)
      return NextResponse.json({
        ok: true,
        schemaWarning: 'weekly_plans is missing persisted grocery list columns',
      })
    }

    console.error('[grocery-list/patch]', error.message)
    return NextResponse.json({ error: 'Could not save grocery list' }, { status: 500 })
  }

  if (additions && existingPlan?.id && !changed)
    return NextResponse.json({ error: 'List changed. Reload and try again.' }, { status: 409 })
  if (household?.id) {
    try {
      await persistNormalizedPlanAndGrocery(supabase, {
        userId: user.id,
        householdId: household.id,
        weekStart,
        groceryList,
        source: 'grocery_edit',
      })
    } catch (normalizedError) {
      const message =
        normalizedError instanceof Error ? normalizedError.message : 'Unknown normalized persistence error'
      console.error('[grocery-list/patch/normalized]', message)
    }

    await supabase
      .from('household_workspace_events')
      .insert({
        household_id: household.id,
        actor_user_id: user.id,
        event_type: 'grocery_item_added',
        subject_type: 'grocery_list',
        subject_id: weekStart,
        payload: {
          weekStart,
          itemCount: groceryList && typeof groceryList === 'object' && 'items' in groceryList && Array.isArray(groceryList.items)
            ? groceryList.items.length
            : null,
        },
      })
      .then(({ error: eventError }) => {
        if (eventError && !isSchemaError(eventError)) {
          console.error('[grocery-list/patch/event]', eventError.message)
        }
      })
  }

  return NextResponse.json({ ok: true })
}
