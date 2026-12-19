'use client'
import { useRef, useState } from 'react'

const chapters = [
  [0, 'Your fridge'],
  [15, 'Your family'],
  [30, 'Your plates'],
  [45, 'Leftovers'],
] as const
export function Film() {
  const video = useRef<HTMLVideoElement>(null)
  const [error, setError] = useState(false)
  const [playing, setPlaying] = useState(false)
  function audible(player: HTMLVideoElement) {
    return !player.paused && !player.muted && player.volume > 0
  }
  const [chapter, setChapter] = useState(0)
  async function play(start?: number) {
    const player = video.current
    if (!player) return
    if (start === undefined && audible(player)) {
      player.pause()
      return
    }
    setError(false)
    player.muted = false
    try {
      if (start !== undefined) player.currentTime = start
      if (player.volume === 0) player.volume = 1
      await player.play()
    } catch {
      setError(true)
    }
  }
  return (
    <>
      <video
        ref={video}
        aria-label="MealEase dinner tour"
        className="aspect-video w-full rounded-2xl bg-black"
        controls
        playsInline
        preload="none"
        poster="/tour/tonight.webp"
        src="/tour/tonight.mp4"
        onTimeUpdate={(e) => setChapter(Math.min(3, Math.floor(e.currentTarget.currentTime / 15)))}
        onPlaying={(e) => {
          setError(false)
          setPlaying(audible(e.currentTarget))
        }}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setPlaying(audible(e.currentTarget))}
        onError={() => setError(true)}
      >
        <track kind="captions" src="/tour/guide.vtt?v=2" srcLang="en" label="English" default />
      </video>
      <div className="film-nav" role="group" aria-label="Play a chapter with sound">
        {chapters.map(([start, name], i) => (
          <button key={name} type="button" aria-current={chapter === i} onClick={() => play(start)}>
            <small>0:{String(start).padStart(2, '0')}</small>
            {name}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <button
          className="cursor-pointer rounded-full bg-lime-200 px-6 py-3 font-semibold text-emerald-950"
          type="button"
          onClick={() => play()}
        >
          {playing ? 'Pause tour' : '▶ Play with sound'}
        </button>
        <a
          href="/tour/tonight.mp4"
          download="MealEase-Tonight.mp4"
          className="underline underline-offset-4"
        >
          Download video
        </a>
        <a href="/tour/voice.m4a" className="underline underline-offset-4">
          Listen to audio
        </a>
      </div>
      {error && (
        <p role="status" className="mt-4">
          Playback didn’t start. Try the download or read the transcript below.
        </p>
      )}
    </>
  )
}
