export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-222-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.homenursingisco2221" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Home Nursing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independently licensed nurse operating a home-visit nursing practice where a mobility/telepresence robot performs physical in-home support under an actor that proposes care actions and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/home-nursing-isco-2221-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NursingPatient": "entityId",
  "CareAction": "entityId",
  "HomeNursingGovernor": "entityId",
  "MobilityRobot": "entityId",
  "NursingActor": "entityId",
  "TelemetryRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-care-action": {
    "objectType": "CareAction",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "CareAction",
    "primaryKey": "entityId"
  },
  "sign-off-high-risk": {
    "objectType": "CareAction",
    "primaryKey": "entityId"
  },
  "calibrate-robot-unit": {
    "objectType": "MobilityRobot",
    "primaryKey": "entityId"
  },
  "capture-telemetry": {
    "objectType": "TelemetryRecord",
    "primaryKey": "entityId"
  },
  "enroll-patient": {
    "objectType": "NursingPatient",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
