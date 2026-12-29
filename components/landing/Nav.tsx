'use client'
import { StoreAction } from './StoreAction'
import Link from 'next/link'
import { Brand } from './Brand'
import { download } from '@/app/ios-link'
import { Menu } from 'lucide-react'

const links = [
  ['How it works', '/#how-it-works'],
  ['Family plates', '/#household'],
  ['Plans', '/#plans'],
  ['Blog', '/blog'],
]
export function Nav() {
  return (
    <nav
      aria-label="Main"
      data-download={download ? 'live' : undefined}
      className="site-nav relative z-20 border-b border-emerald-950/10 bg-[#faf9f3] text-[#123f33]"
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:inline-block focus:p-4">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-4 py-3 md:px-9">
        <Link href="/" className="inline-flex">
          <Brand />
        </Link>
        <div className="hidden items-center gap-4 text-sm font-semibold lg:flex xl:gap-6">
          {links.map(([label, href]) => (
            <a className="py-3 hover:underline" key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {download ? (
            <StoreAction placement="header" />
          ) : (
            <Link prefetch={false} className="nav-help" href="/contact">
              Support
            </Link>
          )}
          <details
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
            name="menu"
            className="group lg:hidden"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false
            }}
          >
            <summary
              className="flex min-h-11 w-11 justify-center cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden"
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
