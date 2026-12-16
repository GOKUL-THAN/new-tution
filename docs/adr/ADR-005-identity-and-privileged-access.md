# ADR-005: SSO, Identity Federation and Privileged Access

- Status: Proposed
- Date: 2026-12-15

## Context

The existing system uses JWT cookie sessions and database-backed roles. The target
requires customer federation, MFA and privileged-access controls.

## Options

1. Continue local JWT accounts.
2. Integrate OIDC plus optional SAML.
3. Implement both with an internal identity abstraction.

## Decision

Use local JWT only for development until an identity-provider abstraction is
implemented. Future production authentication will use the selected OIDC/SAML
provider, with privileged roles requiring MFA and customer approval.

## Consequences

- Customer identity decisions remain open.
- Existing role checks require tenant context.
- Session revocation must be centralized and tested.

## Security Implications

Production must not ship with default admin credentials or a development secret
fallback.

