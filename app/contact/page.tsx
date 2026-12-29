import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { ContactClient } from './contact-client'

export const metadata = buildMetadata({
  title: 'Contact MealEase support',
  path: '/contact',
  description: 'Email MealEase for iPhone support, get help with sign-in and account deletion, or find Apple subscription and refund instructions.',
})

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-12 leading-7 text-[#123f33] sm:px-8 sm:py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest">MealEase support</p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          How can we help?
        </h1>
        <p className="mt-4 mb-8 text-lg">
          Write to us for help with the iPhone app, a previous website account or a question
          about your data. We also welcome ideas for making dinner easier.
        </p>
        <ContactClient />
      </main>
      <Footer />
    </>
  )
}
