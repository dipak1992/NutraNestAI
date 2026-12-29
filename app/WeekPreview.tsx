'use client'

import { useState } from 'react'
import { ArrowLeftRight, ShoppingBasket, Undo2 } from 'lucide-react'

const dinners = [
  ['Spinach omelet', 'Eggs', 'Spinach'],
  ['Tomato & spinach penne', 'Tomatoes', 'Penne', 'Spinach'],
  ['Black bean tacos', 'Black beans', 'Tortillas'],
  ['Tomato fried rice', 'Tomatoes', 'Rice', 'Eggs'],
  ['Bean and rice bowls', 'Black beans', 'Rice'],
  ['Pepper quesadillas', 'Peppers', 'Tortillas', 'Cheese'],
  ['Stuffed peppers', 'Peppers', 'Rice', 'Cheese'],
]
const alternate = ['Tomato and egg tacos', 'Tomatoes', 'Eggs', 'Tortillas']
const pantry = ['Spinach', 'Eggs', 'Rice']

export function WeekPreview() {
  const [length, setLength] = useState(3)
  const [swapped, setSwapped] = useState(false)
  const plan = dinners.slice(0, length)
  if (swapped) plan[1] = alternate
  const foods = [...new Set(plan.flatMap((row) => row.slice(1)))]
  const shopping = foods.filter((item) => !pantry.includes(item))

  return (
    <section className="week-preview" id="sample-week" aria-labelledby="week-heading">
      <div>
        <p className="me-kicker">Separate planning example</p>
        <h4 className="lesson-title" id="week-heading">
          A plan that bends <em>with your week.</em>
        </h4>
        <p className="me-copy">
          Use the spinach first. Keep taco night. Swap Tuesday’s dinner and see what comes off the
          grocery list.
        </p>
        <p className="mt-4 text-sm leading-6">
          Have cooked rice to use? Plan a rice bowl around it. Check what’s on hand and how much you
          need before shopping.
        </p>
      </div>
      <div className="week-card">
        <div className="week-length" role="group" aria-label="Sample plan length">
          {[3, 5, 7].map((n) => (
            <button key={n} type="button" aria-pressed={length === n} onClick={() => setLength(n)}>
              {n} days
            </button>
          ))}
        </div>
        <ol>
          {plan.map(([name], i) => (
            <li key={i}>
              <span>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
              <strong>{name}</strong>
              {i === 0 && <small>Use first</small>}
              {i === 1 && (
                <button
                  type="button"
                  aria-label={swapped ? 'Undo Tuesday swap' : 'Swap Tuesday dinner'}
                  onClick={() => setSwapped(!swapped)}
                >
                  {swapped ? <Undo2 size={15} /> : <ArrowLeftRight size={15} />}
                  {swapped ? 'Undo' : 'Swap'}
                </button>
              )}
            </li>
          ))}
        </ol>
        <div className="week-basket" aria-live="polite" aria-atomic="true">
          <strong>
            <ShoppingBasket size={19} />
            {shopping.length} items to buy
          </strong>
          <p>{shopping.join(' · ')}</p>
          <p>On hand — {pantry.filter((item) => foods.includes(item)).join(', ')}</p>
          <p>
            {swapped
              ? 'Penne removed. Tortillas are already on the list for Wednesday.'
              : 'Shared ingredients appear once. Check quantities before shopping.'}
          </p>
        </div>
      </div>
    </section>
  )
}
