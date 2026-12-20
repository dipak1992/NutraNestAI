import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { LegalShell } from '@/components/legal/LegalShell'
import Link from 'next/link'

const UPDATED_AT = '2026-12-20'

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
                    <strong>Your data is yours.</strong> We collect what we need to give you meal
                    suggestions, budget tracking, and leftover reminders. Nothing more.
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
                    RevenueCat for iPhone subscriptions, OpenAI/Anthropic for AI features and PostHog for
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
                    <strong>Account info.</strong> Your email, first name, and (if you sign in with
                    Google) your profile photo. Password is never stored in plain text.
                  </p>
                  <p>
                    <strong>Household preferences.</strong> Size, dietary needs, dislikes, skill level,
                    budget. You provide this during onboarding and in Settings.
                  </p>
                  <p>
                    <strong>App activity.</strong> Meal plans you create, recipes you cook, leftovers you
                    save, scans you perform. This is how we give you personalized suggestions.
                  </p>
                  <p>
                    <strong>Camera photos.</strong> When you scan your fridge, a menu, or food, we
                    temporarily process the image through our AI partners. We do not store the raw images
                    after processing. We only store the extracted data (ingredients, menu items,
                    nutrition).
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
                    <strong>To give you the product.</strong> Your preferences, pantry, leftovers, and
                    budget feed directly into the suggestions and plans we generate. Without this data,
                    the app can&apos;t personalize anything.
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
                      <strong>OpenAI and Anthropic</strong> — process your scans and generate recipe
                      suggestions.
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
                    <strong>Correction.</strong> Update your profile, preferences, and household info
                    anytime in Settings.
                  </p>
                  <p>
                    <strong>Deletion.</strong> <Link className="underline" href="/account-deletion">Request account deletion</Link>. We may need to verify your identity. Some records may be retained for legal obligations.
                  </p>
                  <p>
                    <strong>Opt out of marketing.</strong> We rarely email, but every email has an
                    unsubscribe link. You can also toggle preferences in Settings → Notifications.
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
                  MealEase is not directed at children under 13. We don&apos;t knowingly collect data
                  from anyone under 13. If you&apos;re a parent and believe your child has signed up,
                  email us and we&apos;ll delete the account.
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
