import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTehaiProject = defineObject({
  apiName: "TehaiProject",
  displayName: "Project",
  pluralDisplayName: "Projects",
  description: "A billable engagement that groups time entries, staffing assignments, and invoices under a single scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    budgetCeiling: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiStaffingAssignment = defineObject({
  apiName: "TehaiStaffingAssignment",
  displayName: "Staffing Assignment",
  pluralDisplayName: "Staffing Assignments",
  description: "Links a person to a project at a specific rate, forming the capacity-demand contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personName: str(),
    rateCardId: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiTimeEntry = defineObject({
  apiName: "TehaiTimeEntry",
  displayName: "Time Entry",
  pluralDisplayName: "Time Entrys",
  description: "A single unit of worked time against a project, subject to approval before invoicing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hoursWorked: dbl(),
    isApproved: bool(),
    entryDate: ts(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiInvoiceDraft = defineObject({
  apiName: "TehaiInvoiceDraft",
  displayName: "Invoice Draft",
  pluralDisplayName: "Invoice Drafts",
  description: "A draft invoice assembled from approved time entries, held until the governor commits or holds it.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalAmount: dbl(),
    taxAmount: dbl(),
    governorVerdict: str(),
    draftedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiRateCard = defineObject({
  apiName: "TehaiRateCard",
  displayName: "Rate Card",
  pluralDisplayName: "Rate Cards",
  description: "A pricing schedule defining hourly rates by role or seniority level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rateTier: str(),
    hourlyRate: dbl(),
    isCurrent: bool(),
    effectiveFrom: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTehaiAuditLedgerEntry = defineObject({
  apiName: "TehaiAuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record of every governance decision, action, and state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionName: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasTimeEntry = defineLink({
  apiName: "projectHasTimeEntry",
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

export const linkProjectHasStaffingAssignment = defineLink({
  apiName: "projectHasStaffingAssignment",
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

export const linkStaffingAssignmentUsesRateCard = defineLink({
  apiName: "staffingAssignmentUsesRateCard",
  one: {
    object: objTehaiStaffingAssignment,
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
      apiName: "staffingAssignments",
      displayName: "staffingAssignments",
      pluralDisplayName: "staffingAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimeEntryFeedsInvoiceDraft = defineLink({
  apiName: "timeEntryFeedsInvoiceDraft",
  one: {
    object: objTehaiTimeEntry,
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
      apiName: "timeEntry",
      displayName: "timeEntry",
      pluralDisplayName: "timeEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvoiceDraftRecordedInLedger = defineLink({
  apiName: "invoiceDraftRecordedInLedger",
  one: {
    object: objTehaiInvoiceDraft,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "tehaiProfessionalServicesToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tehaiProfessionalServicesGovernedRecords",
      displayName: "tehaiProfessionalServicesGovernedRecords",
      pluralDisplayName: "tehaiProfessionalServicesGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tehaiProfessionalServicesToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tehaiProfessionalServicesDomainItems",
      displayName: "tehaiProfessionalServicesDomainItems",
      pluralDisplayName: "tehaiProfessionalServicesDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTehaiProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveTimeEntry = defineCreateObjectAction({
  objectType: objTehaiTimeEntry,
  apiName: "approve-time-entry",
  displayName: "Approve Time Entry",
  description: "Marks a time entry as approved, making it eligible for inclusion in an invoice draft.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hoursWorked: reqDbl(),
    isApproved: reqBool(),
    entryDate: reqTs(),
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
  displayName: "Assign Person to Project",
  description: "Creates a staffing assignment linking a person to a project at a given rate card.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personName: reqStr(),
    rateCardId: reqStr(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftInvoiceFromApprovedTime = defineCreateObjectAction({
  objectType: objTehaiInvoiceDraft,
  apiName: "draft-invoice-from-approved-time",
  displayName: "Draft Invoice from Approved Time",
  description: "Assembles an invoice draft from all approved time entries for a project, computing totals and tax.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalAmount: reqDbl(),
    taxAmount: reqDbl(),
    governorVerdict: reqStr(),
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
  displayName: "Governor Review Invoice",
  description: "Invokes the independent governor to review a draft invoice and return a verdict of commit, approve, or HOLD.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalAmount: reqDbl(),
    taxAmount: reqDbl(),
    governorVerdict: reqStr(),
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
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable record to the audit ledger capturing an action, actor, and payload digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionName: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
