# ADR-012: Legal-Control Versioning and Effective Dates

- Status: Proposed
- Date: 2026-12-15

## Context

DPDP requirements and applicable dates require configurable versioning rather
than hard-coded constants.

## Options

1. Hard-code statutory rules.
2. Store versioned legal controls with applicability and review metadata.
3. External legal-content service.

## Decision

Use a versioned legal-control catalogue. Record source instrument, section,
plain-language requirement, applicability, effective dates, control mapping,
evidence, interpretation owner and legal-review date.

## Consequences

- The platform can distinguish statutory, policy and recommended controls.
- Qualified legal review remains mandatory.
- Deadline calculations are not marked complete until a versioned rule exists.

## Security Implications

Only authorized legal/compliance roles may change effective legal-control
records. Every change is append-only or versioned and audited.
