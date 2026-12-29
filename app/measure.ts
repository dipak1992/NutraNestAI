export const preference = 'mealease-analytics'
export function allowed() {
  try {
    return (
      navigator.doNotTrack !== '1' &&
      !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
      localStorage.getItem(preference) === 'yes'
    )
  } catch {
    return false
  }
}
const events = [
  'web_page_view',
  'web_app_store_click',
  'web_plate_preview',
  'web_tour_step',
  'web_ingredient_demo',
  'web_hero_interaction',
  'web_article_to_product',
  'web_support',
  'web_plans_click',
  'web_calculator',
  'web_video_complete',
  'web_video_play',
] as const
export type WebsiteEvent = (typeof events)[number]
let session: string | undefined
export function measure(event: WebsiteEvent, page: string, placement?: string) {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (
    process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === '1' ||
    process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS !== 'enabled' ||
    !allowed() ||
    !key ||
    !events.includes(event) ||
    !['home', 'blog', 'guide', 'information'].includes(page)
  )
    return
  if (placement && !['hero', 'header', 'plans', 'footer', 'content'].includes(placement)) return
  try {
    session ??= crypto.randomUUID()
    void fetch('/ingest/capture/', {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: key,
        event,
        distinct_id: session,
        properties: {
          page,
          placement,
          $process_person_profile: false,
          $geoip_disable: true,
        },
      }),
    }).catch(() => {})
  } catch {
    /* A blocked optional request must not affect navigation. */
  }
}
