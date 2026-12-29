import type { MetadataRoute } from 'next'
import { CANONICAL_ORIGIN } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = CANONICAL_ORIGIN
  const privateRoutes = [
    '/admin',
    '/api/',
    '/budget',
    '/dashboard',
    '/decide',
    '/family',
    '/grocery-list',
    '/insights',
    '/leftovers',
    '/login',
    '/meal/',
    '/onboarding',
    '/pantry',
    '/plan',
    '/planner',
    '/r/',
    '/referral',
    '/reset-password',
    '/saved',
    '/settings',
    '/signup',
    '/verify-email',
  ]

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: privateRoutes.flatMap((path) =>
        ['/pantry', '/family', '/grocery-list', '/budget', '/leftovers', '/plan', '/planner'].includes(
          path,
        )
          ? [path + '$', path + '/']
          : [path],
      ),
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
