import 'server-only'

import { cookies } from 'next/headers'
import { serverEnv } from '@/lib/server-env'
import { requestIp } from '@/lib/security'
import type { MetaEventName } from '@/lib/meta/types'

type MetaCustomData = Record<string, string | number | boolean | null | undefined>

type MetaUserData = {
  email?: string | null
  externalId?: string | null
}

type SendMetaEventInput = {
  eventName: MetaEventName
  request?: Request
  eventId?: string
  eventSourceUrl?: string
  customData?: MetaCustomData
  userData?: MetaUserData
}

const META_EVENT_ENDPOINT = 'https://graph.facebook.com'

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value.trim().toLowerCase()))
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function cleanCustomData(data?: MetaCustomData) {
  if (!data) return undefined

  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && value !== null),
  )
}

async function cookieValue(name: string) {
  const cookieStore = await cookies()
  return cookieStore.get(name)?.value
}

export async function sendMetaServerEvent(input: SendMetaEventInput) {
  if (!serverEnv.metaPixelId || !serverEnv.metaConversionsApiToken) return

  try {
    const userData: Record<string, string | string[]> = {}
    const userAgent = input.request?.headers.get('user-agent')
    const ip = input.request ? requestIp(input.request.headers) : null
    const fbp = await cookieValue('_fbp')
    const fbc = await cookieValue('_fbc')

    if (ip && ip !== 'unknown') userData.client_ip_address = ip
    if (userAgent) userData.client_user_agent = userAgent
    if (fbp) userData.fbp = fbp
    if (fbc) userData.fbc = fbc
    if (input.userData?.email) userData.em = [await sha256(input.userData.email)]
    if (input.userData?.externalId) userData.external_id = [await sha256(input.userData.externalId)]

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: input.eventName,
          event_time: Math.floor(Date.now() / 1000),
          action_source: 'website',
          event_id: input.eventId,
          event_source_url: input.eventSourceUrl,
          user_data: userData,
          custom_data: cleanCustomData(input.customData),
        },
      ],
      access_token: serverEnv.metaConversionsApiToken,
    }

    if (serverEnv.metaTestEventCode) {
      payload.test_event_code = serverEnv.metaTestEventCode
    }

    const response = await fetch(
      `${META_EVENT_ENDPOINT}/${serverEnv.metaGraphApiVersion}/${serverEnv.metaPixelId}/events`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
    )

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      console.warn('[meta-capi] event rejected', {
        eventName: input.eventName,
        status: response.status,
        body,
      })
    }
  } catch (error) {
    console.warn('[meta-capi] event failed', {
      eventName: input.eventName,
      error,
    })
  }
}
