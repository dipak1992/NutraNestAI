import { GuideIndex } from '@/components/blog/GuideIndex'
import { notFound } from 'next/navigation'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { JournalCTA, Stories, Topics } from '@/components/blog/Journal'
import { getPostsByCategory } from '@/lib/blog/mdx'
import { CATEGORY_LABELS, type BlogCategory } from '@/lib/blog/types'
import { absoluteUrl } from '@/lib/seo'

const descriptions: Record<BlogCategory, string> = {
  tonight:
    'Pick a quick dinner for a busy evening, from a skillet of eggs to a bowl of mushroom polenta.',
  leftovers:
    'Turn yesterday’s chicken, potatoes and vegetables into tacos, flatbreads and easy lunches.',
  budget: 'Build a grocery list around affordable staples and plan meals that share ingredients.',
  weekly:
    'Plan weeknight meals, pack lunches and shop for the week without buying the same staples twice.',
  pantry: 'Cook from tins, frozen vegetables and the last few ingredients in your fridge.',
  commercial:
    'Compare the tools that help you choose dinner, remember preferences and organize shopping.',
  autopilot: 'Build a repeatable weekly routine and leave room for changes to the family schedule.',
  snap: 'Start with a photo, check the ingredients and decide what you can make tonight.',
  household: 'Serve one family meal with different portions, textures and toppings.',
}
type Props = { params: Promise<{ category: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(CATEGORY_LABELS).map((category) => ({ category }))
}
async function topic({ params }: Props) {
  const { category } = await params
  if (!Object.hasOwn(CATEGORY_LABELS, category)) notFound()
  return category as BlogCategory
}
export async function generateMetadata(props: Props) {
  const key = await topic(props)
  const title = CATEGORY_LABELS[key] + ' recipes and guides'
  const images = [absoluteUrl(getPostsByCategory(key)[0]?.coverImage ?? '/tour/ingredients.webp')]
  const url = absoluteUrl('/blog/category/' + key)
  return {
    title,
    description: descriptions[key],
    alternates: { canonical: url },
    twitter: { card: 'summary_large_image' as const, title, description: descriptions[key], images },
    openGraph: { images, title, url, description: descriptions[key] },
  }
}
export default async function Category(props: Props) {
  const key = await topic(props)
  const posts = getPostsByCategory(key)
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="font-serif text-5xl">{CATEGORY_LABELS[key]}</h1>
        <p className="mt-5 max-w-2xl text-lg">{descriptions[key]}</p>
        <Topics active={key} />
        <h2 className="my-7 font-serif text-3xl">From the kitchen</h2>
        <Stories posts={posts} />
        <JournalCTA />
        <GuideIndex category={key} />
      </main>
      <Footer />
    </div>
  )
}
