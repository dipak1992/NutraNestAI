import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { LegalShell } from '@/components/legal/LegalShell'

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description: 'Terms for using MealEase, including iPhone subscriptions, cancellation, refunds, food safety, estimates and account deletion.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <LegalShell
          title="Terms of Use"
          intro="DDS Supply LLC operates MealEase. These terms cover the iPhone app and informational website. Earlier agreements remain in effect for existing accounts until any required notice period ends."
          contactId="contact-terms"
          updatedAt="2026-12-28"
          sections={[
            {
              id: 'acceptance',
              title: 'Using MealEase',
              content: (
                <p>
                  By using MealEase, you agree to these terms. If you disagree, please stop using
                  the service. See our <Link href="/privacy">Privacy Policy</Link> for how we
                  handle your information.
                </p>
              ),
            },
            {
              id: 'your-account',
              title: 'Your account',
              content: (
                <>
                  <p>
                    You must be at least 13 years old to use MealEase. Adults manage children’s
                    meal profiles. If you use an internal test version, follow the testing instructions
                    and use fictional household information.
                  </p>
                  <p>
                    You can explore our website without signing in. Some iPhone features require
                    an account and an internet connection. Keep your sign-in details private and
                    contact us if you suspect unauthorized access. Each person signing in should
                    use their own account.
                  </p>
                </>
              ),
            },
            {
              id: 'what-you-can-do',
              title: 'Personal and family use',
              content: (
                <p>
                  Use MealEase to plan and cook meals for yourself and your household. You retain
                  your rights to the content you provide and grant us a limited license to process
                  it to deliver the service. Only share content and household details you have
                  permission to use. Keep private test invitations and test data confidential.
                </p>
              ),
            },
            {
              id: 'what-you-cant-do',
              title: 'Prohibited use',
              content: (
                <p>
                  Do not use MealEase to harass anyone, break the law or post illegal content.
                  Do not share account access, resell the service, abuse automated tools, interfere
                  with security or scrape, reverse engineer or copy the service to build a competitor
                  except as permitted by law.
                </p>
              ),
            },
            {
              id: 'plans-and-billing',
              title: 'Plans and billing',
              content: (
                <>
                  <p>
                    <strong>Free and Premium.</strong> See our <Link href="/#plans">iPhone plans</Link>.
                    No subscriptions are sold on this website. Internal TestFlight purchases use
                    Apple’s test environment.
                  </p>
                  <p>
                    <strong>App Store purchases.</strong> When offered, MealEase Premium is a monthly
                    or annual subscription. Review Apple’s price, period and any eligible trial before
                    confirming. Apple charges your account at confirmation or when a free trial ends.
                    Subscriptions renew automatically unless canceled. Apple may charge within the
                    24 hours before renewal.
                  </p>
                  <p>
                    <strong>Cancellation.</strong> To avoid renewal, cancel at least 24 hours before
                    the current trial or subscription period ends. Open iPhone Settings → your name
                    → Subscriptions → MealEase. See{' '}
                    <a href="https://support.apple.com/en-us/118428">Apple’s cancellation instructions</a>.
                  </p>
                  <p>
                    <strong>Refunds.</strong> You can{' '}
                    <a href="https://reportaproblem.apple.com/">request a refund from Apple</a>.
                    Apple determines eligibility. For help with a previous website purchase,{' '}
                    <Link href="/contact">contact MealEase support</Link>. Prior website terms still apply to previous purchases, including a full refund
                    within 14 days of the first paid charge and 30 days’ email notice of price increases.
                    Your rights under applicable law are unchanged.
                  </p>
                </>
              ),
            },
            {
              id: 'ai-and-accuracy',
              title: 'Food safety and estimates',
              content: (
                <>
                  <p>
                    Meal suggestions, AI results where enabled, receipt readings, nutrition values
                    and cost estimates may be inaccurate. Review them before relying on them.
                    MealEase does not provide medical, dietary or financial advice or guarantee savings.
                  </p>
                  <p>
                    Check ingredients, labels and possible{' '}
                    <a href="https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies">
                      allergen cross-contact
                    </a>. MealEase cannot verify that food is safe for someone with an allergy.
                    Freshness reminders and cooking timers cannot establish food safety. Follow{' '}
                    <a href="https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety">
                      food safety guidance
                    </a> for handling, storage, cooking and reheating.
                  </p>
                </>
              ),
            },
            {
              id: 'service-availability',
              title: 'Service availability',
              content: (
                <p>
                  Maintenance and outages may interrupt service. If a disruption lasts more than
                  24 hours and you have a paid plan, <Link href="/contact">email support</Link> for a
                  credit. Features may change over time. We will give notice when we remove features
                  people rely on.
                </p>
              ),
            },
            {
              id: 'liability',
              title: 'Limits of liability',
              content: (
                <>
                  <p>
                    To the extent permitted by law, MealEase is provided “as is.” We are not liable
                    for indirect damages or for cooking injuries or food poisoning.
                  </p>
                  <p>
                    Our total liability to you for any claim is limited to the amount you paid us in
                    the 12 months before the claim, or $100 if you are on the Free plan. These limits
                    apply only to the extent allowed by law.
                  </p>
                </>
              ),
            },
            {
              id: 'termination',
              title: 'Account closure',
              content: (
                <>
                  <p>
                    You can <Link href="/account-deletion">request account deletion</Link>.
                    Deleting your account does not cancel Apple billing. Manage renewals separately
                    through Apple.
                  </p>
                  <p>
                    We may suspend or terminate your account for violating these terms. When we
                    do, we will explain why and give you an opportunity to export your data.
                  </p>
                </>
              ),
            },
            {
              id: 'changes',
              title: 'Changes to these terms',
              content: (
                <p>
                  For material changes, we will email you at least 30 days before they take effect.
                  Continued use after the effective date means you accept the new terms.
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
                    agree otherwise or applicable law requires otherwise.
                  </p>
                  <p>
                    If a provision is unenforceable, the rest stays in effect. If we do not enforce a
                    term immediately, we retain the right to enforce it later.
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
