'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'
import { useState } from 'react'

const plates = [
  ['Classic plate', '1 serving', 'classic', 'Toss the penne with warm tomato sauce and wilted spinach.'],
  ['Smaller appetite', '¾ serving', 'small', 'Serve a little less and save the extra quarter for someone else.'],
  ['Extra hungry', '1¼ servings', 'extra', 'Add the spare quarter from the smaller plate. No extra cooking.'],
  ['Sauce on the side', '1 serving', 'side', 'Keep the penne plain and serve the spinach and sauce separately.'],
]

export function FamilyDinner() {
  const [index, choose] = useState(0)
  return (
    <div className="plate-picker">
      <div role="group" aria-label="Choose a sample plate">
        {plates.map(([name, amount, photo], i) => (
          <button type="button" key={photo} aria-pressed={index === i} onClick={() => choose(i)}>
            <Image src={`/w2/penne-${photo}.webp`} width={480} height={480} alt="" unoptimized />
            {index === i && <Check size={20} strokeWidth={3} aria-hidden="true" />}
            <strong>{name}</strong>
            <span>{amount}</span>
          </button>
        ))}
      </div>
      <p className="plate-note" aria-live="polite" aria-atomic="true">
        <span className="sr-only">Plate {index + 1} of 4. </span>{plates[index][3]}
      </p>
    </div>
  )
}
