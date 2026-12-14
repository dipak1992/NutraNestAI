# Reproducing the isolated launch checks

Use a fresh archive of the feature commit and a separate, empty Supabase CLI project. The test ports are reserved for this rehearsal. Do not attach a hosted project or load the working directory's environment files. See the [current pre-merge assessment](PRE_MERGE.md). Only run these steps inside the disposable project.

## Services and isolation

1. In the clean application archive run `npm ci`. The check used Node 24.14.1 and installed Chrome.
2. In a second temporary directory run `npx --yes supabase@3.6.0 init`. In the generated config give this run its own project ID, set the local API, database and Mailpit ports to 56321, 56322 and 56324, and shift the other default 5432x service ports to 5632x. Set the Auth site URL to `http://localhost:3260` and add `http://localhost:3260/auth/callback` as a redirect. Use the local inbox only.
3. Start that project with `npx --yes supabase@3.6.0 start -x realtime,storage-api,imgproxy,postgres-meta,studio,edge-runtime,logflare,vector,supavisor`. Verify its local URL and generated project ID. No external SMTP, webhooks, analytics, model providers or cloud database link are needed.
4. Copy the current `supabase/migrations` directory into the temporary CLI project. Leave `supabase/history` out. Use `npx --offline supabase@3.6.0 db reset --local --version 009` there. Run `tests/fixtures/upgrade-009.sql` with psql against only the generated local container using a single transaction and ON_ERROR_STOP. Run `npx --offline supabase@3.6.0 migration up --local` and then `tests/fixtures/verify-038.sql` in the same manner. For the separate clean install run `npx --offline supabase@3.6.0 db reset --local`. Expect versions 001 through 038. Never reset a linked database.
5. Use a clean process environment. Map only this project's generated API URL, anonymous key and service role key to NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY for the Next server. Set NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_APP_URL and APP_ALLOWED_ORIGINS to `http://localhost:3260`. Start `node node_modules/next/dist/bin/next dev -H 127.0.0.1 -p 3260`. Do not put the service role key into a public variable, test log or client.
6. In another terminal with the archive as its working directory set LOCAL_MEAL_TEST to `disposable` and LOCAL_ANON_KEY to the local anonymous key. Run `node tests/local-supabase.mjs` for two synthetic SDK users, then `node tests/local-account.mjs` for Chrome registration, confirmation, storage, sign-out, recovery and deletion. The browser fixture uses the new synthetic account and Mailpit. Keep the server and email inbox exclusive to these tests. A partial run can leave synthetic accounts in the disposable database.
7. Stop the temporary web server. Stop and dispose of only the generated project and its volumes after preserving redacted results. The completed rehearsal was torn down. Docker Desktop and downloaded images may remain.

## Extra local fixtures

After the SDK checks, run `node tests/local-quotas.mjs` with the same disposable environment and the temporary local service role key mapped only into the test process as LOCAL_SERVICE_KEY. It uses the fixed loopback address and checks three independent counters.

For `node tests/local-billing.mjs`, use a dedicated dev server on 3260 with the generated local Supabase settings. Set STRIPE_PRICE_PRO_MONTHLY to price_fixture_month and STRIPE_PRICE_PRO_YEARLY to price_fixture_year. Generate a random disposable string with a fixture- prefix in memory and pass it as STRIPE_WEBHOOK_SECRET to the server and LOCAL_WEBHOOK_FIXTURE to the test. Set LOCAL_MEAL_TEST and LOCAL_ANON_KEY as above. Leave external billing, mail, analytics and model keys unset. Stop that server and discard its settings before attempting a real sandbox.

See [dedicated service setup](PRE_MERGE.md#dedicated-service-setup) for external tests.
