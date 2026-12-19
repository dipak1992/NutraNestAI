'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { measure } from './measure'

export function MarketingEvents() {
  const path = usePathname()
  useEffect(() => {
    if (!path || (!document.querySelector('[data-dinner-guide]') && !/^\/(?:blog(?:\/(?:category\/)?[a-z0-9-]+)?|dinner-ideas\/[a-z0-9-]+)?$/.test(path)))
      return
    const emit = (event: string, source?: string) => measure(event, path, source)
    emit('web_page_view')
    function click(e: MouseEvent) {
      const el = e.target instanceof Element ? e.target.closest('a,button') : null
      if (!el) return
      if (el instanceof HTMLAnchorElement && el.origin === 'https://apps.apple.com') {
        emit(
          'web_app_store_click',
          el.closest('#plans')
            ? 'plans'
            : el.closest('#iphone')
              ? 'hero'
              : el.closest('#faq')
                ? 'faq'
                : 'content',
        )
      } else if (el.matches('#iphone button')) emit('web_ingredient_demo')
      else if (el.matches('#how-it-works button')) emit('web_tour_step')
      else if (el.getAttribute('href')?.endsWith('#plans')) emit('web_plans_click')
    }
    function media(e: Event) {
      if (e.target instanceof HTMLVideoElement && e.target.closest('#watch'))
        emit(e.type === 'ended' ? 'web_video_complete' : 'web_video_play')
    }
    document.addEventListener('click', click, true)
    document.addEventListener('play', media, true)
    document.addEventListener('ended', media, true)
    return () => {
      document.removeEventListener('click', click, true)
      document.removeEventListener('play', media, true)
      document.removeEventListener('ended', media, true)
    }
  }, [path])
  return null
}
