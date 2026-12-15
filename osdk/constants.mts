export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1219" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-121-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.businessadminpracticeisco1219" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1219" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Business Administration Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent business-administration management practice (ISCO-08 1219) where a document-handling robot performs record scanning and compliance walkthroughs under a governor-ga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/business-admin-practice-isco-1219-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PracticeEngagement": "engagementId",
  "DocumentRecord": "documentId",
  "ComplianceChecklist": "checklistId",
  "GovernorGate": "gateId",
  "RobotTaskAssignment": "assignmentId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-engagement": {
    "objectType": "PracticeEngagement",
    "primaryKey": "engagementId"
  },
  "submit-compliance-walkthrough": {
    "objectType": "ComplianceChecklist",
    "primaryKey": "checklistId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "assign-robot-task": {
    "objectType": "RobotTaskAssignment",
    "primaryKey": "assignmentId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
