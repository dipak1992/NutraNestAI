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
                    <strong>We do not sell your personal data.</strong> This includes grocery habits, dietary preferences and photos.
                  </p>
                  <p>
                    <strong>You can request a copy or deletion of your data.</strong> See your rights below.
                  </p>
                  <p>
                    <strong>Current iPhone test version.</strong> Build 4 uses Supabase and Render for accounts and meal planning, and Apple and RevenueCat for subscription testing. AI food-photo analysis and AI meal swaps are disabled. The public website offers optional analytics. Its dinner demo does not need third-party AI.</p>
                </>
              ),
            },
            {
              id: 'what-we-collect',
              title: 'What we collect',
              content: (
                <>
                  <p>
                    <strong>Account.</strong> We use your account ID, email address if provided (including an Apple relay address) and any name or profile information supplied through your sign-in method. Apple or Google may provide an identifier to connect you to your account.
                  </p>
                  <p>
                    <strong>Household information.</strong> We use household size, allergies, dietary restrictions, nutrition goals, food preferences, child or adult settings, budget and pantry quantities to suggest meals. Where sharing is enabled, members may see shared pantry entries and meal plans. Build 4 restricts access to the kitchen owner. Only share information you have permission to provide.
                  </p>
                  <p>
                    <strong>App activity.</strong> Saved plans, cooking history, leftovers, shopping lists and feedback help personalize meals. Even in guest mode, requesting dinner suggestions sends pantry items, dietary restrictions, household size and meal settings to our server. Guest food saved locally can remain on the device after account deletion.</p>
                  <p>
                    <strong>Photos and receipts.</strong> Build 4 reads receipt text on your iPhone. It does not upload the receipt photo or raw recognized text. When you confirm a receipt, its identifier, date, total, item names, quantities, units and costs can sync with your household. Keep faces, payment information and other private details out of photos.</p>
                  <p>
                    <strong>Support.</strong> When you use our contact form, we collect your name,
                    email, topic, message, IP address, browser information and account ID if signed in.
                    We use these to handle requests, send confirmations and help prevent abuse.
                  </p>
                  <p>
                    <strong>Payment info.</strong> Apple handles App Store payments. We send your MealEase account identifier to RevenueCat to manage access. For subscription access and analytics, RevenueCat may process your account identifier, purchase history, transaction identifiers, Apple purchase receipts, subscription status, app and device details, IP address and country inferred from it. These purchase records are separate from grocery receipts. We do not collect your card number on this website.</p>
                  <p>
                    <strong>Website analytics.</strong> If you opt in, we use PostHog to measure public
                    page views, demo and video interactions, plan interest and App Store clicks. Events include the page path, button placement when relevant and a temporary identifier. App Store URLs may include a campaign label for Apple download reports.{' '}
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
                    <strong>To improve the product.</strong> We use counts of optional website interactions to understand which pages and features people use. We require explicit consent for research using individual data.</p>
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
                      <strong>Supabase</strong> — hosts account, profile and saved kitchen data. Apple and Google handle sign-in if you select them. On iPhone, Builds 4 and 5 may contact Google to check internet connectivity even without Google sign-in. This can expose your IP address to Google.
                    </li>
                    <li>
                      <strong>Render</strong> processes mobile requests, including meal suggestions and household updates. Services handling requests receive network information such as your IP address and may record technical or security events.
                    </li>
                    <li>
                      <strong>Optional AI features.</strong> Build 4 sends neither photos nor meal settings to an AI provider. If enabled in a future version, food analysis would send a compressed image to OpenAI and an AI meal swap would send ingredient choices and meal settings to the provider named before confirmation. You can enter ingredients manually. The public website dinner demo does not require an image. Website AI processing is disabled in this version. Earlier website tools could send images to OpenAI directly or to Anthropic with OpenAI as a fallback. AI planning could share pantry contents, names, ages, food preferences, allergies and medical conditions with these providers. The chat tool could send messages and household context to OpenAI. Disabling these tools does not erase earlier submissions.
                    </li>
                    <li>
                      <strong>Apple and RevenueCat</strong> — iPhone purchases and subscription access.
                      Stripe may retain records of prior website transactions.
                    </li>
                    <li>
                      <strong>PostHog</strong> — optional website analytics.
                    </li>
                    <li>
                      <strong>Resend</strong> — account, support and reminder emails, including reactivation messages.
                    </li>
                    <li>
                      <strong>Vercel</strong> hosts the website. When configured, Sentry can record browser errors, server errors and server performance traces. Browser session replay is disabled. When configured, Upstash processes rate-limit identifiers such as IP addresses to prevent abuse.
                    </li>
                    <li>
                      Where you choose a website grocery cart, Instacart can receive ingredients, quantities, postal code and store preferences. Browser reminders use a saved push subscription and a browser push service. You can disable these notifications in your browser settings.
                    </li>
                  </ul>
                  <p>
                    Providers apply their own data handling and retention rules to the services they provide.</p>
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
                    <strong>Image retention.</strong> The iPhone app tries to delete temporary cached copies when you replace a photo, finish processing or leave the screen. Interrupted or unsuccessful attempts can leave copies in the cache. There is no guaranteed cleanup time. Removing a temporary copy does not delete an original in your Photos library. For images sent to OpenAI through enabled services, OpenAI may retain submitted content in abuse monitoring logs for up to 30 days by default, with exceptions. This period does not cover other providers. See <a href="https://developers.openai.com/api/docs/guides/your-data" className="underline">OpenAI’s API data controls</a>.
                  </p>
                  <p>
                    <strong>Usage records.</strong> We use feature counts and timestamps for usage limits. Where AI processing is enabled, cost and duplicate-request records may also include hashed account and household identifiers and a request fingerprint. These hashes are not necessarily anonymous.
                  </p>
                  <p>
                    <strong>Retention and deletion.</strong> We keep account and saved kitchen data while the account is active. In Build 4, in-app deletion is restricted to enrolled test accounts. Anyone can <Link className="underline" href="/account-deletion">request deletion by email</Link>. We verify ownership before removing account data. A shared household or linked sign-in can require review. We cannot guarantee an ownership transfer. We check provider deletion separately. Other members may retain shared records. A hashed recovery record expires after 30 days. Removal requires a cleanup run. We may need the account identifier until providers finish processing a deletion request. Deletion does not cancel Apple billing. Billing and support records may be needed for subscription administration, disputes or legal obligations.</p>
                  <p>
                    <strong>Consent and choices.</strong> Use the unsubscribe link in marketing messages or email hello@mealeaseai.com to withdraw consent for optional processing. You can also <Link href="/cookie-policy" className="underline">turn off website analytics</Link>. Revoking camera permission stops new camera captures but does not erase saved ingredients.
                  </p>
                  <p>
                    <strong>Under GDPR/CCPA?</strong> Depending on where you live, you may have additional rights to data portability, to object to processing or to file a complaint with a supervisory authority. Email us to exercise any of these.
                  </p>
                </>
              ),
            },
            {
              id: 'children',
              title: 'Children',
              content: (
                <p>
                  Build 4 is restricted to adult testers using fictional kitchen and household information. The minimum age for a general MealEase account is 13. Adults managing family meals should avoid entering children’s full names or identifying photos. If you believe a child under 13 has opened an account, contact hello@mealeaseai.com so we can investigate and remove the account.
                </p>
              ),
            },
            {
              id: 'security',
              title: 'Security',
              content: (
                <>
                  <p>
                    The iPhone test app uses HTTPS to communicate with our services. We use access controls to restrict household data and the iPhone Keychain to protect sign-in sessions.</p>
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
                    . Please do not send passwords, sign-in codes or payment details.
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
