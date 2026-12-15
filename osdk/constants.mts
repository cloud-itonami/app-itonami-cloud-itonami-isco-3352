export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3352" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.taxexcisedocumentationlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3352" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tax & Excise Documentation Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 3352 (Government Tax and Excise Officials) covering filing-intake, return-receipt logging, audit-appointment scheduling, and office-supply coordination under a governor-gated acto" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tax-excise-documentation-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FilingIntakeRecord": "entityId",
  "ReturnReceiptLog": "entityId",
  "AuditAppointment": "entityId",
  "OfficeSupplyOrder": "entityId",
  "GovernorPolicy": "entityId",
  "ActorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-filing-intake": {
    "objectType": "FilingIntakeRecord",
    "primaryKey": "entityId"
  },
  "log-return-receipt": {
    "objectType": "ReturnReceiptLog",
    "primaryKey": "entityId"
  },
  "schedule-audit-appointment": {
    "objectType": "AuditAppointment",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "OfficeSupplyOrder",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "start-actor-session": {
    "objectType": "ActorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
