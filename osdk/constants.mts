export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.precisioninstrumentworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Precision Instrument Workshop Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7311 precision-instrument makers and repairers, modelling workshop scheduling, crew coordination, instrument calibration, and governor-gated decision records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/precision-instrument-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "FabricationTask": "entityId",
  "CalibrationRecord": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "ActorStateSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "FabricationTask",
    "primaryKey": "entityId"
  },
  "record-calibration-result": {
    "objectType": "CalibrationRecord",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "capture-actor-state": {
    "objectType": "ActorStateSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
