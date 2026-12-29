import Link from 'next/link'

export function ContactInfo() {
  return (
    <>
      <section className="space-y-3 rounded-2xl bg-[#edf3e7] p-5 sm:p-7">
        <h2 className="font-serif text-2xl font-semibold">Email MealEase support</h2>
        <a className="inline-flex min-h-11 items-center break-all font-semibold underline underline-offset-4" href="mailto:hello@mealeaseai.com?subject=MealEase%20support%20question">
          hello@mealeaseai.com
        </a>
        <p>
          Tell us what happened, your device and the app version if you know it. Leave out
          passwords, sign-in codes, receipts, payment details and private health information.
        </p>
      </section>
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold">Quick answers</h2>
        <div className="mt-4 divide-y divide-[#123f33]/20 [&_a]:underline [&_a]:underline-offset-4 [&_p]:pb-4 [&_summary]:cursor-pointer [&_summary]:py-4 [&_summary]:font-semibold">
          <details>
            <summary>I can’t sign in</summary>
            <p>
              Use your original sign-in method in the app. For an email link, check your spam
              folder and open the latest message on your iPhone. If you lost access to your inbox
              or used an Apple relay address, contact us from an email address you can reach.
            </p>
          </details>
          <details>
            <summary>I need help restoring Premium</summary>
            <p>
              Use the original Apple and MealEase accounts. Where available, open Profile →
              Membership and choose Restore purchases. If access is still missing, contact
              support before buying again.
            </p>
          </details>
          <details>
            <summary>I want to cancel or request a refund</summary>
            <p>
              For an App Store subscription, open iPhone Settings → your name → Subscriptions →
              MealEase. Follow <a href="https://support.apple.com/en-us/118428">Apple’s cancellation instructions</a> or{' '}
              <a href="https://reportaproblem.apple.com/">request a refund from Apple</a>.
              Refund eligibility varies. Email us for help with a previous website purchase.
            </p>
          </details>
        </div>
        <div className="mt-5 flex flex-col items-start font-semibold underline underline-offset-4 [&_a]:py-2">
          <Link href="/account-deletion">Request account deletion</Link>
          <Link href="/privacy">How we handle your data</Link>
          <Link href="/#faq">Frequently asked questions</Link>
        </div>
      </section>
    </>
  )
}
