import { providerPolicy } from '@/lib/ai/privacy'
import test from 'node:test'
import assert from 'node:assert/strict'
import { generateText, stripJsonFences } from '@/lib/ai/service'
import { enforceFeatureQuota, incrementFeatureQuota } from '@/lib/usage/feature-quota'
import { apiRateLimited } from '@/lib/api-response'

const quota = { key: 'fixture', limit: 3, label: 'fixture' }

test('usage reads distinguish remaining allowance, limit and an unavailable store', async t => {
  t.mock.method(console, 'error', () => {})
  for (const [used, status] of [[2, undefined], [3, 429], [null, 503]] as const) {
    const filters = new Map<string, string>()
    const client = {
      from: () => client, select: () => client,
      eq(key: string, value: string) { filters.set(key, value); return client },
      maybeSingle: async () => ({ data: { usage_count: used }, error: used === null }),
    }
    const response = await enforceFeatureQuota(client as unknown as Parameters<typeof enforceFeatureQuota>[0], 'fixture-user', quota)
    assert.equal(response?.status, status)
    assert.equal(filters.get('feature_key'), quota.key)
    assert.equal(filters.get('user_id'), 'fixture-user')
    assert.match(filters.get('usage_date') ?? '', /^\d{4}-\d{2}-\d{2}$/)
  }
})

test('a usage increment passes the feature key once', async () => {
  const calls: unknown[] = []
  const client = { rpc: async (...args: unknown[]) => { calls.push(args); return { error: null } } }
  await incrementFeatureQuota(client as unknown as Parameters<typeof incrementFeatureQuota>[0], quota)
  assert.deepEqual(calls, [['increment_feature_usage', { p_feature_key: quota.key }]])
})

test('rate limited response advertises a retry interval and rounds reset up', () => {
  const response = apiRateLimited(1001)
  assert.equal(response.status, 429)
  assert.equal(response.headers.get('Retry-After'), '60')
  assert.equal(response.headers.get('X-RateLimit-Reset'), '2')
})

test('provider failure uses one alternate provider, keeps the output budget and omits error text', async t => {
  process.env.OPENAI_API_KEY = 'fixture'
  process.env.ANTHROPIC_API_KEY = 'fixture'
  const logs: string[] = []
  t.mock.method(console, 'error', (line: string) => logs.push(line))
  const budgets: number[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    budgets.push(JSON.parse(String(init.body)).max_tokens)
    if (String(url).includes('openai')) {
      return Response.json({ error: { message: 'private-fixture' } }, { status: 400 })
    }
    return Response.json({ content: [{ type: 'text', text: 'fixture response' }] })
  })
  // Exercise router fallback only behind the synthetic transport above.
  t.mock.method(providerPolicy, 'permitsProcessing', () => true)
  const result = await generateText({ system: 'fixture', user: 'fixture', maxTokens: 80 })
  assert.equal(result.provider, 'anthropic')
  assert.equal(result.text, 'fixture response')
  assert.deepEqual(budgets, [80, 80])
  assert.doesNotMatch(logs.join(''), /private-fixture/)
})

test('fenced JSON unwraps while malformed output stays invalid', () => {
  assert.deepEqual(JSON.parse(stripJsonFences('```json\n{"days":[]}\n```')), { days: [] })
  assert.throws(() => JSON.parse(stripJsonFences('invalid')), SyntaxError)
})
