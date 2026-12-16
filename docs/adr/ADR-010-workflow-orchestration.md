# ADR-010: Workflow Orchestration and Retry Model

- Status: Proposed
- Date: 2026-12-15

## Context

Discovery and future deletion, rights and breach workflows require durable,
auditable state transitions and retries.

## Options

1. Database state machines with durable workers.
2. Queue workflow engine.
3. Stateless API status updates.

## Decision

Use explicit database-backed state machines for the first slice and future
approval-sensitive workflows. Add a queue/worker implementation before
intermittent-network or production retry behavior is required.

## Consequences

- State transitions remain inspectable and testable.
- Every transition needs actor, reason, timestamp and correlation evidence.
- Queue infrastructure remains a separate deployment decision.

## Security Implications

Retry handlers are deny-by-default and idempotent. Replays and partial outcomes
must not be reported as successful completion.

