import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { apiRateLimited } from '@/lib/api-response'
import { sendMetaServerEvent } from '@/lib/meta/server'
import { rateLimit, rateLimitKeyFromRequest } from '@/lib/rate-limit'
import { isTrustedOrigin } from '@/lib/security'

const metaEventSchema = z.object({
  eventName: z.enum([
    'ViewContent',
    'Lead',
    'CompleteRegistration',
    'StartTrial',
    'Subscribe',
    'Purchase',
  ]),
  eventId: z.string().min(8).max(160),
  eventSourceUrl: z.string().url().optional(),
  customData: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])).optional(),
  userData: z.object({
    email: z.string().email().optional(),
  }).optional(),
})

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (origin && !isTrustedOrigin(origin)) {
    return NextResponse.json({ error: 'Untrusted origin' }, { status: 403 })
  }

  const rl = await rateLimit({
    key: `meta-events:${rateLimitKeyFromRequest(req)}`,
    limit: 60,
    windowMs: 60_000,
  })
  if (!rl.success) return apiRateLimited(rl.reset)

  const parsed = metaEventSchema.safeParse(await req.json().catch(() => ({})))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid event payload' }, { status: 400 })
  }

  const eventSourceUrl = parsed.data.eventSourceUrl ?? req.headers.get('referer') ?? undefined

  await sendMetaServerEvent({
    eventName: parsed.data.eventName,
    request: req,
    eventId: parsed.data.eventId,
    eventSourceUrl,
    customData: parsed.data.customData,
    userData: parsed.data.userData,
  })

  return NextResponse.json({ ok: true })
}
