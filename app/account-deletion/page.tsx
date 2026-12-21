import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Delete your MealEase account',
  path: '/account-deletion',
  description: 'How to request deletion of your MealEase account and manage Apple subscriptions.',
})

export default function AccountDeletion() {
  return <>
    <Nav />
    <main id="main-content" className="mx-auto max-w-2xl space-y-6 px-6 py-20 text-lg leading-relaxed">
      <h1 className="text-4xl font-semibold">Delete your MealEase account</h1>
      <p>In iPhone Build 4, in-app deletion is limited to enrolled test accounts. Sign in within five minutes of the request, then choose Profile → Account → Delete account → Confirm deletion request. For a shared household, linked sign-in or unavailable option, contact support. A request is not proof of completion.</p>
      <p>Guest food can remain on your device. Other members may keep shared records. A hashed recovery record expires after 30 days and is removed during a subsequent cleanup run. If you used Sign in with Apple, contact us to confirm authorization removal. Disconnecting Apple alone does not delete your MealEase account. Removing Apple authorization may also sign you out of apps or websites that share the authorization. We check provider deletion separately.</p>
      <p>To request deletion for any account, email hello@mealeaseai.com from your account email address with the subject “Delete my MealEase account”. If your sign-in provider supplied no email, or you cannot access that inbox or relay address, contact us from another reachable address. We will verify ownership securely before deletion. Never send passwords or sign-in codes.</p>
      <a className="inline-block rounded-full bg-[#10392e] px-6 py-3 text-white" href="mailto:hello@mealeaseai.com?subject=Delete%20my%20MealEase%20account">Email a deletion request</a>
      <p>Opening the email link does not delete anything. Send the request and wait for confirmation. We may ask you to verify your identity before removing your account and associated personal data. Deletion is permanent. You will lose access to your saved meals and household. If you manage a shared household, ask about transferring ownership before deletion. Transfer is not guaranteed. Some records may need to be kept for legal obligations.</p>
      <h2 className="text-2xl font-semibold">Manage your subscription separately</h2>
      <p>Deleting the app or requesting account deletion does not cancel Apple billing. A new MealEase account cannot restore the previous account’s purchase in Build 4. On your iPhone, open Settings, tap your name, then Subscriptions. Select MealEase to manage or cancel your plan. You can also <a className="underline" href="https://apps.apple.com/account/subscriptions">manage subscriptions with Apple</a>.</p>
      <p><Link className="underline" href="/privacy">Privacy policy</Link> · <Link className="underline" href="/contact">Contact support</Link></p>
    </main>
    <Footer />
  </>
}
