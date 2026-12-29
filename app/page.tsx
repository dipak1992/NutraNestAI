import { FamilyBadge, FamilyVoices } from './FamilyVoices'
import { ArrowRight, Sprout } from 'lucide-react'
import { FamilyDinner } from './FamilyDinner'

import { Nearby } from './Nearby'
import { ShortTour } from './ShortTour'
import { Walkthrough } from './Walkthrough'
import { DinnerDetail } from './DinnerDetail'
import { Savings } from './Savings'
import './kitchen.css'
import './family.css'
import { dinners } from './dinners'
import Link from 'next/link'
import { Plans } from './Plans'
import { availability, download } from './ios-link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { StoreAction } from '@/components/landing/StoreAction'
import { CANONICAL_ORIGIN } from '@/lib/seo'

const title = 'MealEase AI | Family Meal Planning from Ingredients You Have'
const description =
  'Turn ingredients on hand into family dinners, adjust each plate and plan a week of groceries with MealEase AI. ' +
  availability +
  '.'
const url = new URL('/', CANONICAL_ORIGIN).href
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
    'What is MealEase AI?',
    'A family meal planner for iPhone. Start with what you have, choose dinner, adjust portions and check what to buy next. ' +
      availability +
      '.',
  ],
  [
    'Is MealEase free?',
    <>
      You can follow cooking steps and save favorite dinners for free.{' '}
      <a href="#plans">Explore Premium</a> for more planning options.
    </>,
  ],
  [
    'Can I use ingredients I already have?',
    'Yes. Add ingredients to My Kitchen, review amounts and look for dinner ideas that use them. Check the full recipe for any extras.',
  ],
  [
    'Can I plan dinners for my family?',
    'Plan three, five or seven nights. Choose a shared dinner and check the portions and restrictions for your household. Planning access depends on your plan.',
  ],
  [
    'Can I change the portion for one person?',
    'Yes. Change one plate in quarter servings. The full recipe stays the same, so you can see what’s left to divide or save.',
  ],
  [
    'How does the grocery list work?',
    'Compare the plan with what’s in My Kitchen. Review the missing ingredients and amounts, then check off groceries as you shop.',
  ],
  [
    'What happens to leftovers?',
    'Confirm what you used before updating My Kitchen. Save extra portions for tomorrow’s lunch. Freshness reminders can help you decide what to review first. They cannot tell you whether food is safe.',
  ],
  [
    'Can I scan or upload a digital receipt?',
    'In builds with receipt reading, use a receipt photo, a screenshot or a supported document on your iPhone. You can also paste an order or enter items manually. Check the results before saving.',
  ],
  [
    'What happens to my photos?',
    <>
      Where supported, receipt images are read on your iPhone. Confirmed shopping details can sync
      to your household. Food photos can help you enter items manually. See{' '}
      <Link href="/privacy#ai-and-third-parties">photos, receipts and AI</Link> for details.
    </>,
  ],
  [
    'Can I set dietary preferences?',
    'Yes. Review every suggestion, ingredient label and preparation step yourself, especially for allergies. MealEase cannot guarantee a meal meets a dietary or medical requirement.',
  ],
  [
    'How accurate is the nutrition information?',
    'Nutrition numbers are estimates. Brands, ingredient substitutions and portions can change them. Do not use them for medical decisions.',
  ],
  [
    'How do I cancel a subscription?',
    'On your iPhone, open Settings, tap your name, then Subscriptions. Select MealEase and choose Cancel Subscription if shown.',
  ],
  [
    'How do I delete my account?',
    <>
      Follow the <Link href="/account-deletion">account deletion instructions</Link> or contact us
      if you can’t sign in. Cancel an Apple subscription separately.
    </>,
  ],
  [
    'Is MealEase available on Android?',
    'The first release is for iPhone. We have no Android release date to share.',
  ],
] as const

