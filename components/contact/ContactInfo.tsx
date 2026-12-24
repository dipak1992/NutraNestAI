import Link from 'next/link'
export function ContactInfo() {
  return (
    <aside className="space-y-5 rounded-3xl bg-[#e8efdf] p-7 leading-7 text-emerald-950">
      <h2 className="font-serif text-3xl">Email MealEase support</h2>
      <a className="inline-block break-all font-semibold underline" href="mailto:hello@mealeaseai.com">
        hello@mealeaseai.com
      </a>
      <p>
        For technical help, tell us which device you used and what happened. Please leave out passwords,
        payment details and private health information.
      </p>
      <div className="flex flex-col items-start gap-4 underline underline-offset-4">
        <Link href="/#faq">Frequently asked questions</Link>
        <Link href="/#story">Why Dipak and Suprabha built MealEase</Link>
        <Link href="/account-deletion">Request account deletion</Link>
        <Link href="/privacy">How we handle your data</Link>
      </div>
    </aside>
  )
}
