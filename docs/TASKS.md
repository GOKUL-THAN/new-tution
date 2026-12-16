# Task Plan

Status: Draft - implementation blocked on product-owner approval

## T0. Product and Baseline Approval

Status: blocked

- [ ] Confirm the companion architecture README is available.
- [ ] Decide deployment model.
- [ ] Decide first cloud and database scope.
- [ ] Decide identity provider and Data Principal portal scope.
- [ ] Assign qualified legal-review ownership.
- [ ] Approve this staged implementation baseline.

Acceptance:

- Every open decision required for the slice has an owner and documented answer.
- No production architecture is frozen silently.

## T1. Repository Foundation

Status: pending

Dependencies: T0

- [ ] Generate versioned Prisma migrations.
- [ ] Add tenant and legal-entity entities.
- [ ] Add tenant-aware identity context.
- [ ] Add `/api/v1` route conventions.
- [ ] Extend audit events with tenant, actor, timestamp, correlation and reason.
- [ ] Remove development JWT secret fallback from production startup.

Acceptance:

- Tenant A and Tenant B synthetic fixtures are isolated.
- Unauthenticated and cross-tenant calls fail.
- Sensitive mutations create audit evidence.

## T2. Connector Trust Foundation

Status: pending

Dependencies: T1

- [ ] Implement source registration.
- [ ] Implement bootstrap and short-lived connector credentials.
- [ ] Implement certificate identity, expiry and replay checks.
- [ ] Implement revocation.
- [ ] Implement signed typed job envelopes.
- [ ] Implement nonce and expiry verification.
- [ ] Implement connector heartbeat and status.

Acceptance:

- Invalid, expired, replayed and unsigned jobs fail.
- Revocation prevents job delivery and execution.
- No arbitrary command or unrestricted SQL operation is accepted.

## T3. PostgreSQL Read-only Discovery

Status: pending

Dependencies: T2

- [ ] Add an allowlisted PostgreSQL metadata operation.
- [ ] Reject network, database or schema scopes outside registration.
- [ ] Scan table and column metadata only.
- [ ] Never transmit or retain raw values.
- [ ] Record method, timestamp, connector version and partial-scan evidence.

Acceptance:

- The synthetic database scan succeeds.
- Raw sample values are absent from API payloads and logs.
- Partial and failed scans are distinguishable.

## T4. Inventory and Tenant Isolation

Status: pending

Dependencies: T3

- [ ] Store source, dataset and data-element metadata.
- [ ] Expose tenant-scoped inventory APIs.
- [ ] Build a minimal inventory screen.
- [ ] Add owner-review and exception states.
- [ ] Audit inventory reads and updates.

Acceptance:

- Tenant A can view Tenant A inventory.
- Tenant B cannot view or mutate Tenant A source or inventory.
- Last scan, mode and timestamp are visible.

## T5. Audit and Evidence

Status: pending

Dependencies: T1, T3

- [ ] Record source, connector, job, scan and inventory transitions.
- [ ] Separate immutable audit events from mutable business records.
- [ ] Store evidence references and hashes.
- [ ] Redact personal data and secrets from audit metadata.

Acceptance:

- Registration, job, scan and inventory events have correlation IDs.
- Audit events cannot be silently overwritten.
- Sensitive exports require approval.

## T6. First-Slice Verification

Status: pending

Dependencies: T1-T5

- [ ] Run unit, integration and API-contract tests.
- [ ] Run tenant-isolation tests.
- [ ] Run signature, replay, expiry and revocation tests.
- [ ] Run data-minimisation and log-redaction tests.
- [ ] Run local E2E discovery demo with synthetic data only.
- [ ] Capture test evidence and update documentation.

Acceptance:

- Every acceptance test in master specification section 17 passes.
- No cross-tenant leakage is found.
- No raw personal data is centralised.
- Revocation and failed-scan behavior are demonstrated.

