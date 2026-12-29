import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { resolveRelease } from '@/app/ios-link'
import { FamilyBadge, FamilyVoices } from '@/app/FamilyVoices'
import { publishable, proof, type Proof } from '@/app/family-proof'

const apple = 'https://apps.apple.com/us/app/id6849592940'
test('download requires a live release and the exact official listing', () => {
  for (const status of ['prelaunch', 'unavailable', undefined, 'unknown'])
    assert.equal(resolveRelease(status, apple).url, undefined)
  for (const url of [
    undefined,
    '',
    apple + '?redirect=bad',
    apple + '#more',
    apple + '0',
    apple.replace('https', 'http'),
    apple.replace('.com', '.com.bad'),
    apple.replace('.com', '.com@evil.test'),
    apple.replace('6849592940', '1234567890'),
    'javascript:alert(1)',
  ]) {
    assert.equal(resolveRelease('live', url).status, 'unavailable')
    assert.equal(resolveRelease('live', url).url, undefined)
  }
  for (const url of [apple, apple.replace('app/id', 'app/mealease-ai/id')])
    assert.equal(resolveRelease('live', url).url, url)
})
const approved = {
  source: 'App Store',
  sourceUrl: apple,
  status: 'published',
  permission: 'approved',
  verifiedOn: '2026-01-01',
} as const
const data: Proof = {
  aggregate: { ...approved, rating: 4.25, count: 12 },
  reviews: [
    {
      ...approved,
      quote: 'TEST FIXTURE ONLY',
      name: 'QA',
      date: '2025-12-12',
      rating: 4,
    },
  ],
}
test('approved fractional score and attribution are accessible and display only', () => {
  const badge = renderToStaticMarkup(createElement(FamilyBadge, { data }))
  assert.match(badge, /4.25 out of 5 stars/)
  assert.match(badge, /12 App Store ratings/)
  assert.match(badge, /75%/)
  assert.ok(badge.includes(apple))
  const html = renderToStaticMarkup(createElement(FamilyVoices, { data }))
  assert.match(html, /TEST FIXTURE ONLY/)
  assert.match(html, /2025-12-12/)
  assert.doesNotMatch(html, /<form|<input|AggregateRating/)
})
test('invalid submissions fail closed and prelaunch has no rating fixture', () => {
  for (const change of [
    { permission: 'withdrawn' },
    { permission: 'pending' },
    { verifiedOn: '2099-01-01' },
    { verifiedOn: '2026-02-30' },
    { status: 'draft' },
    { rating: NaN },
    { rating: 7 },
    { sourceUrl: 'javascript:bad' },
    { source: 'unknown' },
  ]) {
    const rejected = publishable({
      aggregate: { ...data.aggregate, ...change },
      reviews: [{ ...data.reviews[0], ...change }],
    } as Proof)
    assert.equal(renderToStaticMarkup(createElement(FamilyVoices, { data: rejected })), '')
  }
  for (const count of [0, -1, 0.3, Infinity])
    assert.equal(
      publishable({ aggregate: { ...data.aggregate!, count }, reviews: [] }).aggregate,
      undefined,
    )
  assert.doesNotMatch(JSON.stringify(proof), /TEST FIXTURE ONLY/)
  if (!proof.aggregate && !proof.reviews.length) {
    assert.match(renderToStaticMarkup(createElement(FamilyBadge)), /Built by parents/)
    assert.equal(renderToStaticMarkup(createElement(FamilyVoices)), '')
  }
})

test('reject malformed listing slugs, escaped paths and credentials', () => {
  for (const path of ['-', 'a--b', 'name-', '%2F', 'a/..', ' ', 'id12/fake', 'meal.ease']) {
    assert.equal(resolveRelease('live', apple.replace('/id', '/' + path + '/id')).url, undefined)
  }
  for (const url of [
    apple + '\n',
    apple.replace('apps.', 'x@apps.'),
    apple.replace('.com/', '.com:443/'),
  ])
    assert.equal(resolveRelease('live', url).url, undefined)
})
