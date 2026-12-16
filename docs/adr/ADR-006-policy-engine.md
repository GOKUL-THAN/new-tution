# ADR-006: Policy Engine and Policy Distribution

- Status: Proposed
- Date: 2026-12-15

## Context

Tenant object authorization and approval-sensitive actions require consistent,
versioned policy evaluation.

## Options

1. OPA or equivalent external policy engine.
2. Centralized application policy functions.
3. Scattered route-level checks.

## Decision

Begin with centralized application policy functions and design an OPA-compatible
policy boundary. Do not scatter authorization checks. Migrate or integrate OPA
only after the tenant and approval model is proven.

## Consequences

- Lower infrastructure complexity for the first slice.
- Policy decisions must remain auditable.
- Later distribution and cache invalidation require review.

## Security Implications

Fail closed on unknown tenant, object or role context. Policy decisions must not
be based on frontend state.

