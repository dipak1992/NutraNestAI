# Production build measurements

Two isolated tracked-source copies on the same Mac used Node 24.14.1 with telemetry disabled and no application environment files. Run npm ci, npm run build and npm run perf:audit. The last command replaces docs/performance-audit-current.json, so run it in scratch space.

| Metric | 3b755f85 | Phase 2 |
|---|---:|---:|
| JS and CSS chunks | 91 | 91 |
| Aggregate KB | 4352.3 | 4355.1 |
| Largest CSS KB | 327.5 | 327.5 |
| Largest JS KB | 290.9 | 290.9 |
| Routes counted by script | 86 | 86 |
| Single compile seconds | 12.2 | 14.0 |

Aggregate size rose 2.8 KB. One build per revision cannot establish a timing trend. Chunk totals do not measure first-page transfer, hydration or field performance. The landing page uses deferred sections and a 30-minute revalidation interval. No cache policy or personalized response sharing changed.

The instruction badge now cancels obsolete reads on unmount. Empty pantry queries return before scanning candidates. Provider retries are bounded but sequential calls may outlast route durations. No latency or cost reduction measured. Next measure route waterfalls, mobile image transfer, hydration, query plans and provider usage with synthetic staging workloads. Edge runtime and unsupported z-index warnings remain in build output.
