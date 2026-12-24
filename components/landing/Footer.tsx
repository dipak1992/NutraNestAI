import { Brand } from './Brand'
import Link from 'next/link'
const groups = [
  {
    label: 'Explore',
    links: [
      ['How it works', '/#how-it-works'],
      ['Family plates', '/#household'],
      ['Weekly plan preview', '/#week'],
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
      ['Support', '/contact'],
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
export function Footer() {
  return (
    <footer className="bg-emerald-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link className="font-serif text-3xl" href="/">
            <Brand/>
          </Link>
          <p className="mt-4 max-w-xs leading-7 text-emerald-50">
            One dinner for your family, starting with the food you already have.
          </p>
        </div>
        {groups.map((group) => (
          <nav key={group.label} aria-label={group.label}>
            <p className="pb-3 text-sm font-semibold text-lime-200">{group.label}</p>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <Link className="inline-block py-2 text-sm hover:underline" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  )
}
