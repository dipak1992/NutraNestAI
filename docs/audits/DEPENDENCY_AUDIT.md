# Dependency maintenance · 2026-12-13

Clean Node 24 install passed. npm outdated returned 40 entries including versions outside requested ranges. No blanket upgrade, override changes or force fix. npm ls --all resolves the locked tree. The existing workspace also has extraneous packages, so validation used scratch installs.

| Component | From → to | Rationale and risk |
|---|---|---|
| Next, @next/mdx, eslint-config-next | 16.2.4 → 16.2.12 | Align compiler, content and lint patches. Recheck route generation and rendering. |
| React and react-dom | 19.2.4 → 19.2.9 | Keep renderer paired on the same minor. Recheck hydration. |
| tsx and @playwright/test | absent → 4.23.16 and 1.66.0 | TypeScript execution with path aliases and browser checks. Development only. Adds platform binaries and browser installation. |

Registry totals before and after were 59 (4 critical, 17 high, 37 moderate, 1 low) and 59 (4 critical, 18 high, 36 moderate, 1 low). High count increased. This is maintenance only. No advisory closure claimed. Obtain a private dependency review before release and compare production-only and tool dependencies separately. Check release support and upstream compatibility before changing pinned overrides for hono, postcss, protobufjs, svix or uuid.

The lock includes deprecated node-domexception 1.0.0. Prefer an upstream replacement. Platform variants are expected. Duplicate and unused dependency removal remains unverified. Review Sentry CLI FSL metadata, caniuse-lite attribution, PostHog's separate license and LGPL components before redistribution. Lock metadata does not establish permission for application assets.
