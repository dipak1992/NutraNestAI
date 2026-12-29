import { guideNote } from '@/lib/growth/editorial'
import { growthPages } from '@/lib/growth/content'
import { marketingDestination } from '@/lib/site-routes'
import { dinners } from './dinners'
import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { getAllPosts as getAllMdxPosts } from '@/lib/blog/mdx'
import { CATEGORY_LABELS, type BlogCategory } from '@/lib/blog/types'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    '/',
    ...dinners.map(({ slug }) => '/dinner-ideas/' + slug),
    ...growthPages.map((page) => '/' + page.slug).filter((path) => !marketingDestination(path)),
    '/contact',
    '/account-deletion',
    '/privacy',
    '/terms',
    '/cookie-policy',
    '/blog',
  ].map((path) => ({
    url: absoluteUrl(path),
    images: growthPages.some((p) => '/' + p.slug === path)
      ? [absoluteUrl(guideNote(path.slice(1)).image)]
      : undefined,

    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))

  const blogRoutes: MetadataRoute.Sitemap = getAllMdxPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
    images: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
  }))

  const categoryRoutes: MetadataRoute.Sitemap = (Object.keys(CATEGORY_LABELS) as BlogCategory[]).map(
    (category) => ({
      url: absoluteUrl(`/blog/category/${category}`),

      changeFrequency: 'weekly',
      priority: 0.72,
    }),
  )

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes]
}
