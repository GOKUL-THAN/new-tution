# ADR-011: On-Premises Deployment and Offline Operation

- Status: Proposed
- Date: 2026-12-15

## Context

The platform may support on-premises or hybrid deployments, but the first
deployment model is unknown.

## Options

1. SaaS control plane with customer connectors.
2. Dedicated cloud deployment.
3. On-premises control plane and connector.

## Decision

Defer deployment packaging until the product owner decides the first deployment
model. The first connector remains a local process that can operate with the
control plane only for the signed discovery workflow.

## Consequences

- No Kubernetes or on-premises packaging is required for Stage 0.
- Offline operation and release verification need separate design.

## Security Implications

Outbound-only connector behavior should remain compatible with restricted
networks. Production credential storage must use customer vault or OS key-store
options.

