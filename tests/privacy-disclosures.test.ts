import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { marketingDestination } from '@/lib/site-routes'
import { allowed } from '@/app/measure'

const page = (slug: string) => readFileSync('app/' + slug + '/page.tsx', 'utf8').replace(/\s+/g, ' ')
const policy = page('privacy')
test('public disclosure distinguishes iPhone, local receipts and website analysis', () => {
  for (const phrase of ['Build 4', 'disabled', 'on your iPhone', 'temporary', 'OpenAI directly', 'Anthropic', 'Render', 'account identifier', 'allergies', 'child', 'network']) {
    assert.ok(policy.includes(phrase), phrase)
  }
  assert.doesNotMatch(page('terms'), /MealEase uses AI to identify/)
  assert.equal(marketingDestination('/scan'), '/#iphone')
})
test('both deletion disclosures describe the current eligibility and recovery limits', () => {
  for (const slug of ['account-deletion', 'privacy']) {
    assert.equal(marketingDestination('/' + slug), null)
    const copy = page(slug)
    for (const phrase of ['enrolled test accounts', '30 days', 'Apple billing', 'shared household', 'hello@mealeaseai.com']) assert.ok(copy.includes(phrase), phrase)
  }
  assert.match(page('account-deletion'), /Profile → Account → Delete account → Confirm deletion request/)
})
test('analytics is off by default and respects browser vetoes', () => {
  const nav = { doNotTrack: '0', globalPrivacyControl: false }
  let choice: string | null = null
  const previous = ['navigator', 'localStorage'].map(key => Object.getOwnPropertyDescriptor(globalThis, key))
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: nav })
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => choice } })
    assert.equal(allowed(), false)
    choice = 'yes'
    assert.equal(allowed(), true)
    nav.globalPrivacyControl = true
    assert.equal(allowed(), false)
    nav.globalPrivacyControl = false
    nav.doNotTrack = '1'
    assert.equal(allowed(), false)
  } finally {
    ;['navigator', 'localStorage'].forEach((key, i) => {
      const descriptor = previous[i]
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else Reflect.deleteProperty(globalThis, key)
    })
  }
})

test('server-side referral redemption never sends user IDs or referral codes to analytics', () => {
  const route = readFileSync('app/api/referral/apply/route.ts', 'utf8')
  assert.doesNotMatch(route, /posthog|referral_applied/i)
  assert.match(route, /applyReferralCode\(code, user.id\)/)
})

test('rendered policy and terms lead to deletion instructions without signing in', async () => {
  const { renderToStaticMarkup } = await import('react-dom/server')
  for (const slug of ['privacy', 'terms', 'cookie-policy', 'account-deletion']) {
    const route = await import('../app/' + slug + '/page')
    const html = renderToStaticMarkup(route.default())
    if (slug === 'account-deletion') {
      assert.match(html, /mailto:hello@mealeaseai.com/)
      assert.match(html, /enrolled test accounts/)
    } else if (slug === 'cookie-policy') {
      assert.match(html, /Allow optional analytics/)
    } else {
      assert.match(html, /href="\/account-deletion"/)
      assert.match(html, /Build 4/)
    }
  }
})

test('browser diagnostics never enable session replay', () => {
  const config = readFileSync('sentry.client.config.ts', 'utf8')
  assert.doesNotMatch(config, /replayIntegration/)
  for (const key of ['replaysSessionSampleRate', 'replaysOnErrorSampleRate']) {
    assert.ok(config.includes(key + ': 0,'))
  }
  assert.match(policy, /browser errors/)
})
