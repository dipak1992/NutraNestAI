'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import dynamic from 'next/dynamic'
import { Nearby } from './Nearby'

const loading = () => <p role="status">Loading example…</p>
const Kitchen = dynamic(() => import('./Kitchen').then((m) => m.Kitchen), { loading })
const WeekPreview = dynamic(() => import('./WeekPreview').then((m) => m.WeekPreview), { loading })

function Lesson({ kitchen }: { kitchen: boolean }) {
  const [opened, setOpened] = useState(false)
  return (
    <details
      onToggle={(e) => {
        if (e.currentTarget.open) setOpened(true)
      }}
    >
      <summary>
        {kitchen ? 'Try a sample ingredient pair' : 'See how a swap changes the list'}
      </summary>
      <noscript>
        {kitchen
          ? 'Try spinach with tomatoes for penne.'
          : 'A different dinner changes the ingredients on your shopping list.'}{' '}
        Enable JavaScript to try this example.
      </noscript>
      {opened && (kitchen ? <Kitchen /> : <WeekPreview />)}
    </details>
  )
}

type Screen = [string, number, string, string, string]
const chapters: { id: string; label: string; screens: Screen[] }[] = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    screens: [
      [
        'w1/kitchen',
        844,
        'Kitchen',
        'Check how much spinach and tomato you have. Skip ahead two screens to see what needs a closer look today.',
        'My Kitchen lists spinach, tomatoes and eggs.',
      ],
      [
        'w1/receipt',
        844,
        'Receipts',
        'Check the items and prices on a sample receipt before saving groceries.',
        'A demonstration purchase awaits confirmation.',
      ],
      [
        'w2/kitchen',
        792,
        'Use soon',
        'In this kitchen, broccoli needs a look today. Decide whether to use it after checking the food and its storage.',
        'Broccoli marked for review above the produce list.',
      ],
    ],
  },
  {
    id: 'dinner',
    label: 'Dinner',
    screens: [
      [
        'w2/cook',
        776,
        'Tomato & spinach penne',
        'Choose a dinner that fits what you have. Follow each step and set a timer while the penne cooks.',
        'Step two of four calls for 320 grams of pasta.',
      ],
      [
        'w1/nutrition',
        844,
        'Nutrition estimates',
        'For some recipes, like these chickpea pockets, you can check estimates per serving. Ingredients and portions change the numbers.',
        'Example meal with estimated nutrients.',
      ],
    ],
  },
  {
    id: 'portions',
    label: 'Plates',
    screens: [
      [
        'w1/family',
        844,
        'Family plates',
        'Adjust portions in quarters before serving. This two-person example leaves a quarter serving to share.',
        'One portion and three quarters of another are allocated.',
      ],
      [
        'w2/feedback',
        637,
        'Family feedback',
        'After dinner, record what each diner thought. Notes about time or cost can help with the next plan.',
        'Four separate feedback choices and dinner notes.',
      ],
    ],
  },
  {
    id: 'week',
    label: 'Week',
    screens: [
      [
        'w2/week',
        732,
        'Weekly plan',
        'Put the penne on Tuesday. Choose three, five or seven nights and see what the rest of the week needs.',
        'Three dinners with four grocery items needed.',
      ],
      [
        'w2/alternatives',
        813,
        'Dinner swaps',
        'When plans change, compare another dinner by time and what you have on hand.',
        'Dinner alternatives with available and missing ingredients.',
      ],
    ],
  },
  {
    id: 'shopping',
    label: 'Shopping',
    screens: [
      [
        'w2/groceries',
        734,
        'Review groceries',
        'Check the missing spinach, lemons, cottage cheese and pitas before you update Shopping.',
        'Four ingredients grouped by department awaiting review.',
      ],
      [
        'w2/shopping',
        759,
        'At the store',
        'In a separate shopping example, review amounts and mark what you bought by aisle.',
        'Produce, pantry items and two purchased tomatoes.',
      ],
    ],
  },
  {
    id: 'leftovers',
    label: 'Leftovers',
    screens: [
      [
        'w2/leftovers',
        608,
        'Keep track of extras',
        'After cooking, review what you used and record extra portions. Here, two cups of rice are saved for another meal.',
        'Saved cooked rice with a reminder to check the original dates.',
      ],
      [
        'w2/freshness',
        664,
        'Freshness reminders',
        'A reminder can prompt a closer look. Check dates and storage yourself before using any food.',
        'An egg has no review date and needs attention.',
      ],
    ],
  },
]
const slides = chapters.flatMap(({ screens }, step) =>
  screens.map(([path, height, title, caption, alt]) => ({
    path,
    height,
    title,
    caption,
    alt,
    step,
  })),
)
const first = (step: number) => slides.findIndex((s) => s.step === step)
export function Walkthrough() {
  const [index, set] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [missing, fail] = useState('')
  const { path, height, title, caption, alt, step } = slides[index]
  const start = useRef<[number, number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function jump(event?: Event) {
      const link = event?.target instanceof Element ? event.target.closest('a') : null
      if (
        event?.type === 'click' &&
        (!link || link.pathname !== '/' || link.origin !== location.origin)
      )
        return
      // A changed fragment fires hashchange after the click. Handling both can
      // rewind a slide the visitor has already advanced with the keyboard.
      if (link && (link.hash !== location.hash || event?.defaultPrevented)) return
      const id = location.hash.slice(1)
      const n = chapters.findIndex((c) => c.id === id)
      if (n >= 0 || ['features', 'how-it-works'].includes(id)) set(first(Math.max(n, 0)))
    }
    jump()
    window.addEventListener('hashchange', jump)
    document.addEventListener('click', jump)
    return () => {
      window.removeEventListener('hashchange', jump)
      document.removeEventListener('click', jump)
    }
  }, [])
  function advance(change: number) {
    set((i) => (i + change + slides.length) % slides.length)
  }
  const [failedZoom, setFailedZoom] = useState('')
  const screenshot = (large: boolean) => (
    <Image
      key={path}
      unoptimized
      src={'/' + path + '.webp'}
      onError={() => (large ? setFailedZoom(path) : fail(path))}
      alt={alt}
      width={path.startsWith('w1') ? 390 : 512}
      height={height}
    />
  )
  const controls = (
    <div className="screen-controls">
      <button type="button" aria-label="Previous screen" onClick={() => advance(-1)}>
        <ArrowLeft />
      </button>
      <span aria-live="polite">
        {index + 1} / {slides.length}
      </span>
      <button type="button" aria-label="Next screen" onClick={() => advance(1)}>
        <ArrowRight />
      </button>
    </div>
  )
  return (
    <section
      id="features"
      className="walk"
      aria-label="MealEase product explorer"
      onKeyDown={(e) => {
        if (e.target instanceof Element && e.target.closest('[role=tablist],details')) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          advance(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
      onTouchStart={(e) => {
        start.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null
      }}
      onTouchCancel={() => {
        start.current = null
      }}
      onTouchEnd={(e) => {
        if (!start.current) return
        const dx = e.changedTouches[0].clientX - start.current[0],
          dy = e.changedTouches[0].clientY - start.current[1]
        start.current = null
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) advance(dx < 0 ? 1 : -1)
      }}
    >
      <div className="walk-inner">
        <div className="walk-intro">
          <p className="me-kicker">How it works</p>
          <h2 className="me-title">
            From fridge to <em>family table.</em>
          </h2>
          <div className="chapter-tabs" role="tablist" aria-label="Explore by task" ref={tabs}>
            {chapters.map(({ id, label }, i) => (
              <button
                type="button"
                key={id}
                role="tab"
                id={id}
                aria-controls={'panel-' + id}
                aria-selected={step === i}
                tabIndex={step === i ? 0 : -1}
                onClick={() => set(first(i))}
                onKeyDown={(e) => {
                  const n = chapters.length
                  const target = (
                    {
                      ArrowRight: (i + 1) % n,
                      ArrowLeft: (i + n - 1) % n,
                      Home: 0,
                      End: n - 1,
                    } as Record<string, number>
                  )[e.key]
                  if (target === undefined) return
                  e.preventDefault()
                  set(first(target))
                  tabs.current?.querySelectorAll('button')[target].focus()
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="walk-caption">
          {chapters.map(({ id }, i) => (
            <div
              key={id}
              id={'panel-' + id}
              role="tabpanel"
              aria-labelledby={id}
              hidden={step !== i}
              tabIndex={0}
            >
              {step === i && (
                <div aria-live="polite" aria-atomic="true">
                  <h3>{title}</h3>
                  <p>{caption}</p>
                </div>
              )}
            </div>
          ))}
          {controls}
        </div>
        <figure className="screen-figure">
          {missing === path ? (
            <p role="status">Image unavailable. {alt}</p>
          ) : (
            <button
              type="button"
              className="device"
              aria-label={'Enlarge screen · ' + title}
              aria-haspopup="dialog"
              onClick={() => {
                setFailedZoom('')
                setZoomed(true)
                dialog.current?.showModal()
              }}
            >
              <Nearby>
                <picture key={path}>
                  {index === 0 && (
                    <source
                      media="(max-resolution: 2dppx)"
                      srcSet="/w1/kitchen-240.webp 240w, /w1/kitchen-480.webp 480w"
                      sizes="(max-width: 767px) 194px, 232px"
                    />
                  )}
                  {screenshot(false)}
                </picture>
              </Nearby>
              <span>
                <Expand size={16} /> Enlarge screen
              </span>
            </button>
          )}
          <figcaption>Separate demo examples · Meal images are generated illustrations.</figcaption>
        </figure>
        <div className="lesson" key={step}>
          {(step === 0 || step === 3) && <Lesson kitchen={step === 0} />}
        </div>
      </div>
      <dialog
        onClose={() => setZoomed(false)}
        ref={dialog}
        className="zoom"
        aria-label="Enlarged app screen"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close enlarged screen"
        >
          <X />
        </button>
        {zoomed &&
          (failedZoom === path ? (
            <p role="status">Larger image unavailable. {alt}</p>
          ) : (
            screenshot(true)
          ))}
        {controls}
      </dialog>
    </section>
  )
}
