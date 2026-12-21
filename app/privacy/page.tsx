import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { LegalShell } from '@/components/legal/LegalShell'
import Link from 'next/link'

const UPDATED_AT = '2026-12-21'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'What we collect, how we use it, and your rights. In plain English.',
  path: '/privacy',
  keywords: ['MealEase privacy policy', 'family meal app privacy', 'MealEase data policy'],
})

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <LegalShell
          title="Privacy Policy"
          intro="What we collect, how we use it, and your rights. In plain English."
          updatedAt={UPDATED_AT}
          sections={[
            {
              id: 'the-short-version',
              title: 'The short version',
              content: (
                <>
                  <p>
                    <strong>Who we are.</strong> DDS Supply LLC operates MealEase. This policy covers the iPhone app and the MealEase website.
                  </p>
                  <p>
                    <strong>We never sell your data.</strong> Not your grocery habits, not your dietary
                    preferences, not your kitchen photos — to anyone, ever.
                  </p>
                  <p>
                    <strong>You can request a copy or deletion of your data.</strong> See your rights below.
                  </p>
                  <p>
                    <strong>We use standard tools</strong> — Supabase for auth/database, Apple and
                    RevenueCat for iPhone subscriptions, OpenAI and Anthropic for optional AI features and PostHog for
                    optional website analytics.
                  </p>
                </>
              ),
            },
            {
              id: 'what-we-collect',
              title: 'What we collect',
              content: (
                <>
                  <p>
                    <strong>Account.</strong> We use your account ID, email and any name or profile information supplied through your sign-in method. Apple or Google may provide an identifier to connect you to your account.
                  </p>
                  <p>
                    <strong>Household information.</strong> We use household size, dietary restrictions, preferences, budget and pantry quantities to suggest meals. Members of a shared household may see shared items, including pantry entries and meal plans. Only share information you have permission to provide.
                  </p>
                  <p>
                    <strong>App activity.</strong> Meal plans you create, recipes you cook, leftovers you
                    save, scans you perform. This is how we give you personalized suggestions.
                  </p>
                  <p>
                    <strong>Photos and receipts.</strong> Taking a photo and sending it for analysis are separate steps. When you choose to analyze a food photo with OpenAI, MealEase sends a compressed copy for ingredient suggestions. The on-device receipt reader extracts text on your iPhone. Items and amounts you confirm may sync with your household. Cover faces, payment information and other private details before scanning.
                  </p>
                  <p>
                    <strong>Support.</strong> When you use our contact form, we collect your name,
                    email, topic, message, IP address, browser information and account ID if signed in.
                    We use these to handle requests, send confirmations and help prevent abuse.
                  </p>
                  <p>
                    <strong>Payment info.</strong> Apple handles App Store payments. MealEase and
                    RevenueCat use purchase identifiers and subscription status to manage Premium access.
                    We do not collect your card number on this website.
                  </p>
                  <p>
                    <strong>Website analytics.</strong> If you opt in, we use PostHog to measure public
                    page views, demo and video interactions, plan interest and App Store clicks. App
                    Store URLs may include a campaign label for Apple download reports.{' '}
                    <Link className="underline" href="/cookie-policy">
                      Manage website privacy choices
                    </Link>
                    .
                  </p>
                </>
              ),
            },
            {
              id: 'how-we-use-it',
              title: 'How we use it',
              content: (
                <>
                  <p>
                    <strong>Meal planning.</strong> We use your preferences, pantry, leftovers and budget to personalize suggestions and plans.
                  </p>
                  <p>
                    <strong>To improve the product.</strong> Aggregated, anonymized usage helps us see
                    which features matter. We never use individual data for research without explicit
                    consent.
                  </p>
                  <p>
                    <strong>To communicate with you.</strong> Account emails (password reset, receipts),
                    product updates if you opt in, and responses when you contact us.
                  </p>
                  <p>
                    <strong>To keep the service secure.</strong> Detect fraud, abuse, and security
                    issues.
                  </p>
                  <p>That&apos;s it. We don&apos;t sell to data brokers.</p>
                </>
              ),
            },
            {
              id: 'ai-and-third-parties',
              title: 'AI and third-party services',
              content: (
                <>
                  <p>
                    To make MealEase work, we rely on a few trusted providers. Each handles a specific
                    piece:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>Supabase</strong> — hosts your account, profile, and app data.
                    </li>
                    <li>
                      <strong>Optional AI features.</strong> The iPhone food-photo analysis described above uses OpenAI. Where website image analysis is available, it may send your image to Anthropic or to OpenAI as a fallback. An optional meal swap can send ingredient choices and meal preferences to the provider identified in the app. You can enter ingredients manually instead. Declining another analysis does not erase information you previously saved.
                    </li>
                    <li>
                      <strong>Apple and RevenueCat</strong> — iPhone purchases and subscription access.
                      Stripe may retain records of prior website transactions.
                    </li>
                    <li>
                      <strong>PostHog</strong> — optional website analytics.
                    </li>
                    <li>
                      <strong>Resend</strong> — transactional email.
                    </li>
                    <li>
                      <strong>Vercel</strong> — hosts the web app.
                    </li>
                  </ul>
                  <p>
                    Each provider has its own privacy policy. We only share the minimum necessary data
                    with each one.
                  </p>
                </>
              ),
            },
            {
              id: 'your-rights',
              title: 'Your rights',
              content: (
                <>
                  <p>
                    <strong>Access.</strong> Contact hello@mealeaseai.com to request a copy of your information.
                  </p>
                  <p>
                    <strong>Correction.</strong> Edit your information in the app or contact us to request a correction.
                  </p>
                  <p>
                    <strong>Image retention.</strong> MealEase uses temporary working copies during photo analysis. Removing a temporary copy does not delete an original in your Photos library. OpenAI may retain submitted content in abuse monitoring logs for up to 30 days by default. See <a href="https://developers.openai.com/api/docs/guides/your-data" className="underline">OpenAI’s API data controls</a>.
                  </p>
                  <p>
                    <strong>Usage records.</strong> To enforce limits, detect repeated requests and track processing costs, we may record timestamps, feature use, hashed account and household identifiers, and a fingerprint of the request.
                  </p>
                  <p>
                    <strong>Retention and deletion.</strong> We keep account and saved kitchen data while your account is active. After we verify a <Link className="underline" href="/account-deletion">request for account deletion</Link>, we remove personal data associated with your account except records we must retain by law. Shared household records may remain available to other members. We retain support correspondence as needed to resolve requests and address disputes. We retain billing records for subscription administration and applicable legal obligations. Contact us for help with information in shared records.
                  </p>
                  <p>
                    <strong>Consent and choices.</strong> Use the unsubscribe link in marketing messages or email hello@mealeaseai.com to withdraw consent for optional processing. You can also <Link href="/cookie-policy" className="underline">turn off website analytics</Link>. Revoking camera permission stops new camera captures but does not erase saved ingredients.
                  </p>
                  <p>
                    <strong>Under GDPR/CCPA?</strong> You have additional rights including data
                    portability, objection to processing, and filing a complaint with a supervisory
                    authority. Email us to exercise any of these.
                  </p>
                </>
              ),
            },
            {
              id: 'children',
              title: 'Children',
              content: (
                <p>
                  MealEase accounts are for people aged 13 and older. Adults managing family meals should avoid entering children’s full names or identifying photos. If you believe a child under 13 has opened an account, contact hello@mealeaseai.com so we can investigate and remove the account.
                </p>
              ),
            },
            {
              id: 'security',
              title: 'Security',
              content: (
                <>
                  <p>
                    We use standard industry practices: encryption in transit (HTTPS everywhere),
                    encryption at rest in our database, and access controls for the small team that can
                    view account data.
                  </p>
                  <p>
                    No system is 100% secure. If you suspect unauthorized access to your account, email{' '}
                    <a href="mailto:hello@mealeaseai.com" className="text-emerald-800 dark:text-emerald-200 underline">
                      hello@mealeaseai.com
                    </a>{' '}
                    immediately.
                  </p>
                </>
              ),
            },
            {
              id: 'changes',
              title: 'Changes to this policy',
              content: (
                <p>
                  If we materially change how we handle your data, we&apos;ll email you before the change
                  takes effect. Minor updates (fixing typos, clarifying language) will be reflected here
                  with an updated &ldquo;last updated&rdquo; date.
                </p>
              ),
            },
            {
              id: 'contact',
              title: 'Contact us',
              content: (
                <>
                  <p>
                    Questions, concerns, or requests:{' '}
                    <a href="mailto:hello@mealeaseai.com" className="text-emerald-800 dark:text-emerald-200 underline">
                      hello@mealeaseai.com
                    </a>
                  </p>
                  <p>
                    Or{' '}
                    <Link href="/contact" className="text-emerald-800 dark:text-emerald-200 underline">
                      use the contact form
                    </Link>
                    . Dipak and Suprabha read every message.
                  </p>
                </>
              ),
            },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}
