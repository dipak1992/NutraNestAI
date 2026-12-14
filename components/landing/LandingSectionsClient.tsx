'use client'

import { PricingTeaser } from './PricingTeaser'
import { FAQ } from './FAQ'
import { Footer } from './Footer'

export function LandingSectionsClient() {
  return (
    <>
      <section className="mx-auto max-w-6xl scroll-mt-16 px-6 py-14" id="how-it-works">
        <h2 className="font-serif text-3xl font-semibold tracking-tight">One dinner, different plates</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            [
              '01',
              'Start in your kitchen',
              'Scan or type what you have. Check the amounts and tell us how long you have to cook.',
            ],
            [
              '02',
              'Make it work for everyone',
              'See what’s missing. Reserve a plain portion or adjust your own serving before you start.',
            ],
            [
              '03',
              'Keep the version you liked',
              'After cooking, remember the plate choices on this device. We’ll favor that dinner when the ingredients fit.',
            ],
          ].map(([number, title, text]) => (
            <li key={number} className="border-t border-current/20 pt-4">
              <span className="text-sm font-semibold text-orange-800 dark:text-orange-300">{number}</span>
              <h3 className="my-2 font-serif text-xl font-semibold">{title}</h3>
              <p className="text-neutral-600 dark:text-neutral-300">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <PricingTeaser />
      <FAQ />
      <Footer />
    </>
  )
}
