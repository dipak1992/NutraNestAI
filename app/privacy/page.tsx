import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { LegalShell } from '@/components/legal/LegalShell'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How MealEase handles household data, food photos, receipts, subscriptions and optional website analytics. Learn how to access or delete your information.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <LegalShell
          title="Privacy Policy"
          intro="How DDS Supply LLC handles information when you use MealEase on iPhone, visit our website or contact support."
          contactId="contact"
          updatedAt="2026-12-28"
          sections={[
            {
              id: 'the-short-version',
              title: 'Your choices',
              content: (
                <>
                  <p>
                    Explore our website without an account. The dinner examples and savings calculator
                    run in your browser. The iPhone app can use a connected account to save your kitchen,
                    preferences and meal history.
                  </p>
                  <p>
                    You can <Link href="/cookie-policy">manage website analytics</Link>,{' '}
                    <Link href="/account-deletion">request account deletion</Link> or{' '}
                    <a href="mailto:hello@mealeaseai.com?subject=MealEase%20privacy%20question">email us about your data</a>.
                  </p>
                </>
              ),
            },
            {
              id: 'what-we-collect',
              title: 'Accounts and households',
              content: (
                <>
                  <p>
                    <strong>Sign-in.</strong> We use your account identifier, email address and name
                    when provided to identify you, protect access and sync data. Supabase provides
                    authentication and data storage. Apple and Google process sign-in if you choose
                    their options where available. Email sign-in can send a link to your inbox.
                  </p>
                  <p>
                    <strong>Meal suggestions.</strong> Connected searches, including guest searches,
                    send ingredients, household size, dietary restrictions and meal settings to our service
                    to match dinners. Render hosts the current connected service. Feature use and timing
                    can help enforce limits and diagnose errors.
                  </p>
                  <p>
                    <strong>Shared kitchens.</strong> Names, portions, preferences, allergies and other
                    health-related information you enter can affect suggestions. Your household can also
                    save kitchen stock, shopping lists, budgets, purchases, plans, cooked meals, leftovers
                    and feedback. People with access to a shared kitchen may see or change shared records.
                    Only include information you have permission to share.
                  </p>
                </>
              ),
            },
            {
              id: 'ai-and-third-parties',
              title: 'Photos, receipts and AI',
              content: (
                <>
                  <p>
                    MealEase reads supported receipt images and documents on your iPhone.
                    You can also paste order details or type purchases. Review the results before saving.
                    Confirmed items, quantities, prices, date, totals and a transaction identifier can
                    sync with your household. Keep faces, payment details and unrelated information
                    out of images and text.
                  </p>
                  <p>
                    The app may create temporary image files. Interrupted processing can leave cached
                    copies. Removing a copy does not remove your original in Photos or Files. You can
                    change camera and photo permissions in iPhone Settings. Saved entries remain until
                    you remove them.
                  </p>
                  <p>
                    External AI food recognition and AI meal swaps are disabled in the iPhone version
                    covered by this policy. Food photos can serve as a reference for manual entry. The website demos
                    do not send your choices to an AI service.
                  </p>
                </>
              ),
            },
            {
              id: 'how-we-use-it',
              title: 'Purchases and support',
              content: (
                <>
                  <p>
                    Apple handles App Store billing. When membership services are enabled, RevenueCat
                    may process an account identifier, purchase history, subscription status and
                    approximate country derived from your IP address to verify access and measure
                    subscription activity. Our website does not collect card details.
                  </p>
                  <p>
                    If you email support, we use your address, message and any attachments to help
                    with your request. Leave out sign-in codes, private health details and payment
                    information. Our email providers process correspondence for delivery and storage.
                  </p>
                </>
              ),
            },
            {
              id: 'security',
              title: 'Website and network data',
              content: (
                <>
                  <p>
                    Vercel hosts our website. Services handling web and app requests receive network
                    information such as IP addresses and may log requests, device details and errors
                    for security, reliability and troubleshooting.
                  </p>
                  <p>
                    With your permission, we use PostHog to count visits and actions such as playing
                    the tour, exploring examples and following links. We exclude your ingredients and
                    calculator values from these events. You can{' '}
                    <Link href="/cookie-policy">turn off analytics</Link> at any time. This choice
                    applies to this browser. App Store links may include a campaign label so Apple
                    can report which placement led to a download.
                  </p>
                </>
              ),
            },
            {
              id: 'earlier-services',
              title: 'Earlier website services',
              content: (
                <p>
                  Earlier web tools could send photos, chat messages and meal requests, including
                  household details and dietary or health information, to OpenAI or Anthropic.
                  Prior services also used Supabase for accounts, Stripe for payments and Resend
                  for email. Grocery handoffs could send shopping lists and store details to
                  Instacart. Retiring these tools does not erase previous submissions. Contact us
                  if you need help with older records or a past purchase.
                </p>
              ),
            },
            {
              id: 'retention',
              title: 'Retention and deletion',
              content: (
                <>
                  <p>
                    We keep account and kitchen records to provide saved features while your account
                    is active. <Link href="/account-deletion">Deleting your account</Link> removes
                    your access and initiates removal of associated personal data. A shared household
                    owner may retain shared records. Guest entries, downloads and local copies can
                    remain on your device.
                  </p>
                  <p>
                    Removal from backups and provider systems may take longer. We may need identifiers
                    and deletion records to verify completion, as well as billing, support and security
                    records for disputes, fraud prevention or legal obligations. Providers may maintain
                    separate records under their own retention policies. Deletion does not cancel
                    Apple billing.
                  </p>
                </>
              ),
            },
            {
              id: 'children',
              title: 'Children’s profiles',
              content: (
                <p>
                  MealEase is for household meal planning. Adults manage children’s plates.
                  The service is not directed at children under 13. Use a nickname and include only
                  what you need to plan meals. Contact us if a child opened an account or you need
                  help removing a child’s information.
                </p>
              ),
            },
            {
              id: 'your-rights',
              title: 'Your rights',
              content: (
                <p>
                  To request a copy, correction or deletion of your information, withdraw consent for
                  optional processing or report unauthorized access, email{' '}
                  <a href="mailto:hello@mealeaseai.com?subject=MealEase%20privacy%20question">hello@mealeaseai.com</a>.
                  We may need to verify ownership. Depending on where you live, you may also have
                  rights to portability, to object or restrict processing, or to complain to your
                  local privacy authority.
                </p>
              ),
            },
            {
              id: 'changes',
              title: 'Changes to this policy',
              content: (
                <p>
                  We post changes here with a revised date. For material changes to our data practices,
                  we will email affected account holders before the changes take effect. Earlier privacy commitments continue to apply to previously collected information.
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
