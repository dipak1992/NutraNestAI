// Only for a disposable local development project with Mailpit and synthetic users.
import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
if (process.env.LOCAL_MEAL_TEST !== 'disposable') throw Error('Use the disposable stack')
const origin = 'http://localhost:3260'
const auth = 'http://127.0.0.1:56321'
const mail = 'http://127.0.0.1:56324/api/v1'
const address = 'dinner-' + randomUUID() + '@example.com'
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ serviceWorkers: 'block' })
page.setDefaultTimeout(45000)
await page.route('**/*', (r) =>
  [origin, auth].includes(new URL(r.request().url()).origin) ? r.continue() : r.abort(),
)
const used = new Set()
async function readMail() {
  for (let i = 0; i < 25; i++) {
    const { messages } = await (await fetch(mail + '/messages')).json()
    const message = messages.find((m) => !used.has(m.ID) && m.To.some((t) => t.Address === address))
    if (message) {
      used.add(message.ID)
      const body = await (await fetch(mail + '/message/' + message.ID)).json()
      const links = await page.evaluate(
        (html) => Array.from(new DOMParser().parseFromString(html, 'text/html').links, (a) => a.href),
        body.HTML,
      )
      const link = links.find((l) => l.startsWith(auth + '/auth/v1/verify?'))
      if (!link) throw Error('No local confirmation URL')
      await page.goto(link, { waitUntil: 'domcontentloaded' })
      console.log('Email destination', new URL(page.url()).pathname)
      return
    }
    await page.waitForTimeout(500)
  }
  throw Error('Local inbox timeout')
}
async function call(path, body, method = body ? 'POST' : 'GET') {
  const result = await page.evaluate(
    async ({ path, body, method }) => {
      const r = await fetch(path, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      return { status: r.status, json: await r.json() }
    },
    { path, method, body },
  )
  console.log(path, result.status)
  return result
}
try {
  await page.goto(origin + '/signup')
  await page.locator('input[type=email]').fill(address)
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await page.getByText('Check your email', { exact: true }).waitFor()
  await readMail()
  assert.equal(new URL(page.url()).pathname, '/onboarding')
  assert.equal((await call('/api/pantry', { name: 'tofu', quantity: 300, unit: 'g' })).status, 201)
  const meal = {
    id: 'sample',
    title: 'Tofu skillet',
    servings: 2,
    tags: [],
    ingredients: [],
    steps: ['Prepare tofu'],
  }
  const saved = await call('/api/content/meals', { meal, source: 'tonight' })
  const favorites = await call('/api/content/meals')
  const weekStart = '2026-12-14'
  const plan = {
    weekStart,
    plan: { weekStart, days: [{ dayIndex: 0, date: weekStart, meal }] },
    groceryList: {
      weekStart,
      storeFormat: 'standard',
      totalEstimatedCost: 0,
      generatedAt: new Date().toISOString(),
      items: [
        {
          id: 'carrot',
          name: 'carrot',
          quantity: 2,
          unit: 'whole',
          category: 'produce',
          fromMeals: [meal.title],
          isChecked: false,
          isInPantry: false,
          estimatedCost: 0,
        },
      ],
    },
  }
  const first = await call('/api/start-plan/save', plan)
  const conflict = await call('/api/start-plan/save', plan)
  await page.reload()
  const pantry = await call('/api/pantry')
  const list = await call('/api/grocery-list?weekStart=' + weekStart)
  await page.evaluate(() => fetch('/api/auth/signout', { method: 'POST', redirect: 'manual' }))
  await page.goto(origin + '/forgot-password')
  await page.locator('input[type=email]').fill(address)
  await page.getByRole('button', { name: 'Send reset link' }).click()
  await page.getByText('Check your email', { exact: true }).waitFor()
  await readMail()
  assert.equal(new URL(page.url()).pathname, '/reset-password')
  const password = randomUUID() + 'Aa2!'
  await page.locator('#password').fill(password)
  await page.locator('#confirmPassword').fill(password)
  await page.getByRole('button', { name: 'Update password' }).click()
  await page.getByRole('heading', { name: 'Password updated!' }).waitFor()
  console.log('Password update confirmed')
  assert.equal((await call('/api/settings', undefined, 'DELETE')).status, 200)
  assert.equal((await call('/api/pantry')).status, 401)
  assert.equal(first.status, 200)
  assert.equal(conflict.status, 409)
  assert.equal(pantry.json.data[0].quantity, 300)
  assert.equal(list.json.groceryList.items[0].quantity, 2)
  assert.equal(saved.status, 201)
  assert.equal(favorites.json.meals[0].title, meal.title)
  console.log('Local account flow passed')
} finally {
  await browser.close()
}
