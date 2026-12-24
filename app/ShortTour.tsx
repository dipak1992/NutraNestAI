'use client'
import { useRef } from 'react'
import { Play } from 'lucide-react'

export function ShortTour() {
  const clip = useRef<HTMLDialogElement>(null)
  const movie = useRef<HTMLVideoElement>(null)
  return (
    <div id="watch">
      <button
        className="me-film"
        type="button"
        aria-label="Watch the tour · 18 sec"
        aria-haspopup="dialog"
        onClick={() => {
          clip.current?.showModal()
          if (movie.current) {
            movie.current.currentTime = 0
            void movie.current.play().catch(() => {})
          }
        }}
      >
        <span>
          <Play size={14} fill="currentColor" />
        </span>
        Watch · 18 sec
      </button>
      <dialog
        ref={clip}
        aria-label="MealEase in 18 seconds"
        className="m-auto max-h-[94dvh] w-[94vw] max-w-4xl rounded-2xl bg-[#10392e] text-white backdrop:bg-black/70"
        onClose={() => movie.current?.pause()}
      >
        <form method="dialog" className="flex items-center justify-between px-5 py-3">
          <strong>Early iPhone preview</strong>
          <button className="rounded-full bg-white px-5 py-3 text-[#10392e]">Close</button>
        </form>
        <video
          ref={movie}
          className="aspect-video w-full"
          src="/tour/quick.mp4"
          controls
          playsInline
          preload="none"
          aria-label="From fridge scan to dinner"
        >
          <track kind="captions" src="/tour/quick.vtt" srcLang="en" label="English" />
        </video>
        <details className="p-5 text-left">
          <summary className="cursor-pointer">Read the short tour transcript</summary>
          Instrumental music plays. Confirm tomatoes and spinach from a fridge photo. MealEase
          suggests penne in 23 minutes. Choose two portions, save some pasta water, check off
          groceries and view the weekly plan.
        </details>
      </dialog>
    </div>
  )
}
