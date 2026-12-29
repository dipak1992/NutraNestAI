import { StoreAction } from './StoreAction'
import { Brand } from './Brand'
import Link from 'next/link'
const groups = [
  {
    label: 'Explore',
    links: [
      ['How it works', '/#how-it-works'],
      ['Family plates', '/#household'],
      ['Weekly plan', '/#week'],
      ['Dinner budget', '/#savings'],
      ['Plans', '/#plans'],
      ['FAQ', '/#faq'],
    ],
  },
  {
    label: 'The kitchen',
    links: [
      ['Blog', '/blog'],
      ['Kitchen guides', '/blog#guides'],
      ['Our story', '/#story'],
      ['Contact support', '/contact'],
      ['Press icon (PNG)', '/press/mealease.png'],
    ],
  },
  {
    label: 'Privacy & terms',
    links: [
      ['Account deletion', '/account-deletion'],
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
      ['Privacy choices', '/cookie-policy'],
    ],
  },
]
export function Footer({ showAction = true }: { showAction?: boolean }) {
  return (
    <footer className="bg-emerald-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link className="inline-flex" href="/">
            <Brand />
          </Link>
          <p className="mt-4 max-w-xs leading-7 text-emerald-50">
            One dinner for your family, starting with the food you already have.
          </p>
          {showAction && (
            <div className="mt-4">
              <StoreAction placement="footer" />
            </div>
          )}
        </div>
        {groups.map((group) => (
          <nav key={group.label} aria-label={group.label}>
            <p className="pb-3 text-sm font-semibold text-[#ffd297]">{group.label}</p>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <a className="inline-block py-2 text-sm hover:underline" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-white/20 pt-5 text-sm text-emerald-50">
        © {new Date().getFullYear()} DDS Supply LLC · MealEase AI. iPhone is a trademark of Apple
        Inc. App Store is a service mark of Apple Inc.
      </p>
    </footer>
  )
}
