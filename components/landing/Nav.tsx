'use client'
import { hasReviews } from '@/app/family-proof'
import Link from 'next/link'
import { Brand } from './Brand'
import { download, storeLink } from '@/app/ios-link'
import { ArrowUpRight, Menu } from 'lucide-react'

const links = [
  ['How it works', '/#how-it-works'],
  ['Weekly plan', '/#week'],
  hasReviews ? ['Reviews', '/#reviews'] : ['Our story', '/#story'],
  ['Plans', '/#plans'],
  ['FAQ', '/#faq'],
  ['Blog', '/blog'],
]
export function Nav() {
  return (
    <nav
      aria-label="Main"
      data-download={download ? 'live' : undefined}
      className="relative z-20 border-b border-emerald-950/10 bg-[#faf9f3] text-[#123f33]"
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:inline-block focus:p-4">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-4 py-4 md:px-9">
        <Link href="/" className="inline-flex">
          <Brand />
        </Link>
        <div className="hidden items-center gap-4 text-sm font-semibold lg:flex xl:gap-6">
          {links.map(([label, href]) => (
            <Link className="py-3 hover:underline" key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={storeLink('hero') || '/#household'}
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#114f3c] px-3 text-xs font-semibold text-white hover:bg-emerald-900 sm:px-5 sm:text-sm"
          >
            {download ? 'Get the app' : 'See plates'} <ArrowUpRight size={16} />
          </Link>
          <details
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
            name="menu"
            className="group lg:hidden"
          >
            <summary
              className="flex min-h-11 cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden"
              aria-label="Navigation menu"
            >
              <Menu />
            </summary>
            <div className="absolute inset-x-0 top-full grid gap-1 border-t bg-[#faf9f3] px-6 py-3 shadow-xl">
              {links.map(([label, href]) => (
                <a
                  key={href}
                  onClick={(event) => {
                    event.currentTarget.closest('details')?.removeAttribute('open')
                  }}
                  className="py-3 font-semibold"
                  href={href}
                >
                  {label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </nav>
  )
}
