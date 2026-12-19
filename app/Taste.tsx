'use client'
import Image from 'next/image'
import { useState } from 'react'
import { download, storeLink } from './ios-link'

const ideas = [
  ['Eggs + spinach', 'Garlic spinach egg folds', 'dish', '15 min · Serves 2', 'Fold garlicky greens into eggs. Leave some greens on the side for a picky eater.'],
  ['Spinach + garlic', 'Garlic greens for toast', 'pan', 'Add bread · Serves 2', 'Pile the warm greens onto crisp toast. Add a fried egg if you have one.'],
  ['Eggs + garlic', 'Spinach egg skillet', 'skillet', 'Add greens · Serves 2', 'Use a handful of leftover greens and share one skillet. Cut a smaller wedge for a lighter appetite.'],
]

export function Taste() {
  const [active, choose] = useState(0)
  const [,name,picture,detail,tip] = ideas[active]
  return <section id="iphone" className="mx-auto grid max-w-6xl scroll-mt-6 items-center gap-x-8 px-5 pb-14 pt-7 md:grid-cols-2 md:py-16">
    <div>
      <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-800">Family meal planning for iPhone</p>
      <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight lg:text-7xl">What’s for dinner? <em className="text-emerald-700">Start with your fridge.</em></h1>
      <p className="mt-5 max-w-md text-lg leading-7">Find one dinner your family can share, with portions for each person and a plan for leftovers.</p>
    </div>
    <div className="row-start-3 md:row-start-2">
      <p className="mt-6 text-sm font-bold" id="example-label">Pick a pair to try a dinner idea</p>
      <div role="group" aria-labelledby="example-label" className="mt-3 flex flex-wrap gap-2">
        {ideas.map(([pair], i) => <button type="button" key={pair} aria-pressed={active === i} onClick={() => choose(i)}
          className="min-h-11 cursor-pointer rounded-full border border-emerald-900/40 px-3 text-sm font-medium aria-pressed:border-emerald-800 aria-pressed:bg-emerald-100">{pair}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4 min-h-32">
        <h2 className="font-serif text-2xl">{name}</h2>
        <p className="mt-1 text-sm font-semibold text-emerald-800">{detail}</p>
        <p className="mt-2 max-w-md leading-6">{tip}</p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-5 font-semibold">
        <a href={storeLink('hero') || '#watch'} className="rounded-full bg-emerald-950 px-6 py-4 text-white hover:bg-emerald-800">{download ? 'Download on the App Store' : '▶ Watch the 1-minute tour'}</a>
        <a className="underline underline-offset-4" href={download ? '#watch' : '#how-it-works'}>{download ? 'Watch the tour' : 'Explore the app'}</a>
      </div>
      {!download && <p className="mt-4 text-sm text-emerald-800">Coming soon to iPhone</p>}
      <a href="#plans" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Compare Free and Premium</a>
    </div>
    <figure className="relative mt-5 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
      <Image src={'/tour/'+picture+'.webp'} alt={['Spinach egg folds on a plate', 'Spinach cooking with garlic', 'Eggs with greens in a skillet'][active]} width={621} height={621} loading="eager" fetchPriority="high" sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 94vw" className="aspect-[16/9] w-full rounded-[2rem] object-cover md:aspect-[4/5]" />
      <figcaption className="absolute hidden md:block inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:inset-x-8 sm:bottom-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Tonight’s example</span>
        <p className="mt-1 font-serif text-2xl">{name}</p>
      </figcaption>
    </figure>
  </section>
}
