// Run in a clean archive against the isolated Next server documented in docs/mealease-v2/implementation-report.md.
import assert from 'node:assert/strict'
import http from 'node:http'
import { chromium } from '@playwright/test'
import { randomUUID } from 'node:crypto'
const account = {
  id: randomUUID(),
  email: 'river@example.invalid',
  user_metadata: { full_name: 'River Demo' },
  app_metadata: { provider: 'email' },
  aud: 'authenticated',
  role: 'authenticated',
  created_at: '2026-11-01T00:00:00Z',
}
const data = {
  profiles: [
    {
      id: account.id,
      full_name: 'River Demo',
      subscription_tier: 'free',
      plan: 'free',
      created_at: account.created_at,
      role: 'member',
    },
  ],
  user_dietary_preferences: [{ eating_style: 'vegetarian', avoid_foods: [], allergies: ['dairy'] }],
  pantry_items: [
    { name: 'tofu', quantity: 300, unit: 'g' },
    { name: 'broccoli', quantity: 200, unit: 'g' },
    { name: 'old greens', expires_at: '2000-01-01' },
  ],
}
let inbox
const mock = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  const path = url.pathname
  res.setHeader('content-type', 'application/json')
  const send = (o, status = 200) => {
    res.statusCode = status
    res.end(JSON.stringify(o))
  }
  let input = ''
  for await (const chunk of req) input += chunk
  if (path === '/auth/v1/otp') {
    if (JSON.parse(input).email !== account.email) return send({}, 400)
    inbox = new URL(url.searchParams.get('redirect_to'))
    inbox.searchParams.set('code', 'only-for-this-fixture')
    return send({})
  }
  if (path === '/auth/v1/token' && inbox && JSON.parse(input).auth_code === inbox.searchParams.get('code')) {
    inbox = null
    return send({
      access_token: 'local-unit-test',
      refresh_token: 'fixture',
      token_type: 'bearer',
      expires_in: 3600,
      user: account,
    })
  }
  if (path === '/auth/v1/user')
    return req.headers.authorization === 'Bearer local-unit-test' ? send(account) : send({}, 401)
  if (!path.startsWith('/rest/v1/')) return send({}, 404)
  const table = path.split('/').pop()
  if (req.method === 'HEAD') {
    res.setHeader('content-range', '*/0')
    return send(null)
  }
  if (req.method === 'POST') {
    const row = JSON.parse(input || '{}')
    if (
      ['household_memory_items', 'saved_meals', 'meal_signals', 'user_preference_snapshot'].includes(table)
    ) {
      if (row.user_id !== account.id) return send({}, 403)
      ;(data[table] ??= []).push({ ...row, id: randomUUID() })
      console.log('write', table)
      return send(data[table].at(-1), 201)
    }
    return send([])
  }
  if (table === 'weekly_plans' && req.method === 'PATCH') {
    const plan = data.weekly_plans[0]
    if (url.searchParams.get('updated_at') !== 'eq.' + plan.updated_at) return send(null)
    Object.assign(plan, JSON.parse(input))
    return send({ id: plan.id })
  }
  const rows = data[table] || []
  return send(req.headers.accept?.includes('vnd.pgrst.object') ? (rows[0] ?? null) : rows)
})
mock.listen(3252, '127.0.0.1', async () => {
  const b = await chromium.launch({ channel: 'chrome' })
  try {
    const base = 'http://localhost:3251'
    const p = await b.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' })
    p.setDefaultTimeout(16000)
    p.on('pageerror', (e) => console.log('page error', e.message.slice(0, 100)))
    await p.route('**/*', (r) =>
      r
        .request()
        .url()
        .startsWith(base + '/')
        ? r.continue()
        : r.abort(),
    )
    const open = async (path) => {
      const r = await p.goto(base + path, { timeout: 75000, waitUntil: 'domcontentloaded' })
      await p.waitForTimeout(650)
      assert.equal(r.status(), 200)
      console.log(
        path,
        r.status(),
        new URL(p.url()).pathname,
        (await p.locator('body').innerText()).slice(0, 38).replaceAll('\n', ' '),
      )
    }
    const errors = []
    p.on('pageerror', (err) => errors.push(err.message))
    await open('/login')
    await p.locator('input[type=email]').fill(account.email)
    await p.getByRole('button', { name: 'Send magic link' }).click()
    await p.getByText('Check your email').waitFor()
    if (!inbox || inbox.origin !== base) throw Error('no local email')
    await open(inbox.pathname + inbox.search)
    const focused = process.argv.includes('--dinner')
    for (const width of focused ? [] : [1280, 390, 768]) {
      await p.setViewportSize({ width, height: 870 })
      for (const page of width === 1280
        ? [
            'dashboard',
            'dashboard/cook',
            'dashboard/household',
            'dashboard/tonight',
            'decide',
            'family',
            'grocery-list',
            'pantry',
            'planner',
            'saved',
            'leftovers',
            'settings',
            'budget',
            'upgrade',
            'insights',
            'referral',
            'meals',
            'plan',
            'onboarding',
            'admin',
          ]
        : [
            'dashboard',
            'pantry',
            'grocery-list',
            'planner',
            'settings',
            'upgrade',
            'onboarding',
            'dashboard/household',
          ]) {
        await open('/' + page)
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth))
          throw Error('overflow ' + page + ' ' + width)
      }
    }
    await open('/dashboard')
    const widget = p.getByRole('region', { name: 'Instant Meal' })
    if (await widget.getByRole('button', { name: 'From pantry' }).count()) throw Error('free picker')
    const groceries = () =>
      p.evaluate(async () => {
        const res = await fetch('/api/grocery-list', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            weekStart: '2026-12-07',
            dinnerItems: [{ name: 'Carrots', unit: 'g', quantity: 80, note: 'Family dinner' }],
          }),
        })
        return res.status
      })
    assert.equal(await groceries(), 402)
    data.profiles[0].subscription_tier = 'pro'
    data.profiles[0].plan = 'pro'
    await open('/dashboard')
    data.weekly_plans = [
      {
        id: randomUUID(),
        user_id: account.id,
        week_of: '2026-12-07',
        updated_at: new Date().toISOString(),
        grocery_list: null,
      },
    ]
    assert.equal(await groceries(), 200)
    assert.equal(data.weekly_plans[0].grocery_list.items[0].quantity, 80)
    await widget.getByRole('button', { name: 'From pantry' }).click()
    await widget.getByRole('button', { name: '300 g tofu' }).click()
    await widget.getByRole('button', { name: '200 g broccoli' }).click()
    await widget.getByRole('button', { name: 'Find my dinner' }).click()
    await widget.getByRole('button', { name: 'Save to Favorites' }).click()
    await widget.getByRole('link', { name: 'Open Favorites' }).waitFor()
    await widget.getByRole('button', { name: 'Cook this' }).click()
    for (let i = 0; i < 10 && (await widget.getByRole('button', { name: 'Next step' }).count()); i++)
      await widget.getByRole('button', { name: 'Next step' }).click()
    await widget.getByRole('button', { name: 'Finished cooking' }).click()
    const feedback = focused ? p.waitForResponse(r => r.url() === base + '/api/signal') : null
    await widget.getByRole('button', { name: 'Remember this version' }).click()
    if (feedback) {
      assert.equal((await feedback).status(), 200)
      assert.equal(data.meal_signals[0].signal, 'cooked')
      assert.equal(data.user_preference_snapshot[0].user_id, account.id)
    }
    await p.getByText('Saved in Household Memory.').waitFor()
    await open('/dashboard')
    await widget.getByText(/Last favorite/).waitFor()
    await open('/saved')
    assert.equal(await p.getByText(/tofu.*broccoli/i).count(), 1)
    assert.deepEqual(errors, [])
    console.log('saved dinner', data.saved_meals?.[0]?.title, await p.getByText(/tofu.*broccoli/i).count())
  } finally {
    await b.close()
    mock.close()
  }
})
