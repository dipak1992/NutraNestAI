'use client'

import Image from 'next/image'
import { useState } from 'react'

const chapters = [
  [
    'Kitchen',
    'See what you have',
    'Add eggs, spinach and garlic to your kitchen. Include amounts if you know them.',
    'The Kitchen list with staples including spinach, garlic and eggs',
  ],
  [
    'Family',
    'Plan around preferences',
    'One person prefers small portions and another likes food served separately. Save those details once.',
    'Meal preferences, appetite and food presentation options',
  ],
  [
    'Today',
    'Choose tonight’s dinner',
    'Garlic spinach egg folds take 15 minutes and serve two. Try another idea if you have something else in mind.',
    'Dinner suggestion with time, servings and a cooking button',
  ],
  [
    'Ingredients',
    'Check before you cook',
    'This meal calls for six eggs, 110 grams of spinach and one garlic clove. Correct the amounts before starting.',
    'Ingredient checklist with editable amounts',
  ],
  [
    'Portions',
    'Serve different plates',
    'Review each person’s serving and nutrition estimate. Pick a full or smaller plate.',
    'Plate one showing portion options and a nutrition estimate',
  ],
  [
    'Cooking',
    'Follow each step',
    'Wash the spinach, crush the garlic and beat the eggs. Follow the next steps and use the built-in timers as needed.',
    'First recipe step with timer controls',
  ],
  [
    'Feedback',
    'Remember what worked',
    'Mark how each person liked dinner. These reactions help MealEase learn what to suggest next.',
    'Dinner ratings for two plates',
  ],
  [
    'Leftovers',
    'Save tomorrow’s lunch',
    'Confirm what you used. If a portion is left, record it so you can use it tomorrow.',
    'Leftover serving count and save button',
  ],
]

export function DinnerTour() {
  const [index, select] = useState(0)
  const [label, title, body, alt] = chapters[index]
  return (
    <section
      id="how-it-works"
      aria-label="Interactive dinner example"
      className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-16 md:grid-cols-2 md:py-24"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
          How it works · {index + 1} of {chapters.length}
        </p>
        <div aria-live="polite" aria-atomic="true" className="mt-4 min-h-40">
          <h2 className="me-title">{title}</h2>
          <p className="mt-4 max-w-md text-lg leading-7">{body}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {chapters.map(([name], i) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="cursor-pointer rounded-full border border-emerald-800/40 px-4 py-3 text-sm font-semibold motion-safe:transition-colors hover:border-emerald-950 aria-pressed:bg-emerald-950 aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="me-device rounded-[2rem] p-5 sm:p-10">
        <div className="mx-auto max-w-80 overflow-hidden rounded-[2rem] border-[7px] border-[#163e33] bg-[#f8f6ee] shadow-xl">
          <p className="py-3 text-center text-sm font-semibold">{label}</p>
          <Image
            key={index}
            src={'/tour/' + (index + 1) + '.webp'}
            width={512}
            height={614}
            unoptimized
            alt={alt}
            className="aspect-[512/614] w-full"
          />
          <button
            type="button"
            onClick={() => select((index + 1) % chapters.length)}
            className="w-full cursor-pointer bg-[#163e33] py-4 text-sm font-semibold text-white"
          >
            {index === chapters.length - 1
              ? 'Restart tour ↺'
              : 'Next · ' + chapters[index + 1][0] + ' →'}
          </button>
        </div>
      </div>
    </section>
  )
}
