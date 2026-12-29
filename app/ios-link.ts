// Set only after the production listing has been verified.
const listing = process.env.NEXT_PUBLIC_IOS_APP_STORE_URL?.trim()
export const download =
  process.env.NEXT_PUBLIC_APP_RELEASE_STATUS === 'live' &&
  listing &&
  /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w-]+\/)?id6849592940\/?$/.test(listing)
    ? listing
    : undefined

type Channel = 'hero' | 'plans' | 'blog' | 'guide' | 'faq' | 'footer' | 'qr'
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
