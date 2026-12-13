# Development guide

Use the repository root, not historical nested or deprecated directories. The root `package.json` and lockfile are the current dependency reference.

## Development services

1. Install Node.js 20 and run `npm ci`.
2. Copy `.env.local.example` to `.env.local` and use isolated development credentials.
3. Create a disposable Supabase project; configure email authentication and local redirect URLs. Never connect development changes to production data.
4. Inspect `db/schema.sql`, `db/migrations/`, `supabase/config.toml`, and `supabase/migrations/` before initializing the database. The repository contains two migration histories and repeated numeric prefixes (including 020 and 030). Do not blindly concatenate or apply both histories. Confirm the intended baseline, ordering and compatibility with the maintainer before running SQL. Document the verified clean setup as part of any database-related contribution.
5. Run `npm run dev`; use public sample routes first, then test authenticated routes against your disposable database.
6. For integrations, add only the keys needed for the workflow being tested. Use provider sandboxes and test-mode billing. Disable or stub analytics, outbound notifications and paid API calls where practical.

## Validation

| Command | Purpose |
| --- | --- |
| `npm ci` | Install from the lockfile |
| `npm run lint:launch` | Lint the launch surface; matches existing CI |
| `npm run lint` | Broader ESLint check |
| `npm run build` | Production build |
| `npm run dev` | Local development server |

For UI changes manually verify the affected page on desktop and mobile, keyboard navigation, loading and error states. For API or data changes verify authorization, invalid inputs, quota behavior, and tenant isolation with synthetic accounts.

For AI changes, use synthetic examples and explicitly check undesirable outputs (including ingredient substitutions, dietary restrictions and unsafe preparation suggestions). Do not run tests against real household profiles or publish AI output as validated nutrition advice.

The current CI workflow is not a comprehensive integration test. Report any commands not run and why. Consult [SECURITY_DEPLOYMENT.md](../SECURITY_DEPLOYMENT.md) before proposing deployment changes.
