# Assumptions and Open Questions

Status: Requires product-owner and legal review

## Missing Inputs

| ID | Item | Current State | Required Decision |
|---|---|---|---|
| AQ-001 | Companion architecture README | Not found in repository or Downloads | Add the companion document and confirm it must supersede or supplement this specification |
| AQ-002 | Deployment model | Assumed not decided | SaaS, dedicated cloud, hybrid or fully on-premises |
| AQ-003 | First cloud connector | Assumed not decided | AWS, Azure or GCP |
| AQ-004 | First database scope | Master spec prioritises PostgreSQL; existing app is PostgreSQL | Approve PostgreSQL as the first supported database |
| AQ-005 | First customer use case | Unknown | Sector, organisation, role set and primary source |
| AQ-006 | Identity provider | Existing app uses local JWT and DB accounts | Approve local development identity and future SSO provider |
| AQ-007 | Public Data Principal portal | Unknown | Include in MVP or defer |
| AQ-008 | Legal reviewer | Unknown | Name individual or firm responsible for applicability and deadline review |
| AQ-009 | Availability commitments | Existing NFRs are targets, not contractual commitments | Confirm availability, RPO, RTO and data-location commitments |
| AQ-010 | Connector ownership | Unknown | Organisation team and source permissions responsible for installation |
| AQ-011 | Commercial deployment model | Unknown | Multi-tenant SaaS or dedicated customer deployment |
| AQ-012 | Production data geography | Unknown | Region, residency and cross-border-transfer requirements |
| AQ-013 | Significant Data Fiduciary status | Unknown and customer-specific | Configure only after legal determination |

## Current Assumptions

1. The existing Global Minds Academy product is an application to reuse for
   education-domain UI and authentication, not a pre-approved secure DPDP
   control plane.
2. PostgreSQL is the first database connector because it is already used here
   and is named in the master specification.
3. The first slice will use synthetic data and a local development database only.
4. The existing Next.js route-handler architecture can host a modular monolith
   for a thin slice, but this does not replace the later NestJS decision.
5. Existing JWT authentication is insufficient for the target platform until it
   has tenant context, short-lived sessions, MFA, federation and privileged
   access controls.
6. Existing `AuditLog` is not an append-only audit system for the DPDP platform;
   it is a reusable starting point only.
7. No legal control or statutory deadline will be hard-coded into production
   logic. All such controls require a versioned registry and qualified review.
8. No cloud provisioning, production deployment or real-personal-data fixture
   is authorized by this planning task.

## Conflicts and Gaps

- The specification requires PostgreSQL RLS and application checks, while the
  current schema has no tenant field and no RLS policies.
- The specification recommends NestJS, but the repository is Next.js. This
  requires a deliberate technology decision before a service split.
- The specification requires NestJS-style modular backend packages, but only
  Next.js route handlers exist today.
- The existing authentication stores `ipAddress` and `userAgent` in sessions,
  while the target security model also requires service identities and tenant
  scoping.
- The existing audit model is mutable through normal database operations and
  does not contain tenant, state-transition reason, correlation or evidence
  hashes.
- The existing `Enquiry` model stores direct personal data and no notice,
  purpose or consent receipt version. It is an existing application record,
  not an existing compliant consent ledger.
- The current `SECURITY.md` notes some controls are not implemented. It must
  not be interpreted as a production readiness claim.

