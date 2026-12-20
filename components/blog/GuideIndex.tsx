import Link from 'next/link'
import { growthPages } from '@/lib/growth/content'
import { marketingDestination } from '@/lib/site-routes'
import { CATEGORY_LABELS, type BlogCategory } from '@/lib/blog/types'

export function GuideIndex({ category }: { category?: BlogCategory }) {
  const pages = growthPages.filter(
    (p) => !marketingDestination('/' + p.slug) && (!category || p.cluster === category),
  )
  if (!pages.length) return null
  const groups = [...new Set(pages.map((p) => p.cluster))]
  return (
    <section id="guides" className="my-12 scroll-mt-6 rounded-3xl bg-[#e8efdf] p-6 sm:p-9">
      <h2 className="font-serif text-3xl">Kitchen guides</h2>
      <p className="mb-5 mt-3">
        Find a dinner by ingredient, budget or the number of people at your table.
      </p>
      {groups.map((key) => (
        <details
          key={key}
          open={!!category && pages.length <= 8}
          className="border-t border-emerald-950/20"
        >
          <summary className="cursor-pointer py-4 font-semibold">
            {CATEGORY_LABELS[key]} · {pages.filter((p) => p.cluster === key).length}
          </summary>
          <ul className="grid gap-x-8 pb-5 sm:grid-cols-2">
            {pages
              .filter((p) => p.cluster === key)
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    prefetch={false}
                    href={'/' + p.slug}
                    className="inline-block py-2 underline decoration-emerald-950/30 underline-offset-4 hover:decoration-current"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
          </ul>
        </details>
      ))}
    </section>
  )
}
