import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { SEO_PAGES, getPageBySlug } from '@/lib/seo/programmatic-pages'
import { WebAppJsonLd } from '@/components/seo'

export async function generateStaticParams() {
  return SEO_PAGES.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (!page) return {}

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    openGraph: {
      title: page.h1,
      description: page.description,
      type: 'website',
      url: `https://www.mealeaseai.com/guides/${page.slug}`,
    },
  }
}

export default async function SEOLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (!page) notFound()

  return (
    <>
      <WebAppJsonLd />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF6F1] via-white to-white py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block mb-4 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D97757] bg-[#D97757]/8 rounded-full">
              MealEase AI
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-tight">
              {page.h1}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              {page.subtitle}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D97757] text-white font-semibold text-base shadow-lg hover:shadow-xl hover:bg-[#c5684a] transition-all duration-200"
              >
                {page.cta}
              </Link>
              <Link
                href="/demo/scan"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-neutral-200 text-neutral-700 font-medium text-base hover:bg-neutral-50 transition-all duration-200"
              >
                Try the Demo
              </Link>
            </div>
            <p className="mt-4 text-sm text-neutral-400">
              Free forever • No credit card • 2-minute setup
            </p>
          </div>
        </section>

        {/* Features relevant to this page */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900 text-center mb-12">
              How MealEase Helps
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {getFeatureCards(page.features).map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D97757]/10 flex items-center justify-center mb-4">
                    <span className="text-xl">{feature.emoji}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-neutral-950 text-white text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to simplify dinner?
            </h2>
            <p className="text-neutral-400 text-lg mb-8">
              Join thousands of families who never stress about meals again.
            </p>
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D97757] text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {page.cta}
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}

// ─── Feature Card Data ────────────────────────────────────────────────────────

function getFeatureCards(features: string[]) {
  const allFeatures: Record<
    string,
    { emoji: string; title: string; description: string }
  > = {
    tonight: {
      emoji: '🌙',
      title: 'Tonight Suggestions',
      description:
        "Get an instant dinner recommendation based on what you have, your family's preferences, and how much time you have.",
    },
    scan: {
      emoji: '📸',
      title: 'Snap & Cook',
      description:
        'Take a photo of your fridge. AI identifies your ingredients and suggests recipes you can actually make right now.',
    },
    autopilot: {
      emoji: '📅',
      title: 'Weekly Autopilot',
      description:
        'Generate a full week of meals in one tap. Balanced, varied, and tailored to your household.',
    },
    grocery: {
      emoji: '🛒',
      title: 'Smart Grocery Lists',
      description:
        'Auto-generated shopping lists that know what you already have. One tap to send to Instacart or Walmart.',
    },
    leftovers: {
      emoji: '♻️',
      title: 'Leftovers AI',
      description:
        "Transform yesterday's leftovers into tonight's new meal. Reduce waste, save money, eat better.",
    },
    budget: {
      emoji: '💰',
      title: 'Budget Intelligence',
      description:
        'Set your weekly grocery budget. MealEase plans meals that maximize nutrition while minimizing cost.',
    },
    household: {
      emoji: '👨‍👩‍👧',
      title: 'Household Memory',
      description:
        "MealEase remembers everyone's preferences, allergies, and favorites. It gets smarter every week.",
    },
    quick: {
      emoji: '⚡',
      title: 'Quick Meals',
      description:
        'Under 30 minutes, minimal ingredients, maximum flavor. Perfect for busy weeknights.',
    },
  }

  return features.map((f) => allFeatures[f]).filter(Boolean)
}
