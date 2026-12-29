import { NextResponse, type NextRequest } from 'next/server'
import { download } from './app/ios-link'
import { marketingDestination } from '@/lib/site-routes'
import { getGrowthPage } from '@/lib/growth/content'

const publicPage =
  /^\/(?:blog(?:\/(?:category\/)?[a-z0-9-]+)?|dinner-ideas\/[a-z0-9-]+|iphone|privacy|terms|cookie-policy|contact|account-deletion|robots\.txt|sitemap\.xml|llms\.txt|manifest\.webmanifest|(?:opengraph|twitter)-image|(?:apple-)?icon\.png|sw\.js|icons\/[\w-]+\.png|press\/mealease\.png|tour\/founders\.webp|w[12]\/[\w.-]+)?$/

// Historical handlers remain in source for recovery and unit testing. No session
// lookup, cookies, cron, or application write is needed by the public website.
export function proxy(request: NextRequest) {
  const { pathname: path, hostname } = request.nextUrl
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
  const read = request.method === 'GET' || request.method === 'HEAD'
  const redirect = marketingDestination(path)
  const trimmed = path.slice(0, -1)
  const origin = request.headers.get('origin')
  let response: NextResponse
  if (
    !local &&
    process.env.NODE_ENV === 'production' &&
    (request.nextUrl.protocol === 'http:' || request.headers.get('x-forwarded-proto') === 'http')
  ) {
    response = NextResponse.redirect(
      new URL('https://www.mealeaseai.com' + path + request.nextUrl.search),
      308,
    )
  } else if (
    !read &&
    origin &&
    origin !== request.nextUrl.origin &&
    origin !== 'https://www.mealeaseai.com'
  ) {
    response = new NextResponse(null, { status: 403 })
  } else if (
    path === '/ingest/capture/' &&
    request.method === 'POST' &&
    process.env.NEXT_PUBLIC_PRIVATE_PREVIEW !== '1' &&
    process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS === 'enabled' &&
    process.env.NEXT_PUBLIC_POSTHOG_KEY
  ) {
    response = NextResponse.next()
  } else if (
    !read ||
    /^\/(?:api|auth|admin|settings|reset-password|forgot-password|verify-email|invite|share|r)(?:\/|$)/.test(
      path,
    )
  ) {
    response = new NextResponse('Website account services have closed. For help visit /contact.', {
      status: 410,
    })
  } else if (!download && /^\/w1\/(?:iphone\.png|app-store\.svg)$/i.test(path)) {
    response = new NextResponse(null, { status: 404 })
  } else if (redirect) {
    response = NextResponse.redirect(new URL(redirect, request.url), 307)
  } else if (
    path.length > 1 &&
    path.endsWith('/') &&
    /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(trimmed) &&
    (publicPage.test(trimmed) || getGrowthPage(trimmed.slice(1)))
  ) {
    // NextURL retains the incoming trailingSlash flag when its pathname changes.
    const canonical = new URL(trimmed + request.nextUrl.search, request.url)
    response = NextResponse.redirect(canonical, 308)
  } else if (path.startsWith('/press/') && path.endsWith('.svg')) {
    response = NextResponse.redirect(new URL('/press/mealease.png', request.url), 307)
  } else if (path === '/favicon.ico') {
    response = NextResponse.redirect(new URL('/icons/favicon-48.png', request.url), 307)
  } else if (publicPage.test(path) || getGrowthPage(path.slice(1))) {
    response = NextResponse.next()
  } else {
    // End unknown requests here. Rewriting to a non-existent dynamic slug
    // can leave asset requests hanging rather than completing the response.
    response = new NextResponse(
      `<!doctype html><html lang="en"><head>
      <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <meta name="robots" content="noindex"><title>Page not found | MealEase AI</title>
      <link rel="icon" href="/icons/favicon-48.png">
      <style>body{margin:0;background:#fcfbf6;color:#103b30;font:18px/1.6 system-ui}
      main{max-width:32rem;margin:12vh auto;padding:24px}h1{font:500 clamp(36px,6vw,56px)/1.1 Georgia,serif}
      img{border-radius:15px}a{display:inline-block;color:#075740;padding:12px 14px 12px 0}
      a:focus-visible{outline:3px solid #9a4114}</style></head>
      <body><main><img src="/icons/icon-192.png" width="62" height="62" alt="MealEase AI">
      <h1>Page not found</h1><p>This link may be out of date. Start with a dinner idea or get help with your account.</p>
      <nav aria-label="Next steps"><a href="/">Go home</a><a href="/blog">Dinner ideas</a><a href="/contact">Contact support</a></nav>
      </main></body></html>`,
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }
  if (response.status >= 400) response.headers.set('Cache-Control', 'no-store')
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline'" +
        (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      ...(local ? [] : ['upgrade-insecure-requests']),
    ].join('; '),
  )
  return response
}
export const config = { matcher: ['/((?!_next/static/|_next/image$|_next/webpack-hmr).*)'] }
