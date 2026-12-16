# Data Flow - DPDP Platform Initial Baseline

Status: Proposed

## Discovery Flow

```text
Tenant Administrator
  -> Register source metadata
  -> Control plane stores source scope and no source credentials
  -> Enrol connector
  -> Issued short-lived connector credential

Control plane
  -> Creates signed, tenant-scoped, expiring discovery job
  -> Connector polls or receives job over outbound communication

Customer connector
  -> Reads allowlisted local source configuration
  -> Opens read-only connection to PostgreSQL
  -> Reads schema/table/column metadata
  -> Applies local classification and redaction
  -> Uploads metadata, classification and evidence summary only

Control plane
  -> Validates tenant, job scope, signature, nonce and expiry
  -> Stores inventory metadata
  -> Creates audit event and scan evidence
  -> Inventory UI shows last scan and exceptions
```

## Explicit Centralized Data

For the first slice, central storage may contain:

- Tenant identifiers.
- Source name and registered network/scope metadata.
- Connector identity and revocation state.
- Job identifiers and status.
- Database/schema/table/column names.
- Data types and classifications.
- Confidence and review status.
- Scan timestamps and evidence references.
- Audit transitions with opaque identifiers.

## Explicitly Excluded Data

The first slice must not upload or store:

- Raw table rows.
- Sample personal values.
- Usernames or passwords from source databases.
- Database credentials.
- Private certificates or unredacted source logs.
- Arbitrarily collected free text.

## Consent and Rights Flows - Future Data Paths

Future flows must keep identity verification, Data Principal references and
source identifiers behind restricted boundaries. Consent receipts and rights
case transitions must be append-only and tenant-scoped. Execution destinations
must receive only the minimum necessary information and must return signed or
audited completion evidence.

