import Image from 'next/image'
import { Stories, JournalCTA } from '@/components/blog/Journal'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { blogMDXComponents } from '@/lib/blog/mdx-components'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog/mdx'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { absoluteUrl, CANONICAL_ORIGIN } from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Not found' }
  const url = absoluteUrl(`/blog/${slug}`)
  const image = post.coverImage ? absoluteUrl(post.coverImage) : absoluteUrl('/opengraph-image')

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
    },
    authors: [{ name: post.author }],
    category: CATEGORY_LABELS[post.category],
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: 'MealEase',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      section: CATEGORY_LABELS[post.category],
      tags: post.tags,
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug)
  const siteUrl = CANONICAL_ORIGIN
  const postUrl = absoluteUrl(`/blog/${slug}`)
  const coverUrl = post.coverImage ? absoluteUrl(post.coverImage) : absoluteUrl('/opengraph-image')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        headline: post.title,
        description: post.description,
        image: coverUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        author: {
          '@type': post.author === 'MealEase Editorial' ? 'Organization' : 'Person',
          name: post.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'MealEase',
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/icons/logo-generated.png`,
          },
        },
        mainEntityOfPage: postUrl,
        articleSection: CATEGORY_LABELS[post.category],
        keywords: post.tags?.join(', '),
        wordCount: post.wordCount,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Blog',
            item: absoluteUrl('/blog'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: CATEGORY_LABELS[post.category],
            item: absoluteUrl(`/blog/category/${post.category}`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  }

  const { default: Content } = await import(`@/content/blog/${slug}.mdx`)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <article className="mx-auto max-w-3xl">
          <nav className="flex gap-3 text-sm font-semibold" aria-label="Breadcrumb">
            <Link href="/blog">Blog</Link> /{' '}
            <Link href={'/blog/category/' + post.category}>{CATEGORY_LABELS[post.category]}</Link>
          </nav>
          <header className="my-8">
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-6 text-sm">
              {post.author} · {post.updatedAt ? 'Updated ' : ''}
              <time dateTime={post.updatedAt || post.publishedAt}>
                {post.updatedAt || post.publishedAt}
              </time>{' '}
              · {post.readingTimeMinutes} min read
            </p>
          </header>
          {post.coverImage && (
            <Image
              src={post.coverImage}
              width={310}
              height={310}
              unoptimized
              priority
              alt=""
              className="mb-6 aspect-square w-full rounded-3xl object-cover sm:float-right sm:mb-4 sm:ml-8 sm:w-64"
            />
          )}
          <Content components={blogMDXComponents} />
          <div className="clear-both" />
        </article>
        <JournalCTA />
        {related.length > 0 && (
          <section>
            <h2 className="mb-6 font-serif text-3xl">Keep reading</h2>
            <Stories posts={related} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
