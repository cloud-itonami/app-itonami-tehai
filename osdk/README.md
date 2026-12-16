<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tehai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tehai-v1`
- **Display Name**: Tehai — Professional Services Automation
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tehaiProfessionalServicesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tehaiProfessionalServicesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TehaiProject` (PK: `entityId`) — A billable engagement that groups time entries, staffing assignments, and invoices under a single scope.
- `TehaiStaffingAssignment` (PK: `entityId`) — Links a person to a project at a specific rate, forming the capacity-demand contract.
- `TehaiTimeEntry` (PK: `entityId`) — A single unit of worked time against a project, subject to approval before invoicing.
- `TehaiInvoiceDraft` (PK: `entityId`) — A draft invoice assembled from approved time entries, held until the governor commits or holds it.
- `TehaiRateCard` (PK: `entityId`) — A pricing schedule defining hourly rates by role or seniority level.
- `TehaiAuditLedgerEntry` (PK: `entityId`) — An append-only record of every governance decision, action, and state transition.
