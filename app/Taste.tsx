'use client'
import { Phone } from './Household'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowRight, Clock3, Play, Check, Utensils, Refrigerator, Heart, Sprout } from 'lucide-react'
import { download, storeLink } from './ios-link'

const ideas = [
  {
    pair: 'Eggs + spinach',
    name: 'Garlic spinach egg folds',
    src: '/tour/dish.webp',
    time: 15,
    add: 'garlic',
    plate: 'Keep one omelet plain. Fold the garlicky spinach into the other.',
    lunch: 'Tuck extra greens into a toasted sandwich.',
  },
  {
    pair: 'Spinach + garlic',
    name: 'Garlic greens for toast',
    src: '/tour/pan.webp',
    time: 10,
    add: 'bread',
    plate: 'Pile wilted greens on one toast and serve them in a little bowl beside the other.',
    lunch: 'Stir the remaining greens into pasta.',
  },
  {
    pair: 'Eggs + garlic',
    name: 'Spinach egg skillet',
    src: '/tour/skillet.webp',
    time: 20,
    add: 'spinach',
    plate: 'Cut a smaller wedge for a lighter appetite. Serve the rest with greens.',
    lunch: 'Use an extra wedge as a breakfast sandwich filling.',
  },
  {
    pair: 'Pasta + peas',
    name: 'Lemony pea pasta',
    src: '/journal/pea-pasta.webp',
    time: 20,
    add: 'lemon',
    plate: 'Reserve a scoop of plain pasta before tossing the rest with peas and lemon.',
    lunch: 'Add cucumber to make a cold pasta salad.',
  },
  {
    pair: 'Beans + tortillas',
    name: 'Black bean quesadillas',
    src: '/journal/quesadilla.webp',
    time: 15,
    add: 'cheese',
    plate: 'Mash the beans for a smooth filling or leave them whole for texture.',
    lunch: 'Spoon spare beans over rice with a squeeze of lime.',
  },
  {
    pair: 'Tomatoes + eggs',
    name: 'Tomato skillet eggs',
    src: '/journal/tomato-eggs.webp',
    time: 25,
    add: 'onion',
    plate: 'Season the tomato base mildly. Add chili only to the plates that want it.',
    lunch: 'Spread extra tomato sauce on a flatbread.',
  },
  {
    pair: 'Chicken + rice',
    name: 'Lemon chicken bowls',
    src: '/tour/lemon-chicken.webp',
    time: 30,
    add: 'lemon',
    plate:
      'Serve the chicken over rice. Offer cucumber, tomatoes and yogurt sauce separately so each person can build a bowl.',
    lunch: 'Save a scoop of rice for a cucumber and avocado bowl.',
  },
  {
    pair: 'Pasta + broccoli',
    name: 'Broccoli pasta',
    src: '/journal/broccoli-pasta.webp',
    time: 20,
    add: 'garlic',
    plate:
      'Mash some of the broccoli with pasta water for a smooth sauce. Keep a few florets whole for crunch.',
    lunch: 'Fold the extra broccoli into a wrap with hummus.',
  },
  {
    pair: 'Potatoes + tortillas',
    name: 'Crispy potato tacos',
    src: '/journal/potato-tacos.webp',
    time: 25,
    add: 'salsa',
    plate: 'Fill one tortilla with crisp potatoes and salsa. Serve the other with a dipping bowl.',
    lunch: 'Use the remaining potatoes in a breakfast hash.',
  },
  {
    pair: 'Lentils + carrots',
    name: 'Carrot and lentil soup',
    src: '/journal/lentil-soup.webp',
    time: 35,
    add: 'onion',
    plate: 'Blend one serving smooth. Keep the rest chunky and finish with herbs.',
    lunch: 'Pack extra soup with a slice of toast.',
  },
  {
    pair: 'Rice + avocado',
    name: 'Cucumber rice bowls',
    src: '/journal/rice-bowl.webp',
    time: 10,
    add: 'cucumber',
    plate:
      'Start with cooked rice. Fan avocado over one serving and put the other toppings in small piles.',
    lunch: 'Wrap any remaining cucumber and avocado in a tortilla.',
  },
  {
    pair: 'Tomatoes + bread',
    name: 'Tomato toast',
    src: '/journal/tomato-toast.webp',
    time: 10,
    add: 'garlic',
    plate: 'Rub one toast with garlic. Leave the other plain with the tomato slices beside it.',
    lunch: 'Chop any extra tomatoes into a simple salad.',
  },
]
export function Taste() {
  const clip = useRef<HTMLDialogElement>(null)
  const movie = useRef<HTMLVideoElement>(null)
  const result = useRef<HTMLDivElement>(null)
  function revealMeal() {
    if (window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => result.current?.scrollIntoView({ block: 'nearest' }))
    }
  }
  const [active, choose] = useState(0)
  const [expanded, expand] = useState(false)
  const [query, setQuery] = useState('')
  const [note, setNote] = useState('')
  const [lunch, showLunch] = useState(false)
  const idea = ideas[active]
  function pick(i: number) {
    revealMeal()
    choose(i)
    showLunch(false)
    setNote('')
    setQuery('')
  }
  function search() {
    revealMeal()
    const words = query.toLowerCase().match(/[a-z]+/g) || []
    const aliases: Record<string, string> = {
      egg: 'eggs',
      potato: 'potatoes',
      lentil: 'lentils',
      carrot: 'carrots',
      toast: 'bread',
      tomato: 'tomatoes',
      bean: 'beans',
      tortilla: 'tortillas',
      pea: 'peas',
      spaghetti: 'pasta',
      macaroni: 'pasta',
      penne: 'pasta',
    }
    const foods = words.map((w) => aliases[w] || w)
    const best = ideas
      .map((v, i) => {
        const items = [...v.pair.toLowerCase().split(' + '), v.add]
        return {
          i,
          pairMatches: items.slice(0, 2).filter((x) => foods.includes(x)).length,
          missing: items.filter((x) => !foods.includes(x)),
        }
      })
      .sort((a, b) => a.missing.length - b.missing.length || b.pairMatches - a.pairMatches)[0]
    if (best.missing.length === 3) {
      setNote('No match in these 12 examples. Try eggs, beans, pasta or a pair below.')
      return
    }
    if (best.i >= 6) expand(true)
    choose(best.i)
    showLunch(false)
    setNote(
      best.missing.length
        ? 'Also needed for this idea — ' + best.missing.join(', ')
        : 'You listed all three main ingredients.',
    )
  }
  return (
    <>
      <section id="iphone" className="mx-auto max-w-[1240px] px-5 md:px-9">
        <div className="me-hero">
          <div className="me-lead">
            <p className="me-kicker">
              <span className="me-dot" />
              Family meal planning for iPhone
            </p>
            <h1>
              One dinner.
              <br />
              Every plate.
              <br />
              <em>Less waste.</em>
            </h1>
            <p className="me-intro">
              Sauce on the side for one. Extra for another. Turn what’s in your fridge into a dinner everyone can share, with lunch left for tomorrow.
            </p>
            <div className="me-actions">
              <a className="me-action" href={storeLink('hero') || '#household'}>
                {download ? 'Download for iPhone' : 'See one dinner two ways'} <ArrowRight size={18} />
              </a>
              <button className="me-film" type="button" aria-haspopup="dialog" onClick={() => {
                clip.current?.showModal()
                if (movie.current) {
                  movie.current.currentTime = 0
                  void movie.current.play().catch(() => {})
                }
              }}>
                <span>
                  <Play size={14} fill="currentColor" />
                </span>
                Watch the tour · 18 sec
              </button>
              <dialog ref={clip} aria-label="MealEase in 18 seconds" className="m-auto max-h-[94dvh] w-[94vw] max-w-4xl rounded-2xl bg-[#10392e] text-white backdrop:bg-black/70" onClose={() => movie.current?.pause()}>
                <form method="dialog" className="flex items-center justify-between px-5 py-3">
                  <strong>MealEase for iPhone</strong>
                  <button className="rounded-full bg-white px-5 py-3 text-[#10392e]">Close</button>
                </form>
                <video ref={movie} className="aspect-video w-full" src="/tour/quick.mp4" controls playsInline preload="none" aria-label="From fridge scan to dinner">
                  <track kind="captions" src="/tour/quick.vtt" srcLang="en" label="English" />
                </video>
                <details className="p-5 text-left">
                  <summary className="cursor-pointer">Read the short tour transcript</summary>
                  Instrumental music plays. Confirm tomatoes and spinach from a fridge photo. MealEase suggests penne in 23 minutes. Choose two portions, save some pasta water, check off groceries and view the weekly plan.
                </details>
              </dialog>
            </div>
            <p className="mt-4 text-sm text-[#53665b]">
              {download
                ? 'Explore the free web demo without an account.'
                : 'No sign-in needed · iPhone app coming soon'}
            </p>
          </div>
          <div className="hero-stage">
            <Image
              src="/tour/lemon-chicken.webp"
              unoptimized
              width={1060}
              height={1060}
              loading="eager"
              fetchPriority="high"
              alt="Grilled lemon chicken and rice with cucumber, tomatoes and fresh herbs"
            />
            <Phone />
            <span className="tray">
              <Clock3 size={17} /> 30 min · Serves 2
            </span>
          </div>
          <div className="method">
            <div>
              <Refrigerator />
              <span>
                <strong>Start with your fridge</strong>Check what you have before shopping.
              </span>
            </div>
            <div>
              <Heart />
              <span>
                <strong>Make each plate fit</strong>Serve one meal a couple of ways.
              </span>
            </div>
            <div>
              <Sprout />
              <span>
                <strong>Plan the next bite</strong>Turn an extra serving into lunch.
              </span>
            </div>
          </div>
          <div id="try" className="me-sample">
            <div>
              <p className="me-kicker">
                <Refrigerator size={17} /> Try the sample kitchen
              </p>
              <h2>What’s in your fridge?</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  search()
                }}
              >
                <input
                  required
                  maxLength={180}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setNote('')
                  }}
                  autoComplete="off"
                  aria-label="Ingredients you have"
                  placeholder="Eggs, tomatoes, onion…"
                />
                <button className="me-action" type="submit">
                  Find dinner <ArrowRight size={16} />
                </button>
              </form>
              <p className="text-sm text-[#53665b]">
                Search 12 sample meals or choose a pair. Your list stays on this page.
              </p>
              <div
                role="group"
                aria-label="Try an ingredient pair"
                className="mt-4 flex flex-wrap gap-2"
              >
                {ideas.slice(0, expanded ? ideas.length : 6).map(({ pair }, i) => (
                  <button
                    type="button"
                    key={pair}
                    aria-pressed={active === i}
                    className="me-chip"
                    onClick={() => pick(i)}
                  >
                    {active === i && <Check size={14} />}
                    {pair}
                  </button>
                ))}
              </div>
              <button
                className="me-link mt-1"
                aria-expanded={expanded}
                onClick={() => expand(!expanded)}
              >
                {expanded ? 'Show fewer pairs' : 'See all 12 pairs'}
              </button>
            </div>
            <div ref={result} className="me-result" aria-live="polite" aria-atomic="true">
              {note.startsWith('No match') ? (
                <>
                  <h3>Try a different ingredient</h3>
                  <p className="my-4">{note}</p>
                  <button className="me-action" onClick={() => pick(6)}>
                    Try chicken and rice
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <Image
                      src={idea.src}
                      unoptimized
                      className="me-thumb"
                      width={96}
                      height={96}
                      alt=""
                    />
                    <div>
                      <p className="text-sm font-semibold text-emerald-800">
                        {idea.time} min · Serves 2
                      </p>
                      <h3>{idea.name}</h3>
                    </div>
                  </div>
                  <p className="my-3 text-sm font-medium">
                    {note || idea.pair + ' · Check for ' + idea.add}
                  </p>
                  <div className="flex flex-wrap gap-2 border-t border-emerald-950/15 pt-4">
                    <button className="me-tab" aria-pressed={!lunch} onClick={() => showLunch(false)}>
                      <Utensils size={15} />
                      Two plates
                    </button>
                    <button className="me-tab" aria-pressed={lunch} onClick={() => showLunch(true)}>
                      <Sprout size={16} />
                      Tomorrow’s lunch
                    </button>
                  </div>
                  <p className="mt-3 leading-6">{lunch ? idea.lunch : idea.plate}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
