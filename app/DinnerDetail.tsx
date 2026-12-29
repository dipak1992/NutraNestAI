'use client'
import Image from 'next/image'
import { Expand, X } from 'lucide-react'
import { useRef, useState } from 'react'

export function DinnerDetail() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [missing, setMissing] = useState(false)
  const view = (
    <Image
      className="dish"
      src="/w2/tonight.webp"
      width={512}
      height={738}
      loading="eager"
      fetchPriority="high"
      unoptimized
      onError={() => setMissing(true)}
      alt="MealEase demo showing tomato and spinach penne, 23 minutes, four servings. Generated serving suggestion."
    />
  )
  return (
    <figure className="family-photo">
      {missing ? (
        <p className="photo-fallback">
          Tonight’s example is tomato and spinach penne for four.{' '}
          <a className="underline" href="#household">
            See the four plates
          </a>
        </p>
      ) : (
        <>
          <button
            className="detail"
            type="button"
            aria-haspopup="dialog"
            aria-label="Enlarge the four-serving penne demo"
            onClick={() => dialog.current?.showModal()}
          >
            {view}
          </button>
          <figcaption>
            <Expand size={15} aria-hidden /> iPhone demo · Generated serving suggestion
          </figcaption>
          <dialog className="zoom" ref={dialog} aria-label="Tonight’s dinner in the iPhone demo">
            <button
              type="button"
              aria-label="Close dinner detail"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {view}
          </dialog>
        </>
      )}
    </figure>
  )
}
