import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/blog/Breadcrumbs'
import { JournalCTA } from '@/components/blog/Journal'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { buildMetadata } from '@/lib/seo'
import { dinners } from '../../dinners'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return dinners.map(({ slug }) => ({ slug }))
}
async function lookup({ params }: Props) {
  const { slug } = await params
  return dinners.find((item) => item.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { title, slug, intro } = await lookup(props)
  return buildMetadata({ title, description: intro, type: 'article', path: '/dinner-ideas/' + slug })
}
export default async function DinnerIdea(props: Props) {
  const idea = await lookup(props)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-[48rem] px-5 pt-5 pb-12 sm:pt-12">
        <Breadcrumbs
          trail={[
            { name: 'Blog', path: '/blog' },
            { name: 'Dinner ideas', path: '/blog#ideas' },
            { name: idea.title, path: '/dinner-ideas/' + idea.slug },
          ]}
        />
        <article>
          <h1 className="my-6 font-serif text-4xl leading-tight sm:text-5xl">{idea.title}</h1>
          <p className="mb-8 text-xl leading-8">{idea.intro}</p>
          {idea.sections.map(([heading, body]) => (
            <section className="my-9" key={heading}>
              <h2 className="mb-3 font-serif text-3xl">{heading}</h2>
              <p className="text-lg leading-8">{body}</p>
            </section>
          ))}
        </article>
        <JournalCTA
          category={
            idea.slug === 'family-dinner-different-tastes'
              ? 'household'
              : idea.slug === 'leftover-vegetables'
                ? 'leftovers'
                : 'pantry'
          }
        />
        <nav aria-label="More dinner ideas" className="mt-10 grid gap-4">
          {dinners
            .filter((item) => item.slug !== idea.slug)
            .map((item) => (
              <Link key={item.slug} className="underline" href={'/dinner-ideas/' + item.slug}>
                {item.title} →
              </Link>
            ))}
        </nav>
      </main>
      <Footer />
    </div>
  )
}
