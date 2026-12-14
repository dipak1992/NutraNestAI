'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { destinations, selectedDestination } from './destinations'
import { cn } from '@/lib/utils'

export function MobileTabBar() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200/60 bg-white dark:bg-neutral-950 pb-[env(safe-area-inset-bottom)] lg:hidden"
      aria-label="Main app navigation"
    >
      <div className="mx-auto grid max-w-xl grid-cols-5">
        {destinations.map(({ href, label, icon: Icon }) => {
          const active = selectedDestination(href,pathname)
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 py-2 text-xs font-medium transition-colors duration-200 active:scale-[0.95] focus-visible:outline-none focus-ring',
                active
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-600'
              )}
            >
              <Icon
                className={cn(
                  'h-[22px] w-[22px] transition-all duration-200',
                  label === 'Scan' && 'rounded-lg bg-emerald-800 text-white p-1 size-7',
                  active && 'stroke-[2.5]'
                )}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
