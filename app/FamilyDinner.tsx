'use client'

import { useState } from 'react'

const plates = [
  ['Tossed together', '1 serving', 'Toss the penne with the warm tomato sauce and wilted spinach.'],
  [
    'Smaller bowl',
    '¾ serving',
    'Serve three quarters of a portion. Set aside the remaining quarter for the next bowl.',
  ],
  [
    'Extra helping',
    '1¼ servings',
    'Add that extra quarter to this bowl, with sauce and spinach tossed through.',
  ],
  [
    'Sauce on the side',
    '1 serving',
    'Reserve plain penne before tossing. Put the spinach and tomato sauce alongside.',
  ],
]

// An editorial serving diagram. All four plates divide a single four-serving recipe.
function Plate({ index }: { index: number }) {
  const scale = [1, 0.86, 1.12, 1][index]
  const separate = index === 3
  return (
    <svg viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="65" cy="67" r="57" fill="#ddcfba" />
      <circle cx="64" cy="64" r="57" fill="#fffdfa" stroke="#bba78a" />
      <circle cx="64" cy="64" r="48" stroke="#c4d5c5" strokeWidth="2" fill="#f9f3df" />
      <g transform={'translate(' + (separate ? 52 : 64) + ' 64) scale(' + scale + ')'}>
        {!separate && <circle r="36" fill="#de672d" />}
        {[
          [0, -24, 16],
          [-17, -13, -55],
          [15, -12, 53],
          [0, -3, -14],
          [-18, 8, 54],
          [9, 12, -40],
          [-3, 24, 22],
          [21, 6, -55],
        ].map(([x, y, r], i) => (
          <g key={i} transform={'translate(' + x + ' ' + y + ') rotate(' + r + ')'}>
            <path
              d="M-15 -5H9L15 5H-9Z"
              fill={separate ? '#f6cb6a' : '#f89f42'}
              stroke="#b25a22"
              strokeWidth="1.3"
            />
            <path d="M-10 -2H8M-7 1H10" stroke="#ffe29a" strokeWidth="1.6" />
          </g>
        ))}
        {!separate && (
          <>
            <path
              d="M-23 -6Q-34 -26 -11 -25Q-6 -11 -23 -6M3 6Q8 -16 26 -15Q26 5 3 6M-9 16Q-34 13 -25 27Q-9 35 -9 16"
              fill="#347147"
            />
            <circle cx="12" cy="20" r="7" fill="#b73a20" />
          </>
        )}
      </g>
      {separate && (
        <>
          <circle cx="92" cy="63" r="17" fill="white" stroke="#dbcfae" />
          <circle cx="92" cy="63" r="13" fill="#ce4929" />
          <path d="M77 90Q71 72 93 81Q92 97 77 90M80 41Q67 23 89 29Q95 42 80 41" fill="#347147" />
        </>
      )}
    </svg>
  )
}
export function FamilyDinner() {
  const [index, choose] = useState(0)
  return (
    <div className="plate-picker">
      <div role="group" aria-label="Choose a sample plate">
        {plates.map(([name, amount], i) => (
          <button type="button" key={name} aria-pressed={index === i} onClick={() => choose(i)}>
            <Plate index={i} />
            <strong>{name}</strong>
            <span>{amount}</span>
          </button>
        ))}
      </div>
      <p className="plate-note" aria-live="polite" aria-atomic="true">
        <strong>Plate {index + 1} of 4</strong> {plates[index][2]}
      </p>
    </div>
  )
}
