import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-emerald-950 px-5 py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-5 text-sm">
        <Link className="mr-auto font-bold" href="/">MealEase</Link>
        <Link href="/#plans">Plans</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/contact">Support</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/cookie-policy">Privacy choices</Link>
      </div>
    </footer>
  )
}
