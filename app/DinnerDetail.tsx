'use client'
import Image from 'next/image'
import { Expand, X } from 'lucide-react'
import { useRef, useState } from 'react'

export function DinnerDetail() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [missing, setMissing] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [zoomFailed, setZoomFailed] = useState(false)
  const view = (large: boolean) => (
    <Image
      className="dish"
      src="/w2/tonight.webp"
      width={512}
      height={738}
      loading="eager"
      fetchPriority="high"
      unoptimized
      onError={() => (large ? setZoomFailed(true) : setMissing(true))}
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
            onClick={() => {
              setZoomFailed(false)
              setZoomed(true)
              dialog.current?.showModal()
            }}
          >
            <picture>
              <source
                media="(max-resolution: 1.5dppx)"
                srcSet="/w2/tonight-256.webp 256w, /w2/tonight-384.webp 384w"
                sizes="(max-width: 359px) 68vw, (max-width: 767px) 244px, 256px"
              />
              {view(false)}
            </picture>
          </button>
          <figcaption>
            <Expand size={15} aria-hidden /> iPhone demo · Generated serving suggestion
          </figcaption>
          <dialog
            onClose={() => setZoomed(false)}
            className="zoom"
            ref={dialog}
            aria-label="Tonight’s dinner in the iPhone demo"
          >
            <button
              type="button"
              aria-label="Close dinner detail"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {zoomed &&
              (zoomFailed ? (
                <p role="status">
                  Larger image unavailable. Tomato and spinach penne serves four in 23 minutes.
                </p>
              ) : (
                view(true)
              ))}
          </dialog>
        </>
      )}
    </figure>
  )
}
