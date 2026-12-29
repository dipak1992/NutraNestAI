// App Store Connect record confirmed in the mobile Build 10 release record.
// A matching ID by itself is never evidence of a public listing.
export function isListing(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)?id6849592940\/?$/.test(value)
  )
}
export function resolveRelease(status?: string, url?: string) {
  if (status === 'live' && isListing(url)) return { status: 'live', url } as const
  return {
    status: status === 'unavailable' || status === 'live' ? 'unavailable' : 'prelaunch',
    url: undefined,
  } as const
}
export const release = resolveRelease(
  process.env.NEXT_PUBLIC_PRIVATE_PREVIEW === '1'
    ? 'prelaunch'
    : process.env.NEXT_PUBLIC_APP_RELEASE_STATUS,
  process.env.NEXT_PUBLIC_IOS_APP_STORE_URL,
)
export const download = release.url
export const availability = download
  ? 'Available on the App Store'
  : release.status === 'unavailable'
    ? 'iPhone download temporarily unavailable'
    : 'In testing for iPhone'
export type Channel =
  'hero' | 'plans' | 'blog' | 'article' | 'guide' | 'faq' | 'footer' | 'qr' | 'header' | 'closing'
export function storeLink(channel: Channel) {
  if (!download) return undefined
  const provider = process.env.NEXT_PUBLIC_APPLE_PROVIDER_TOKEN?.trim()
  if (!provider || !/^\d+$/.test(provider)) return download
  const target = new URL(download)
  target.searchParams.set('pt', provider)
  target.searchParams.set('ct', 'mealease_web_' + channel)
  target.searchParams.set('mt', '8')
  return target.href
}
