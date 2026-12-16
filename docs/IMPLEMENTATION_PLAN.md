# Implementation Plan

Status: Draft - awaiting product-owner approval

## Repository Assessment

This repository is an existing Next.js 14 + Prisma 5 + PostgreSQL application for
the Global Minds Academy education platform. It contains public pages, student,
parent, teacher and admin portals, JWT cookie authentication, a permission matrix,
Prisma models, server route handlers and automated test scripts.

The repository does not currently contain:

- A multi-tenant `Tenant` model or tenant identifiers on tenant-owned records.
- PostgreSQL Row-Level Security policies.
- A connector agent or signed connector-job protocol.
- Discovery, inventory, processing, consent ledger or rights modules.
- A separate NestJS control-plane service.
- A queue, Redis cache, RabbitMQ or object-evidence pipeline.
- Migrations under `prisma/migrations`; the schema currently relies on
  `prisma db push` in development.
- CI workflow configuration.
- The companion `Global_Minds_DPDP_Architecture_README.md` referenced by the
  master specification.

## Proposed Delivery Baseline

For Stage 0 and the first vertical slice only:

1. Preserve the existing Next.js application and incrementally add a modular
   `/api/v1` control-plane boundary.
2. Reuse existing authentication, Prisma, Zod and audit primitives where they
   are compatible.
3. Introduce the first tenant identity, source, connector, job and inventory
   entities with application-level tenant checks and PostgreSQL RLS.
4. Implement a local synthetic PostgreSQL source and a small read-only connector
   agent for the first slice.
5. Keep raw personal data out of the central control plane.
6. Defer a NestJS migration, cloud adapters, Kubernetes and public Data Principal
   portal until separately approved.

This is a staged reuse decision, not a claim that the final target architecture
is approved. Any major service split or technology change requires an ADR and
product-owner approval.

## Stage 0 - Repository and Requirements Discovery

Deliverables:

- Repository assessment and reusable-component inventory.
- `docs/TASKS.md`.
- `docs/ASSUMPTIONS_AND_OPEN_QUESTIONS.md`.
- Initial architecture, threat-model and data-flow documentation.
- Initial ADR set.
- First-slice implementation plan and test matrix.

Gate: product owner approves the baseline, open decisions and first-slice scope.

## Stage 1 - Secure Platform Foundation

- Add tenant and tenant member models.
- Add tenant context and deny-by-default object checks.
- Add `/api/v1` route conventions, validation and correlation IDs.
- Add append-only audit events separate from mutable AuditLog records.
- Replace development fallback JWT secret behavior with explicit configuration.
- Add PostgreSQL migrations and RLS enablement.
- Add tenant-isolation, authentication and authorization tests.

Gate: tenant isolation and authentication tests pass.

## Stage 2 - First Discovery and Inventory Slice

- Register a PostgreSQL source.
- Enrol a local connector with a development certificate.
- Exchange bootstrap identity for a short-lived service identity.
- Queue a signed, scoped discovery job.
- Execute a read-only schema/metadata scan.
- Upload metadata and scan evidence.
- Display inventory under Tenant A.
- Prove Tenant B isolation.
- Prove revocation blocks polling and execution.

Gate: all first-slice acceptance tests pass with synthetic test data.

## Stage 3 - Governance

- Processing activity register.
- Purpose and lawful-basis records.
- Versioned privacy notices.
- Append-only consent ledger and withdrawal propagation.
- Processor and contract register.

## Stage 4 - Rights and Retention

- Principal rights case state machine.
- Source and processor tasks.
- Retention policy, legal hold and approval-based deletion.
- Verification evidence and exception handling.

## Stage 5 - Incidents and Assurance

- Incident and breach workflow.
- Risk assessments and evidence items.
- Control mapping and report exports.
- Notification approval without autonomous dispatch.

## Stage 6 - Enterprise Deployment

- Customer-selected cloud connector adapter.
- Dedicated and on-premises deployment options.
- Queue, worker and object-storage hardening.
- Restore, performance and penetration testing.
- Operational runbooks and handover.

## First Vertical Slice

The first implementation is the discovery slice described in master specification
section 17. No non-required module will be implemented before the slice passes.

Expected added boundaries:

- `Tenants` and tenant-scoped users.
- `Systems` or `Sources`.
- `Connectors` and connector credentials.
- `ConnectorJobs`.
- `Datasets` and `DataElements`.
- `AuditEvents`.
- A local read-only PostgreSQL connector.
- Inventory API and a minimal inventory screen.

## Verification Commands

Before implementation:

```text
npm run build
npx tsc --noEmit
npm test
npm run test:board-visibility
npm run test:language-visibility
npm run test:enquiry-classification
```

After each implemented stage, add targeted unit, integration, tenant-isolation,
API-contract and E2E commands in `docs/TASKS.md`.

