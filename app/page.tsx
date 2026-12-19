import { Film } from './Film'
import { Taste } from './Taste'
import { dinners } from './dinners'
import Link from 'next/link'
import { DinnerTour } from './DinnerTour'
import { Plans } from './Plans'
import { download, storeLink } from './ios-link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { getSiteUrl } from '@/lib/seo'

const title = 'MealEase | Family Meal Planning from Ingredients You Have'
const description = 'Find a dinner your family can share. MealEase for iPhone suggests meals from your ingredients, adjusts portions and helps you use leftovers.'
const url = new URL('/', getSiteUrl()).href
const images = [new URL('/tour/tonight.webp', url).href]
export const metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
}

const questions = [
  ['Can I find dinner without going shopping?', 'Start with what you have and check the ingredient list. If a dish needs something extra, you can choose a different meal or add the missing item to your shopping list.'],
  ['What if everyone likes different food?', 'Save individual preferences and give feedback after dinner. MealEase uses those details to suggest shared meals and show different portions for each person.'],
  ['Can I plan more than one night?', 'Yes. Add dinners to your weekly plan and check your kitchen before you shop for the remaining ingredients.'],
  ['Can I use MealEase without a subscription?', 'Yes. Start with Free for basic dinner ideas. Premium is optional. The iPhone app shows current prices, usage limits and trial eligibility before you subscribe.'],
  ['Do I need a website account?', 'No. You can explore the site freely. Meal planning and any optional purchases happen in the iPhone app.'],
]

export default function LandingPage() {
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'MealEase',
        operatingSystem: 'iOS', applicationCategory: 'LifestyleApplication', url, description, downloadUrl: download,
      }) }} />
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <Nav />
      <main id="main-content">
        <Taste />
        <section id="watch" className="bg-emerald-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-200">One minute with MealEase</p>
            <h2 className="my-6 font-serif text-4xl sm:text-5xl">Three ingredients. Dinner for two.</h2>
            <Film />
            <details className="mt-5">
              <summary className="cursor-pointer font-semibold">Read the video transcript</summary>
              <ol className="mt-5 grid list-decimal gap-4 pl-5 leading-7">
                <li>It’s six o’clock. What’s for dinner?</li>
                <li>Eggs, spinach, and garlic. Let’s start with those.</li>
                <li>Open your kitchen in MealEase. Add what you have.</li>
                <li>Save the foods your family loves, and the ones they skip.</li>
                <li>Tonight’s idea? Garlic and spinach egg folds, in fifteen minutes.</li>
                <li>Check for six eggs, spinach, and a clove of garlic.</li>
                <li>Choose a portion for each person at your table.</li>
                <li>Follow the steps. Set a timer right in the app.</li>
                <li>One skillet. Two plates. Dinner is ready.</li>
                <li>Tell MealEase how each person liked it.</li>
                <li>Got an extra serving? Save it for tomorrow’s lunch.</li>
                <li>MealEase for iPhone. Spend less time deciding, and more time together.</li>
              </ol>
            </details>
          </div>
        </section>
        <DinnerTour />
        <section id="ideas" className="mx-auto max-w-6xl border-t border-emerald-950/15 px-5 py-14">
          <h2 className="mb-8 font-serif text-4xl">More weeknight dinner ideas</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {dinners.map(({slug,title,image}) => <Link className="group" key={slug} href={'/dinner-ideas/'+slug}>
              <Image src={'/tour/'+image+'.webp'} alt="" width={800} height={450} sizes="(min-width: 768px) 33vw, 94vw" className="aspect-video w-full rounded-2xl object-cover" />
              <h3 className="mt-4 font-serif text-2xl group-hover:underline">{title} →</h3>
            </Link>)}
          </div>
        </section>
        <section id="story" className="bg-[#e6eddb] px-6 py-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest">Why I built MealEase</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl">One dinner for a family with different tastes</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8">As a dad of two, I wanted to open the fridge and know what I could make that everyone would eat. That’s why MealEase starts with the food you have and remembers what worked at your table.</p>
          <p className="mt-5 font-semibold">Dipak · Founder of MealEase</p>
        </section>
        <Plans />
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="mb-8 font-serif text-4xl">Questions about MealEase</h2>
          {questions.map(([q,a]) => <details key={q} className="border-b border-emerald-950/20 py-5">
            <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
            <p className="mt-3 leading-7">{a}</p>
          </details>)}
          <a className="mt-10 inline-block font-bold underline underline-offset-4" href={storeLink('faq') || '#iphone'}>{download ? 'Get MealEase for iPhone' : 'Back to the iPhone preview ↑'}</a>
        </section>
        {download && <section className="flex flex-wrap items-center justify-center gap-8 bg-emerald-900 px-5 py-12 text-white">
          <div><h2 className="font-serif text-3xl">What’s in your fridge tonight?</h2>
            <a href={storeLink('footer')} className="mt-5 inline-block rounded-full bg-white px-6 py-4 font-semibold text-emerald-950">Download on the App Store</a>
          </div>
          <Image unoptimized className="hidden rounded-xl md:block" src="/tour/qr.png" alt="Scan with your iPhone to open MealEase on the App Store" width={148} height={148} />
        </section>}
      </main>
      <Footer />
    </div>
  )
}
