# Database audit and reconciliation plan

**High release risk.** No authoritative production ledger was available. Both db/schema.sql and the first of two timestamped db/migrations scripts define profiles, households, plans and groceries. The 39 files in supabase/migrations include two 020s, 021a and two 030s. Lexical order is reproducible, but choosing an order cannot repair incompatible DDL.

## Disposable PostgreSQL results

Docker was unavailable. PGlite 0.6.3 ran each candidate in fresh memory with uuid-ossp, pg_trgm, placeholder auth.users(id uuid primary key), a null-returning auth.uid() and empty authenticated, anon and service_role roles. No customer data or network database. This tests DDL compatibility only.

| Candidate | Observed first stop |
|---|---|
| db/schema.sql and timestamped initial schema separately | 42P17. Partial index predicate uses now() at lines 627 and 670 respectively. |
| Supabase in filename order | 001–009 ran. 010 requires onboarding_preferences, absent in this sequence (42P01). |
| 030 pair in both orders on fresh databases | Each succeeds alone. Both orders fail with 42703. copilot_weekly_instructions has different user ID types and column sets. The second expects is_active or instruction_type respectively. |

A first failure says nothing about later statements. No upgrade, role, policy, RPC or tenant isolation certification.

## Proposed sequence requiring maintainer review

1. Obtain a sanitized schema-only snapshot and applied version/checksum ledger per environment. Reconcile against both trees and app types. Preserve all original versions.
2. Identify the source of onboarding_preferences and map prerequisites. Record both 020 files by checksum. Choose one canonical instructions model only after mapping every reader, writer, ID conversion, expiry and retention rule.
3. Propose a separate reviewed clean-install baseline and forward-only corrections for existing installations. For the time-sensitive index, consider indexing expiry with a static undismissed predicate and evaluating current time in the query. Test plans and write costs. A later migration alone cannot repair an earlier failed bootstrap.
4. Rehearse fresh setup and upgrades from each supported snapshot. Compare constraints, counts, role grants, RLS, RPCs, quota concurrency, duplicate billing events and household separation using synthetic accounts.
5. Before any rollout, verify backup restore in isolation, agree on stop conditions and preserve old reads during transition. Stop on mismatch, revert application traffic to compatible code and use a reviewed forward repair or approved snapshot restore. No migration changes authorized by this plan.
