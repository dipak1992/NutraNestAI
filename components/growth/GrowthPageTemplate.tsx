import Link from 'next/link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { growthPages, type GrowthPage } from '@/lib/growth/content'
import { guideNote } from '@/lib/growth/editorial'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { marketingDestination } from '@/lib/site-routes'

const guideActions = {
  tonight: ['try', 'See a dinner from ingredients on hand'],
  pantry: ['try', 'See how MealEase uses what you have'],
  weekly: ['week', 'See a week of dinners and groceries'],
  leftovers: ['household', 'See dinner become tomorrow’s lunch'],
  commercial: ['household', 'See one dinner served two ways'],
  budget: ['savings', 'Compare cooking with takeout'],
} as const

export function GrowthPageTemplate({ page }: { page: GrowthPage }) {
  const note = guideNote(page.slug)
  const related = growthPages.filter(
    (item) =>
      item.cluster === page.cluster && item.slug !== page.slug && !marketingDestination('/' + item.slug),
  )
  const categoryPath = '/blog/category/' + page.cluster
  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'The kitchen', path: '/blog' },
    { name: CATEGORY_LABELS[page.cluster], path: categoryPath },
    { name: page.h1, path: '/' + page.slug },
  ])
  const target = guideActions[page.cluster]
  const offset = related.length ? growthPages.indexOf(page) % related.length : 0
  return (
    <div data-dinner-guide className="bg-[#faf9f3] text-emerald-950">
      <Nav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}
      />
      <main id="main-content" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <nav className="mb-7 flex flex-wrap gap-3 text-sm font-semibold" aria-label="Breadcrumb">
          <Link href="/blog">The kitchen</Link> /{' '}
          <Link href={categoryPath}>{CATEGORY_LABELS[page.cluster]}</Link> /{' '}
          <span aria-current="page">{page.h1}</span>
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
            <p className="mt-7 text-sm font-semibold text-emerald-800">MealEase for iPhone</p>
            <a
              href={'/#' + target[0]}
              className="mt-2 inline-flex rounded-full bg-emerald-950 px-6 py-4 font-semibold text-white hover:bg-emerald-800"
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
