'use client'
import { WeekPreview } from './WeekPreview'
import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Heart,
  Refrigerator,
  Timer,
  Users,
  Leaf,
  CalendarDays,
} from 'lucide-react'

const days = ['Monday', 'Tuesday', 'Wednesday']
export function Household() {
  const [day, move] = useState(0)
  const [separate, setSeparate] = useState(true)
  const [saved, save] = useState(true)
  const photos = [
    '/tour/lemon-chicken.webp',
    saved ? '/journal/rice-bowl.webp' : '/journal/pea-pasta.webp',
    '/journal/potato-tacos.webp',
  ]
  const dish = [
    'Lemon chicken bowls',
    saved ? 'Cucumber rice bowls' : 'Lemony pea pasta',
    'Crispy potato tacos',
  ][day]
  const insight = [
    'Choose how to serve the second plate. Both start with the same chicken and rice.',
    saved
      ? 'You set aside one serving of rice. Add cucumber and avocado for lunch. No need to make another batch.'
      : 'You used all the rice. Try pasta with peas and lemon for lunch instead.',
    separate
      ? 'You chose sauce on the side on Monday. Keep one taco simple and put its salsa in a dipping bowl.'
      : 'You chose sauce on both plates on Monday. Spoon mild salsa over both sets of tacos.',
  ][day]
  return (
    <section id="household" className="across">
      <div className="me-wrap">
        <p className="me-kicker">
          <CalendarDays size={17} />
          Try a three-day example
        </p>
        <h2 className="me-title">
          A kitchen that <em>remembers.</em>
        </h2>
        <p className="arc-intro">Set one preference tonight. See where it shows up two days later.</p>
        <div className="week-grid">
          <div className="day-photo">
            <Image key={photos[day]} unoptimized src={photos[day]} alt={dish} width={600} height={600} />
            <span>
              <Timer size={16} />
              {day === 0 ? '30 min' : day === 1 ? (saved ? '10 min' : '20 min') : '25 min'}
            </span>
          </div>
          <div className="week-controls">
            <div className="weekday" role="group" aria-label="Example day">
              {days.map((label, i) => (
                <button key={label} aria-pressed={day === i} onClick={() => move(i)}>
                  {label}
                </button>
              ))}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h3>{dish}</h3>
              <p>{insight}</p>
            </div>
            {day === 0 ? (
              <div className="day-choices">
                <fieldset>
                  <legend>
                    <Users size={17} /> How would you like the sauce?
                  </legend>
                  <div>
                    {['On the side for one', 'On both bowls'].map((text, i) => (
                      <button
                        key={text}
                        className="me-chip"
                        type="button"
                        aria-pressed={separate === (i === 0)}
                        onClick={() => setSeparate(i === 0)}
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label>
                  <input type="checkbox" checked={saved} onChange={(e) => save(e.target.checked)} /> Save
                  one extra serving of rice for lunch
                </label>
              </div>
            ) : (
              <div className="memory-note">
                <div>
                  <Refrigerator size={18} />
                  {day === 1
                    ? saved
                      ? 'Rice on hand · 1 serving'
                      : 'Rice on hand · None left'
                    : 'Tonight’s base · Potatoes and tortillas'}
                </div>
                <div>
                  <Heart size={18} />
                  {separate ? 'One person prefers sauce on the side' : 'Both like sauce on top'}
                </div>
              </div>
            )}
            <div className="day-actions">
              {day > 0 && (
                <button className="prev-day" onClick={() => move(day - 1)} aria-label="Previous day">
                  <ArrowLeft size={19} />
                </button>
              )}
              <button type="button" className="me-action" onClick={() => move((day + 1) % 3)}>
                {['See Tuesday’s lunch', 'See Wednesday’s dinner', 'Change Monday’s choices'][day]}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
        <p className="week-caption">
          <Leaf size={16} /> This example stays on the page. In the app, you confirm ingredients,
          leftovers and feedback.
        </p>
        <WeekPreview />
      </div>
    </section>
  )
}
export function Phone() {
  return (
    <a className="pocket" href="#household" aria-label="Try the family plate example">
      <div className="phone-inside" aria-hidden="true">
        <span className="notch" />
        <div className="phone-title">
          Tonight <Heart size={16} fill="#c4613c" strokeWidth={0} />
        </div>
        <div className="phone-scene" style={{ backgroundImage: 'url(/tour/lemon-chicken.webp)' }} />
        <strong>Lemon chicken bowls</strong>
        <small>30 min &nbsp; · &nbsp; 2 plates</small>
        <div className="plate-row">
          <Check />
          Full bowl
        </div>
        <div className="plate-row">
          <Check />
          Sauce on the side
        </div>
        <span className="phone-go">
          Try both plates <ArrowRight />
        </span>
      </div>
    </a>
  )
}
