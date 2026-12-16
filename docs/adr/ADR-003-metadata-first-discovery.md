# ADR-003: Metadata-First Connector Data Policy

- Status: Proposed
- Date: 2026-12-15

## Context

The central control plane must receive minimised metadata, not copies of raw
customer records by default.

## Options

1. Centralize raw data for discovery.
2. Centralize only names, types and classifications.
3. Customer-approved local sampling with separate approval.

## Decision

Use option 2 for MVP discovery. Customer-approved sampling is a separately
designed capability and is not enabled in the first slice.

## Consequences

- Central inventory has limited personal-data context.
- Scan coverage and confidence may be lower until approved sampling is added.
- Raw values remain in the customer environment.

## Security Implications

Redaction and allowlisted operations are required in the connector. Raw values
must be absent from APIs, audit metadata and application logs.

