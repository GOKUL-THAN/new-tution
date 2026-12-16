# ADR-004: Connector Language, Identity and Update Mechanism

- Status: Proposed
- Date: 2026-12-15

## Context

The first connector must scan a local PostgreSQL source with read-only operations
and an authenticated, revocable identity.

## Options

1. Go standalone connector agent.
2. Node.js connector process.
3. Direct control-plane database polling.

## Decision

Use a separate Go connector agent for the target design and a local development
implementation for the first slice. Direct control-plane polling is not allowed.
Signed releases and upgrade mechanisms remain separate production decisions.

## Consequences

- Creates a separate build and packaging boundary.
- Requires protocol and contract tests.
- Prevents arbitrary remote commands.

## Security Implications

The agent uses outbound communication, one-time enrolment, short-lived
credentials, signed typed jobs, replay protection and source allowlists.

