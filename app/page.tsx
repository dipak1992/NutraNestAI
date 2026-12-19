import { DinnerTour } from './DinnerTour'
import { download } from './ios-link'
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
                <><a className="rounded-full bg-emerald-950 px-6 py-4 text-white" href="#watch">Watch the 60-second tour ↓</a><span className="text-sm">Coming soon to iPhone</span></>}
            </div>
          </div>
          <div className="relative aspect-[5/6]">
            <Image src={images[0]} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="rounded-[2rem] object-cover object-[75%_center]" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white p-5 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Sample dinner · 15 min · Serves 2</p>
              <p className="mt-2 font-serif text-2xl">Garlic spinach egg folds</p>
              <p className="mt-1 text-sm">Made with eggs, spinach and garlic</p>
            </div>
          </div>
        </section>
        <section id="watch" className="bg-emerald-950 px-5 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-200">One minute with MealEase</p>
            <h2 className="my-6 font-serif text-4xl sm:text-5xl">From three ingredients to dinner for two</h2>
            <video aria-label="How to plan and cook garlic spinach egg folds in MealEase" className="aspect-video w-full rounded-2xl bg-black" controls playsInline preload="none" poster="/tour/poster.webp" src="/tour/MealEase.mp4">
              <track kind="captions" src="/tour/guide.vtt" srcLang="en" label="English" />
            </video>
            <details className="mt-5">
              <summary className="cursor-pointer font-semibold">Read the video transcript</summary>
              <ol className="mt-5 grid list-decimal gap-4 pl-5 leading-7">
                <li>What can I make with what I have? Let’s turn eggs, spinach and garlic into dinner in 15 minutes.</li>
                <li>Start with what’s in the fridge. Add the ingredients you have. Include amounts when you know them.</li>
                <li>Make room for different tastes. Save your family’s likes, dislikes and portion preferences.</li>
                <li>Pick a dinner that fits. Check the time and servings. Tap “Let’s cook” or try another idea.</li>
                <li>Count the eggs before you start. For two plates, check for 6 eggs, 110 g of spinach and a garlic clove.</li>
                <li>One skillet, two plates. Review each serving. Choose a full or smaller plate to suit each appetite.</li>
                <li>Take it one step at a time. Follow the instructions, tap “Next step” and set a kitchen timer if you need one.</li>
                <li>Would you make it again? After cooking, confirm your servings and rate the meal for each plate.</li>
                <li>Save a serving for tomorrow. Check what you used. Enter any extra servings and tap “Save leftovers.”</li>
                <li>Next time, start with your kitchen. Find a family dinner from what you have. Explore MealEase at mealeaseai.com.</li>
              </ol>
            </details>
          </div>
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
