import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Delete your MealEase account',
  path: '/account-deletion',
  description: 'Find account deletion options, get help if you cannot sign in, and manage your Apple subscription separately.',
})

export default function AccountDeletion() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-3xl space-y-8 px-5 py-12 leading-7 text-[#123f33] sm:px-8 sm:py-20">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Delete your MealEase account
        </h1>
        <p>
          Deletion is permanent. You will lose access to saved meals and your household.
          Save anything you need first. Deleting your account or removing the app does not cancel Apple billing.
        </p>
        <section className="space-y-3 rounded-2xl bg-[#edf3e7] p-5 sm:p-7">
          <h2 className="font-serif text-2xl font-semibold">Check your subscription first</h2>
          <p>
            To stop renewal on iPhone, open Settings → your name → Subscriptions → MealEase
            and select Cancel Subscription. A new MealEase account cannot restore the original
            account’s purchase. You can request deletion even if your subscription is active.
          </p>
          <a className="inline-flex min-h-11 items-center font-semibold underline" href="https://support.apple.com/en-us/118428">
            Apple’s cancellation instructions
          </a>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold">On your iPhone</h2>
          <p>
            In-app deletion is limited during testing. If your version offers it, open
            Profile → Account → Delete account. If asked, sign in again and confirm within five minutes.
            Review the shared kitchen and subscription notices. Follow the prompts to confirm
            permanent deletion, including typing <strong>DELETE</strong> if requested.
          </p>
          <p>
            If you used Sign in with Apple, confirm with the same Apple Account when prompted.
            Disconnecting Apple alone does not delete your MealEase account. If you see no completion
            message, reopen MealEase online and contact us if you still need help.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold">Request deletion by email</h2>
          <p>
            If you cannot sign in, the option is unavailable, or you have a previous website account,
            email <strong className="break-words">hello@mealeaseai.com</strong> with the subject
            “Delete my MealEase account”. Use your account email if possible. If you cannot access it
            or your sign-in provider gave us no email, use another address where we can reach you.
          </p>
          <a className="inline-block rounded-full bg-[#10392e] px-5 py-3 font-semibold text-white" href="mailto:hello@mealeaseai.com?subject=Delete%20my%20MealEase%20account">
            Email a deletion request
          </a>
          <p>
            Opening the email link does not delete anything. Send the request and wait for confirmation.
            We may need to verify ownership. Never send passwords, sign-in codes or payment details.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold">What happens to your data?</h2>
          <p>
            Deletion covers your account and associated personal data. The shared household owner
            can keep shared kitchen records. If you own a shared kitchen, contact us for a review
            before deletion. Guest entries and files on your device can remain.
          </p>
          <p>
            Provider cleanup can continue after account removal. We may keep limited verification,
            billing or security records for follow-up, disputes and legal obligations.
          </p>
          <p>
            <Link className="underline" href="/privacy#retention">Read our retention policy</Link>
            {' · '}<Link className="underline" href="/contact">Contact support</Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
