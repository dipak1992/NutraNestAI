import Link from 'next/link'
import Image from 'next/image'
import { CATEGORY_LABELS, type BlogPost } from '@/lib/blog/types'
import { download, storeLink } from '@/app/ios-link'

export function Topics({ active }: { active?: string }) {
  const styles = (selected: boolean) =>
    'rounded-full border border-emerald-900/25 px-4 py-3 text-sm ' +
    (selected ? 'bg-emerald-950 text-white' : 'hover:bg-white')
  return (
    <nav aria-label="Browse dinner topics" className="flex flex-wrap gap-2 py-6">
      <Link className={styles(!active)} aria-current={!active ? 'page' : undefined} href="/blog">
        All stories
      </Link>
      {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
        <Link
          className={styles(active === key)}
          aria-current={active === key ? 'page' : undefined}
          key={key}
          href={'/blog/category/' + key}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

export function JournalCTA() {
  return (
    <aside className="my-12 rounded-3xl bg-emerald-950 p-7 text-white sm:p-10">
      <p className="text-xs font-bold uppercase tracking-widest text-lime-200">MealEase for iPhone</p>
      <h2 className="mt-3 font-serif text-3xl">What could you make with what’s left?</h2>
      <p className="mt-4 max-w-xl leading-7">
        Pick two ingredients and see a dinner idea. Then explore how to adjust portions for everyone at
        your table.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <a
          className="rounded-full bg-lime-200 px-5 py-3 font-bold text-emerald-950"
          href={storeLink('blog') || '/#try'}
        >
          {download ? 'Download on the App Store' : 'Try an ingredient pair'}
        </a>
        <Link className="underline underline-offset-4" href={download ? '/#try' : '/#watch'}>
          {download ? 'Try the demo' : 'Watch the one-minute tour'}
        </Link>
      </div>
    </aside>
  )
}

export function Stories({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link key={post.slug} prefetch={false} className="group" href={'/blog/' + post.slug}>
          <Image
            width={320}
            height={220}
            unoptimized
            src={post.coverImage || '/journal/produce.webp'}
            alt=""
            className="aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
            {CATEGORY_LABELS[post.category]} · {post.readingTimeMinutes} min read
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight group-hover:underline">{post.title}</h3>
          <p className="mt-3 line-clamp-3 leading-6">{post.description}</p>
        </Link>
      ))}
    </div>
  )
}
