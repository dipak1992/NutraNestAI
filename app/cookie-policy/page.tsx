import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { buildMetadata } from '@/lib/seo'
import Link from 'next/link'
import { AnalyticsChoice } from '../AnalyticsChoice'

export const metadata = buildMetadata({
  title: 'Website privacy choices',
  description: 'Choose whether to share optional MealEase website usage data.',
  path: '/cookie-policy',
})
export default function CookiePolicy() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-2xl space-y-6 px-6 py-16 leading-7">
        <Link href="/">← MealEase</Link>
        <h1 className="font-serif text-4xl">Website privacy choices</h1>
        <p>
          Cookies and local storage let a browser remember settings and support account recovery.
          Browsing dinner ideas does not require a website account.
        </p>
        <h2 className="font-serif text-2xl">Optional analytics</h2>
        <p>
          Analytics starts off. If you allow it, we use PostHog to count public page views, demo
          interactions, video playback, plan interest and App Store clicks. These events can include the public page path, button placement and a temporary identifier held in memory. Our servers receive network data such as your IP address. We remember your choice in
          this browser. You can change it here at any time.
        </p>
        <AnalyticsChoice />
        <p>Your choice applies only to this browser. Clearing site data resets it to off. We also keep optional analytics off when we detect Global Privacy Control or Do Not Track. This setting does not change your iPhone app permissions.</p>
        <p>
          App Store links may include a campaign label so Apple can report how many downloads came from a
          particular link. Purchases take place in the iPhone app.
        </p>
        <Link href="/privacy" className="underline">
          Privacy policy
        </Link>
      </main>
      <Footer />
    </>
  )
}
