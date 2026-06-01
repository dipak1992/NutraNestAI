'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { publicEnv } from '@/lib/env'
import { trackMetaEvent } from '@/lib/meta/client'

const VIEW_CONTENT_PATHS = [
  '/pricing',
  '/demo/scan',
  '/meal-prep-app',
  '/compare',
  '/tools',
]

function contentNameForPath(pathname: string) {
  if (pathname === '/') return 'Home'
  if (pathname.startsWith('/features/')) return `Feature: ${pathname.split('/').at(-1) ?? 'unknown'}`
  if (pathname.startsWith('/tools/')) return `Tool: ${pathname.split('/').at(-1) ?? 'unknown'}`
  if (pathname.startsWith('/blog/')) return `Blog: ${pathname.split('/').at(-1) ?? 'unknown'}`
  if (VIEW_CONTENT_PATHS.includes(pathname)) return pathname.slice(1) || 'Home'
  return null
}

export function MetaPixel() {
  const pathname = usePathname()

  useEffect(() => {
    if (!publicEnv.metaPixelId) return

    trackMetaEvent('PageView')

    const contentName = contentNameForPath(pathname)
    if (contentName) {
      trackMetaEvent('ViewContent', {
        content_name: contentName,
        content_category: pathname.startsWith('/features/') ? 'feature' : 'marketing',
      })
    }
  }, [pathname])

  if (!publicEnv.metaPixelId) return null

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${publicEnv.metaPixelId}');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${publicEnv.metaPixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  )
}
