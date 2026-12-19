import { DinnerTour } from './DinnerTour'
import { download } from './ios-link'
import Image from 'next/image'
import { Nav } from '@/components/landing/Nav'
import { Footer } from '@/components/landing/Footer'
import { getSiteUrl } from '@/lib/seo'

const title = 'MealEase | Family Meal Planning from Ingredients You Have'
const description = 'Find a dinner your family can share. MealEase for iPhone suggests meals from your ingredients, adjusts portions and helps you use leftovers.'
const url = new URL('/', getSiteUrl()).href
const images = ['/tour/poster.webp']
export const metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
}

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
        <section className="mx-auto grid max-w-6xl items-center gap-9 px-5 pb-14 pt-7 md:grid-cols-2 md:py-16">
          <div id="iphone" className="scroll-mt-6">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-800">Family meal planning for iPhone</p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] tracking-tight lg:text-7xl">Dinner from <em className="text-emerald-700">what you have.</em></h1>
            <p className="mt-6 max-w-md text-lg leading-8">Tell MealEase what’s in the fridge. Find one dinner your family can share, with portions for each person and a plan for what’s left.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5 font-semibold">
              {download && <a className="rounded-full bg-emerald-950 px-6 py-4 text-white" href={download}>Download on the App Store</a>}
              <a className={download ? 'underline underline-offset-4' : 'rounded-full bg-emerald-950 px-6 py-4 text-white hover:bg-emerald-800'} href="#watch">▶ &nbsp; Watch the 1-minute tour</a>
              {!download && <a className="underline underline-offset-4" href="#how-it-works">Try the demo</a>}
            </div>
            {!download && <p className="mt-4 text-sm text-emerald-800">Coming soon to iPhone</p>}
          </div>
          <figure className="relative pb-10">
            <Image src="/tour/dish.webp" alt="Golden egg folds filled with sautéed spinach on an ivory plate" width={621} height={621} priority sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 94vw" className="w-full rounded-[2rem]" />
            <figcaption className="absolute inset-x-4 bottom-0 rounded-2xl bg-white p-5 shadow-lg sm:inset-x-8">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Tonight’s example · 15 min · Serves 2</p>
              <p className="mt-1 font-serif text-2xl">Garlic spinach egg folds</p>
            </figcaption>
          </figure>
        </section>
        <section id="watch" className="bg-emerald-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-200">One minute with MealEase</p>
            <h2 className="my-6 font-serif text-4xl sm:text-5xl">Three ingredients. Dinner for two.</h2>
            <video aria-label="How to plan and cook garlic spinach egg folds in MealEase" className="aspect-video w-full rounded-2xl bg-black" controls playsInline preload="none" poster="/tour/poster.webp" src="/tour/MealEase.mp4?v=2">
              <track kind="captions" src="/tour/guide.vtt?v=2" srcLang="en" label="English" />
            </video>
            <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm text-emerald-50">
              <span>English narration · Captions available</span>
              <a href="/tour/MealEase.mp4?v=2" download="MealEase-Dinner.mp4" className="underline underline-offset-4">Download video</a>
            </div>
            <details className="mt-5">
              <summary className="cursor-pointer font-semibold">Read the video transcript</summary>
              <ol className="mt-5 grid list-decimal gap-4 pl-5 leading-7">
                <li>It’s six o’clock. What’s for dinner?</li>
                <li>Eggs, spinach, and garlic. Let’s start with those.</li>
                <li>Open your kitchen in MealEase. Add what you have.</li>
                <li>Save the foods your family loves, and the ones they skip.</li>
                <li>Tonight’s idea? Garlic and spinach egg folds, in fifteen minutes.</li>
                <li>Check for six eggs, spinach, and a clove of garlic.</li>
                <li>Choose a portion for each person at your table.</li>
                <li>Follow the steps. Set a timer right in the app.</li>
                <li>One skillet. Two plates. Dinner is ready.</li>
                <li>Tell MealEase how each person liked it.</li>
                <li>Got an extra serving? Save it for tomorrow’s lunch.</li>
                <li>MealEase for iPhone. Spend less time deciding, and more time together.</li>
              </ol>
            </details>
          </div>
        </section>
        <section aria-label="Dinner example" className="mx-auto grid max-w-6xl gap-7 border-b border-emerald-950/15 px-5 py-12 md:grid-cols-3">
          {[
            ['ingredients', 'Start with three staples', 'Six eggs, 110 g of spinach and one clove of garlic make two servings.'],
            ['pan', 'Cook in one skillet', 'Follow the recipe from wilting the spinach to folding the eggs.'],
            ['family', 'Make each plate fit', 'Choose portions for each person and remember who wants it again.'],
          ].map(([picture, heading, body]) => (
            <article key={picture}>
              <Image src={'/tour/'+picture+'.webp'} alt="" width={621} height={621} sizes="(min-width: 768px) 33vw, 94vw" className="aspect-[16/10] w-full rounded-2xl object-cover" />
              <h2 className="mt-5 font-serif text-2xl">{heading}</h2>
              <p className="mt-2 leading-7">{body}</p>
            </article>
          ))}
        </section>
        <DinnerTour />
        <section className="bg-[#e6eddb] px-6 py-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest">Why I built MealEase</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl">One dinner for a family with different tastes</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8">As a dad of two, I wanted to open the fridge and know what I could make that everyone would eat. That’s why MealEase starts with the food you have and remembers what worked at your table.</p>
          <p className="mt-5 font-semibold">Dipak · Founder of MealEase</p>
        </section>
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="mb-8 font-serif text-4xl">Questions about MealEase</h2>
          {questions.map(([q,a]) => <details key={q} className="border-b border-emerald-950/20 py-5">
            <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
            <p className="mt-3 leading-7">{a}</p>
          </details>)}
          <a className="mt-10 inline-block font-bold underline underline-offset-4" href={download || '#iphone'}>{download ? 'Get MealEase for iPhone' : 'Back to the iPhone preview ↑'}</a>
        </section>
        {download && <section className="flex flex-wrap items-center justify-center gap-8 bg-emerald-900 px-5 py-12 text-white">
          <div><h2 className="font-serif text-3xl">What’s in your fridge tonight?</h2>
            <a href={download} className="mt-5 inline-block rounded-full bg-white px-6 py-4 font-semibold text-emerald-950">Download on the App Store</a>
          </div>
          <Image unoptimized className="hidden rounded-xl md:block" src="/tour/qr.png" alt="Scan with your iPhone to open MealEase on the App Store" width={148} height={148} />
        </section>}
      </main>
      <Footer />
    </div>
  )
}
