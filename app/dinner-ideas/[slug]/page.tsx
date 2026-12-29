import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { CANONICAL_ORIGIN } from '@/lib/seo'
import { dinners } from '../../dinners'
import { download, storeLink } from '../../ios-link'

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
  const { title, slug, intro, image } = await lookup(props)
  const url = new URL('/dinner-ideas/' + slug, CANONICAL_ORIGIN).href
  const images = [new URL('/tour/' + image + '.webp', CANONICAL_ORIGIN).href]
  return {
    title,
    description: intro,
    alternates: { canonical: url },
    openGraph: { title, description: intro, type: 'article', url, images },
    twitter: { card: 'summary_large_image', title, description: intro, images },
  }
}
export default async function DinnerIdea(props: Props) {
  const idea = await lookup(props)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/#ideas" className="underline">
          ← Dinner ideas
        </Link>
        <article>
          <h1 className="my-6 font-serif text-5xl leading-tight">{idea.title}</h1>
          <p className="mb-8 text-xl leading-8">{idea.intro}</p>
          <Image
            src={'/tour/' + idea.image + '.webp'}
            width={800}
            height={450}
            sizes="(max-width: 768px) 95vw, 720px"
            priority
            alt=""
            className="aspect-video w-full rounded-3xl object-cover"
          />
          {idea.sections.map(([heading, body]) => (
            <section className="my-9" key={heading}>
              <h2 className="mb-3 font-serif text-3xl">{heading}</h2>
              <p className="text-lg leading-8">{body}</p>
            </section>
          ))}
        </article>
        <aside className="rounded-3xl bg-emerald-950 p-8 text-white">
          <h2 className="font-serif text-3xl">What could you make tonight?</h2>
          <p className="my-4 leading-7">
            See how MealEase turns your ingredients into one dinner with a portion for each person.
          </p>
          <a
            href={storeLink('guide') || '/#try'}
            className="inline-block rounded-full bg-lime-200 px-6 py-3 font-semibold text-emerald-950"
          >
            {download ? 'Download on the App Store' : 'Try the dinner demo'}
          </a>
        </aside>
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
