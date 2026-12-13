# Defensive controls and validation gaps

This is a limited engineering review. Priorities below describe release risk. No comprehensive vulnerability assessment, credential discovery, history scan, penetration test or production inspection was performed. No security clearance is implied.

| Priority | Evidence and impact | Change and validation | Remaining work |
|---|---|---|---|
| High | Dependency registry counts remain elevated. Impact on deployed paths is unknown. | Patch updates and clean build. See [dependency report](DEPENDENCY_AUDIT.md). | Require a private review and retest before approval. |
| High | Migration rehearsal stopped before a complete schema. Tenant and role behavior cannot be established. | Documented isolated failures. No SQL edits. | Approve a migration design, then validate database policies, admin access, billing permissions and household separation in isolation. |
| High | Identity, session lifecycle, OAuth, account recovery, uploads, privileged actions and webhooks lack end-to-end evidence here. | Mock tests cover quota responses and tier mapping only. | Require independent private review and test-mode event processing checks before release. |
| Medium | Provider errors may contain request context. Model estimates can be inconsistent. | Shared fallback and plan parsing now log limited metadata. Synthetic tests exercise error omission and negative values. | Other provider paths, prompt handling, telemetry, client bundles and runtime configuration remain unverified. |
| Medium | Vocabulary differences affected household warning priority. | Map plural preference identifiers in recipe notes. Synthetic peanut warning case passes. | Keyword matching is incomplete. Require human review for allergies, substitutions, child feeding, nutrition, preparation, expiry and leftovers. |

The workflow requests read-only repository contents and declares no production secrets. Public configuration is represented in lib/env.ts and the server configuration uses a server-only import. These conventions do not prove complete separation. Use [private reporting](../../SECURITY.md) and the [deployment checklist](../../SECURITY_DEPLOYMENT.md). Never put sensitive evidence in a public issue or test fixture.
