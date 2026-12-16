export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tehai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tehai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tehaiprofessionalservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTehai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tehai — Professional Services Automation" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for arranging staffing, tracking time, and issuing invoices through an independent governor with an append-only audit ledger." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tehaiProfessionalServicesToRepositoryAnchor",
    "fromObject": "TehaiProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tehaiProfessionalServicesToCanonicalParent",
    "fromObject": "TehaiProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/tehai-professional-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TehaiProject": "entityId",
  "TehaiStaffingAssignment": "entityId",
  "TehaiTimeEntry": "entityId",
  "TehaiInvoiceDraft": "entityId",
  "TehaiRateCard": "entityId",
  "TehaiAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-time-entry": {
    "objectType": "TehaiTimeEntry",
    "primaryKey": "entityId"
  },
  "assign-person-to-project": {
    "objectType": "TehaiStaffingAssignment",
    "primaryKey": "entityId"
  },
  "draft-invoice-from-approved-time": {
    "objectType": "TehaiInvoiceDraft",
    "primaryKey": "entityId"
  },
  "governor-review-invoice": {
    "objectType": "TehaiInvoiceDraft",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "TehaiAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
