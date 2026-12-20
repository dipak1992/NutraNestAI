import Link from 'next/link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { growthPages, type GrowthPage } from '@/lib/growth/content'
import { guideNote } from '@/lib/growth/editorial'
import { marketingDestination } from '@/lib/site-routes'

export function GrowthPageTemplate({ page }: { page: GrowthPage }) {
  const note = guideNote(page.slug)
  const related = growthPages.filter(
    (item) =>
      item.cluster === page.cluster && item.slug !== page.slug && !marketingDestination('/' + item.slug),
  )
  const target =
    page.cluster === 'budget' || page.slug.includes('budget')
      ? ['savings', 'Estimate your savings']
      : page.cluster === 'commercial' || page.cluster === 'weekly' || page.cluster === 'leftovers'
        ? ['household', 'Try the three-day family demo']
        : ['try', 'Try your ingredients']
  const offset = related.length ? growthPages.indexOf(page) % related.length : 0
  return (
    <div data-dinner-guide className="bg-[#faf9f3] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <nav className="mb-7 flex flex-wrap gap-3 text-sm font-semibold" aria-label="Breadcrumb">
          <Link href="/blog">The kitchen</Link> /{' '}
          <Link href={'/blog/category/' + page.cluster}>{CATEGORY_LABELS[page.cluster]}</Link>
        </nav>
        <article>
          <header className="grid items-center gap-7 rounded-[2rem] bg-[#e8efdf] p-6 md:grid-cols-[1fr_270px] md:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                MealEase kitchen guide
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{page.h1}</h1>
              <p className="mt-5 text-lg leading-7">{note.steps[0]}</p>
            </div>
            <Image
              src={note.image}
              alt=""
              width={270}
              height={270}
              unoptimized
              loading="eager"
              className="mx-auto aspect-square w-full max-w-[270px] rounded-full object-cover shadow-lg"
            />
          </header>
          <div className="mx-auto max-w-2xl py-10">
            <h2 className="font-serif text-3xl">{note.title}</h2>
            {note.steps.slice(1).map((step) => (
              <p key={step} className="mt-5 text-lg leading-8">
                {step}
              </p>
            ))}
            <a
              href={'/#' + target[0]}
              className="mt-7 inline-flex rounded-full bg-emerald-950 px-6 py-4 font-semibold text-white"
            >
              {target[1]} →
            </a>
          </div>
        </article>
        <section className="border-t border-emerald-950/15 pt-8">
          <h2 className="font-serif text-3xl">More kitchen guides</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[...related.slice(offset), ...related.slice(0, offset)].slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                prefetch={false}
                className="flex items-center gap-3 rounded-2xl bg-white p-3 font-semibold hover:underline"
                href={'/' + item.slug}
              >
                <Image
                  width={72}
                  height={72}
                  unoptimized
                  alt=""
                  src={guideNote(item.slug).image}
                  className="size-[72px] rounded-xl object-cover"
                />
                {item.h1}
              </Link>
            ))}
          </div>
          <Link className="mt-8 inline-block underline" href="/blog#guides">
            Browse all kitchen guides →
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
