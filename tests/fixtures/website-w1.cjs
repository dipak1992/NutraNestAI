// Run with node --import tsx tests/fixtures/website-w1.cjs. Never imported by the app.
if (process.env.NODE_ENV === 'production') throw Error('Local visual QA only')
const { createElement } = module.require('react')
const { renderToStaticMarkup } = module.require('react-dom/server')
const { FamilyBadge, FamilyVoices } = module.require('../../app/FamilyVoices.tsx')
const evidence = {
  source: 'TestFlight',
  permission: 'approved',
  verifiedOn: '2026-01-02',
  status: 'published',
}
const data = {
  aggregate: { ...evidence, rating: 4.25, count: 12 },
  reviews: [
    {
      ...evidence,
      name: 'QA sample A',
      quote:
        'Layout example only. Approved early feedback and a short attribution would appear here.',
      context: 'Test context',
      date: '2026-01-01',
      rating: 4,
    },
    {
      ...evidence,
      name: 'QA sample B',
      quote: 'A shorter sample showing the layout without an individual score.',
      date: '2026-01-02',
    },
  ],
}
console.log(
  JSON.stringify({
    badge: renderToStaticMarkup(createElement(FamilyBadge, { data })),
    voices: renderToStaticMarkup(createElement(FamilyVoices, { data })),
  }),
)
