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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1219 under ADR-2608130100 and ADR-0093.",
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

export const objPracticeEngagement = defineObject({
  apiName: "PracticeEngagement",
  displayName: "Practice Engagement",
  pluralDisplayName: "Practice Engagements",
  description: "A contractual engagement between the independent business-administration practice and a small-business entity for ongoing administrative management services.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    engagedEntityName: str(),
    serviceScope: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    isActive: bool(),
    monthlyFeeAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentRecord = defineObject({
  apiName: "DocumentRecord",
  displayName: "Document Record",
  pluralDisplayName: "Document Records",
  description: "A scanned or filed document managed by the document-handling robot as part of compliance and administrative record-keeping.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentCategory: str(),
    scanTimestamp: ts(),
    fileLocation: str(),
    complianceStatus: str(),
    isDigitized: bool(),
    engagementId: str(),
    assignmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceChecklist = defineObject({
  apiName: "ComplianceChecklist",
  displayName: "Compliance Checklist",
  pluralDisplayName: "Compliance Checklists",
  description: "A structured checklist of regulatory and administrative compliance items that the robot walks through during each engagement cycle.",
  primaryKeyPropertyApiName: "checklistId",
  titlePropertyApiName: "checklistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistId: str(),
    checklistName: str(),
    totalItems: int(),
    completedItems: int(),
    lastWalkthroughTimestamp: ts(),
    isFullyVerified: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance gate that controls whether a proposed action from the actor is permitted to execute, enforcing the governor model for high-risk and safety-critical operations.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateLevel: str(),
    requiresApproval: bool(),
    lastEvaluatedTimestamp: ts(),
    approvalDecision: str(),
    gateEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTaskAssignment = defineObject({
  apiName: "RobotTaskAssignment",
  displayName: "Robot Task Assignment",
  pluralDisplayName: "Robot Task Assignments",
  description: "An assignment linking a document-handling robot to a specific task within an engagement, tracking execution state and performance metrics.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    robotIdentifier: str(),
    taskType: str(),
    assignedTimestamp: ts(),
    completedTimestamp: ts(),
    isCompleted: bool(),
    performanceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording governance decisions, robot actions, and compliance events for accountability and traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentifier: str(),
    governorDecision: str(),
    isImmutable: bool(),
    gateId: str(),
    checklistId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementDocumentRecords = defineLink({
  apiName: "engagementDocumentRecords",
  one: {
    object: objPracticeEngagement,
    metadata: {
      apiName: "documentRecords",
      displayName: "documentRecords",
      pluralDisplayName: "documentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkEngagementComplianceChecklists = defineLink({
  apiName: "engagementComplianceChecklists",
  one: {
    object: objPracticeEngagement,
    metadata: {
      apiName: "complianceChecklists",
      displayName: "complianceChecklists",
      pluralDisplayName: "complianceChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceChecklist,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkRobotTaskAssignments = defineLink({
  apiName: "robotTaskAssignments",
  one: {
    object: objRobotTaskAssignment,
    metadata: {
      apiName: "documentRecords",
      displayName: "documentRecords",
      pluralDisplayName: "documentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "robotTaskAssignment",
      displayName: "robotTaskAssignment",
      pluralDisplayName: "robotTaskAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkGovernorGateAuditEntries = defineLink({
  apiName: "governorGateAuditEntries",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkComplianceChecklistAuditEntries = defineLink({
  apiName: "complianceChecklistAuditEntries",
  one: {
    object: objComplianceChecklist,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "complianceChecklist",
      displayName: "complianceChecklist",
      pluralDisplayName: "complianceChecklist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checklistId",
});

export const actionInitiateEngagement = defineCreateObjectAction({
  objectType: objPracticeEngagement,
  apiName: "initiate-engagement",
  displayName: "Initiate Engagement",
  description: "Creates a new practice engagement record for a small-business entity, establishing the service scope and governance boundaries.",
  status: "active",
  parameterConfiguration: {
    engagementId: reqStr(),
    engagedEntityName: reqStr(),
    serviceScope: reqStr(),
    startTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceWalkthrough = defineCreateObjectAction({
  objectType: objComplianceChecklist,
  apiName: "submit-compliance-walkthrough",
  displayName: "Submit Compliance Walkthrough",
  description: "Records the completion of a robot-performed compliance walkthrough against a checklist, updating verification status and item counts.",
  status: "active",
  parameterConfiguration: {
    checklistId: reqStr(),
    checklistName: reqStr(),
    totalItems: reqInt(),
    completedItems: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records a human approval decision on a governor gate for a high-risk or safety-critical proposed action.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateLevel: reqStr(),
    requiresApproval: reqBool(),
    lastEvaluatedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotTask = defineCreateObjectAction({
  objectType: objRobotTaskAssignment,
  apiName: "assign-robot-task",
  displayName: "Assign Robot Task",
  description: "Assigns a document-handling robot to a specific task within an engagement, such as record scanning or filing.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    robotIdentifier: reqStr(),
    taskType: reqStr(),
    assignedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and ensuring accountability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
