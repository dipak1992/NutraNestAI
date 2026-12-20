'use client'
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'

const inputs = [
  ['Takeout for your household', 80, 32],
  ['Groceries for the same dinner', 80, 14],
  ['Takeout dinners replaced per month', 15, 3],
  ['Monthly app cost, if any', 30, 0],
] as const
const initial = inputs.map((item) => Number(item[2]))
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})
export function Savings() {
  const [values, set] = useState(initial)
  const [takeout, groceries, times, cost] = values
  const net = ((takeout - groceries) * times * 100 - Math.round(cost * 100)) / 100
  const perMeal = takeout - groceries
  const cover = perMeal > 0 ? Math.ceil(cost / perMeal) : 0
  return (
    <section id="savings" className="me-money">
      <div className="me-wrap me-split">
        <div>
          <p className="me-kicker">Your dinner budget</p>
          <h2 className="me-title">
            What could you <em>save?</em>
          </h2>
          <p className="me-copy">
            Use the open tortillas and beans for quesadillas instead of ordering in. Check your kitchen
            list before buying more cheese, then use the extra beans in tomorrow’s rice bowls.
          </p>
          <p className="mt-4 max-w-md leading-6 text-[#deece1]">
            The estimate counts only the takeout you replace. Any groceries you avoid buying twice or
            leftovers you use are extra.
          </p>
          <div className="me-total" aria-live="polite" aria-atomic="true">
            <strong>{usd.format(Math.abs(net))}</strong>
            <p>
              {net < 0
                ? 'more spent per month'
                : net === 0
                  ? 'monthly difference'
                  : 'estimated monthly savings'}
            </p>
            <p>
              {usd.format(Math.abs(net) * 12)}{' '}
              {net < 0 ? 'extra per year' : net === 0 ? 'difference per year' : 'saved per year'} at the
              same pace
            </p>
          </div>
        </div>
        <div className="me-sliders">
          <div className="flex items-center justify-between gap-3">
            <h3>Try your numbers</h3>
            <button
              type="button"
              className="inline-flex items-center gap-1 py-3 text-sm font-semibold"
              onClick={() => set(initial)}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          {inputs.map(([label, max], i) => (
            <label key={label}>
              <span>{label}</span>
              <b>{i === 2 ? values[i] : usd.format(values[i])}</b>
              <input
                type="range"
                aria-label={label}
                step={i === 3 ? 0.01 : 1}
                min={0}
                max={max}
                value={values[i]}
                onChange={(e) => set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))}
              />
            </label>
          ))}
          <div className="cost-presets" role="group" aria-label="Example monthly costs">
            {[0, 7.99].map((c) => (
              <button
                type="button"
                key={c}
                className="me-chip"
                aria-pressed={c === cost}
                onClick={() => set([takeout, groceries, times, c])}
              >
                {c === 0 ? 'No app cost' : 'Try a $7.99 example'}
              </button>
            ))}
          </div>
          <div className="me-difference">
            {perMeal <= 0 ? (
              'At these prices, cooking at home doesn’t cut your food bill.'
            ) : (
              <>
                {usd.format(perMeal)} saved per dinner before app costs.{' '}
                {cost > 0
                  ? 'It takes ' +
                    cover +
                    ' ' +
                    (cover === 1 ? 'dinner' : 'dinners') +
                    ' per month to cover the app cost you entered.'
                  : 'Try adding a monthly cost to see when it pays for itself.'}
              </>
            )}
          </div>
          <p className="mt-3 text-sm leading-5 text-[#53665b]">
            Illustration in US dollars. We subtract grocery costs from takeout, multiply by dinners
            replaced, then subtract the monthly app cost. Actual savings vary.
          </p>
        </div>
      </div>
    </section>
  )
}
