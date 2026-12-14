import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'

test('Supabase migration versions are numeric, unique and sequential through launch', () => {
  const files = readdirSync('supabase/migrations').filter(file => file.endsWith('.sql')).sort()
  const versions = files.map(file => {
    const match = /^(\d+)_/.exec(file)
    assert.ok(match, file)
    return match[1]
  })
  assert.equal(new Set(versions).size, files.length)
  assert.deepEqual(versions.slice(0, 37), Array.from({ length: 37 }, (_, i) => String(i + 1).padStart(3, '0')))
})
