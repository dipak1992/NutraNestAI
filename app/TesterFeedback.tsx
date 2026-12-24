'use client'

import { useState } from 'react'
import { Mail, Star } from 'lucide-react'

export function TesterFeedback() {
  const [rating, setRating] = useState(0)
  const body =
    (rating ? 'My rating for MealEase: ' + rating + '/5\n\n' : '') +
    'My experience with MealEase:\n'
  return (
    <div className="rounded-3xl border border-emerald-950/15 bg-white px-5 py-7 text-center">
      <fieldset>
        <legend className="mx-auto font-semibold">Used MealEase? Rate your experience</legend>
        <div className="my-2 flex justify-center">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center"
            >
              <input
                className="peer sr-only"
                type="radio"
                name="your-rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                aria-label={n === 1 ? '1 star' : n + ' stars'}
              />
              <Star
                aria-hidden="true"
                size={30}
                color={rating >= n ? '#a0490a' : '#627569'}
                fill={rating >= n ? '#ffbb5b' : 'none'}
                className="peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-emerald-900"
              />
            </label>
          ))}
        </div>
      </fieldset>
      <a
        className="me-action"
        href={
          'mailto:hello@mealeaseai.com?subject=MealEase%20feedback&body=' + encodeURIComponent(body)
        }
      >
        <Mail size={18} aria-hidden="true" />
        {rating ? 'Email my ' + rating + '/5 review' : 'Write a review by email'}
      </a>
      <p className="mt-3 text-sm text-[#435b50]">
        Opens your email app. Your feedback stays private unless you agree to share it.
      </p>
    </div>
  )
}
