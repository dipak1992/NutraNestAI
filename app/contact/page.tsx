import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { ContactClient } from './contact-client'

export const metadata = buildMetadata({
  title: 'Contact MealEase',
  path: '/contact',
  description: 'Ask for help with MealEase, suggest a feature or tell us about dinner at your house.',
})
export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="relative pt-16 pb-12 md:pt-24 md:pb-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-b from-[#edf4e6] via-white to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-950"
          />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-sm font-medium text-[#10543e] uppercase tracking-wider mb-4">Say hi</p>
              <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.05]">
                We&apos;d love to <span className="italic text-[#10543e]">hear from you.</span>
              </h1>
              <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
                Ask for help, suggest a feature or tell us what would make dinner easier for your family.
              </p>
            </div>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ContactClient />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
