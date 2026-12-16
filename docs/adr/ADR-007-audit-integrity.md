# ADR-007: Audit Integrity and Evidence Retention

- Status: Proposed
- Date: 2026-12-15

## Context

The existing `AuditLog` model does not provide all target integrity and evidence
requirements.

## Options

1. Reuse the existing AuditLog table.
2. Add an append-only audit-events table and evidence references.
3. Export audit events to an external immutable store immediately.

## Decision

Use append-only audit events for DPDP workflows and retain evidence references.
Separate audit events from mutable business records. External immutability and
SIEM export remain future integrations.

## Consequences

- Existing audit records remain usable for the education application.
- The DPDP platform has new schema and retention requirements.
- Evidence object integrity must use hashes and access controls.

## Security Implications

Audit entries must exclude secrets and raw PII and must record actor, tenant,
timestamp, reason and correlation ID.

