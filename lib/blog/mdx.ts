import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { BlogFrontmatter, BlogPost } from './types'

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  const fullPath = path.join(CONTENT_DIR, `${slug}.mdx`)
  if (!fs.existsSync(fullPath)) return null

  const raw = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(raw)
  const fm = data as BlogFrontmatter

  if (fm.draft && process.env.NODE_ENV === 'production') return null

  const rt = readingTime(content)

  return {
    ...fm,
    coverImage: fm.coverImage ?? coverFor(slug),
    slug,
    readingTimeMinutes: Math.max(1, Math.round(rt.minutes)),
    wordCount: rt.words,
  }
}

export function getAllPosts(): BlogPost[] {
  return getAllPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getAllPosts().filter((p) => p.category === category)
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPostBySlug(slug)
  if (!post) return []
  return getAllPosts()
    .filter(
      (p) =>
        p.slug !== slug && (p.category === post.category || p.tags?.some((t) => post.tags?.includes(t))),
    )
    .slice(0, limit)
}

function coverFor(slug: string) {
  const themes: [RegExp, string[]][] = [
    [/chicken-and-rice/, ['rice-bowl']],
    [/chicken|rotisserie/, ['chicken-wrap', 'chicken-broccoli']],
    [/rice/, ['egg-rice', 'vegetable-rice']],
    [/scan|fridge|snap/, ['produce']],
    [/leftover|wast/, ['chicken-wrap', 'potato-hash', 'corn-fritters', 'flatbread']],
    [
      /grocery|groceries|shopping|pickup|instacart|walmart/,
      ['produce', 'corn-salsa', 'chickpea-rice', 'broccoli-pasta'],
    ],
    [/budget|cheap|saving/, ['lentil-soup', 'quesadilla', 'tomato-lentils']],
    [/kids|picky|toddler|preferences|household/, ['rice-bowl', 'pea-pasta', 'chicken-broccoli']],
    [/protein/, ['salmon-rice', 'tofu-broccoli']],
    [/weekly|week|sunday/, ['tortellini', 'turkey-pasta', 'sausage-peppers', 'spinach-penne']],
  ]
  const choices = themes.find(([pattern]) => pattern.test(slug))?.[1] ?? [
    'tomato-eggs',
    'egg-hash',
    'rice-bowl',
    'chickpea-bowl',
    'polenta',
    'potato-tacos',
  ]
  return (
    '/journal/' +
    choices[Array.from(slug).reduce((sum, c) => sum + c.charCodeAt(0), 0) % choices.length] +
    '.webp'
  )
}
