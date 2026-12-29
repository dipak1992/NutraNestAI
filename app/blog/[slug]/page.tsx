import Image from 'next/image'
import { Breadcrumbs } from '@/components/blog/Breadcrumbs'
import { Stories, JournalCTA } from '@/components/blog/Journal'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { blogMDXComponents } from '@/lib/blog/mdx-components'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog/mdx'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { absoluteUrl } from '@/lib/seo'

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
  const image = absoluteUrl(post.recipe?.image ?? '/opengraph-image')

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
      images: [{ url: image, alt: post.recipe?.alt ?? 'MealEase for iPhone' }],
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
  const postUrl = absoluteUrl('/blog/' + slug)
  const { recipe } = post
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': recipe ? 'Recipe' : 'BlogPosting',
    ...(recipe && {
      name: post.title,
      image: absoluteUrl(recipe.image),
      recipeYield: String(recipe.servings),
      recipeIngredient: recipe.ingredients,
      recipeInstructions: recipe.steps.map((text) => ({ '@type': 'HowToStep', text })),
    }),
    '@id': postUrl + '#article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: post.author.split(' & ').map((name) => ({
      '@type': name === 'MealEase Editorial' ? 'Organization' : 'Person',
      name,
    })),
    publisher: {
      '@type': 'Organization',
      name: 'MealEase AI',
      logo: { '@type': 'ImageObject', url: absoluteUrl('/icons/icon-512.png') },
    },
    mainEntityOfPage: postUrl,
    articleSection: recipe ? undefined : CATEGORY_LABELS[post.category],
  }

  const { default: Content } = await import(`@/content/blog/${slug}.mdx`)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 pt-5 pb-12 sm:pt-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <article className="reading mx-auto max-w-3xl [overflow-wrap:anywhere]">
          <Breadcrumbs
            trail={[
              { name: 'Blog', path: '/blog' },
              { name: CATEGORY_LABELS[post.category], path: '/blog/category/' + post.category },
              { name: post.title, path: '/blog/' + slug },
            ]}
          />
          <header className="my-8">
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-4 text-sm text-balance">
              {post.author} · {post.updatedAt ? 'Updated ' : ''}
              <time dateTime={post.updatedAt || post.publishedAt}>
                {post.updatedAt || post.publishedAt}
              </time>{' '}
              · <span className="whitespace-nowrap">{post.readingTimeMinutes} min read</span>
            </p>
          </header>
          {recipe && (
            <>
              <Image
                src={recipe.image}
                alt={recipe.alt}
                width={1150}
                height={1150}
                loading="eager"
                unoptimized
                className="mb-6 w-full rounded-3xl sm:float-right sm:ml-8 sm:w-2/5"
              />
              <p className="text-lg">{post.description}</p>
              <h2 className="my-5 font-serif text-3xl">Ingredients for {recipe.servings}</h2>
              <ul className="list-disc space-y-2 pl-6 text-lg">
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h2 className="clear-both pt-8 pb-5 font-serif text-3xl">How to cook it</h2>
              <ol className="list-decimal space-y-4 pl-6 text-lg leading-relaxed">
                {recipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </>
          )}
          <Content components={blogMDXComponents} />
        </article>
        <JournalCTA category={post.category} />
        {related.length > 0 && (
          <section aria-labelledby="further-reading">
            <h2 id="further-reading" className="mb-6 font-serif text-3xl">More dinner ideas</h2>
            <Stories posts={related} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
