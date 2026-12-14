# Development guide

Use the repository root, not historical nested or deprecated directories. The root `package.json` and lockfile are the current dependency reference.

## Development services

1. Install Node.js 24 and npm 11. Run `npm ci` then `npm test` without credentials.
2. For service-backed work only, copy `.env.local.example` to a new `.env.local` and use isolated development credentials.
3. Read [database setup](database-setup.md) first. Create a disposable Supabase project; configure email authentication and local redirect URLs. Never connect development changes to production data.
4. Inspect `db/schema.sql`, `db/migrations/`, `supabase/config.toml`, and `supabase/migrations/` before initializing the database. The repository contains two migration histories and repeated numeric prefixes (including 020 and 030). Do not blindly concatenate or apply both histories. Confirm the intended baseline, ordering and compatibility with the maintainer before running SQL. Document the verified clean setup as part of any database-related contribution.
5. Run `npm run dev`; use public sample routes first, then test authenticated routes against your disposable database.
6. For integrations, add only the keys needed for the workflow being tested. Use provider sandboxes and test-mode billing. Disable or stub analytics, outbound notifications and paid API calls where practical.

## Validation

| Command | Purpose |
| --- | --- |
| `npm ci` | Install from the lockfile |
| `npm run lint:launch` | Lint the launch surface; matches existing CI |
| `npm run lint` | Broader ESLint check |
| `npm run typecheck` | Generate route declarations and check TypeScript |
| `npm test` | Node unit tests and mocked integrations |
| `npm run test:e2e` | Public browser workflows after building and installing Chromium |
| `npm run build` | Production build |
| `npm run dev` | Local development server |

For UI changes manually verify the affected page on desktop and mobile, keyboard navigation, loading and error states. For API or data changes verify authorization, invalid inputs, quota behavior, and tenant isolation with synthetic accounts.

For AI changes, use synthetic examples and explicitly check undesirable outputs (including ingredient substitutions, dietary restrictions and unsafe preparation suggestions). Do not run tests against real household profiles or publish AI output as validated nutrition advice.

The current CI workflow is not a comprehensive integration test. Report any commands not run and why. Consult [SECURITY_DEPLOYMENT.md](../SECURITY_DEPLOYMENT.md) before proposing deployment changes.

## Optional services and troubleshooting

Use synthetic accounts and provider test modes only. Keep all server keys outside NEXT_PUBLIC variables. Consult [the server variable list](../lib/server-env.ts) for defaults.

| Names | Purpose |
|---|---|
| SUPABASE_SERVICE_ROLE_KEY | Privileged server tasks in a disposable project |
| STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PRICE_PRO_MONTHLY, STRIPE_PRICE_PRO_YEARLY | Test billing, event handling and plan mapping |
| UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN | Development rate-limit storage |
| RESEND_API_KEY, RESEND_WEBHOOK_SECRET | Email sandbox and event handling |
| SENTRY_DSN, NEXT_PUBLIC_POSTHOG_KEY | Optional telemetry. Leave unset in isolated checks. |

Missing WebP imports on a fresh clone indicate that Next declarations may need generation. Run npm run typecheck. Builds use network-hosted Google fonts. Check font access before diagnosing compile stalls. Run npm ci again when switching lockfiles. A production-mode local start and public browser journeys were tested. The dev server with full service configuration, database setup and live integrations were not tested. See [testing](testing.md).
