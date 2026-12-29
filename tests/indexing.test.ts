import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

for (const [environment, override, preview] of [
  ['preview', '0', true],
  ['production', '1', false],
  ['production', '', false],
  ['', '1', true],
  ['', '', false],
] as const) {
  test(`indexing and preview flag for ${environment || 'local'} with override "${override}"`, () => {
    const result = execFileSync(process.execPath, ['--import', 'tsx', '-e', `
      const config = require('./next.config.ts').default
      config.headers().then(rules => console.log(JSON.stringify({
        preview: config.env.NEXT_PUBLIC_PRIVATE_PREVIEW,
        robots: rules.flatMap(rule => rule.headers
          .filter(h => h.key.toLowerCase() === 'x-robots-tag')
          .map(h => [rule.source, h.value]))
      })))
    `], {
      env: { ...process.env, VERCEL_ENV: environment, NEXT_PUBLIC_PRIVATE_PREVIEW: override },
      encoding: 'utf8',
    })
    assert.deepEqual(JSON.parse(result), {
      preview: preview ? '1' : '0',
      robots: preview ? [['/(.*)', 'noindex, nofollow']] : [],
    })
  })
}
