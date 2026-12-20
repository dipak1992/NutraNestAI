import { GuideIndex } from '@/components/blog/GuideIndex'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { JournalCTA, Stories, Topics } from '@/components/blog/Journal'
import { getAllPosts } from '@/lib/blog/mdx'
import { absoluteUrl } from '@/lib/seo'

const title = 'Weeknight dinner ideas, leftovers and family meal planning'
const description =
  'Find practical dinners by ingredient, stretch your grocery budget and turn leftovers into a different meal tomorrow.'
export const metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl('/blog') },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [absoluteUrl('/journal/tomato-eggs.webp')],
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/blog'),
    images: [absoluteUrl('/journal/tomato-eggs.webp')],
  },
}
export default function Blog() {
  const posts = getAllPosts()
  const featured = posts.find((p) => p.slug === 'eggs-in-tomato-sauce') ?? posts[0]
  const rest = posts.filter((p) => p !== featured)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-12">
        <p className="text-xs font-bold uppercase tracking-widest">The MealEase kitchen</p>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl">Dinner ideas for real life</h1>
        <Topics />
        <Link className="mb-5 inline-block underline underline-offset-4" href="#guides">
          Browse kitchen guides by topic ↓
        </Link>
        {featured && (
          <Link
            href={'/blog/' + featured.slug}
            className="my-6 grid items-center overflow-hidden rounded-3xl bg-[#e3ebd8] sm:grid-cols-2"
          >
            <Image
              src={featured.coverImage || '/journal/produce.webp'}
              alt=""
              priority
              unoptimized
              width={310}
              height={310}
              className="mx-auto my-6 aspect-square w-4/5 max-w-[310px] rounded-full object-cover"
            />
            <div className="p-7 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-widest">Tonight’s pick</p>
              <h2 className="my-4 font-serif text-4xl">{featured.title}</h2>
              <p className="leading-7">{featured.description}</p>
              <span className="mt-6 inline-block font-semibold underline underline-offset-4">
                Read the story →
              </span>
            </div>
          </Link>
        )}
        <h2 className="mb-6 mt-12 font-serif text-4xl">Fresh from the kitchen</h2>
        <Stories posts={rest.slice(0, 6)} />
        <JournalCTA />
        <GuideIndex />
        <h2 className="mb-6 font-serif text-4xl">More recipes and guides</h2>
        <Stories posts={rest.slice(6)} />
      </main>
      <Footer />
    </div>
  )
}
