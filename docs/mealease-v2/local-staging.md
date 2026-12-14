# Reproducing the isolated launch checks

Use a fresh archive of the feature commit and a separate, empty Supabase CLI project. The test ports are reserved for this rehearsal. Do not attach a hosted project or load the working directory's environment files. This is a partial integration fixture. Its migration sequence cannot be used to initialize a release database.

## Services and isolation

1. In the clean application archive run `npm ci`. The check used Node 24.14.1 and installed Chrome.
2. In a second temporary directory run `npx --yes supabase@3.6.0 init`. In the generated config give this run its own project ID, set the local API, database and Mailpit ports to 56321, 56322 and 56324, and shift the other default 5432x service ports to 5632x. Set the Auth site URL to `http://localhost:3260` and add `http://localhost:3260/auth/callback` as a redirect. Use the local inbox only.
3. Start that project with `npx --yes supabase@3.6.0 start -x realtime,storage-api,imgproxy,postgres-meta,studio,edge-runtime,logflare,vector,supavisor`. Verify its local URL and generated project ID. No external SMTP, webhooks, analytics, model providers or cloud database link are needed.
4. Test the unmodified SQL sequence in an empty local database, one file per transaction, stopping at the first failure. This run applied 001 through 009. Migration 010 rolled back. For **partial test coverage only** the disposable instance also applied 012–019, both 020 files, 021 and 021a, 023–026, 028, 031 and 032. The separate 022 attempt rolled back. Apply each file with psql using a single transaction and stop on error. Keep all checks and policies in those files intact. See the [launch report](FINAL_LAUNCH_READINESS.md) for baseline differences.
5. Use a clean process environment. Map only this project's generated API URL, anonymous key and service role key to NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY for the Next server. Set NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_APP_URL and APP_ALLOWED_ORIGINS to `http://localhost:3260`. Start `node node_modules/next/dist/bin/next dev -H 127.0.0.1 -p 3260`. Do not put the service role key into a public variable, test log or client.
6. In another terminal with the archive as its working directory set LOCAL_MEAL_TEST to `disposable` and LOCAL_ANON_KEY to the local anonymous key. Run `node tests/local-supabase.mjs` for two synthetic SDK users, then `node tests/local-account.mjs` for Chrome registration, confirmation, storage, sign-out, recovery and deletion. The browser fixture uses the new synthetic account and Mailpit. Keep the server and email inbox exclusive to these tests. A partial run can leave synthetic accounts in the disposable database.
7. Stop the temporary web server. Stop and dispose of only the generated project and its volumes after preserving redacted results. The completed rehearsal was torn down. Docker Desktop and downloaded images may remain.

## Separate external staging

Keep Vercel preview variables isolated from production and preview Git automation off until publication is authorized. Set the preview's canonical origin and Supabase callback allowlist together. Review scheduled email, notification and maintenance tasks in vercel.json before enabling any external deployment. Disable real delivery at the service configuration level and use provider sandboxes. Confirm function durations for scans and model fallback under the actual hosting plan.

| Integration | Needed before a hosted test |
|---|---|
| Supabase | Separate empty project, reconciled baseline, generated URL and development keys, test inbox, exact preview callbacks. Verify all migrations from empty and a synthetic older schema. |
| Stripe | Separate sandbox, STRIPE_SECRET_KEY in test mode, STRIPE_WEBHOOK_SECRET for /api/webhook/stripe, sandbox STRIPE_PRICE_PRO_MONTHLY and STRIPE_PRICE_PRO_YEARLY, matching NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY and NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY, and STRIPE_PLUS_PRICE_ID for the older checkout path. Confirm the configured trial duration and sandbox portal. |
| AI | Dedicated OPENAI_API_KEY and ANTHROPIC_API_KEY with dedicated budget limits. The approved ceiling is one OpenAI photo and one text request per provider, no automatic retries. Account for any fallback against that same ceiling. Use a synthetic food photo and stop after the cap. |
| Upstash | Isolated test database and its UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. Exercise usage across instances. Do not reuse production counters. |
| Delivery and monitoring | Test-only inbox, capture destinations and analytics environment. Review any CAPTCHA, OAuth, error reporting and redirect settings in the target environment. |

The local-only selection for Stripe and Upstash is still in effect. No new service account, paid plan or hosted preview was created. Confirm any external setup and cost before proceeding.
