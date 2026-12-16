# ADR-001: Modular Monolith and Service Boundaries

- Status: Proposed
- Date: 2026-12-15

## Context

The master specification recommends a modular monolith control plane with
separate workers and connector agents. The existing repository is a Next.js
application with server route handlers and Prisma.

## Options

1. Introduce NestJS immediately in a separate application.
2. Use the existing Next.js application as a modular monolith for the thin slice.
3. Split all modules into microservices before product validation.

## Decision

Use option 2 for Stage 0 and the first vertical slice. Reuse the existing
application while maintaining explicit `/api/v1` module boundaries and no direct
cross-module database shortcuts. Defer option 1 until the approved target
architecture is selected.

## Consequences

- Faster reuse of authentication, UI and Prisma.
- Existing application and control-plane responsibilities remain coupled initially.
- The target architecture must define a clean migration path.

## Security Implications

- Tenant context must be implemented explicitly, not only in route middleware.
- Module boundaries must not rely on frontend state.
- Worker and connector boundaries require separate identities.

