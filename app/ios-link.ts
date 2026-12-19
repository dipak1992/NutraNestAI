// Set only after the production listing has been verified.
const listing = process.env.NEXT_PUBLIC_IOS_APP_STORE_URL?.trim()
export const download = listing && /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w-]+\/)?id\d+\/?$/.test(listing) ? listing : undefined
