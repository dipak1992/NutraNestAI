import { download, storeLink } from './ios-link'

export function Plans() {
  const prices = download && process.env.NEXT_PUBLIC_US_PRICES_VERIFIED === 'true'
  const trial = prices && process.env.NEXT_PUBLIC_TRIAL_VERIFIED === 'true'
  return (
    <section id="plans" className="mx-auto max-w-5xl scroll-mt-6 px-5 pt-16">
      <p className="text-xs font-bold uppercase tracking-widest">MealEase for iPhone</p>
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Start free. Plan more with Premium.</h2>
      <div className="my-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-emerald-900/25 bg-white p-7">
          <h3 className="font-serif text-3xl">Free</h3>
          <p className="my-3 font-semibold">No subscription required</p>
          <p>
            A good fit if you need an occasional dinner idea from ingredients you already have. Free
            usage limits apply.
          </p>
        </div>
        <div className="rounded-3xl bg-emerald-950 p-7 text-white">
          <h3 className="font-serif text-3xl">Premium</h3>
          <p className="my-3 font-semibold text-lime-200">
            {prices ? 'US $7.99 monthly or $49.99 yearly' : 'Monthly or yearly'}
          </p>
          <p>
            For households planning several nights ahead. Consider Premium if you regularly reach the
            free limits while planning and personalizing meals.
          </p>
        </div>
      </div>
      <p className="max-w-3xl text-sm leading-6">
        {trial ? 'Eligible subscribers can try Premium free for 7 days. ' : ''}
        Check the iPhone app for local prices and any free trial available to you. Subscriptions renew at
        the selected price after any trial unless canceled. Manage or cancel through Apple.
      </p>
      <a
        className="mt-6 inline-block rounded-full bg-emerald-950 px-6 py-4 font-semibold text-white"
        href={storeLink('plans') || '#how-it-works'}
      >
        {download ? 'Download on the App Store' : 'See how it works'}
      </a>
    </section>
  )
}
