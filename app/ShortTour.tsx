'use client'
import { useRef, useState } from 'react'
import { Play, Volume2, VolumeX } from 'lucide-react'

export function ShortTour() {
  const [failed, setFailed] = useState(false)
  const [silent, setSilent] = useState(false)
  const [portrait, setPortrait] = useState(false)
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
            const video = movie.current
            const tall = matchMedia('(orientation: portrait)').matches
            setPortrait(tall)
            const src = tall ? '/w1/dinner-mobile.mp4' : '/w1/dinner.mp4'
            if (video.getAttribute('src') !== src) video.src = src
            video.currentTime = 0
            setSilent(video.muted || video.volume === 0)
            void video.play().catch(() => {
              if (clip.current?.open) setFailed(true)
            })
          }
        }}
      >
        <span aria-hidden="true">
          <Play size={14} fill="currentColor" />
        </span>
        Watch the 28-second tour
      </button>
      <dialog
        ref={clip}
        aria-label="MealEase in 28 seconds"
        className="m-auto max-h-[94dvh] w-[94vw] max-w-none rounded-2xl bg-[#10392e] text-white backdrop:bg-black/70"
        style={{ maxWidth: portrait ? 'min(39dvh, 480px)' : 'min(122dvh, 1080px)' }}
        onClose={() => movie.current?.pause()}
      >
        <form method="dialog" className="flex items-center justify-between px-3 py-2">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full px-2 py-3 text-sm"
            aria-label={silent ? 'Unmute music' : 'Mute music'}
            onClick={() => {
              const video = movie.current
              if (!video) return
              if (silent && video.volume === 0) video.volume = 1
              video.muted = !silent
            }}
          >
            {silent ? <VolumeX size={18} /> : <Volume2 size={18} />}
            {silent ? 'Sound off' : 'Sound on'}
          </button>
          <button className="rounded-full bg-white px-3 py-2 text-[#10392e]">Close</button>
        </form>
        <video
          ref={movie}
          className="block w-full bg-black object-contain"
          style={{ aspectRatio: portrait ? '9 / 16' : '16 / 9', maxHeight: '70dvh' }}
          onVolumeChange={({ currentTarget }) => setSilent(currentTarget.muted || currentTarget.volume === 0)}
          onError={() => setFailed(true)}
          onPlaying={() => setFailed(false)}
          controls
          playsInline
          preload="none"
          aria-label="From your kitchen to dinner"
        >
          <track kind="captions" src="/w1/dinner.vtt" srcLang="en" label="English" />
        </video>
        {failed && (
          <p role="status" className="p-4">
            Playback interrupted. Use the video controls,{' '}
            <a href={portrait ? '/w1/dinner-mobile.mp4' : '/w1/dinner.mp4'} className="underline">
              open the video
            </a>{' '}
            or read the transcript.
          </p>
        )}
        <p className="px-5 pt-3 text-sm">Demo examples · Generated meal illustrations</p>
        <details className="p-5 text-left">
          <summary className="cursor-pointer">Read the short tour transcript</summary>
          Instrumental music plays. MealEase suggests tomato and spinach penne from ingredients
          on hand. Two diners choose different portions. After step-by-step cooking, the kitchen
          inventory updates. The weekly plan shows which groceries are missing. A family gathers
          for dinner. One dinner. Every plate. Less waste. Coming to iPhone.{' '}
          <a className="underline" href="/w1/dinner.txt">
            Full timed transcript
          </a>
        </details>
      </dialog>
    </div>
  )
}
