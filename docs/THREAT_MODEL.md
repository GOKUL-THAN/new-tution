# Threat Model - Initial DPDP Platform Baseline

Status: Proposed

## Assets

- Tenant identity and organisation configuration.
- Database source credentials and connector certificates.
- Discovery metadata and classifications.
- Audit events and evidence objects.
- Data Principal references and rights case records.
- Consent receipts and withdrawal state.
- Retention, legal-hold and deletion approvals.
- Incident records and notification evidence.
- Connector private keys and job replay state.

## Trust Boundaries

1. Public website and browser to application API.
2. Authenticated tenant user to control plane.
3. Control plane to PostgreSQL.
4. Control plane to connector queue or polling interface.
5. Connector to customer source database.
6. Connector to local credential store.
7. Control plane to object storage and evidence store.
8. Tenant support or platform operations access to tenant data.

## Initial Threats and Mitigations

| Threat | Required Mitigation |
|---|---|
| Cross-tenant API or database access | Tenant context, object checks, RLS, tenant-isolation tests |
| Revoked connector receives or executes jobs | Identity revocation, short-lived credentials, signed job checks |
| Replay or expired job | Unique nonce, expiry, job ID, server-side replay cache |
| Raw PII transfer or central retention | Metadata-only scans, local redaction, payload allowlists |
| Unapproved deletion | State-machine approval, legal-hold check, signed scoped action |
| Audit tampering or false evidence | Append-only events, evidence hashes, restricted access |
| Privilege escalation | Deny by default, role separation, sensitive-action approval |
| Connector compromise | Outbound-only communication, read-only default, source allowlist |
| Session theft | HttpOnly/Secure cookies, short expiry, revocation, CSRF controls |
| Unsafe development defaults | No JWT fallback in production, no default privileged accounts |
| Log leakage | PII redaction, secret filtering, data-minimisation tests |
| Broken state transitions | Server-side state-machine validation and optimistic concurrency |
| Excessive exports | Bulk export approval, rate limits, audited evidence |

## Out of Scope for the First Slice

- Cloud IAM and cloud-resource discovery.
- Autonomous legal decisions or breach notifications.
- Public Data Principal identity verification.
- Destructive source actions.
- Universal SaaS connectors.

