import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { generateText } from '@/lib/ai/service'

test('configured keys never enable transmission of web inputs', async t => {
  process.env.OPENAI_API_KEY = 'fixture'
  process.env.ANTHROPIC_API_KEY = 'fixture'
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 400 }))
  await assert.rejects(generateText({ system: 'fixture', user: 'fixture' }), /AI processing is disabled/)
  assert.equal(send.mock.callCount(), 0)
})

test('AI endpoints refuse before reading images, chat or household records', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 400 }))
  for (const route of ['analyze-image', 'scan/demo', 'scan/fridge', 'scan/food', 'scan/classify', 'scan/menu', 'pantry/vision', 'pantry/vision-v2', 'copilot/chat', 'generate-plan', 'regenerate-meal', 'plan/autopilot', 'budget/swap', 'smart-meal']) {
    const { POST } = await import('../app/api/' + route + '/route')
    const req = new NextRequest('https://example.invalid/api/' + route, { method: 'POST', body: 'fixture' })
    const res = await POST(req)
    assert.equal(res.status, 503, route)
    assert.equal(req.bodyUsed, false, route)
    assert.equal(send.mock.callCount(), 0, route)
  }
})
