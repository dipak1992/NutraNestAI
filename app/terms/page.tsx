import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { LegalShell } from '@/components/legal/LegalShell'
import Link from 'next/link'

const UPDATED_AT = '2026-12-21'

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description: 'The rules of the road for using MealEase. Readable, not legalese.',
  path: '/terms',
  keywords: ['MealEase terms', 'MealEase terms of service', 'meal planning app terms'],
})

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <LegalShell
          title="Terms of Service"
          intro="The rules of the road for using MealEase. Readable, not legalese."
          updatedAt={UPDATED_AT}
          sections={[
            {
              id: 'acceptance',
              title: 'Acceptance of terms',
              content: (
                <>
                  <p>
                    By creating a MealEase account or using the service, you agree to these terms. If you
                    don&apos;t agree, please don&apos;t use MealEase.
                  </p>
                  <p>
                    &ldquo;MealEase,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo; means the MealEase
                    service operated by DDS Supply LLC. “You” means the person using the service.
                  </p>
                </>
              ),
            },
            {
              id: 'your-account',
              title: 'Your account',
              content: (
                <>
                  <p>
                    You need an account to use most features. You must be at least 13 years old. Build 4 is restricted to adult testers using fictional kitchen and household information.
                    You&apos;re responsible for your account — don&apos;t share your login, use a strong
                    password (or Google sign-in), and tell us if you think your account&apos;s been
                    compromised.
                  </p>
                  <p>Each household member who signs in should use a separate account. Use household sharing instead of sharing passwords. Do not use automated tools to scrape or disrupt the service.</p>
                </>
              ),
            },
            {
              id: 'what-you-can-do',
              title: 'What you can do',
              content: (
                <>
                  <p>
                    Use MealEase for planning and cooking meals for yourself and your household. Keep internal test invitations and test data private.
                  </p>
                  <p>
                    You own your data (meal history, preferences, notes). You give us a limited license
                    to process it so we can give you the service.
                  </p>
                </>
              ),
            },
            {
              id: 'what-you-cant-do',
              title: "What you can't do",
              content: (
                <>
                  <p>A non-exhaustive list:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Use MealEase to harass anyone or post illegal content</li>
                    <li>Try to reverse-engineer, scrape, or copy the service to build a competitor</li>
                    <li>Abuse our AI features (e.g., spam our servers, attempt prompt injection)</li>
                    <li>Share your account with strangers</li>
                    <li>Resell MealEase as your own product</li>
                    <li>Use MealEase in ways that violate your local laws</li>
                  </ul>
                  <p>
                    We may suspend or terminate accounts that do any of the above. We&apos;ll always try
                    to be fair, and we&apos;ll tell you what went wrong.
                  </p>
                </>
              ),
            },
            {
              id: 'plans-and-billing',
              title: 'Plans and billing',
              content: (
                <>
                  <p>
                    <strong>Free and Premium.</strong> The{' '}
                    <Link href="/#plans" className="underline">
                      iPhone plans
                    </Link>{' '}
                    include a free option. No subscriptions are sold on this website.
                  </p>
                  <p>
                    <strong>Premium on iPhone.</strong> Build 4 uses the Apple testing environment. For live purchases, Apple displays your price, billing period and any
                    eligible trial before you confirm. Unless canceled, Premium renews automatically at
                    the selected price after any trial and at each renewal. Manage or cancel in your
                    Apple Account subscriptions.
                  </p>
                  <p>
                    <strong>Payment support.</strong> For an App Store purchase, you can request a refund
                    at{' '}
                    <a href="https://reportaproblem.apple.com/" className="underline">
                      Apple’s purchase support site
                    </a>
                    . For help with a previous website purchase, contact hello@mealeaseai.com. These
                    changes do not limit your rights under prior purchases or applicable law.
                  </p>
                </>
              ),
            },
            {
              id: 'ai-and-accuracy',
              title: 'AI-generated content and accuracy',
              content: (
                <>
                  <p>
                    AI food-photo analysis and AI meal swaps are disabled in iPhone Build 4. Website AI processing is also disabled in this version. AI suggestions from earlier versions can be inaccurate. Nutrition estimates, cost estimates,
                    and recipe suggestions are estimates — not medical, dietary, or financial advice.
                  </p>
                  <p>
                    Check ingredients, package labels and possible allergen cross-contact before cooking. MealEase cannot verify that a meal is safe for someone with an allergy. Follow food safety guidance for storage, cooking and reheating even if a suggested timer has ended.
                  </p>
                  <p>
                    We are not responsible for cooking injuries, food poisoning, or kitchen disasters.
                    Please be careful.
                  </p>
                </>
              ),
            },
            {
              id: 'service-availability',
              title: 'Service availability',
              content: (
                <>
                  <p>
                    Maintenance and outages may interrupt service. If a disruption lasts more than 24 hours and you have a paid plan, email hello@mealeaseai.com to receive a credit.
                  </p>
                  <p>
                    We may change or remove features over time. When we remove something people rely on,
                    we&apos;ll give notice.
                  </p>
                </>
              ),
            },
            {
              id: 'liability',
              title: 'Limits of liability',
              content: (
                <>
                  <p>
                    To the maximum extent permitted by law, MealEase is provided &ldquo;as is.&rdquo;
                    We&apos;re not liable for indirect damages — lost income, ruined dinner parties,
                    disappointed relatives, or similar.
                  </p>
                  <p>
                    Our total liability to you for any claim is limited to the amount you&apos;ve paid us
                    in the 12 months before the claim, or $100 if you&apos;re on the Free plan.
                  </p>
                  <p>
                    Some jurisdictions don&apos;t allow these limits. If that&apos;s you, the limits
                    apply to the extent the law allows.
                  </p>
                </>
              ),
            },
            {
              id: 'termination',
              title: 'Termination',
              content: (
                <>
                  <p>You can <Link href="/account-deletion" className="underline">request account deletion</Link>. Deleting your account does not cancel an Apple subscription. Manage renewals separately in Apple Account settings.</p>
                  <p>
                    We may suspend or terminate your account for violations of these terms. When we do,
                    we&apos;ll tell you why and give you a chance to export your data.
                  </p>
                </>
              ),
            },
            {
              id: 'changes',
              title: 'Changes to these terms',
              content: (
                <p>
                  We&apos;ll update these terms occasionally. For material changes, we&apos;ll email you
                  at least 30 days before they take effect. Continued use after the effective date means
                  you accept the new terms.
                </p>
              ),
            },
            {
              id: 'misc',
              title: 'Governing law and disputes',
              content: (
                <>
                  <p>
                    These terms are governed by the laws of the State of Texas, United States, without
                    regard to conflict-of-law principles. Disputes go to courts in Texas, unless we both
                    agree otherwise.
                  </p>
                  <p>
                    If any part of these terms is found unenforceable, the rest stays in effect. If we
                    don&apos;t enforce a term right away, it doesn&apos;t mean we&apos;ve waived it.
                  </p>
                </>
              ),
            },
            {
              id: 'contact-terms',
              title: 'Contact us',
              content: (
                <p>
                  Questions about these terms?{' '}
                  <a href="mailto:hello@mealeaseai.com" className="text-emerald-800 dark:text-emerald-200 underline">
                    hello@mealeaseai.com
                  </a>
                </p>
              ),
            },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}
