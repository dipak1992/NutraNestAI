'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { measure, type WebsiteEvent } from './measure'

export function MarketingEvents() {
  const path = usePathname()
  useEffect(() => {
    if (!path) return
    // Only broad page categories are sent. Even a slug can disclose diet or health interests.
    const page =
      path === '/'
        ? 'home'
        : path.startsWith('/blog')
          ? 'blog'
          : path.startsWith('/dinner-ideas/') || document.querySelector('[data-dinner-guide]')
            ? 'guide'
            : 'information'
    const emit = (event: WebsiteEvent, source?: string) => measure(event, page, source)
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
              : el.closest('footer')
                ? 'footer'
                : el.closest('nav')
                  ? 'header'
                  : 'content',
        )
      } else if (el.matches('#household button')) emit('web_plate_preview')
      else if (el.matches('.kitchen-example button')) emit('web_ingredient_demo')
      else if (el.matches('#features button')) emit('web_tour_step')
      else if (el.matches('#iphone a,#iphone button')) emit('web_hero_interaction')
      else if (el.matches('[data-article-cta] a[data-placement]')) emit('web_article_to_product')
      else if (el.matches('a[href="/contact"],a[href^="mailto:"],a[href="/account-deletion"]'))
        emit('web_support')
      else if (el.matches('a[href$="#plans"],#plans a')) emit('web_plans_click')
    }
    function changed(e: Event) {
      if (e.target instanceof HTMLInputElement && e.target.closest('#savings'))
        emit('web_calculator')
    }
    function media(e: Event) {
      if (e.target instanceof HTMLVideoElement && e.target.closest('#watch'))
        emit(e.type === 'ended' ? 'web_video_complete' : 'web_video_play')
    }
    document.addEventListener('click', click, true)
    document.addEventListener('change', changed, true)
    document.addEventListener('play', media, true)
    document.addEventListener('ended', media, true)
    return () => {
      document.removeEventListener('click', click, true)
      document.removeEventListener('change', changed, true)
      document.removeEventListener('play', media, true)
      document.removeEventListener('ended', media, true)
    }
  }, [path])
  return null
}
