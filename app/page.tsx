import { FamilyBadge, FamilyVoices } from './FamilyVoices'
import { ArrowRight, Refrigerator, CookingPot, PackageCheck } from 'lucide-react'
import { FamilyDinner } from './FamilyDinner'
import { WeekPreview } from './WeekPreview'
import { ShortTour } from './ShortTour'
import './kitchen.css'
import './family.css'
import { dinners } from './dinners'
import Link from 'next/link'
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
const images = [new URL('/opengraph-image', url).href]
export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
}

const questions = [
  [
    'Where can I try MealEase?',
    download
      ? 'Download MealEase from the App Store. Meal planning, cooking and subscriptions all happen on your iPhone.'
      : 'MealEase is in testing for iPhone. You can explore the examples here without an account. We’ll link to the App Store when it’s ready.',
  ],
  [
    'Can we eat the same dinner if everyone likes different things?',
    'Yes. Start with a shared recipe and adjust portions, sides or seasoning for each person. Always check ingredients and quantities before cooking.',
  ],
  [
    'How is this different from asking a chatbot for a recipe?',
    'MealEase keeps your kitchen list, family preferences and leftovers together. When you confirm what you used, you can plan the next meal from what remains.',
  ],
  [
    'How does the shopping list work?',
    'The weekly planner is in testing. It groups ingredients across dinners and lets you check what’s already in your kitchen before shopping.',
  ],
  [
    'Do I need a subscription?',
    'The free plan covers occasional dinner ideas. Premium adds more planning and personalization. You can review prices and limits in the app before subscribing.',
  ],
]
const steps = [
  [
    Refrigerator,
    'Start with your fridge',
    'Scan or type what you have. Check the amounts of chicken, rice and vegetables.',
  ],
  [
    CookingPot,
    'Cook once for everyone',
    'Make lemon chicken bowls. Set aside plain chicken before adding the dressing.',
  ],
  [
    PackageCheck,
    'Pack tomorrow’s lunch',
    'Save an extra portion of chicken and rice for a wrap with cucumber.',
  ],
] as const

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
        <section id="iphone" className="family-hero">
          <div>
            <FamilyBadge />
            <h1>
              One dinner.
              <br />
              Every plate.
              <br />
              <em>Less waste.</em>
            </h1>
            <p className="me-intro">
              Turn what’s in your fridge into one dinner your family can share. Adjust each plate
              and set aside lunch for tomorrow.
            </p>
            <div className="me-actions">
              <a className="me-action" href={storeLink('hero') || '#how-it-works'}>
                {download ? 'Download for iPhone' : 'How it works'} <ArrowRight size={18} />
              </a>
              <ShortTour />
            </div>
            {!download && (
              <p className="mt-3 text-sm text-[#496254]">MealEase for iPhone · In testing</p>
            )}
          </div>
          <figure className="family-photo">
            <Image
              src="/tour/lemon-chicken.webp"
              width={1060}
              height={1060}
              sizes="(min-width: 800px) 46vw, 92vw"
              loading="eager"
              fetchPriority="high"
              alt="Lemon chicken over rice with cucumber and tomatoes"
            />
            <figcaption>
              <span>Tonight’s dinner</span>
              <strong>Lemon chicken bowls</strong>
              <a href="#household">
                Explore four plates <ArrowRight size={16} />
              </a>
            </figcaption>
          </figure>
        </section>
        <section id="how-it-works" aria-label="How it works" className="family-steps">
          <ol>
            {steps.map(([Icon, title, copy], i) => (
              <li key={title}>
                <Icon aria-hidden size={26} />
                <h2>
                  {i + 1}. {title}
                </h2>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="household" className="family-row">
          <div id="try">
            <p className="me-kicker">At the family table</p>
            <h2 className="me-title">
              One skillet.
              <br />
              <em>Four ways to serve it.</em>
            </h2>
            <p className="me-copy">
              Everyone starts with the same lemon chicken. Choose a plate to see how a small change
              can save you from cooking a second dinner.
            </p>
          </div>
          <FamilyDinner />
        </section>
        <div id="why" className="family-week">
          <WeekPreview />
          <div id="savings" className="family-value">
            <p>
              <strong>Shop your kitchen first.</strong> Already have eggs, spinach and rice? Leave
              them off the list and buy just what’s missing.
            </p>
            <a className="me-link" href="#plans">
              Compare Free and Premium <ArrowRight size={16} />
            </a>
          </div>
        </div>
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
        <FamilyVoices />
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
            <figure className="founder-quote">
              <blockquote>
                “By the end of a workday, deciding what all four of us would eat felt harder than
                cooking it.”
              </blockquote>
              <figcaption>Dipak &amp; Suprabha · MealEase co-founders</figcaption>
            </figure>
            <p className="me-copy">
              We’re Dipak and Suprabha, parents of two little kids. We’d buy something we already
              had, then find Tuesday’s chicken in the fridge on Friday.
            </p>
            <p className="me-copy">
              We built MealEase so we could open the fridge, remember what the kids liked and put
              Tuesday’s chicken to work in Wednesday’s tacos.
            </p>
            <Link href="/contact" className="mt-5 inline-block underline underline-offset-4">
              Get in touch with us →
            </Link>
          </div>
        </section>
        <Plans />
        <div className="trust-line">
          <span>Explore without an account</span>
          <span>No checkout on this site</span>
          <Link href="/privacy">How we handle your data →</Link>
        </div>
        <section id="faq" className="mx-auto max-w-3xl px-5 py-12">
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
            {download ? 'Get MealEase for iPhone' : 'Back to the top ↑'}
          </a>
        </section>
        {!download && (
          <section className="bg-[#104737] px-5 py-10 text-center text-white">
            <h2 className="me-title">What could you make tonight?</h2>
            <a
              href="#household"
              className="mt-6 inline-flex rounded-full bg-[#edfab7] px-6 py-4 font-bold text-[#103b30]"
            >
              Explore the family plates ↑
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
