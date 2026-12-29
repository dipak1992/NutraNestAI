import Link from 'next/link'
import Image from 'next/image'
import { CATEGORY_LABELS, type BlogPost } from '@/lib/blog/types'
import { StoreAction } from '@/components/landing/StoreAction'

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
          prefetch={false}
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

const previews = {
  kitchen: [
    'What could you cook tonight?',
    'Check what’s in your kitchen and find a dinner that uses it.',
    'Kitchen ingredients',
  ],
  plan: [
    'One change to the week',
    'Swap a dinner and see what changes on the grocery list.',
    'Weekly dinner plan',
  ],
  leftovers: [
    'Give tomorrow a head start',
    'Save an extra portion and keep track of what’s left.',
    'Saved leftovers',
  ],
  family: [
    'One dinner, different plates',
    'See how family preferences shape the way you serve dinner.',
    'Different portions for two diners',
  ],
}

export function JournalCTA({ category }: { category?: string }) {
  const screen =
    category === 'household'
      ? 'family'
      : category === 'leftovers'
        ? 'leftovers'
        : category && ['weekly', 'autopilot', 'commercial', 'budget'].includes(category)
          ? 'plan'
          : 'kitchen'
  const [title, copy, alt] = previews[screen]
  return (
    <aside
      data-article-cta
      className="my-12 grid items-center gap-7 rounded-3xl bg-[#e5ecdb] px-5 py-8 sm:grid-cols-[1fr_auto] sm:px-10"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-widest">MealEase for iPhone</p>
        <h2 className="mt-3 max-w-lg font-serif text-3xl md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-md leading-7">{copy}</p>
        <div className="mt-6">
          <StoreAction placement="article" />
          <a
            className="block py-3 font-semibold underline underline-offset-4"
            href={
              category === 'budget'
                ? '/#savings'
                : screen === 'family'
                  ? '/#household'
                  : screen === 'plan'
                    ? '/#week'
                    : screen === 'leftovers'
                      ? '/#leftovers'
                      : '/#kitchen'
            }
          >
            {category === 'budget'
              ? 'Compare takeout and grocery costs'
              : screen === 'family'
                ? 'See four plates'
                : screen === 'plan'
                  ? 'See a sample week'
                  : screen === 'leftovers'
                    ? 'Review leftovers'
                    : 'Look inside My Kitchen'}
          </a>
        </div>
      </div>
      <figure className="mx-auto w-full max-w-56">
        <a href={'/w1/' + screen + '.webp'} aria-label={'View larger demo screen. ' + alt}>
          <Image
            width={390}
            height={844}
            sizes="224px"
            src={'/w1/' + screen + '.webp'}
            alt={alt + ' in the MealEase demo'}
            className="h-auto w-full rounded-3xl border-4 border-emerald-950 shadow-md"
          />
        </a>
        <figcaption className="mt-3 text-center text-sm">
          MealEase demo screen{screen === 'plan' && ' · Generated serving suggestions'}
        </figcaption>
      </figure>
    </aside>
  )
}

export function Stories({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          prefetch={false}
          className="group border-t border-emerald-950/20 py-6"
          href={'/blog/' + post.slug}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            {CATEGORY_LABELS[post.category]} · {post.readingTimeMinutes} min read
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight group-hover:underline">
            {post.title}
          </h3>
          <p className="mt-3 leading-6">{post.description}</p>
        </Link>
      ))}
    </div>
  )
}
