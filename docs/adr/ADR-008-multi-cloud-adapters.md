# ADR-008: Multi-Cloud Adapter Abstraction

- Status: Proposed
- Date: 2026-12-15

## Context

The product requires later AWS, Azure and GCP adapters, but no first cloud
customer is selected.

## Options

1. Implement the first provider only.
2. Build a generic multi-cloud framework first.
3. Add adapters only after validated core discovery contracts.

## Decision

Do not implement a generic cloud framework before customer selection. Define an
adapter contract and implement the selected first provider after the PostgreSQL
metadata contract is stable.

## Consequences

- Avoids speculative abstraction.
- Cloud scope remains blocked on the product-owner decision.
- Existing source and connector contracts can remain provider-neutral.

## Security Implications

Each provider adapter requires least privilege, explicit region scope and
provider credential isolation.

