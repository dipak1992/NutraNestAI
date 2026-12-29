// Run with node scripts/check-marketing.cjs. No outbound network requests.
const assert = module.require('node:assert/strict')
const fs = module.require('node:fs')
const ts = module.require('typescript')
const react = module.require('react')
const render = module.require('react-dom/server').renderToStaticMarkup
function load(path, mocks = {}) {
  const exports = {}
  const source = ts.transpileModule(fs.readFileSync(path, 'utf8'), {
    fileName: path,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText
  new Function('require', 'exports', source)((key) => mocks[key] ?? module.require(key), exports)
  return exports
}
async function run() {
  process.env.NEXT_PUBLIC_PRIVATE_PREVIEW = '0'
  const { marketingDestination: to } = load('lib/site-routes.ts')
  for (const path of [
    '/login',
    '/signup',
    '/start/save',
    '/dashboard',
    '/plan',
    '/planner',
    '/tonight/recipe',
    '/onboarding',
    '/pantry',
  ])
    assert.equal(to(path), '/#iphone')
  for (const path of ['/pricing', '/checkout', '/upgrade']) assert.equal(to(path), '/#plans')
  for (const path of [
    '/',
    '/blog',
    '/dinner-ideas/eggs-and-spinach',
    '/api/stripe/webhook',
    '/auth/callback',
    '/reset-password',
    '/invite/abc',
    '/share/meal/test',
    '/admin',
    '/iphone',
    '/privacy',
    '/meal-plan-for-family-of-4',
  ])
    assert.equal(to(path), null)
  for (const path of ['stripe/checkout', 'paywall/start-trial'])
    assert.equal(load('legacy-web/api/' + path + '/route.ts').POST().status, 410)
  const apple = 'https://apps.apple.com/us/app/id6849592940'
  for (const [url, verified, trial] of [
    ['', true, true],
    ['https://apps.apple.com.example.com/app/id12', true, true],
    [apple, false, false],
    [apple, true, false],
    [apple, true, true],
  ]) {
    Object.assign(process.env, {
      NEXT_PUBLIC_APP_RELEASE_STATUS: 'live',
      NEXT_PUBLIC_IOS_APP_STORE_URL: url,
      NEXT_PUBLIC_US_MONTHLY_CENTS: '799',
      NEXT_PUBLIC_US_ANNUAL_CENTS: '4999',
      NEXT_PUBLIC_APPLE_PROVIDER_TOKEN: '123',
      NEXT_PUBLIC_US_PRICES_VERIFIED: String(verified),
      NEXT_PUBLIC_TRIAL_VERIFIED: String(trial),
    })
    const links = load('app/ios-link.ts')
    const store = load('components/landing/StoreAction.tsx', { '@/app/ios-link': links })
    const { Plans } = load('app/Plans.tsx', {
      './ios-link': links,
      '@/components/landing/StoreAction': store,
    })
    const html = render(react.createElement(Plans))
    assert.equal(html.includes('$49.99'), url === apple && verified)
    assert.equal(html.includes('7-day'), url === apple && verified && trial)
    assert.equal(html.includes('ct=mealease_web_plans'), url === apple)
    assert.equal(!!links.storeLink('qr'), url === apple)
    if (url === apple)
      for (const source of ['blog', 'qr', 'footer', 'guide', 'hero', 'faq', 'plans']) {
        const target = new URL(links.storeLink(source))
        assert.equal(target.searchParams.get('pt'), '123')
        assert.equal(target.searchParams.get('ct'), 'mealease_web_' + source)
      }
  }
  for (const status of ['prelaunch', 'live', 'unavailable']) {
    process.env.NEXT_PUBLIC_APP_RELEASE_STATUS = status
    process.env.NEXT_PUBLIC_IOS_APP_STORE_URL = apple
    const links = load('app/ios-link.ts')
    const { StoreAction } = load('components/landing/StoreAction.tsx', { '@/app/ios-link': links })
    for (const placement of ['hero', 'header', 'article', 'footer', 'closing', 'plans']) {
      const html = render(react.createElement(StoreAction, { placement }))
      assert.equal(html.includes('https://apps.apple.com/'), status === 'live')
      assert.equal(html.includes('app-store.svg'), status === 'live')
      if (status !== 'live') assert.match(html, /href="\/?#(how-it-works|kitchen|features)"/)
    }
  }
  process.env.NEXT_PUBLIC_PRIVATE_PREVIEW = '1'
  process.env.NEXT_PUBLIC_APP_RELEASE_STATUS = 'live'
  const guarded = load('app/ios-link.ts')
  assert.equal(guarded.release.status, 'prelaunch')
  assert.equal(guarded.storeLink('qr'), undefined)
  process.env.NEXT_PUBLIC_PRIVATE_PREVIEW = '0'
  let consent = 'no'
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: {} })
  global.localStorage = { getItem: () => consent }
  const { allowed, measure } = load('app/measure.ts')
  process.env.NEXT_PUBLIC_POSTHOG_KEY = 'test-local'
  const captures = []
  global.fetch = async (url, options) => captures.push([url, options])
  measure('web_page_view', 'home')
  assert.equal(captures.length, 0)
  assert(!allowed())
  consent = 'yes'
  assert(allowed())
  delete process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS
  measure('web_calculator', 'home')
  assert.equal(captures.length, 0)
  process.env.NEXT_PUBLIC_WEBSITE_ANALYTICS = 'enabled'
  measure('web_calculator', 'home')
  measure('web_calculator', 'home', 'not-a-placement')
  measure('web_page_view', '/blog/anything?health')
  measure('web_unexpected', 'home')
  assert.equal(captures.length, 1)
  const [endpoint, opts] = captures[0]
  assert.equal(endpoint, '/ingest/capture/')
  assert.equal(opts.credentials, 'omit')
  assert.equal(opts.referrerPolicy, 'no-referrer')
  assert.match(JSON.parse(opts.body).distinct_id, /^[0-9a-f-]{36}$/)
  assert.deepEqual(Object.keys(JSON.parse(opts.body).properties).sort(), [
    '$geoip_disable',
    '$process_person_profile',
    'page',
  ])
  navigator.doNotTrack = '1'
  assert(!allowed())
  navigator.doNotTrack = '0'
  navigator.globalPrivacyControl = true
  assert(!allowed())
  const events = [],
    listeners = {}
  global.document = {
    querySelector: () => null,
    addEventListener: (key, fn) => (listeners[key] = fn),
    removeEventListener: (key) => delete listeners[key],
  }
  global.Element = class {
    closest() {
      return this
    }
  }
  global.HTMLAnchorElement = class extends Element {
    origin = 'https://apps.apple.com'
  }
  global.HTMLVideoElement = class extends Element {}
  let cleanup
  load('app/MarketingEvents.tsx', {
    react: {
      useEffect: (f) => {
        cleanup = f()
      },
    },
    'next/navigation': { usePathname: () => '/blog/test' },
    './measure': { measure: (name) => events.push(name) },
  }).MarketingEvents()
  listeners.click({ target: new HTMLAnchorElement() })
  listeners.play({ target: new HTMLVideoElement(), type: 'play' })
  listeners.ended({ target: new HTMLVideoElement(), type: 'ended' })
  assert.deepEqual(events, [
    'web_page_view',
    'web_app_store_click',
    'web_video_play',
    'web_video_complete',
  ])
  cleanup()
  assert.equal(Object.keys(listeners).length, 0)
  console.log('Marketing route, purchase, plan, campaign, consent and event checks passed')
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
