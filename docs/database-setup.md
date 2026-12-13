# Local database setup

Unit tests require no database. A complete Supabase bootstrap is blocked by the [migration evidence and reconciliation plan](audits/DATABASE_AUDIT.md). Do not concatenate the histories or reset a linked project.

For a future rehearsal, use a new disposable Supabase project with email auth and local redirects. Confirm its project identifier with the maintainer. Use only its public URL and anonymous key locally. Keep administrative configuration server-side. Start with a reviewed schema baseline and matching migration ledger. Apply reviewed forward scripts one at a time and stop on any error. Seed two fictional households and verify onboarding, shared lists, billing fixtures and isolation before relying on the environment. Discard the disposable project after testing. This full sequence remains unverified.

To reproduce the partial DDL check, install @electric-sql/pglite@0.6.3 in a separate scratch directory. Register its uuid_ossp and pg_trgm extensions. Create the stubs listed in the audit, then use a separate in-memory PGlite instance per candidate and db.exec on each complete SQL file, stopping at the first exception. Never substitute a deployed connection.
