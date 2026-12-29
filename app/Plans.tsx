import { StoreAction } from '@/components/landing/StoreAction'
import { availability, download } from './ios-link'

function priceCopy() {
  const monthly = Number(process.env.NEXT_PUBLIC_US_MONTHLY_CENTS)
  const annual = Number(process.env.NEXT_PUBLIC_US_ANNUAL_CENTS)
  if (
    !download ||
    process.env.NEXT_PUBLIC_US_PRICES_VERIFIED !== 'true' ||
    ![monthly, annual].every((n) => Number.isSafeInteger(n) && n > 0 && n < 1000000)
  )
    return 'Monthly or yearly'
  const difference = monthly * 12 - annual
  const usd = (n: number) => '$' + (n / 100).toFixed(2)
  return (
    'US ' +
    usd(monthly) +
    ' monthly or ' +
    usd(annual) +
    ' yearly.' +
    (difference > 0 ? ' Save ' + usd(difference) + ' over 12 monthly payments.' : '')
  )
}
export function Plans() {
  return (
    <section id="plans" className="mx-auto max-w-5xl px-5 pb-14">
      <p className="me-kicker">{availability}</p>
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Start free. Plan more with Premium.</h2>
      <div className="my-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-emerald-900/25 bg-white p-7">
          <h3 className="font-serif text-3xl">Free</h3>
          <p className="my-3 font-semibold">No subscription required</p>
          <p>
            Find a dinner, follow the cooking steps and save your favorites.
          </p>
        </div>
        <div className="rounded-3xl bg-emerald-950 p-7 text-white">
          <h3 className="font-serif text-3xl">Premium</h3>
          <p className="my-3 font-semibold text-[#ffd297]">{priceCopy()}</p>
          <p>
            Plan a week of dinners, keep the meals you like and swap the rest.
          </p>
        </div>
      </div>
      <p className="mb-5 max-w-3xl text-sm leading-6">
        {download && process.env.NEXT_PUBLIC_TRIAL_VERIFIED === 'true'
          ? 'A 7-day free trial is available to eligible subscribers. '
          : ''}
        Apple shows your local price and any eligible trial before purchase. Subscriptions renew
        automatically unless canceled. Manage or cancel through Apple in Settings under your name,
        then Subscriptions.
      </p>
      <StoreAction placement="plans" />
    </section>
  )
}
