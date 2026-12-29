import type { Metadata } from 'next'

// Search and share URLs should never depend on a Vercel deployment hostname.
// Keep getSiteUrl() environment-aware for auth callbacks and billing returns.
export const CANONICAL_ORIGIN = 'https://www.mealeaseai.com'

const LOCAL_SITE_URL = 'http://localhost:3000'

export function getSiteUrl() {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicitUrl) {
    return explicitUrl.replace(/\/$/, '')
  }

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim()

  if (vercelUrl) {
    const normalizedHost = vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    return `https://${normalizedHost}`
  }

  return LOCAL_SITE_URL
}

export function absoluteUrl(path = '/') {
  return new URL(path, CANONICAL_ORIGIN).toString()
}

type MetadataInput = {
  title: string
  description: string
  path: string
  image?: string
  keywords?: string[]
  type?: 'website' | 'article'
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  image = '/tour/lemon-chicken.webp',
  type = 'website',
}: MetadataInput): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: absoluteUrl(path),
    },
    openGraph: {
      images: [absoluteUrl(image)],
      title,
      description,
      url: absoluteUrl(path),
      siteName: 'MealEase',
      type,
    },
    twitter: { images: [absoluteUrl(image)], card: 'summary_large_image', title, description },
  }
}
