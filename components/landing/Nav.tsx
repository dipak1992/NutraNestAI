import Link from 'next/link'
import { MealEaseLogo } from '@/components/ui/MealEaseLogo'

export function Nav() {
  return (
    <nav aria-label="Main" className="bg-[#faf8ef] text-emerald-950">
      <div className="mx-auto flex flex-wrap max-w-6xl items-center justify-between gap-4 px-3 py-4 sm:px-5 sm:py-5">
        <Link href="/">
          <MealEaseLogo size="md" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-6 text-sm font-semibold">
          <Link className="hidden md:block" href="/#plans">Plans</Link>
          <Link className="py-3" href="/blog">Blog</Link>
          <Link className="hidden sm:block" href="/#how-it-works">
            Try the demo
          </Link>
          <Link className="hidden sm:block" href="/#ideas">
            Dinner ideas
          </Link>
          <Link className="rounded-full border border-emerald-900 px-3 py-2" href="/#watch">
            Tour
          </Link>
        </div>
      </div>
    </nav>
  )
}
