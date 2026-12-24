'use client'

import { useState } from 'react'
import { Check, Utensils } from 'lucide-react'

const plates = [
  ['Lemon & herbs', 'Toss the chicken and rice with lemon, herbs and a little dressing.'],
  ['Extra greens', 'Start with a bed of greens and add a scoop of rice and grilled chicken.'],
  ['Sauce on the side', 'Serve the chicken plain with a small bowl of dressing for dipping.'],
  ['Keep it separate', 'Make three little piles of rice, chicken and cucumber so nothing touches.'],
]

export function FamilyDinner() {
  const [index, choose] = useState(0)
  return (
    <div className="plate-picker">
      <div role="group" aria-label="Choose a sample plate" className="grid grid-cols-2 gap-2">
        {plates.map(([name], i) => (
          <button key={name} type="button" aria-pressed={index === i} onClick={() => choose(i)}>
            {index === i ? <Check size={18} aria-hidden /> : <Utensils size={16} aria-hidden />}
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="plate-note">
        <strong>
          Plate {index + 1} of 4 · {plates[index][0]}
        </strong>
        <p key={index}>{plates[index][1]}</p>
      </div>
    </div>
  )
}
