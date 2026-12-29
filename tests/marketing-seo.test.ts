import test from 'node:test'
import assert from 'node:assert/strict'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { GET as guideIndex } from '@/app/llms.txt/route'
import { absoluteUrl, buildMetadata, getSiteUrl } from '@/lib/seo'
import { marketingDestination } from '@/lib/site-routes'
import { buildBreadcrumbSchema } from '@/lib/schema'

const production = 'https://www.mealeaseai.com'

test('published URLs use the final domain independently of operational redirects', () => {
  const previous = process.env.NEXT_PUBLIC_SITE_URL
  try {
    for (const host of ['https://mealeaseai.com', 'https://preview.example.org', 'http://localhost:3000']) {
      process.env.NEXT_PUBLIC_SITE_URL = host
      assert.equal(getSiteUrl(), host)
      assert.equal(absoluteUrl('/blog'), production + '/blog')
      assert.equal(robots().sitemap, production + '/sitemap.xml')
      const metadata = buildMetadata({ title: 'Dinner', description: 'Ideas', path: '/blog' })
      assert.equal(metadata.alternates?.canonical, production + '/blog')
      assert.equal(metadata.openGraph?.url, production + '/blog')
      const crumbs = buildBreadcrumbSchema([{ name: 'Blog', path: '/blog' }])
      assert.equal(crumbs.itemListElement[0].item, production + '/blog')
    }
  } finally {
    if (previous === undefined) delete process.env.NEXT_PUBLIC_SITE_URL
    else process.env.NEXT_PUBLIC_SITE_URL = previous
  }
})

test('sitemap and public guide index point to canonical pages without duplicates or retired links', async () => {
  const rows = await sitemap()
  const urls = new Set(rows.map(row => row.url))
  assert.equal(urls.size, rows.length)
  for (const path of ['/', '/blog', '/contact', '/account-deletion', '/privacy', '/terms']) {
    assert.ok(urls.has(production + path), path)
  }
  for (const { url, images } of rows) {
    assert.equal(new URL(url).origin, production)
    assert.equal(marketingDestination(new URL(url).pathname), null, url)
    for (const image of images ?? []) assert.equal(new URL(image).origin, production)
  }
  const index = await guideIndex().text()
  const links = [...index.matchAll(/\]\((https?:\/\/[^)]+)\)/g)]
  assert.ok(links.length > 0)
  for (const [, url] of links) assert.ok(urls.has(url), url)
})
