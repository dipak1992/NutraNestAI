'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useId, useRef, useState } from 'react'
import {
  ArrowRight,
  Camera,
  Clock3,
  ImagePlus,
  Plus,
  SlidersHorizontal,
  UsersRound,
  X,
  LoaderCircle,
  ChefHat,
} from 'lucide-react'
import { getFeatures } from '@/lib/pillars/config'
import { dinnerMemory } from '@/lib/instant/memory'
import { parseEntry, parseItem } from '@/lib/instant/ingredients'
import type { recommend, Options } from '@/lib/instant/recommend'
import { trackEvent } from '@/lib/analytics'
import { DinnerView, type Memory } from './DinnerView'
import s from './meal.module.css'

type Result = ReturnType<typeof recommend> & { notice?: string }
type Props = {
  paid?: boolean
  favorite?: Memory
  user?: string
  defaultCuisine?: string
  highProtein?: boolean
  startingGoal?: string
  servings?: number
  initial?: string[]
  limits?: string[]
  compact?: boolean
  picky?: boolean
}
const sample = ['eggs', 'spinach', 'cheddar cheese', 'rice', 'chicken breast', 'bell pepper']
type Stock = {
  name: string
  quantity?: number | string
  unit?: string
  expires_at?: string
  expiresAt?: string
  status?: string
  estimate?: string
  confidence?: number
}
function label(row: Stock) {
  return [row.quantity, row.unit, row.name].filter((x) => x != null && x !== '').join(' ')
}
function unique(values: string[]) {
  return Array.from(new Set(values.map((x) => x.trim().toLowerCase()).filter(Boolean)))
}

