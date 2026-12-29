'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// Native lazy loading can fetch images several screens below the fold on mobile.
export function Nearby({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = frame.current
    if (!el) return
    if (!window.IntersectionObserver) {
      const id = requestAnimationFrame(() => setReady(true))
      return () => cancelAnimationFrame(id)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setReady(true)
        observer.disconnect()
      },
      { rootMargin: '500px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={frame} className="nearby">
      {ready ? children : <noscript>{children}</noscript>}
    </span>
  )
}
