'use client'
import Image from 'next/image'
import { useState } from 'react'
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
]
export function Taste() {
  const [active, choose] = useState(0)
  const [query, setQuery] = useState('')
  const [note, setNote] = useState('')
  const [lunch, showLunch] = useState(false)
  const idea = ideas[active]
  function pick(i: number) {
    choose(i)
    showLunch(false)
    setNote('')
    setQuery('')
  }
  function search() {
    const words = query.toLowerCase().match(/[a-z]+/g) || []
    const aliases: Record<string, string> = {
      egg: 'eggs',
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
      setNote('No match in these six examples. Try eggs, beans, pasta or a pair below.')
      return
    }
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
              Dinner from
              <br />
              <em>what you have.</em>
            </h1>
            <p className="me-intro">
              Turn the food in your fridge into one dinner your family can share. Adjust each plate and
              give tomorrow’s lunch a head start.
            </p>
            <div className="me-actions">
              <a className="me-action" href={storeLink('hero') || '#try'}>
                {download ? 'Download for iPhone' : 'Try my ingredients'} <ArrowRight size={18} />
              </a>
              <a className="me-film" href="#watch">
                <span>
                  <Play size={14} fill="currentColor" />
                </span>
                Watch the tour · 1 min
              </a>
            </div>
            <p className="mt-4 text-sm text-[#53665b]">
              {download
                ? 'Explore the free web demo without an account.'
                : 'No sign-in needed · iPhone app coming soon'}
            </p>
          </div>
          <figure className="me-photo">
            <Image
              src={idea.src}
              alt={idea.name}
              width={621}
              height={621}
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
            <div className="me-time">
              <Clock3 size={16} /> {idea.time} min
            </div>
            <figcaption>
              <p className="me-kicker">Tonight’s pick · Serves 2</p>
              <h2>{idea.name}</h2>
            </figcaption>
          </figure>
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
                Search six sample meals or choose a pair. Your list stays on this page.
              </p>
              <div
                role="group"
                aria-label="Try an ingredient pair"
                className="mt-4 flex flex-wrap gap-2"
              >
                {ideas.map(({ pair }, i) => (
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
            </div>
            <div className="me-result" aria-live="polite" aria-atomic="true">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="me-thumb"
                  style={{ backgroundImage: 'url(' + idea.src + ')' }}
                />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">{idea.time} min · Serves 2</p>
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
            </div>
          </div>
        </div>
      </section>
      <div className="me-ribbon">
        <span>
          <Refrigerator />
          Use what’s already open
        </span>
        <span>
          <Heart />
          Remember family favorites
        </span>
        <span>
          <Sprout />
          Give leftovers a plan
        </span>
      </div>
    </>
  )
}
