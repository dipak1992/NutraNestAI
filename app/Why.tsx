import { ArrowDownRight, ArrowRight, Check } from 'lucide-react'
const rows = [
  [
    'Before dinner',
    'List what you have and ask for ideas.',
    'Pick from your kitchen list. Check the quantities and see what’s missing before you start.',
  ],
  [
    'At the stove',
    'Ask for a variation for each person.',
    'Follow one set of cooking steps. Check each person’s portion and keep a serving plain if needed.',
  ],
  [
    'After dinner',
    'Write down what you used and what everyone liked.',
    'Confirm what you used, save leftovers and rate the meal for each person.',
  ],
  [
    'Tomorrow',
    'Bring the updated list back to the conversation.',
    'Start from the kitchen you updated last night, with leftovers ready to use.',
  ],
]
export function Why() {
  return (
    <section id="why" className="me-wrap me-why">
      <p className="me-kicker">Why MealEase</p>
      <h2 className="me-title">
        Why use MealEase when I can <em>ask ChatGPT?</em>
      </h2>
      <p className="me-copy">
        For an occasional recipe, a chat may be all you need. MealEase is for the nights you want your
        kitchen list, family preferences and cooking steps together, ready to use again.
      </p>
      <div className="me-compare">
        <div className="me-colheads">
          <span>Your evening</span>
          <span>A recipe chat in ChatGPT</span>
          <span>In MealEase for iPhone</span>
        </div>
        {rows.map(([when, chat, app]) => (
          <div key={when}>
            <h3>{when}</h3>
            <p>
              <b>Example in ChatGPT</b>
              {chat}
            </p>
            <p>
              <b>In MealEase</b>
              <Check size={18} />
              {app}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-2xl leading-7">
          <strong>Start with Free.</strong> If you regularly plan several dinners or need more
          personalized meals, that’s when Premium may be worth it.
        </p>
        <a className="me-link" href="#plans">
          Compare Free and Premium <ArrowDownRight size={18} />
        </a>
      </div>
      <a className="me-link mt-5" href="#savings">
        Check your own budget <ArrowRight size={16} />
      </a>
    </section>
  )
}
