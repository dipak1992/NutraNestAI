import { Household } from './Household'
import './kitchen.css'
import { Savings } from './Savings'
import { Why } from './Why'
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
const description =
  'Explore MealEase for iPhone. See family dinners made from what you have, personalized portions, leftover lunches and a preview of weekly grocery planning.'
const url = new URL('/', getSiteUrl()).href
const images = [new URL('/tour/lemon-chicken.webp', url).href]
export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
}

const questions = [
  [
    'What happens to my ingredients in this demo?',
    'The sample kitchen matches your words against 12 examples on this page. It doesn’t save your list to an account or send it to a recipe service. Reload the page to start over.',
  ],
  [
    'How are portions and nutrition calculated?',
    'The iPhone app uses the recipe ingredients and the serving size you choose to estimate portions and nutrition. Check the quantities against what you actually cook.',
  ],
  [
    'Can I find dinner without going shopping?',
    'Start with what you have and check the ingredient list. If a dish needs something extra, you can choose a different meal or add the missing item to your shopping list.',
  ],
  [
    'What if everyone likes different food?',
    'Save individual preferences and give feedback after dinner. MealEase uses those details to suggest shared meals and show different portions for each person.',
  ],
  [
    'How will weekly planning work?',
    'We’re testing plans for 3, 5 or 7 days. Keep a favorite dinner, swap or skip another, then review the changes before saving. Foods that need using soon can appear earlier in the week.',
  ],
  [
    'What if I already bought some groceries?',
    'We’re testing a shopping list that flags possible duplicates and lets you review partial purchases. If you need six eggs and already have four, you can check the two still needed before you shop.',
  ],
  [
    'What happens to leftovers and pantry quantities?',
    'The planned update uses the amounts you confirm after cooking to adjust your kitchen list. A portion you set aside for lunch stays reserved for that meal. We’re also exploring new dinners made from leftovers.',
  ],
  [
    'What’s next for MealEase?',
    'We’re working on sharing kitchen updates across devices, learning from family feedback and building meals around the same groceries to help you stay within budget. These features are still in development.',
  ],
  [
    'Can I use MealEase without a subscription?',
    'Yes. Start with Free for basic dinner ideas. Premium is optional. The iPhone app shows current prices, usage limits and trial eligibility before you subscribe.',
  ],
  [
    'Do I need a website account?',
    'No. You can explore the site freely. Meal planning and any optional purchases happen in the iPhone app.',
  ],
]

export default function LandingPage() {
  return (
    <div className="me-home bg-[#faf9f3] text-[#103b30]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MobileApplication',
            name: 'MealEase',
            operatingSystem: 'iOS',
            applicationCategory: 'LifestyleApplication',
            url,
            description,
            downloadUrl: download,
          }),
        }}
      />
      <Nav />
      <main id="main-content">
        <Taste />
        <Household />
        <Why />
        <Savings />
        <section id="watch" className="bg-[#0c332b] px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-200">
              One minute with MealEase
            </p>
            <h2 className="me-title mb-8">Three ingredients. Dinner for two.</h2>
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
        <section id="ideas" className="me-wrap me-ideas">
          <p className="me-kicker">From the MealEase kitchen</p>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="me-title">Cook something tonight.</h2>
            <Link className="me-link" href="/blog">
              Browse all articles →
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {dinners.map(({ slug, title, image }) => (
              <Link className="group" key={slug} href={'/dinner-ideas/' + slug}>
                <Image
                  src={'/tour/' + image + '.webp'}
                  alt=""
                  width={800}
                  height={450}
                  sizes="(min-width: 768px) 33vw, 94vw"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
                <h3 className="mt-4 font-serif text-2xl group-hover:underline">{title} →</h3>
              </Link>
            ))}
          </div>
        </section>
        <section id="story" className="me-story">
          <figure className="relative">
            <Image
              src="/tour/founders.webp"
              alt="Dipak and Suprabha with their two children"
              width={800}
              height={702}
              unoptimized
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-emerald-950/90 px-3 py-1 text-xs text-white">
              Dipak, Suprabha and family
            </figcaption>
          </figure>
          <div>
            <p className="me-kicker">From the co-founders</p>
            <h2 className="me-title">A full fridge and takeout again.</h2>
            <p className="me-copy">
              We’re Dipak and Suprabha, a husband-and-wife team raising two little kids. Dipak is a
              software engineer and Suprabha is a CPA. At 5:30 p.m., one of us would open the fridge and
              ask, “What do you want for dinner?” Some weeks we ordered takeout three nights, with
              groceries still sitting right there.
            </p>
            <p className="me-copy">
              By the end of a workday, deciding what all four of us would eat felt harder than cooking
              it. We’d buy something we already had, then find Tuesday’s chicken in the fridge on Friday.
            </p>
            <p className="me-copy">
              We built MealEase to help us decide what to cook before we bought more food. Start with
              what’s in the fridge, remember what the kids liked and give the leftovers a plan. That way,
              Tuesday’s roast chicken becomes Wednesday’s tacos.
            </p>
            <p className="mt-6 font-semibold">Dipak &amp; Suprabha · Co-founders of MealEase</p>
            <Link href="/contact" className="mt-5 inline-block underline underline-offset-4">
              Tell us what makes dinner hard at your house →
            </Link>
          </div>
        </section>
        <Plans />
        <div className="trust-line">
          <span>Explore without an account</span>
          <span>No checkout on this site</span>
          <Link href="/privacy">How we handle your data →</Link>
        </div>
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="mb-8 font-serif text-4xl">Questions about MealEase</h2>
          {questions.map(([q, a]) => (
            <details key={q} className="border-b border-emerald-950/20 py-5">
              <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
              <p className="mt-3 leading-7">{a}</p>
            </details>
          ))}
          <a
            className="mt-10 inline-block font-bold underline underline-offset-4"
            href={storeLink('faq') || '#iphone'}
          >
            {download ? 'Get MealEase for iPhone' : 'Back to the iPhone preview ↑'}
          </a>
        </section>
        {!download && (
          <section className="bg-[#104737] px-5 py-16 text-center text-white">
            <h2 className="me-title">What can you make right now?</h2>
            <a
              href="#try"
              className="mt-6 inline-flex rounded-full bg-[#edfab7] px-6 py-4 font-bold text-[#103b30]"
            >
              Try the sample kitchen ↑
            </a>
          </section>
        )}
        {download && (
          <section className="flex flex-wrap items-center justify-center gap-8 bg-emerald-900 px-5 py-12 text-white">
            <div>
              <h2 className="font-serif text-3xl">What’s in your fridge tonight?</h2>
              <a
                href={storeLink('footer')}
                className="mt-5 inline-block rounded-full bg-white px-6 py-4 font-semibold text-emerald-950"
              >
                Download on the App Store
              </a>
            </div>
            <Image
              unoptimized
              className="hidden rounded-xl md:block"
              src="/tour/qr.png"
              alt="Scan with your iPhone to open MealEase on the App Store"
              width={148}
              height={148}
            />
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
