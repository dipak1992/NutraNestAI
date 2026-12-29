import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import sitemap from '@/app/sitemap'
import robots from '@/app/robots'
import { dinners } from '@/app/dinners'
import { getAllPosts } from '@/lib/blog/mdx'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { growthPages } from '@/lib/growth/content'
import { guideNote } from '@/lib/growth/editorial'
import { marketingDestination } from '@/lib/site-routes'
import { buildBreadcrumbSchema } from '@/lib/schema'

const urls = sitemap().map(({ url }) => new URL(url))
const paths = new Set(urls.map(({ pathname }) => pathname))
const origin = 'https://www.mealeaseai.com'
const posts = getAllPosts()

test('public sitemap has one www URL per canonical page and keeps search landing pages', () => {
  assert.equal(urls.length, paths.size)
  assert.equal(robots().sitemap, origin + '/sitemap.xml')
  for (const url of urls) {
    assert.equal(url.origin, origin)
    assert.equal(url.href, origin + url.pathname)
    assert.equal(marketingDestination(url.pathname), null, url.pathname)
    assert.doesNotMatch(url.pathname, /^\/(?:api|auth|login|signup|dashboard|checkout)(?:\/|$)/)
  }
  for (const path of [
    '/',
    '/blog',
    '/contact',
    '/account-deletion',
    '/privacy',
    '/terms',
    '/cookie-policy',
  ]) {
    assert.ok(paths.has(path), path)
  }
  assert.ok(posts.length >= 114)
  assert.ok(growthPages.length >= 56)
  for (const { slug } of growthPages) assert.ok(paths.has('/' + slug), slug)
  for (const { slug } of dinners) assert.ok(paths.has('/dinner-ideas/' + slug), slug)
  for (const category of Object.keys(CATEGORY_LABELS)) {
    assert.ok(
      posts.some((post) => post.category === category),
      category,
    )
    assert.ok(paths.has('/blog/category/' + category), category)
  }
})

test('journal links resolve and editorial titles and descriptions remain distinct', () => {
  const content = [
    ...posts,
    ...growthPages.map(({ h1, slug }) => ({ title: h1, description: guideNote(slug).steps[0] })),
    ...dinners.map(({ title, intro }) => ({ title, description: intro })),
  ]
  for (const key of ['title', 'description'] as const) {
    const values = content.map((entry) => entry[key].trim().toLowerCase())
    assert.ok(values.every(Boolean))
    assert.equal(new Set(values).size, values.length, key)
  }

  for (const post of posts) {
    assert.ok(paths.has('/blog/' + post.slug), post.slug)
    assert.ok(Object.hasOwn(CATEGORY_LABELS, post.category))
    assert.ok(Date.parse(post.updatedAt ?? post.publishedAt) >= Date.parse(post.publishedAt))
    const body = readFileSync('content/blog/' + post.slug + '.mdx', 'utf8')
    assert.doesNotMatch(
      body,
      /^# |MealEase (?:Snap & Cook|Leftovers AI|Household Memory|Tonight Suggestions)/m,
    )
    for (const [, href] of body.matchAll(/\]\((\/[^)]+)\)/g)) {
      const url = new URL(href, origin)
      assert.equal(url.origin, origin)
      assert.ok(paths.has(url.pathname), post.slug + ' links to ' + href)
    }
  }
})

test('recipe fields and canonical breadcrumbs match published page paths', () => {
  const post = posts.find(({ slug }) => slug === '20-minute-pasta-recipes-for-school-nights')
  assert.ok(post?.recipe)
  assert.equal(post.recipe.image, '/w1/penne.webp')
  assert.ok(existsSync('public' + post.recipe.image))
  assert.ok(post.recipe.ingredients.length && post.recipe.steps.length && post.recipe.servings > 0)
  const trail = [
    { name: 'Blog', path: '/blog' },
    { name: CATEGORY_LABELS[post.category], path: '/blog/category/' + post.category },
    { name: post.title, path: '/blog/' + post.slug },
  ]
  const data = buildBreadcrumbSchema(trail)
  assert.equal(data['@type'], 'BreadcrumbList')
  assert.deepEqual(
    data.itemListElement.map(({ item }) => item),
    trail.map(({ path }) => origin + path),
  )
})
