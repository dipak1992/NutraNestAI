'use client'
import { useRef, useState } from 'react'

export function Film() {
  const video = useRef<HTMLVideoElement>(null)
  const [error, setError] = useState(false)
  const [playing, setPlaying] = useState(false)
  function audible(player: HTMLVideoElement) {
    return !player.paused && !player.muted && player.volume > 0
  }
  async function play() {
    const player = video.current
    if (!player) return
    if (audible(player)) {
      player.pause()
      return
    }
    setError(false)
    player.muted = false
    try {
      if (player.volume === 0) player.volume = 1
      await player.play()
    } catch {
      setError(true)
    }
  }
  return (
    <>
      <video ref={video} aria-label="MealEase dinner tour" className="aspect-video w-full rounded-2xl bg-black"
        controls playsInline preload="none" poster="/tour/tonight.webp" src="/tour/tonight.mp4"
        onPlaying={e => { setError(false); setPlaying(audible(e.currentTarget)) }} onPause={() => setPlaying(false)}
        onVolumeChange={e => setPlaying(audible(e.currentTarget))} onError={() => setError(true)}>
        <track kind="captions" src="/tour/guide.vtt?v=2" srcLang="en" label="English" default />
      </video>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <button className="cursor-pointer rounded-full bg-lime-200 px-6 py-3 font-semibold text-emerald-950" type="button" onClick={play}>
          {playing ? 'Pause tour' : '▶ Play with sound'}
        </button>
        <a href="/tour/tonight.mp4" download="MealEase-Tonight.mp4" className="underline underline-offset-4">Download video</a>
        <a href="/tour/voice.m4a" className="underline underline-offset-4">Listen to audio</a>
      </div>
      {error && <p role="status" className="mt-4">Playback didn’t start. Try the download or read the transcript below.</p>}
    </>
  )
}
