# ADR-009: Key Ownership and Customer-Managed Keys

- Status: Proposed
- Date: 2026-12-15

## Context

Production connector trust, evidence encryption and tenant separation require
clear key ownership.

## Options

1. Platform-managed application keys.
2. Customer-managed KMS/HSM keys.
3. Hybrid platform and customer key ownership.

## Decision

The first local implementation uses development-only ephemeral keys and never
commits private material. Production key ownership and KMS/HSM selection remain
open until deployment and customer decisions are approved.

## Consequences

- No production key assumptions are embedded.
- Later key rotation and recovery documentation must define separation and recovery.

## Security Implications

Private keys must remain outside central storage, with rotation and recovery
controls for production.

