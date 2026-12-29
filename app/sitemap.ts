import type { MetadataRoute } from 'next'
import { growthPages } from '@/lib/growth/content'
import { marketingDestination } from '@/lib/site-routes'
import { absoluteUrl } from '@/lib/seo'
import { getAllPosts } from '@/lib/blog/mdx'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { dinners } from './dinners'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const routes = [
    '/',
    '/contact',
    '/privacy',
    '/terms',
    '/account-deletion',
    '/cookie-policy',
    '/blog',
    ...dinners.map(({ slug }) => '/dinner-ideas/' + slug),
    ...growthPages.map(({ slug }) => '/' + slug).filter((path) => !marketingDestination(path)),
    ...Object.keys(CATEGORY_LABELS).map((category) => '/blog/category/' + category),
  ]
  return [
    ...routes.map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => ({
      url: absoluteUrl('/blog/' + post.slug),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: post.recipe ? [absoluteUrl(post.recipe.image)] : undefined,
    })),
  ]
}
