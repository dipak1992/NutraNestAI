import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/service'
import { sendPushToSubscription } from '@/lib/push/send'

/**
 * GET /api/cron/sunday-plan-push
 *
 * Sends a Sunday morning push notification to Plus users who have push
 * subscriptions, prompting them to generate their weekly meal plan.
 *
 * Runs every Sunday at 3 PM UTC (10 AM CST).
 * Complements /api/cron/sunday-plan which targets users with
 * sunday_plan_push_enabled preference — this route targets all active
 * Plus subscribers with push subscriptions.
 */

function authorized(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret && process.env.NODE_ENV === 'production') return false
  return !cronSecret || request.headers.get('authorization') === `Bearer ${cronSecret}`
}

export async function GET(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const today = new Date()
  if (today.getDay() !== 0) {
    return NextResponse.json({ skipped: true, reason: 'Not Sunday' })
  }

  const supabase = createSupabaseServiceClient()

  // Get active Plus subscribers
  const { data: plusUsers, error: subsError } = await supabase
    .from('subscriptions')
    .select('user_id')
    .eq('status', 'active')

  if (subsError) {
    return NextResponse.json({ error: subsError.message }, { status: 500 })
  }

  if (!plusUsers || plusUsers.length === 0) {
    return NextResponse.json({ sent: 0, reason: 'no_plus_users' })
  }

  const userIds = plusUsers.map((u) => u.user_id)

  // Get push subscriptions for Plus users
  const { data: pushSubs, error: pushError } = await supabase
    .from('push_subscriptions')
    .select('id, user_id, endpoint, p256dh, auth')
    .in('user_id', userIds)
    .eq('is_active', true)

  if (pushError) {
    return NextResponse.json({ error: pushError.message }, { status: 500 })
  }

  if (!pushSubs || pushSubs.length === 0) {
    return NextResponse.json({ sent: 0, reason: 'no_push_subscriptions' })
  }

  // Deduplicate: one push per user (most recently updated subscription)
  const latestByUser = new Map<string, typeof pushSubs[number]>()
  for (const sub of pushSubs) {
    if (!latestByUser.has(sub.user_id)) {
      latestByUser.set(sub.user_id, sub)
    }
  }

  let sent = 0
  let failed = 0

  for (const sub of latestByUser.values()) {
    try {
      const ok = await sendPushToSubscription(
        { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
        {
          title: '🍽️ Plan your week',
          body: "Sunday morning = meal planning time. Tap to generate this week's plan in one tap.",
          url: '/planner?source=sunday-push',
        },
      )

      if (ok) {
        sent++
      } else {
        failed++
      }
    } catch (err: unknown) {
      failed++
      // Remove expired/invalid subscriptions (HTTP 410 Gone)
      const statusCode =
        err && typeof err === 'object' && 'statusCode' in err
          ? (err as { statusCode: number }).statusCode
          : null

      if (statusCode === 410) {
        await supabase
          .from('push_subscriptions')
          .update({ is_active: false })
          .eq('id', sub.id)
      }
    }
  }

  return NextResponse.json({
    sent,
    failed,
    total: latestByUser.size,
    timestamp: new Date().toISOString(),
  })
}