export function InstantMeal({
  user,
  paid = false,
  favorite,
  servings = 3,
  defaultCuisine = '',
  highProtein = false,
  startingGoal,
  initial = [],
  limits = [],
  compact = false,
  picky = false,
}: Props) {
  const features = getFeatures(paid ? 'pro' : 'free')
  const key = 'mealease:dinner:v1:' + (user ?? 'guest')
  const ingredientId = useId()
  const [memory, setMemory] = useState<Memory | null>(favorite ?? null)
  const [text, setText] = useState('')
  const [items, updateItems] = useState(() => unique(initial))
  const [avoid, setAvoid] = useState('')
  const [people, setPeople] = useState(Math.min(12, Math.max(1, servings)))
  const [minutes, setMinutes] = useState(20)
  const [only, setOnly] = useState(true)
  const [separate, setSeparate] = useState(picky)
  const [equipment, setEquipment] = useState<Options['equipment']>('stove')
  const [cuisine, setCuisine] = useState(defaultCuisine)
  const [ai, setAi] = useState(false)
  const [estimates, setEstimates] = useState<Record<string, string>>({})
  const [goal, setGoal] = useState(startingGoal ?? (highProtein ? 'protein' : picky ? 'picky' : 'quick'))
  const [showOptions, setShowOptions] = useState(false)
  const [stock, setStock] = useState<Stock[]>([])
  const [priority, setPriority] = useState<string[]>([])
  const [busy, setBusy] = useState('')
  const [note, setNote] = useState('')
  const [result, setResult] = useState<Result>()
  const [index, setIndex] = useState(0)
  const [recent, setRecent] = useState<string>()
  const [edit, setEdit] = useState<number>()
  const [photo, setPhoto] = useState(false)
  const [detected, setDetected] = useState(initial.length > 0)
  const camera = useRef<HTMLInputElement>(null),
    upload = useRef<HTMLInputElement>(null),
    editor = useRef<HTMLTextAreaElement>(null)
  const root = useRef<HTMLElement>(null)
  const pending = useRef<AbortController | null>(null)
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? 'null')
      const parsed = dinnerMemory.safeParse(stored)
      if (!paid && parsed.success) setMemory(parsed.data)
    } catch {
      /* Private browsing may disable storage. */
    }
    return () => pending.current?.abort()
  }, [key, paid])
  function announce(message: string) {
    setNote(message)
  }
  async function remember(next: Memory | null) {
    if (features.householdMemory) {
      const saved = await request(
        '/api/household/dinner',
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) },
        'Updating Household Memory…',
      )
      if (saved?.ok) {
        setMemory(next)
        announce(next ? 'Saved in Household Memory.' : 'Removed from Household Memory.')
      }
      return
    }

    try {
      if (next) localStorage.setItem(key, JSON.stringify(next))
      else localStorage.removeItem(key)
      setMemory(next)
      announce(
        next
          ? 'Saved on this device. Your next search will favor this version when it fits.'
          : 'Removed from this device.',
      )
    } catch {
      announce('Storage is unavailable. You can still cook this meal.')
    }
  }
  function goTop() {
    requestAnimationFrame(() => {
      root.current?.focus({ preventScroll: true })
      root.current?.scrollIntoView({ block: 'start' })
    })
  }
  function setItems(next: string[]) {
    setResult(undefined)
    updateItems(next)
  }
  function reset() {
    setResult(undefined)
    setIndex(0)
    setNote('')
    goTop()
  }
  function append(raw: string) {
    const parsed = parseEntry(raw)
    const entries = unique([...items, ...parsed.items])
    if (entries.length > 40 || entries.some((x) => x.length > 80)) {
      announce('Use up to 40 ingredients, each under 81 characters.')
      return false
    }
    if (parsed.people !== undefined && (parsed.people < 1 || parsed.people > 12)) {
      announce('Choose 1 to 12 people.')
      return false
    }
    if (parsed.minutes === 0) {
      announce('Enter a positive time, or select Any time.')
      return false
    }
    if (parsed.people) setPeople(parsed.people)
    if (parsed.minutes) setMinutes(parsed.minutes)
    if (parsed.avoid.length) {
      setAvoid(unique([...avoid.split(','), ...parsed.avoid]).join(', '))
      setShowOptions(true)
    }
    if (parsed.picky) {
      setGoal('picky')
      setSeparate(true)
      setShowOptions(true)
    }
    setItems(entries)
    setText('')
    setNote(
      entries.length < items.length + parsed.items.length
        ? 'Repeated entries were combined. Check the totals.'
        : '',
    )
    return true
  }
  async function request(path: string, init: RequestInit, label: string) {
    if (pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(label)
    setNote('')
    const timeout = setTimeout(() => controller.abort(), path === '/api/start-plan' && ai ? 68000 : 30000)
    try {
      const response = await fetch(path, { ...init, signal: controller.signal })
      if ([400, 413, 415].includes(response.status) && path.includes('/scan/'))
        throw new Error('We couldn’t read this file. Try a different JPG, PNG or WebP.')
      if (response.status === 402 && path.includes('/scan/'))
        throw new Error('Your scan allowance is used up. Type your ingredients to keep going.')
      if (response.status === 429) throw new Error('Limit reached. Try again later or continue by hand.')
      if (response.status === 401)
        throw new Error('Sign in again to use your saved food, or type ingredients.')
      if (!response.ok) throw new Error('Could not finish. Try again or type your ingredients below.')
      return await response.json()
    } catch (error) {
      announce(
        controller.signal.aborted
          ? 'Stopped waiting. Try again or type your ingredients.'
          : error instanceof Error && error.name === 'Error'
            ? error.message
            : 'Connection failed. Your list is still here.',
      )
    } finally {
      clearTimeout(timeout)
      pending.current = null
      setBusy('')
    }
  }
  async function scan(file?: File) {
    if (!file) {
      announce('Camera unavailable? Choose a photo or type ingredients.')
      return
    }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      announce('Choose a JPG, PNG or WebP up to 5 MB, or type ingredients.')
      return
    }
    const data = new FormData()
    data.append('image', file)
    data.append('mode', 'ingredients')
    const res = await request(
      user ? '/api/scan/fridge' : '/api/scan/demo',
      { method: 'POST', body: data },
      'Reading ingredients…',
    )
    if (!res) return
    const rows: Stock[] = Array.isArray(res.ingredients)
      ? res.ingredients.filter((r: Stock) => typeof r?.name === 'string' && r.name.trim())
      : []
    if (!rows.length) {
      announce('No ingredients detected. Use a clearer photo or type below.')
      return
    }
    const hints = { ...estimates }
    for (const row of rows) {
      const name = row.name.trim().toLowerCase()
      if (!items.includes(name))
        hints[name] =
          (row.confidence == null || row.confidence < 0.8 ? 'Check name' : 'Photo') +
          (row.estimate ? ' · about ' + row.estimate : '')
    }
    setEstimates(hints)
    setItems(unique([...items, ...rows.map((row) => row.name)]))
    setDetected(true)
    setPhoto(false)
    trackEvent('instant_scan_review')
  }
  async function loadStock(kind: 'pantry' | 'leftovers') {
    setStock([])
    const res = await request('/api/' + kind, { cache: 'no-store' }, 'Checking your ' + kind + '…')
    if (!res) return
    const list: Stock[] = kind === 'pantry' ? res.data : res
    if (!Array.isArray(list)) {
      announce('Could not read saved food. Try again or type your ingredients.')
      return
    }
    const valid = list
      .filter((row) => row?.name && Number(row.quantity ?? 1) > 0)
      .filter((row) =>
        kind === 'pantry'
          ? !row.expires_at || new Date(row.expires_at + 'T23:59:59').getTime() > Date.now()
          : row.status === 'active' && new Date(row.expiresAt ?? '') > new Date(),
      )
    setStock(valid)
    announce(
      valid.length
        ? 'Choose items to add. For leftovers, confirm the ingredients and preparation state.'
        : 'Nothing available here. Type what you have instead.',
    )
  }
  async function find(changes: Partial<Options> = {}) {
    if (text.trim()) {
      append(text)
      return
    }
    if (!items.length) {
      editor.current?.focus()
      announce('Enter ingredients first or try the sample.')
      return
    }
    const dietary = unique([...limits, ...avoid.split(/[,;\n]/)])
    if (
      dietary.length > 20 ||
      dietary.some((x) => x.length > 80) ||
      items.length > 40 ||
      items.some((x) => x.length > 80)
    ) {
      announce('Review your list. Use at most 40 items and 20 exclusions, each up to 80 characters.')
      return
    }
    const instant = {
      minutes,
      only,
      separate,
      equipment,
      ai,
      cuisine: cuisine || undefined,
      goal,
      priority: priority.filter((p) => items.includes(p)),
      favorite: memory?.id,
      recent,
      ...changes,
    }
    // A retry after a timeout should never silently request another paid suggestion.
    if (ai) setAi(false)
    const res: Result = await request(
      '/api/start-plan',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ householdSize: people, pantryItems: items, dietary, instant }),
      },
      'Matching your ingredients…',
    )
    if (!res) return
    if (res.notice) announce(res.notice)
    setResult(res)
    setIndex(0)
    goTop()
    trackEvent('instant_results', { count: res.choices.length, repeated: !!res.choices[0]?.favorite })
  }
  const active = result?.choices[index]
  const fileProps = {
    type: 'file',
    accept: 'image/jpeg,image/png,image/webp',
    hidden: true,
    onCancel: () => announce('No photo selected. You can still type your ingredients.'),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      void scan(e.target.files?.[0])
      e.target.value = ''
    },
  }
  const status = (
    <>
      {busy && (
        <div className={s.notice} role="status">
          <LoaderCircle size={18} />
          {busy}
          <button className={s.link} onClick={() => pending.current?.abort()}>
            Cancel
          </button>
        </div>
      )}
      {note && (
        <p className={s.notice} role="status">
          {note}
        </p>
      )}
    </>
  )
  const Heading = compact ? 'h2' : 'h1'
  return (
    <section className={s.shell} data-compact={compact} ref={root} aria-label="Instant Meal" tabIndex={-1}>
      {active && result ? (
        <DinnerView
          key={active.meal.id}
          dinner={active}
          options={result.choices}
          choose={(i) => {
            setIndex(i)
            setNote('')
            goTop()
          }}
          back={reset}
          pass={() => {
            setRecent(active.meal.id)
            reset()
          }}
          memory={memory}
          paid={paid}
          remember={remember}
          user={user}
          separate={separate}
        />
      ) : (
        <div className={s.hero}>
          <div>
            <span className={s.kicker}>
              <ChefHat size={18} aria-hidden /> Instant Meal
            </span>
            <Heading className={s.headline}>
              {compact ? (
                'What’s for dinner?'
              ) : (
                <>
                  What can I cook <em>with what I have?</em>
                </>
              )}
            </Heading>
            <p className={s.intro}>
              Type what you have or scan a photo. Get one dinner for everyone, then adjust each plate.
            </p>
            <fieldset
              aria-label="Dinner ingredients and preferences"
              onChange={() => setResult(undefined)}
              disabled={!!busy}
              className={s.controls}
            >
              <div className={s.row}>
                <button className={s.primary} onClick={() => setPhoto(!photo)} aria-expanded={photo}>
                  <Camera size={20} /> Scan ingredients
                </button>
                <button
                  className={s.secondary}
                  onClick={() => {
                    setPhoto(false)
                    editor.current?.focus()
                  }}
                >
                  Type ingredients
                </button>
              </div>
              {photo && (
                <div className={s.panel}>
                  <div className={s.row}>
                    <button className={s.secondary} onClick={() => camera.current?.click()}>
                      <Camera size={18} />
                      Take photo
                    </button>
                    <button className={s.secondary} onClick={() => upload.current?.click()}>
                      <ImagePlus size={18} />
                      Upload photo
                    </button>
                  </div>
                  <small>
                    JPG, PNG or WebP up to 5 MB. If camera access is blocked, upload or type below.
                  </small>
                </div>
              )}
              <input {...fileProps} ref={camera} capture="environment" aria-label="Camera" />
              <input {...fileProps} ref={upload} aria-label="Upload ingredients" />
              {user && features.pantryMeals && features.smartLeftovers && (
                <div className={s.row}>
                  <button className={s.link} onClick={() => loadStock('pantry')}>
                    From pantry
                  </button>
                  <button className={s.link} onClick={() => loadStock('leftovers')}>
                    Use leftovers
                  </button>
                </div>
              )}
              {!!stock.length && (
                <div className={s.row}>
                  {stock.map((row, i) => (
                    <button
                      className={s.pill}
                      key={i}
                      disabled={items.includes(label(row).toLowerCase())}
                      onClick={() => {
                        const entry = label(row).toLowerCase()
                        setItems(unique([...items, entry]))
                        if (
                          row.expiresAt ||
                          (row.expires_at && new Date(row.expires_at).getTime() < Date.now() + 172800000)
                        )
                          setPriority(unique([...priority, entry]))
                      }}
                    >
                      <Plus size={14} />
                      {label(row)}
                    </button>
                  ))}
                </div>
              )}
              <label className={s.label} htmlFor="instant-items">
                What’s in your kitchen?
              </label>
              <div className={s.inputBox}>
                <textarea
                  ref={editor}
                  id="instant-items"
                  value={text}
                  rows={2}
                  maxLength={1400}
                  placeholder="3 eggs, cooked rice, frozen peas…"
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault()
                      append(text)
                    }
                  }}
                />
                <button
                  aria-label="Add ingredients"
                  className={s.add}
                  disabled={!text.trim()}
                  onClick={() => append(text)}
                >
                  <Plus size={22} />
                </button>
              </div>
              {!items.length && (
                <button className={s.link} onClick={() => append(sample.join(', '))}>
                  Try with sample ingredients <ArrowRight size={16} />
                </button>
              )}
              {!!items.length && (
                <>
                  <small>
                    {detected ? 'Review photo guesses. Enter confirmed amounts by hand. ' : ''}Select an
                    ingredient to edit its quantity or preparation.
                  </small>
                  <div className={s.row}>
                    {items.map((item, i) =>
                      edit === i ? (
                        <input
                          key={i}
                          autoFocus
                          className={s.edit}
                          aria-label="Edit ingredient"
                          defaultValue={item}
                          maxLength={80}
                          onBlur={(e) => {
                            setItems(unique(items.map((v, j) => (j === i ? e.target.value : v))))
                            setEdit(undefined)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') e.currentTarget.blur()
                            if (e.key === 'Escape') {
                              e.currentTarget.value = item
                              e.currentTarget.blur()
                            }
                          }}
                        />
                      ) : (
                        <span className={s.chip} key={i}>
                          <button
                            aria-label={item}
                            aria-describedby={`${ingredientId}-edit-${i}`}
                            onClick={() => setEdit(i)}
                          >
                            {item}
                            <span id={`${ingredientId}-edit-${i}`}>
                              <span className="sr-only">Edit ingredient </span>
                              {estimates[item] && <small>{estimates[item]}</small>}
                            </span>
                          </button>
                          <button
                            aria-label={'Remove ' + item}
                            onClick={() => setItems(items.filter((_, j) => i !== j))}
                          >
                            <X size={15} />
                          </button>
                        </span>
                      ),
                    )}
                  </div>
                  {items.some((i) => parseItem(i).name === 'rice' && !parseItem(i).state) && (
                    <small>Is your rice cooked? Edit “rice” to “cooked rice” to use it in quick meals.</small>
                  )}
                </>
              )}
              <div className={s.row}>
                <label className={s.select}>
                  <UsersRound size={17} />
                  <select aria-label="People" value={people} onChange={(e) => setPeople(+e.target.value)}>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1} {i ? 'people' : 'person'}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={s.select}>
                  <Clock3 size={17} />
                  <select
                    aria-label="Maximum time"
                    value={minutes}
                    onChange={(e) => setMinutes(+e.target.value)}
                  >
                    {Array.from(new Set([15, 20, 30, 45, 0, minutes])).map((n) => (
                      <option key={n} value={n}>
                        {n ? n + ' min' : 'Any time'}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className={s.link}
                  aria-expanded={showOptions}
                  onClick={() => setShowOptions(!showOptions)}
                >
                  <SlidersHorizontal size={16} /> Preferences
                </button>
              </div>
              {showOptions && (
                <div className={s.panel}>
                  <label>
                    Allergies or exclusions
                    <input
                      value={avoid}
                      onChange={(e) => setAvoid(e.target.value)}
                      placeholder="e.g. eggs, dairy, vegetarian"
                    />
                  </label>
                  <label>
                    Preference
                    <select
                      aria-label="Preference"
                      value={goal}
                      onChange={(e) => {
                        setGoal(e.target.value)
                        if (e.target.value === 'picky') setSeparate(true)
                      }}
                    >
                      <option value="quick">Quick & easy</option>
                      <option value="picky">Picky eaters</option>
                      <option value="protein">Higher protein</option>
                      <option value="budget">Budget friendly</option>
                      <option value="leftovers">Use leftovers</option>
                    </select>
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={separate}
                      onChange={(e) => setSeparate(e.target.checked)}
                    />{' '}
                    Serve components separately
                  </label>
                  <label>
                    Kitchen equipment
                    <select
                      value={equipment}
                      onChange={(e) => setEquipment(e.target.value as Options['equipment'])}
                    >
                      <option value="stove">Stove</option>
                      <option value="oven">Stove and oven</option>
                      <option value="none">No cooking required</option>
                    </select>
                  </label>
                  <label>
                    Preferred cuisine
                    <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                      <option value="">Any cuisine</option>
                      {['American', 'Asian', 'Indian', 'Italian', 'Mediterranean', 'Mexican', 'Nepali'].map(
                        (c) => (
                          <option key={c} value={c.toLowerCase()}>
                            {c}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  {user && (
                    <label>
                      <input type="checkbox" checked={ai} onChange={(e) => setAi(e.target.checked)} /> Try an
                      AI combination
                      <small>
                        Uses a Tonight swap when requested, even if no new recipe fits. Only supported
                        ingredient names and cooking preferences are sent.
                      </small>
                    </label>
                  )}
                </div>
              )}
              {servings > 12 && <small>Recipes serve up to 12. Confirm the size of this batch.</small>}
              {(limits.length > 0 || avoid) && (
                <small>Excluding or filtering for {unique([...limits, avoid]).join(', ')}</small>
              )}
              {memory && (
                <small>
                  Last favorite · {memory.title}{' '}
                  {!items.length &&
                    Array.isArray(memory.ingredients) &&
                    memory.ingredients.every((v) => typeof v === 'string') && (
                      <button
                        className={s.link}
                        onClick={() => {
                          setItems(unique(memory.ingredients ?? []))
                          announce(
                            'Check what you still have. Remove anything missing and update the amounts.',
                          )
                        }}
                      >
                        Review these ingredients
                      </button>
                    )}
                  <button className={s.link} onClick={() => remember(null)}>
                    Forget
                  </button>
                </small>
              )}
              {(items.length > 0 || text.trim()) && (
                <>
                  {!showOptions && !limits.length && !avoid && (
                    <small>Add allergies or exclusions in Preferences before choosing a dinner.</small>
                  )}
                  <label className={s.check}>
                    <input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />
                    Cook now · Use only what I have
                  </label>
                  <button className={s.primary} onClick={() => find()}>
                    {text.trim() ? 'Review ingredients' : 'Find my dinner'} <ArrowRight size={18} />
                  </button>
                </>
              )}
              {result && !active && (
                <div role="status" className={s.panel}>
                  <strong>No matching dinner yet</strong>
                  {result.unresolved.length ? (
                    <p>
                      We can’t verify these restrictions yet: {result.unresolved.join(', ')}. Check
                      ingredients and labels independently.
                    </p>
                  ) : (
                    <>
                      {result.nextTime && (
                        <button
                          className={s.link}
                          onClick={() => {
                            setMinutes(result.nextTime!)
                            find({ minutes: result.nextTime })
                          }}
                        >
                          Allow {result.nextTime} minutes
                        </button>
                      )}
                      {result.nextShopping && (
                        <button
                          className={s.link}
                          onClick={() => {
                            setOnly(false)
                            find({ only: false })
                          }}
                        >
                          Show a meal needing {result.nextShopping.join(', ')}
                        </button>
                      )}
                      {!result.nextTime && !result.nextShopping && (
                        <p>Try another ingredient or check the preparation state. We kept your exclusions.</p>
                      )}
                    </>
                  )}
                  <Link href="/meals" className={s.link}>
                    Browse all recipes separately
                  </Link>
                  <small>Library recipes don’t use these filters.</small>
                </div>
              )}
            </fieldset>
            {status}
          </div>
          {!compact && (
            <div className={s.heroPhoto}>
              <Image
                src="/instant/omelette.webp"
                alt="A folded omelette with spinach and melted cheddar"
                fill
                priority
                sizes="(max-width: 760px) 95vw, 48vw"
              />
              <div className={s.caption}>
                <span>From the sample fridge</span>
                <strong>Spinach & cheddar omelette</strong>
                <span>12 min · 3 ingredients</span>
              </div>
            </div>
          )}
        </div>
      )}
      {active && status}
    </section>
  )
}
