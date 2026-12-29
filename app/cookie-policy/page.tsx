import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { buildMetadata } from '@/lib/seo'
import { AnalyticsChoice } from '../AnalyticsChoice'

export const metadata = buildMetadata({
  title: 'Website privacy choices and cookies',
  description: 'Control optional MealEase website analytics and see what your browser stores when you use our dinner demos.',
  path: '/cookie-policy',
})

export default function CookiePolicy() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-2xl space-y-6 px-5 py-14 leading-7 text-[#123f33] sm:py-20">
        <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Website privacy choices</h1>
        <p>
          Optional analytics starts off. You can use our demos, read articles and contact support
          without enabling it.
        </p>
        <section className="rounded-2xl bg-[#edf3e7] p-5 sm:p-7 [&_button]:min-h-11 [&_button]:border-[#123f33] [&_button]:font-semibold">
          <h2 className="mb-3 font-serif text-2xl font-semibold">Optional analytics</h2>
          <p>
            When available and allowed, we use PostHog to count page visits and actions such as trying a
            demo or calculator, playing a tour, comparing plans and following links to support,
            articles or the App Store. We leave ingredients, dietary details and calculator values
            out of these events.
          </p>
          <AnalyticsChoice />
        </section>
        <h2 className="font-serif text-2xl font-semibold">Cookies and browser storage</h2>
        <p>
          We save your choice in this browser’s local storage. Change it here at any time.
          Turning analytics off stops future optional events. Clearing site data removes your choice.
          Global Privacy Control and Do Not Track keep optional analytics off.
        </p>
        <p>
          This choice covers our website only. Hosting providers still process network requests.
          App Store links may include a placement label for Apple’s campaign reports. Apple and
          other sites have their own cookie and privacy practices when you follow a link.
        </p>
        <Link href="/privacy" className="inline-flex min-h-11 items-center font-semibold underline">
          Read the Privacy Policy
        </Link>
      </main>
      <Footer />
    </>
  )
}
