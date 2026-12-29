import Image from 'next/image'
import Link from 'next/link'
import { GuideIndex } from '@/components/blog/GuideIndex'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { JournalCTA, Stories, Topics } from '@/components/blog/Journal'
import { getAllPosts } from '@/lib/blog/mdx'
import { buildMetadata } from '@/lib/seo'
import { dinners } from '../dinners'

export const metadata = buildMetadata({
  title: 'Weeknight dinner ideas, leftovers and family meal planning',
  description:
    'Find practical dinners by ingredient, stretch your grocery budget and turn leftovers into a different meal tomorrow.',
  path: '/blog',
})

const starters = [
  'what-to-make-for-dinner-with-whats-in-your-fridge',
  'meal-planning-for-families-household-memory',
  'how-to-meal-plan-for-the-week',
  'stop-wasting-leftovers',
  'grocery-list-from-weekly-meal-plan',
  'weekly-meal-plan-for-busy-parents',
]

export default function Blog() {
  const posts = getAllPosts()
  const pick = posts.find((post) => post.recipe)
  const featured = starters.flatMap((slug) => posts.filter((post) => post.slug === slug))
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-xs font-bold uppercase tracking-widest">The MealEase kitchen</p>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl">Dinner ideas for real life</h1>
        <p className="mt-5 max-w-2xl text-lg leading-7">
          Start with tonight’s ingredients, plan a few nights ahead or give yesterday’s dinner a second
          life.
        </p>
        {pick?.recipe && (
          <Link
            prefetch={false}
            className="group my-7 grid items-center overflow-hidden rounded-3xl bg-[#e5ecdb] sm:grid-cols-[2fr_3fr]"
            href={'/blog/' + pick.slug}
          >
            <Image
              src={pick.recipe.image}
              alt={pick.recipe.alt}
              width={1150}
              height={1150}
              loading="eager"
              sizes="(max-width: 639px) 92vw, (max-width: 1152px) 40vw, 445px"
              className="aspect-[5/3] w-full object-cover sm:aspect-square"
            />
            <div className="p-6 md:p-10">
              <p className="text-xs font-bold uppercase tracking-widest">Tonight’s recipe</p>
              <h2 className="mt-3 font-serif text-3xl group-hover:underline md:text-5xl">
                {pick.title}
              </h2>
              <p className="mt-4 leading-7">{pick.description}</p>
              <span className="mt-5 inline-block font-semibold underline underline-offset-4">
                Cook for {pick.recipe.servings} →
              </span>
            </div>
          </Link>
        )}
        <Topics />
        <Link className="mb-5 inline-block py-3 underline underline-offset-4" href="#guides">
          Browse kitchen guides by topic ↓
        </Link>
        <h2 className="mb-6 mt-8 font-serif text-4xl">Six ways to get started</h2>
        <Stories posts={featured} />
        <JournalCTA />
        <section id="ideas">
          <h2 className="mb-6 font-serif text-4xl">At the stove</h2>
          <ul className="divide-y divide-emerald-950/20">
            {dinners.map(({ title, slug }) => (
              <li key={slug}>
                <Link
                  className="block py-4 text-xl underline underline-offset-4"
                  href={'/dinner-ideas/' + slug}
                >
                  {title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <GuideIndex />
        <h2 className="mb-6 font-serif text-4xl">More from the kitchen</h2>
        <Stories posts={posts.filter((post) => post.coverImage).slice(0, 6)} />
      </main>
      <Footer />
    </div>
  )
}