export default function LandingPage() {
  return (
    <div className="me-home">
      <link rel="preload" as="image" href="/w2/table.svg" fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'WebSite', name: 'MealEase AI', url },
              {
                '@type': 'MobileApplication',
                name: 'MealEase AI',
                operatingSystem: 'iOS',
                applicationCategory: 'LifestyleApplication',
                url,
                description,
                downloadUrl: download,
              },
            ],
          }),
        }}
      />
      <Nav />
      <main id="main-content">
        <section id="iphone" className="family-hero">
          <div className="lead">
            <p className="me-kicker">
              <Sprout aria-hidden size={21} /> Family meal planning for iPhone
            </p>
            <h1>
              One dinner.
              <br />
              Every plate.
              <br />
              <em>
                Less waste.
                <svg aria-hidden viewBox="0 0 320 14">
                  <path d="M2 11Q143 -8 317 7Q146 2 2 14Z" fill="currentColor" />
                </svg>
              </em>
            </h1>
            <p className="me-intro">
              What can everyone eat tonight? Start with what’s in your fridge, adjust each plate and
              buy only what’s missing.
            </p>
            <div className="me-actions">
              {download && <StoreAction placement="hero" />}
              <ShortTour />
              {!download && <StoreAction placement="hero" />}
            </div>
            <div className="hero-trust">
              <FamilyBadge />
              {!download && <span>{availability}</span>}
            </div>
          </div>
          <DinnerDetail />
        </section>
        <FamilyVoices />
        <section id="household" className="table-story">
          <div id="try" className="me-wrap">
            <p className="me-kicker">Family plates · Serving example</p>
            <h2 className="me-title">
              One pot of penne. <em>Four different plates.</em>
            </h2>
            <p className="me-copy">
              Cook four servings. Give a quarter of one portion to the person who wants a little
              more. The recipe stays the same.
            </p>
            <FamilyDinner />
            <a className="me-link" href="#portions">
              See portion controls in the app <ArrowRight size={17} />
            </a>
          </div>
        </section>
        <div id="how-it-works">
          <Walkthrough />
        </div>
        <div id="why" className="family-value">
          <p>
            <strong>Have cooked rice left over?</strong> Check how it was stored before planning
            another meal. Freshness dates are reminders and can’t tell you if food is safe.
          </p>
          <a className="me-link" href="#plans">
            Compare Free and Premium <ArrowRight size={16} />
          </a>
        </div>
        <section id="ideas" className="me-wrap me-ideas">
          <p className="me-kicker">From the MealEase kitchen</p>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="me-title">Cook something tonight.</h2>
            <Link className="me-link" href="/blog">
              Browse all articles →
            </Link>
          </div>
          <div className="idea-links">
            {dinners.map(({ slug, title }) => (
              <Link href={'/dinner-ideas/' + slug} key={slug}>
                {title} <ArrowRight aria-hidden />
              </Link>
            ))}
          </div>
        </section>
        <Savings />
        <Plans />
        <section className="me-story" id="story">
          <figure>
            <Nearby>
              <Image
                src="/tour/founders.webp"
                alt="Dipak and Suprabha with their two children"
                width={800}
                height={702}
              />
            </Nearby>
          </figure>
          <div>
            <p className="me-kicker">Our story</p>
            <h2 className="me-title">A full fridge and takeout again.</h2>
            <p className="me-copy">
              We’re Dipak and Suprabha, a husband-and-wife team raising two young kids. Some nights,
              deciding what all four of us would eat took longer than cooking it.
            </p>
            <p className="me-copy">
              We built MealEase to answer a question we kept asking at the fridge. What can we make
              with what’s here that everyone will eat?
            </p>
            <p className="mt-5 font-semibold">Dipak &amp; Suprabha · MealEase co-founders</p>
            <Link className="me-link mt-3" href="/contact">
              Get in touch →
            </Link>
          </div>
        </section>
        <section id="faq" className="me-wrap">
          <h2 className="me-title">Questions about MealEase</h2>
          <div className="faq-columns">
            {[questions.slice(0, 7), questions.slice(7)].map((group) => (
              <div key={group[0][0]}>
                {group.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section className="closing" id="download">
          <div>
            <p>{availability}</p>
            <h2 className="me-title">Tomorrow’s dinner might already be in your kitchen.</h2>
            <StoreAction placement="closing" />
          </div>
          {download && (
            <Image
              className="hidden rounded-xl md:block"
              src="/w1/iphone.png"
              alt="Scan with your iPhone to open MealEase on the App Store"
              width={160}
              height={160}
              unoptimized
            />
          )}
        </section>
      </main>
      <Footer showAction={Boolean(download)} />
    </div>
  )
}
