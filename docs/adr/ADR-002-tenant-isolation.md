# ADR-002: Tenant Isolation and Database Strategy

- Status: Proposed
- Date: 2026-12-15

## Context

The target platform requires tenant isolation across all APIs, jobs, caches,
searches, exports and storage. The existing schema has no tenant entities or
tenant IDs.

## Options

1. Separate database per tenant.
2. Shared PostgreSQL database with tenant IDs and RLS.
3. Shared database without RLS.

## Decision

Use shared PostgreSQL with tenant IDs and RLS as defence in depth. Enforce
tenant checks in application services and every integration boundary. Start with
tenant-scoped migrations and tests. Dedicated database deployment remains a
future option.

## Consequences

- Tenant context and migration discipline are mandatory.
- Cross-tenant test coverage must cover every module.
- Dedicated deployments may require separate operation tooling.

## Security Implications

RLS is not the only isolation mechanism. Application, cache, queue, search and
object-storage paths must receive and validate an opaque tenant context.

