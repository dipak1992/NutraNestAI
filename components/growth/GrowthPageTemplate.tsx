import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { Breadcrumbs } from '@/components/blog/Breadcrumbs'
import { JournalCTA } from '@/components/blog/Journal'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import { growthPages, type GrowthPage } from '@/lib/growth/content'
import { guideNote } from '@/lib/growth/editorial'
import { marketingDestination } from '@/lib/site-routes'

const nextReads = {
  commercial: ['Compare planning tools for your family', 'best-ai-meal-planner-for-families'],
  weekly: ['Build a practical weeknight plan', 'weekly-meal-plan-for-busy-parents'],
  leftovers: ['Store extra portions for the next meal', 'stop-wasting-leftovers'],
  budget: ['Check the cost of your basket', 'cut-grocery-bill-budget-mode'],
  pantry: [
    'Plan from ingredients you already have',
    'what-to-make-for-dinner-with-whats-in-your-fridge',
  ],
  tonight: ['Serve one dinner for different tastes', 'meal-planning-for-families-household-memory'],
}

export function GrowthPageTemplate({ page }: { page: GrowthPage }) {
  const note = guideNote(page.slug)
  const related = growthPages.filter(
    (item) =>
      item.cluster === page.cluster && item.slug !== page.slug && !marketingDestination('/' + item.slug),
  )
  const offset = related.length ? growthPages.indexOf(page) % related.length : 0
  const [linkLabel, slug] = nextReads[page.cluster]
  return (
    <div data-dinner-guide className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-5xl px-5 pt-5 pb-12 sm:py-16">
        <article className="mx-auto max-w-3xl">
          <Breadcrumbs
            trail={[
              { name: 'Blog', path: '/blog' },
              { name: CATEGORY_LABELS[page.cluster], path: '/blog/category/' + page.cluster },
              { name: page.h1, path: '/' + page.slug },
            ]}
          />
          <h1 className="font-serif text-4xl leading-tight md:text-5xl">{page.h1}</h1>
          <h2 className="mt-8 font-serif text-3xl">{note.title}</h2>
          {note.steps.map((step) => (
            <p key={step} className="mt-5 text-lg leading-8">
              {step}
            </p>
          ))}
          <Link href={'/blog/' + slug} className="mt-5 inline-block py-3 underline underline-offset-4">
            {linkLabel} →
          </Link>
        </article>
        <JournalCTA category={page.cluster} />
        <section className="border-t border-emerald-950/15 pt-8">
          <h2 className="font-serif text-3xl">More kitchen guides</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {[...related.slice(offset), ...related.slice(0, offset)].slice(0, 3).map((item) => (
              <li key={item.slug}>
                <Link
                  prefetch={false}
                  className="block py-3 font-semibold underline underline-offset-4"
                  href={'/' + item.slug}
                >
                  {item.h1}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="mt-8 inline-block underline" href="/blog#guides">
            Browse all kitchen guides →
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
