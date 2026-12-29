import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  // Let crawlers see redirects and removal statuses, including old public URLs.
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/auth/', '/invite/', '/share/', '/r/', '/admin$', '/admin/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
