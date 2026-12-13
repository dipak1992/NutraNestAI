# Testing MealEase

In a fresh checkout with Node 24 and npm 11, leave private environment files absent. Run these commands from the root.

~~~sh
npm ci
npm run lint:launch
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
~~~

Node's test runner uses tsx to resolve TypeScript and application aliases. Put deterministic tests in tests/*.test.ts. Node isolates test files in separate processes. Never load real provider credentials. The service fixture replaces fetch, returns fake responses and checks fallback budget and logging. Quotas use a query stub. These checks do not exercise a real database, paid model or Stripe service.

Coverage includes only loaded library TypeScript files. Large static recipe catalogs heavily weight the line metric. Inspect branch coverage per file when extending tests. Browser coverage is separate.

Playwright starts the production server at 127.0.0.1 on port 3219. Stop any other server on that port first. Local verification used an installed Chrome with `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. CI installs Chromium with system dependencies. That Linux path remains unverified. Browser tests block service workers, off-origin requests and unmocked API calls. Keep new fixtures synthetic, explicitly mock new API calls and avoid submissions or provider calls. Browser interception does not block server-side requests. Use an isolated build with no service credentials.

## Regression scope

| Area | Evidence |
|---|---|
| Landing, samples, login, signup | Desktop and mobile navigation. No sign-in submission. |
| Tonight and Snap & Cook demo | Guest retry, loading, ingredient results with an empty recipe list, no-food and limit messages via mocks. |
| Pantry, leftovers, weekly family planning, budget | Public generator results at both widths. Pantry match, weight and grocery edit logic in Node. |
| Preferences, family and subscriptions | Constraint merging, household warning priority, tier aliases, price mapping and mocked quotas. |
| Authenticated workflows | Still require [database setup](database-setup.md). Test onboarding, member changes, saved preferences, child profiles, Household Memory, full Weekly Autopilot, pantry edits, leftovers storage, list sync, account recovery and upgrade/downgrade in isolation. |
| Billing and provider operations | Require private test-mode checks for event signatures, duplicates, replay, subscription lifecycle, AI quality, costs and timeouts. |

Before changing snapshots or fixtures, confirm the expected behavior with the relevant product contract. Do not record real household data.
