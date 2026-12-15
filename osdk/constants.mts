export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tehai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tehai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tehaiprofessionalservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTehai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tehai — Professional Services Automation" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for arranging people on work, drafting invoices, and auditing every financial commitment through an independent governor before release." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "TehaiTimeEntry": "entityId",
  "TehaiInvoiceDraft": "entityId",
  "TehaiRateCard": "entityId",
  "TehaiStaffingAssignment": "entityId",
  "TehaiAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-invoice-from-approved-time": {
    "objectType": "TehaiInvoiceDraft",
    "primaryKey": "entityId"
  },
  "governor-review-invoice": {
    "objectType": "TehaiInvoiceDraft",
    "primaryKey": "entityId"
  },
  "assign-person-to-project": {
    "objectType": "TehaiStaffingAssignment",
    "primaryKey": "entityId"
  },
  "approve-time-entry": {
    "objectType": "TehaiTimeEntry",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "TehaiAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
