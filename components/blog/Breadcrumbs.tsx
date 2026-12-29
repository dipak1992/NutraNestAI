import Link from 'next/link'
import { buildBreadcrumbSchema } from '@/lib/schema'

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-x-3 text-sm font-semibold"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbSchema(trail)).replace(/</g, '\\u003c'),
        }}
      />
      {trail.slice(0, -1).map(({ name, path }, index) => (
        <span key={path}>
          <Link href={path} className="inline-block py-3 underline underline-offset-4">
            {name}
          </Link>
          {index < trail.length - 2 && (
            <span aria-hidden className="ml-3">
              /
            </span>
          )}
        </span>
      ))}
      <span className="sr-only" aria-current="page">
        {trail.at(-1)?.name}
      </span>
    </nav>
  )
}
