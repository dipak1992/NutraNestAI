# Phase 2 baseline · 2026-12-13

Clean main 4616ff08 matched fetched origin/main with no local-only commits on HEAD. GitHub reported draft #5 open. Its only commit 3b755f85 changed ten documentation/template files and is the Phase 2 base. No application delta. The root is active, nutrinest-ai/ is empty here and _deprecated/ excluded from compilation.

Next 16.2.4 App Router, React 19.2.4, strict TypeScript, Tailwind, Zustand and Query serve public content and household planning. The 95 API route modules include Supabase-backed profiles, pantry, groceries, budget, suggestions, weekly plans, Stripe, email and AI workflows. Vercel config sets route durations. Logging, Sentry and analytics integrations exist. Their deployed state is unknown.

## Isolated tracked checkout

Node 24.14.1, npm 11.11.0, Git 2.50.1. No local environment files copied. Launch CI specifies Node 20, npm ci, launch lint and build. Historical failure logs unavailable locally. No application test script or spec suite found.

| Priority | Evidence and next action |
|---|---|
| High | npm ci installed 1032 packages and npm ls --all passed. Registry snapshot reported 59 items including four critical and 17 high. Triage before release. |
| High | Two DB migration trees plus schema snapshot. Conflicting 030 definitions preclude assuming a clean install. Reconcile before SQL. |
| High | No automated evidence for tenant boundaries, billing or AI fallback. Add synthetic checks and require isolated integration review. |
| Medium | Launch lint passed. Full ESLint exited 2 during React plugin resolution. Scope overrides to plugin file types. |
| Medium | Fresh npx tsc --noEmit exited 2 on four tracked WebP imports without next-env.d.ts. Generate Next types first. |
| Medium | npm run build reached Turbopack compilation. Google fonts require network. See final report for outcome. |
| Low | Existing performance JSON is historical. Measure new chunks before drawing conclusions. |

No production behavior inferred. First restore reproducible validation, then improve dependency hygiene, database guidance, tests, provider failure handling and contributor documentation.
