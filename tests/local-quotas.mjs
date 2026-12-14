// Supply only the generated keys from the disposable loopback Supabase stack.
import { createClient } from '@supabase/supabase-js'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

if (process.env.LOCAL_MEAL_TEST !== 'disposable' || !process.env.LOCAL_SERVICE_KEY || !process.env.LOCAL_ANON_KEY)
  throw Error('Expected an isolated development stack')
const local = key => createClient('http://127.0.0.1:56321', key, {
  auth: { autoRefreshToken: false, persistSession: false },
})
const server = local(process.env.LOCAL_SERVICE_KEY)
const member = local(process.env.LOCAL_ANON_KEY)
const { data, error } = await member.auth.signUp({
  email: 'quota-' + randomUUID() + '@example.com', password: randomUUID() + 'X7!',
})
assert.ifError(error)
const common = { p_user_id: data.user.id, p_limit: 3 }
const start = new Date(Date.now() - 3600000).toISOString()
for (const [name, params] of [
  ['reserve_tonight_swap', common],
  ['reserve_scan', { ...common, p_type: 'fridge', p_start: start }],
  ['reserve_scan', { ...common, p_type: 'menu', p_start: start }],
]) {
  const responses = await Promise.all(Array.from({ length: 8 }, () => server.rpc(name, params)))
  responses.forEach(response => assert.ifError(response.error))
  assert.equal(responses.filter(response => response.data === true).length, 3)
  assert.equal(responses.filter(response => response.data === false).length, 5)
  console.log(params.p_type ?? name, 'accepted 3 of 8 concurrent reservations')
}
const usage = await member.from('feature_usage').select('usage_count').eq('feature_key', 'tonight_meal_swap').single()
assert.ifError(usage.error)
assert.equal(usage.data.usage_count, 3)
const scans = await member.from('scan_usage').select('scan_type')
assert.ifError(scans.error)
for (const type of ['fridge', 'menu']) assert.equal(scans.data.filter(row => row.scan_type === type).length, 3)
await member.auth.signOut()
