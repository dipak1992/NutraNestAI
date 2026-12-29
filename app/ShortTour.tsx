'use client'
import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

export function ShortTour() {
  const [failed, setFailed] = useState(false)
  const clip = useRef<HTMLDialogElement>(null)
  const movie = useRef<HTMLVideoElement>(null)
  return (
    <div id="watch">
      <button
        className="me-film"
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setFailed(false)
          clip.current?.showModal()
          if (movie.current) {
            const pixels = Math.min(innerWidth * 0.94, innerHeight * 0.74, 680) * devicePixelRatio
            movie.current.poster = pixels <= 720 ? '/w1/poster-720.webp' : '/w1/poster.webp'
            if (!movie.current.hasAttribute('src')) movie.current.src = '/w1/tour.mp4'
            movie.current.currentTime = 0
            void movie.current.play().catch(() => setFailed(true))
          }
        }}
      >
        <span aria-hidden="true">
          <Play size={14} fill="currentColor" />
        </span>
        Watch the 18-second tour
      </button>
      <dialog
        ref={clip}
        aria-label="MealEase in 18 seconds"
        className="m-auto max-h-[94dvh] w-[94vw] max-w-[min(74dvh,680px)] rounded-2xl bg-[#10392e] text-white backdrop:bg-black/70"
        onClose={() => movie.current?.pause()}
      >
        <form method="dialog" className="flex items-center justify-between px-5 py-3">
          <strong>MealEase demo</strong>
          <button className="rounded-full bg-white px-5 py-3 text-[#10392e]">Close</button>
        </form>
        <video
          ref={movie}
          className="aspect-square w-full"
          onError={() => setFailed(true)}
          onPlaying={() => setFailed(false)}
          controls
          playsInline
          preload="none"
          aria-label="From your kitchen to dinner"
        >
          <track kind="captions" default src="/w1/tour.vtt" srcLang="en" label="English" />
        </video>
        {failed && (
          <p role="status" className="p-4">
            Playback interrupted. Use the video controls,{' '}
            <a href="/w1/tour.mp4" className="underline">
              open the video
            </a>{' '}
            or read the transcript.
          </p>
        )}
        <p className="px-5 pt-3 text-sm">Demo examples · Generated meal illustrations</p>
        <details className="p-5 text-left">
          <summary className="cursor-pointer">Read the short tour transcript</summary>
          Separate demo examples with generated food illustrations. Soft instrumental music plays.
          In My Kitchen, spinach and tomatoes are on hand. Today suggests tomato and spinach penne.
          One diner takes a full portion, the other three quarters. The weekly plan calls for four
          pitas and two lemons. After dinner, MealEase offers to manage leftovers.{' '}
          <a className="underline" href="/w1/transcript.txt">
            Full timed transcript
          </a>
        </details>
      </dialog>
    </div>
  )
}
