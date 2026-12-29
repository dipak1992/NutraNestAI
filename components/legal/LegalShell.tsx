import Link from 'next/link'
import type { ReactNode } from 'react'
import { Container } from '@/components/landing/shared/Container'
import { TOC } from './TOC'

type Section = {
  id: string
  title: string
  content: ReactNode
}

type Props = {
  title: string
  intro: string
  updatedAt: string
  sections: Section[]
  contactId: string
}

export function LegalShell({ title, intro, updatedAt, sections, contactId }: Props) {
  const tocItems = sections.map(({ id, title: t }) => ({ id, title: t }))

  return (
    <>
      {/* Hero */}
      <div className="border-b border-[#123f33]/10 bg-[#f9f7ee] py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <h1 className="mb-4 font-serif text-4xl font-semibold tracking-tight text-[#123f33] sm:text-5xl">
              {title}
            </h1>
            <p className="mb-3 text-lg leading-relaxed text-[#35554a]">
              {intro}
            </p>
            <p className="text-sm text-[#35554a]">
              Last updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </p>
          </div>
        </Container>
      </div>

      {/* Body */}
      <Container>
        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 xl:gap-16 py-12 lg:py-16">
          {/* Sticky TOC — desktop only */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto">
              <TOC sections={tocItems} />
            </div>
          </aside>

          {/* Sections */}
          <div className="min-w-0 max-w-[72ch] space-y-10 text-[#123f33] [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
              >
                <h2 className="mb-3 font-serif text-2xl font-semibold">
                  {section.title}
                </h2>
                <div className="space-y-3 text-base leading-7 text-[#28483c]">
                  {section.content}
                </div>
              </section>
            ))}

            {/* Footer CTA */}
            <div id={contactId} className="scroll-mt-28 border-t border-[#123f33]/20 pt-6 text-base">
              Questions?{' '}
              <Link href="/contact" className="font-medium">
                Get in touch
              </Link>{' '}
              or email{' '}
              <a
                href={`mailto:hello@mealeaseai.com?subject=${encodeURIComponent('MealEase ' + title + ' question')}`}
                className="font-medium"
              >
                hello@mealeaseai.com
              </a>
              .
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
