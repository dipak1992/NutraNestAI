import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { getSiteUrl } from '@/lib/seo'

const title = 'MealEase | Family Meal Planning from Ingredients You Have'
const description = 'Find a dinner your family can share. MealEase for iPhone suggests meals from your ingredients, adjusts portions and helps you use leftovers.'
const url = new URL('/', getSiteUrl()).href
const images = ['/landing/optimized/hero-section.webp']
export const metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
}

// Set only after the production listing has been verified.
const listing = process.env.NEXT_PUBLIC_IOS_APP_STORE_URL?.trim()
const download = listing && /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[\w-]+\/)?id\d+\/?$/.test(listing) ? listing : undefined
const steps = [
  ['Start with your kitchen', 'Type chicken, tomatoes and eggs. Add the rice left over from yesterday and tell MealEase you have 30 minutes.'],
  ['Make one family dinner', 'Try a chicken and tomato skillet over rice. Check the portions for each person, then follow the cooking steps together.'],
  ['Get a head start on tomorrow', 'Confirm what you used and save any extra chicken. Next time you look for dinner, MealEase can suggest a way to use it.'],
]
const questions = [
  ['Can I find dinner without going shopping?', 'Start with what you have and check the ingredient list. If a dish needs something extra, you can choose a different meal or add the missing item to your shopping list.'],
  ['What if everyone likes different food?', 'Save individual preferences and give feedback after dinner. MealEase uses those details to suggest shared meals and show different portions for each person.'],
  ['Can I plan more than one night?', 'Yes. Add dinners to your weekly plan and check your kitchen before you shop for the remaining ingredients.'],
  ['Do I need a website account?', 'No. You can explore the site freely. Meal planning and any optional purchases happen in the iPhone app.'],
]

export default function LandingPage() {
  return (
    <div className="bg-[#faf8ef] text-emerald-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'MealEase',
        operatingSystem: 'iOS', applicationCategory: 'LifestyleApplication', url, description, downloadUrl: download,
      }) }} />
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <Nav />
      <main id="main-content">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-800">Family meal planning for iPhone</p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.06] tracking-tight lg:text-7xl">What’s for dinner? <em className="text-emerald-700">Check your fridge.</em></h1>
            <p className="mt-6 max-w-md text-lg leading-8">Tell MealEase what you have. Get one dinner your family can share, with portions for each person and a plan for the leftovers.</p>
            <div id="iphone" className="mt-8 flex flex-wrap items-center gap-5 font-semibold">
              {download ? <a className="rounded-full bg-emerald-950 px-6 py-4 text-white" href={download}>Download on the App Store</a> :
                <><a className="rounded-full bg-emerald-950 px-6 py-4 text-white" href="#how-it-works">See a dinner example ↓</a><span className="text-sm">Coming soon to iPhone</span></>}
            </div>
          </div>
          <div className="relative aspect-[5/6]">
            <Image src={images[0]} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="rounded-[2rem] object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white p-5 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Sample dinner · 30 min · Serves 4</p>
              <p className="mt-2 font-serif text-2xl">Chicken &amp; tomato skillet</p>
              <p className="mt-1 text-sm">Uses yesterday’s rice</p>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="bg-emerald-950 px-5 py-20 text-white">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-4xl">Three ingredients and yesterday’s rice</h2>
            <div className="mt-10 grid gap-9 md:grid-cols-3">
              {steps.map(([name, body], i) => <article key={name} className="border-t border-white/30 pt-5">
                <span className="text-lime-200">0{i+1}</span>
                <h3 className="my-3 text-xl font-semibold">{name}</h3>
                <p className="leading-7 text-emerald-50">{body}</p>
              </article>)}
            </div>
          </div>
        </section>
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="mb-8 font-serif text-4xl">Questions about MealEase</h2>
          {questions.map(([q,a]) => <details key={q} className="border-b border-emerald-950/20 py-5">
            <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
            <p className="mt-3 leading-7">{a}</p>
          </details>)}
          <a className="mt-10 inline-block font-bold underline underline-offset-4" href={download || '#iphone'}>{download ? 'Get MealEase for iPhone' : 'Back to the iPhone preview ↑'}</a>
        </section>
      </main>
      <Footer />
    </div>
  )
}
