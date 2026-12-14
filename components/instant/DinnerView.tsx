'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Salad, ArrowLeft, Clock3, UsersRound, Heart, Check, ChefHat } from 'lucide-react'
import type { Dinner } from '@/lib/instant/recommend'
import { portionPlan } from '@/lib/instant/portions'
import { trackEvent } from '@/lib/analytics'
import s from './meal.module.css'

import type { DinnerMemory as Memory } from '@/lib/instant/memory'
export type { Memory }
type Props = {
  dinner: Dinner
  options: Dinner[]
  choose: (i: number) => void
  back: () => void
  pass: () => void
  memory: Memory | null
  remember: (m: Memory | null) => void
  paid: boolean
  user?: string
  separate: boolean
}
export function DinnerView({
  dinner,
  options,
  choose,
  back,
  pass,
  memory,
  remember,
  user,
  paid,
  separate,
}: Props) {
  const { meal, needs, kcal, protein, picture } = dinner
  const saved = memory?.id === meal.id ? memory : null
  const [plates, setPlates] = useState<number[]>(() =>
    Array.from({ length: meal.servings }, (_, i) => (saved?.plates[i] === 0.75 ? 0.75 : 1)),
  )
  const [extra, setExtra] = useState(!!saved?.extra && dinner.extraEgg)
  const [soft, setSoft] = useState(!!saved?.soft)
  const [spicy, setSpicy] = useState(!!saved?.spicy)
  const [side, setSide] = useState(separate || !!saved?.separate)
  const [step, setStep] = useState(-1)
  const [savedList, setSavedList] = useState('')
  const [saving, setSaving] = useState(false)
  const [stored, setStored] = useState('')
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const cookPanel = useRef<HTMLDivElement>(null)
  function advance(next: number) {
    setStep(next)
    requestAnimationFrame(() => {
      cookPanel.current?.focus({ preventScroll: true })
      cookPanel.current?.scrollIntoView({ block: 'start' })
    })
  }
  const [copied, setCopied] = useState(false)
  const missing = needs.filter((n) => n.status === 'missing')
  const checks = needs.filter((n) => n.status === 'check')
  const labels = { have: 'Available', check: 'Check amount', missing: 'Need' }
  const cooking = meal.steps.filter((line) => line !== meal.tagline)
  const first = cooking.slice(0, -1)
  const steps = [
    ...first,
    ...(side ? [meal.tagline] : []),
    cooking[cooking.length - 1],
    ...(extra ? ['Cook one additional egg until firm. Add it to plate 1 only.'] : []),
    'Serve the portions below.' +
      (soft ? ' Mash or finely chop the cooked vegetables for a softer plate.' : '') +
      (spicy
        ? ' Keep the base mild. Offer chili flakes separately if you have them and they fit everyone’s restrictions.'
        : ''),
  ]
  const addedMinutes = extra ? dinner.toppingMinutes : 0
  const totalTime = meal.totalTime + addedMinutes
  const split = portionPlan(dinner, plates, extra)
  const portions = split.remaining.factor
  const completed = step === steps.length
  const alignment = ['center', 'left top', 'right top', 'left bottom', 'right bottom'][picture]
  const adjusted = {
    ...meal,
    portions: plates,
    estimatedNutrition: { kcal, protein },
    extraEgg: extra,
    steps,
    totalTime,
    cookTime: meal.cookTime + addedMinutes,
    ingredients: extra
      ? [...meal.ingredients, { name: 'egg', quantity: '1', unit: '', category: 'protein', fromPantry: true }]
      : meal.ingredients,
  }
  async function storeMeal() {
    setSaving(true)
    try {
      const response = await fetch('/api/content/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'tonight',
          meal: adjusted,
        }),
      })
      if (!response.ok) throw new Error()
      setStored(JSON.stringify(adjusted))
      setSavedList('Saved privately. Open Favorites to add this version to your week.')
    } catch {
      setSavedList('We couldn’t save this dinner. Check your connection and sign-in, then try again.')
    } finally {
      setSaving(false)
    }
  }
  async function groceries() {
    setAdding(true)
    try {
      const { useWeeklyPlanStore } = await import('@/lib/planner/store')
      const weekStart = useWeeklyPlanStore.getState().plan.weekStart
      const response = await fetch('/api/grocery-list', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weekStart,
          dinnerItems: missing.map((n) => ({
            name: n.name,
            quantity: n.short,
            unit: n.unit || 'unit',
            note: meal.title,
          })),
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.ok || result.schemaWarning) throw Error()
      setAdded(true)
      setSavedList('Added missing amounts to groceries for the week of ' + weekStart + '.')
    } catch {
      setSavedList('Could not confirm the update. Check your list before retrying or copy the missing items.')
    } finally {
      setAdding(false)
    }
  }
  function feedback() {
    remember({
      ingredients: needs.map((n) => n.name),
      id: meal.id,
      title: meal.title,
      separate: side,
      plates: plates.map((p) => (p === 0.75 ? 0.75 : 1)),
      extra,
      soft,
      spicy,
    })
    if (user)
      void fetch('/api/signal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          signal: 'cooked',
          mealId: meal.id,
          context: { cuisineType: meal.cuisineType, totalTime, separate: side, servings: meal.servings },
        }),
      })
        .then((r) => {
          if (!r.ok) throw new Error()
        })
        .catch(() => setSavedList('Cooking history could not sync.'))
    trackEvent('instant_cooked_liked', { repeat: !!saved, adapted: side || soft || spicy || extra })
  }
  async function save() {
    try {
      const { buildGroceryList } = await import('@/lib/planner/grocery')
      const today = new Date()
      const offset = (today.getDay() + 6) % 7
      const days = Array.from({ length: 7 }, (_, dayIndex) => {
        const d = new Date(today)
        d.setDate(today.getDate() - offset + dayIndex)
        const date = [
          d.getFullYear(),
          String(d.getMonth() + 1).padStart(2, '0'),
          String(d.getDate()).padStart(2, '0'),
        ].join('-')
        return {
          dayIndex,
          date,
          meal: dayIndex === offset ? adjusted : null,
        }
      })
      const weekStart = days[0].date
      const groceryList = buildGroceryList([meal], [], 'standard', weekStart)
      groceryList.items = groceryList.items.filter((i) => !i.isInPantry)
      localStorage.setItem(
        'mealease:first-plan',
        JSON.stringify({
          weekStart,
          plan: { id: 'start-' + weekStart, weekStart, days, generatedAt: today.toISOString() },
          groceryList,
          activation: { householdSize: meal.servings },
        }),
      )
      window.location.assign('/signup?next=/start/save')
    } catch {
      setSavedList('Cannot save on this device. Keep this tab open to cook.')
    }
  }
  return (
    <article className={s.result}>
      <div className={s.row}>
        <button className={s.link} onClick={back}>
          <ArrowLeft size={16} />
          Edit ingredients
        </button>
        {saved && (
          <span className={s.kicker}>
            <Heart size={16} />
            Cooked before
          </span>
        )}
      </div>
      <div className={s.grid}>
        <div>
          {picture < 0 ? (
            <div className={s.recipeMark}>
              <Salad size={54} aria-hidden />
              <strong>
                {dinner.source === 'ai'
                  ? 'AI combination'
                  : dinner.source === 'library'
                    ? 'Recipe library'
                    : 'From your kitchen'}
              </strong>
              <span>{needs.length} ingredients</span>
            </div>
          ) : (
            <div className={s.dishPhoto}>
              <Image
                src={picture ? '/instant/suppers.webp' : '/instant/omelette.webp'}
                alt={meal.title}
                fill
                sizes="(max-width:760px) 100vw, 44vw"
                style={{
                  objectFit: 'cover',
                  objectPosition: alignment,
                  transform: picture ? 'scale(2.03)' : 'none',
                  transformOrigin: alignment,
                }}
              />
            </div>
          )}
          {step < 0 && options.length > 1 && (
            <div className={s.choices}>
              <strong>Other dinners</strong>
              {options.map(({ meal: m }, i) =>
                m.id === meal.id ? null : (
                  <button className={s.link} key={m.id} onClick={() => choose(i)}>
                    {m.title} · {m.totalTime} min
                  </button>
                ),
              )}
            </div>
          )}
        </div>
        <div className={s.controls} tabIndex={-1} ref={cookPanel} style={{ scrollMarginTop: 80 }}>
          <span className={s.kicker}>
            {missing.length
              ? 'Shopping needed'
              : checks.length
                ? 'Check available quantity'
                : 'Ready to cook'}
          </span>
          <h2 className={s.title}>{meal.title}</h2>
          <div className={s.row}>
            <Clock3 size={17} />
            {totalTime} min · {meal.prepTime} prep <UsersRound size={17} />
            {meal.servings} · {meal.difficulty}
          </div>
          {step < 0 ? (
            <>
              <p>{meal.description}</p>
              <ul className={s.ingredients}>
                {needs.map((n) => (
                  <li key={n.name}>
                    <span>
                      {n.amount} {n.unit} {n.name}
                    </span>
                    <strong>
                      {labels[n.status]} {n.status === 'missing' && n.short + ' ' + n.unit}
                    </strong>
                  </li>
                ))}
              </ul>
              <small>
                Check ingredients, labels and storage before cooking. Estimates can’t confirm allergy safety.
              </small>
              {!!missing.length && (
                <button
                  className={s.link}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        missing.map((n) => [n.short, n.unit, n.name].filter(Boolean).join(' ')).join('\n'),
                      )
                      setCopied(true)
                    } catch {
                      setSavedList('Copy unavailable. Your missing items are marked above.')
                    }
                  }}
                >
                  {copied ? 'Copied missing items' : 'Copy missing items'}
                </button>
              )}
              <button
                className={s.primary}
                onClick={() => {
                  advance(0)
                  trackEvent('instant_cook_started', { repeat: !!saved })
                }}
              >
                <ChefHat size={19} /> Cook this
              </button>
            </>
          ) : completed ? (
            <div className={s.panel}>
              <h3 className={s.title}>How did it go?</h3>
              <p>{dinner.tip}</p>
              <button className={s.primary} onClick={feedback}>
                <Heart size={18} /> Remember this version
              </button>
              <small>
                Stores the recipe, ingredient names and plate choices{' '}
                {paid ? 'in your Household Memory' : 'on this device only'}. You can forget them in the
                ingredient editor.
              </small>
              <button
                className={s.link}
                onClick={() => {
                  if (saved) remember(null)
                  trackEvent('instant_cooked_pass')
                  pass()
                }}
              >
                Try something else next time
              </button>
            </div>
          ) : (
            <div className={s.panel} aria-live="polite" aria-atomic="true">
              <strong>
                Step {step + 1} of {steps.length}
              </strong>
              <progress aria-label="Cooking progress" value={step + 1} max={steps.length} />
              <p className={s.step}>{steps[step]}</p>
              <div className={s.row}>
                <button className={s.secondary} onClick={() => advance(step - 1)}>
                  Back
                </button>
                <button className={s.primary} onClick={() => advance(step + 1)}>
                  {step === steps.length - 1 ? 'Finished cooking' : 'Next step'}
                  <Check size={18} />
                </button>
              </div>
              <details>
                <summary>Ingredients</summary>
                {extra && <p>1 extra egg for plate 1</p>}
                {needs.map((n) => (
                  <p key={n.name}>
                    {n.amount} {n.unit} {n.name}
                  </p>
                ))}
              </details>
            </div>
          )}
          <div className={s.panel}>
            <strong>One dinner, individual plates</strong>
            <small>
              {kcal === null ? (
                'Nutrition unavailable for this recipe. Portions are shares of the batch.'
              ) : (
                <>
                  Estimated per serving · {kcal} kcal · {protein} g protein
                </>
              )}
            </small>
            {split.plates.map(({ factor, kcal: plateKcal, protein: plateProtein }, i) => (
              <label key={i} className={s.plate}>
                Plate {i + 1}
                <select
                  disabled={step >= 0}
                  aria-label={'Portion for plate ' + (i + 1)}
                  value={factor}
                  onChange={(e) => setPlates(plates.map((f, j) => (i === j ? +e.target.value : f)))}
                >
                  <option value={1}>Regular</option>
                  <option value={0.75}>Three quarters (¾)</option>
                </select>
                <span>
                  {plateKcal !== null && plateProtein !== null ? (
                    <>
                      ~{Math.round(plateKcal)} kcal · {Math.round(plateProtein * 10) / 10} g protein
                    </>
                  ) : (
                    factor + ' serving'
                  )}
                </span>
              </label>
            ))}
            <details>
              <summary>Ingredient shares by plate</summary>
              <small>Approximate shares of the original ingredients, before cooking.</small>
              {split.plates.map((plate, i) => (
                <p key={i}>
                  <strong>Plate {i + 1}</strong> ·{' '}
                  {plate.ingredients
                    .map((n) => [Number(n.amount.toFixed(3)), n.unit, n.name].filter(Boolean).join(' '))
                    .join(', ')}
                </p>
              ))}
            </details>
            {plates.some((f) => f < 1) && (
              <small>
                Set aside {portions} {portions === 1 ? 'serving' : 'servings'} for later.
              </small>
            )}
            {step < 0 && (
              <>
                <label>
                  <input type="checkbox" checked={side} onChange={(e) => setSide(e.target.checked)} />{' '}
                  Separate components
                </label>
                {side && <small>{meal.tagline}</small>}
                <label>
                  <input type="checkbox" checked={soft} onChange={(e) => setSoft(e.target.checked)} /> Softer
                  texture
                </label>
                <label>
                  <input type="checkbox" checked={spicy} onChange={(e) => setSpicy(e.target.checked)} /> Mild
                  base, optional heat on the side
                </label>
                {dinner.extraEgg && (
                  <label>
                    <input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} />{' '}
                    Extra egg for plate 1 (+{dinner.toppingMinutes} min, +72 kcal, +6.3 g protein)
                  </label>
                )}
              </>
            )}
            <small>
              Estimates use equal shares before adjustments. Actual values vary by ingredients and portion.
              Optional seasonings excluded.
            </small>
          </div>
          {!user && step < 0 && (
            <button className={s.link} onClick={save}>
              Sign up to save this first plan
            </button>
          )}
          {user && (
            <div className={s.row}>
              {stored === JSON.stringify(adjusted) ? (
                <Link href="/saved" className={s.link}>
                  Open Favorites
                </Link>
              ) : (
                <button className={s.secondary} disabled={saving} onClick={storeMeal}>
                  {saving ? 'Saving…' : 'Save to Favorites'}
                </button>
              )}
              {paid && !!missing.length && !added && (
                <button className={s.link} disabled={adding} onClick={groceries}>
                  {adding ? 'Updating groceries…' : 'Add missing items to groceries'}
                </button>
              )}
            </div>
          )}
          {user && (
            <Link className={s.link} href="/grocery-list">
              Open grocery list
            </Link>
          )}
          {savedList && <p role="status">{savedList}</p>}
        </div>
      </div>
    </article>
  )
}
