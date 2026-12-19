import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { JournalCTA } from '@/components/blog/Journal'
import { CATEGORY_LABELS } from '@/lib/blog/types'
import type { GrowthPage } from '@/lib/growth/content'

export function GrowthPageTemplate({ page }: {page: GrowthPage}) {
  return <div data-dinner-guide className="bg-[#faf8ef] text-emerald-950">
    <Nav />
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link className="underline" href={'/blog/category/'+page.cluster}>{CATEGORY_LABELS[page.cluster]} →</Link>
      <h1 className="my-6 font-serif text-5xl leading-tight">{page.h1}</h1>
      <p className="text-lg leading-8">{page.intent}</p>
      <section className="my-10 rounded-3xl bg-white p-7">
        <h2 className="font-serif text-3xl">Dinner ideas</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6">{page.meals.map(meal=><li key={meal}>{meal}</li>)}</ul>
      </section>
      <h2 className="font-serif text-3xl">Check your kitchen first</h2>
      <ul className="my-6 flex flex-wrap gap-3">{page.groceryList.map(item=><li key={item} className="rounded-2xl bg-emerald-100 px-4 py-2">{item}</li>)}</ul>
      <h2 className="font-serif text-3xl">How to plan dinner</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-5">{page.steps.map(step=><li key={step}>{step}</li>)}</ol>
      <JournalCTA />
      <Link href="/blog" className="underline">More recipes and family meal planning guides →</Link>
    </main>
    <Footer />
  </div>
}
