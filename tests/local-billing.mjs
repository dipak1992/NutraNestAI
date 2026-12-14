// Run only with the disposable development server and local Supabase.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'

const secret = process.env.LOCAL_WEBHOOK_FIXTURE
if (process.env.LOCAL_MEAL_TEST !== 'disposable' || !secret?.startsWith('fixture-') || !process.env.LOCAL_ANON_KEY)
  throw Error('Expected disposable local fixtures')

const db = createClient('http://127.0.0.1:56321', process.env.LOCAL_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})
const { data, error } = await db.auth.signUp({
  email: 'billing-' + randomUUID() + '@example.com',
  password: randomUUID() + 'X7!',
})
assert.ifError(error)
const user = data.user.id
const customer = 'cus_fixture_' + randomUUID()
const subscription = 'sub_fixture_' + randomUUID()
const stripe = new Stripe('sk_test_fixture')
async function deliver(type, object, id = randomUUID(), expected = 200) {
  const payload = JSON.stringify({ id, type, data: { object } })
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret })
  const res = await fetch('http://localhost:3260/api/webhook/stripe', {
    method: 'POST', body: payload, redirect: 'error',
    headers: { 'stripe-signature': signature, 'content-type': 'application/json' },
  })
  assert.equal(res.status, expected, type)
  return res.json()
}
async function check(tier, interval) {
  const result = await db.from('profiles').select('subscription_tier,billing_interval').eq('id', user).single()
  assert.ifError(result.error)
  assert.equal(result.data.subscription_tier, tier)
  assert.equal(result.data.billing_interval, interval)
}
await check('free', null)
const event = randomUUID()
const checkout = { id: 'cs_fixture', customer, subscription, client_reference_id: user }
// A profile missing during delivery must release its claim so a retry can succeed.
await deliver('checkout.session.completed', { ...checkout, client_reference_id: randomUUID() }, event, 500)
await deliver('checkout.session.completed', checkout, event)
await check('pro', null)
assert.equal((await deliver('checkout.session.completed', checkout, event)).duplicate, true)
const sub = { id: subscription, customer, status: 'trialing', items: { data: [{ price: { id: 'price_fixture_month' } }] } }
await deliver('customer.subscription.created', sub)
await check('pro', 'monthly')
sub.status = 'active'
sub.items.data[0].price.id = 'price_fixture_year'
await deliver('customer.subscription.updated', sub)
await check('pro', 'yearly')
await deliver('customer.subscription.updated', { ...sub, cancel_at_period_end: true })
await check('pro', 'yearly')
await deliver('customer.subscription.deleted', { ...sub, status: 'canceled' })
await check('free', null)
assert.equal((await deliver('checkout.session.completed', checkout, event)).duplicate, true)
await check('free', null)
await db.auth.signOut()
console.log('Local checkout event, duplicate delivery, trial, renewal, scheduled and completed cancellation passed')
