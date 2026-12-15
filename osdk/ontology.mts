import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tehai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTehaiProject = defineObject({
  apiName: "TehaiProject",
  displayName: "手配案件",
  pluralDisplayName: "手配案件s",
  description: "A professional-services engagement that groups time entries, staffing assignments, and invoice drafts under a single governed scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    clientOrganization: str(),
    status: str(),
    budgetCeiling: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiTimeEntry = defineObject({
  apiName: "TehaiTimeEntry",
  displayName: "工数記録",
  pluralDisplayName: "工数記録s",
  description: "An approved time record against a project, serving as the raw input for invoice drafting and margin calculation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    hoursWorked: dbl(),
    rateCardId: str(),
    approvalState: str(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiInvoiceDraft = defineObject({
  apiName: "TehaiInvoiceDraft",
  displayName: "請求書草案",
  pluralDisplayName: "請求書草案s",
  description: "A draft invoice produced by the TehaiAdvisor from approved time entries, subject to governor review before release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    totalAmount: dbl(),
    taxAmount: dbl(),
    governorVerdict: str(),
    draftedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiRateCard = defineObject({
  apiName: "TehaiRateCard",
  displayName: "単価表",
  pluralDisplayName: "単価表s",
  description: "A rate card defining hourly billing rates by role and seniority, used by the PSA capability library for cost and margin arithmetic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleLevel: str(),
    hourlyRate: dbl(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiStaffingAssignment = defineObject({
  apiName: "TehaiStaffingAssignment",
  displayName: "配置決定",
  pluralDisplayName: "配置決定s",
  description: "An assignment of a person to a project role, balancing capacity against demand as governed by the shiwake module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    roleTitle: str(),
    allocatedHours: dbl(),
    utilizationPercent: dbl(),
    assignedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiAuditLedgerEntry = defineObject({
  apiName: "TehaiAuditLedgerEntry",
  displayName: "監査台帳記録",
  pluralDisplayName: "監査台帳記録s",
  description: "An append-only ledger record capturing every governor decision, handoff, and mutation for full traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectTimeEntries = defineLink({
  apiName: "projectTimeEntries",
  one: {
    object: objTehaiProject,
    metadata: {
      apiName: "timeEntries",
      displayName: "timeEntries",
      pluralDisplayName: "timeEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiTimeEntry,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectInvoiceDrafts = defineLink({
  apiName: "projectInvoiceDrafts",
  one: {
    object: objTehaiProject,
    metadata: {
      apiName: "invoiceDrafts",
      displayName: "invoiceDrafts",
      pluralDisplayName: "invoiceDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiInvoiceDraft,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimeEntryRateCards = defineLink({
  apiName: "timeEntryRateCards",
  one: {
    object: objTehaiTimeEntry,
    metadata: {
      apiName: "rateCard",
      displayName: "rateCard",
      pluralDisplayName: "rateCard",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiRateCard,
    metadata: {
      apiName: "timeEntries",
      displayName: "timeEntries",
      pluralDisplayName: "timeEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectStaffingAssignments = defineLink({
  apiName: "projectStaffingAssignments",
  one: {
    object: objTehaiProject,
    metadata: {
      apiName: "staffingAssignments",
      displayName: "staffingAssignments",
      pluralDisplayName: "staffingAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiStaffingAssignment,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvoiceAuditEntries = defineLink({
  apiName: "invoiceAuditEntries",
  one: {
    object: objTehaiInvoiceDraft,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiAuditLedgerEntry,
    metadata: {
      apiName: "invoiceDraft",
      displayName: "invoiceDraft",
      pluralDisplayName: "invoiceDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftInvoiceFromApprovedTime = defineCreateObjectAction({
  objectType: objTehaiInvoiceDraft,
  apiName: "draft-invoice-from-approved-time",
  displayName: "Draft Invoice",
  description: "Generate an invoice draft from all approved time entries for a project using the PSA capability library.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmount: reqDbl(),
    taxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorReviewInvoice = defineCreateObjectAction({
  objectType: objTehaiInvoiceDraft,
  apiName: "governor-review-invoice",
  displayName: "Governor Review",
  description: "Submit an invoice draft to the independent governor for commit, approve, or HOLD verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmount: reqDbl(),
    taxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignPersonToProject = defineCreateObjectAction({
  objectType: objTehaiStaffingAssignment,
  apiName: "assign-person-to-project",
  displayName: "Staff Assignment",
  description: "Allocate a person to a project role, checking capacity against demand via the shiwake module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    roleTitle: reqStr(),
    allocatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTimeEntry = defineCreateObjectAction({
  objectType: objTehaiTimeEntry,
  apiName: "approve-time-entry",
  displayName: "Approve Time Entry",
  description: "Mark a time entry as approved, making it eligible for inclusion in invoice drafting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    hoursWorked: reqDbl(),
    rateCardId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objTehaiAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Append an immutable record to the audit ledger capturing a governance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
