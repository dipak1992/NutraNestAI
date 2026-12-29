'use client'
import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
const foods = ['Spinach', 'Tomatoes', 'Pasta', 'Eggs', 'Cooked rice']
const ideas: Record<string, [string, string]> = {
  '01': ['Tomato & spinach penne', 'Add penne and olive oil to make the family dinner above.'],
  '02': [
    'Garlic spinach noodles',
    'Toss the noodles with wilted spinach, garlic and a splash of pasta water.',
  ],
  '03': ['Spinach omelet', 'Fold wilted greens into an omelet. Offer cheese on the side.'],
  '04': [
    'Spinach rice bowls',
    'Stir garlicky spinach into rice. Top each bowl with a squeeze of lemon.',
  ],
  '12': [
    'Tomato penne',
    'Simmer the tomatoes into a sauce. Save a scoop of plain pasta before mixing.',
  ],
  '13': ['Tomato skillet eggs', 'Make a mild tomato base for the eggs. Add chili at the table.'],
  '14': ['Tomato rice', 'Season a pan of rice with tomato and cumin. Serve with black beans.'],
  '23': [
    'Pasta frittata',
    'Turn short pasta and eggs into a skillet dinner. Slice into wedges to share.',
  ],
  '24': [
    'Rice pilaf with pasta',
    'Toast broken vermicelli and cook in broth before adding rice. Serve with greens.',
  ],
  '34': [
    'Egg fried rice',
    'Scramble the eggs separately. Fold into the hot rice and finish with scallions.',
  ],
}
export function Kitchen() {
  const [picked, set] = useState([0, 1])
  const idea = ideas[[...picked].sort().join('')]
  return (
    <section className="kitchen-example">
      <div>
        <h4 className="lesson-title">
          What’s in <em>your fridge?</em>
        </h4>
        <p className="me-copy">
          Pick two ingredients for a sample dinner. Choose the spinach first if it’s still fresh and
          needs using soon.
        </p>
        <div className="food-picker" role="group" aria-label="Choose two ingredients">
          {foods.map((food, i) => {
            const selected = picked.includes(i)
            const Icon = selected ? Check : Plus
            return (
              <button
                type="button"
                key={food}
                aria-pressed={selected}
                onClick={() =>
                  set(selected ? picked.filter((n) => n !== i) : [...picked.slice(-1), i])
                }
              >
                <Icon size={17} />
                {food}
              </button>
            )
          })}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="idea">
        <p className="me-kicker">{idea ? 'Tonight’s idea' : 'Your ingredients'}</p>
        <h3>{idea?.[0] || (picked.length ? 'Pick one more' : 'Choose a pair')}</h3>
        <p>{idea?.[1] || 'Choose any two ingredients to see a dinner you could make.'}</p>
        <small>Sample only · Your choices stay in this browser.</small>
      </div>
    </section>
  )
}
