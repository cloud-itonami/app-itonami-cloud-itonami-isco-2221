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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2221 under ADR-2608130100 and ADR-0093.",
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

export const objNursingPatient = defineObject({
  apiName: "NursingPatient",
  displayName: "Patient",
  pluralDisplayName: "Patients",
  description: "An individual receiving home-visit nursing care under ISCO-08 2221.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    dob: ts(),
    careLevel: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareAction = defineObject({
  apiName: "CareAction",
  displayName: "Care Action",
  pluralDisplayName: "Care Actions",
  description: "A proposed nursing intervention such as vitals capture, medication handling, wound care, or lifting assist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    riskLevel: str(),
    proposedAt: ts(),
    governorApproved: bool(),
    humanSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomeNursingGovernor = defineObject({
  apiName: "HomeNursingGovernor",
  displayName: "Home Nursing Governor",
  pluralDisplayName: "Home Nursing Governors",
  description: "An independent governance entity that gates care actions and never dispatches hardware itself.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    policyVersion: str(),
    lastEvaluatedAt: ts(),
    enforcementEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMobilityRobot = defineObject({
  apiName: "MobilityRobot",
  displayName: "Mobility / Telepresence Robot",
  pluralDisplayName: "Mobility / Telepresence Robots",
  description: "A physical robot that performs in-home support work including vitals capture, lifting assist, and remote check-ins.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    batteryLevel: dbl(),
    lastCalibratedAt: ts(),
    operational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNursingActor = defineObject({
  apiName: "NursingActor",
  displayName: "Nursing Actor",
  pluralDisplayName: "Nursing Actors",
  description: "The independently licensed nurse who proposes care actions and oversees the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    displayName: str(),
    practiceStartedAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryRecord = defineObject({
  apiName: "TelemetryRecord",
  displayName: "Telemetry Record",
  pluralDisplayName: "Telemetry Records",
  description: "A single telemetry event captured during a home nursing visit, including vitals and robot sensor data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    capturedAt: ts(),
    source: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPatientCareActions = defineLink({
  apiName: "patientCareActions",
  one: {
    object: objNursingPatient,
    metadata: {
      apiName: "careActions",
      displayName: "careActions",
      pluralDisplayName: "careActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareAction,
    metadata: {
      apiName: "patient",
      displayName: "patient",
      pluralDisplayName: "patient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesAction = defineLink({
  apiName: "governorGatesAction",
  one: {
    object: objHomeNursingGovernor,
    metadata: {
      apiName: "gatedActions",
      displayName: "gatedActions",
      pluralDisplayName: "gatedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareAction,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposesAction = defineLink({
  apiName: "actorProposesAction",
  one: {
    object: objNursingActor,
    metadata: {
      apiName: "proposedActions",
      displayName: "proposedActions",
      pluralDisplayName: "proposedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareAction,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotExecutesAction = defineLink({
  apiName: "robotExecutesAction",
  one: {
    object: objMobilityRobot,
    metadata: {
      apiName: "executedActions",
      displayName: "executedActions",
      pluralDisplayName: "executedActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareAction,
    metadata: {
      apiName: "robotUnit",
      displayName: "robotUnit",
      pluralDisplayName: "robotUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatientTelemetryRecords = defineLink({
  apiName: "patientTelemetryRecords",
  one: {
    object: objNursingPatient,
    metadata: {
      apiName: "telemetryRecords",
      displayName: "telemetryRecords",
      pluralDisplayName: "telemetryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryRecord,
    metadata: {
      apiName: "patient",
      displayName: "patient",
      pluralDisplayName: "patient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeCareAction = defineCreateObjectAction({
  objectType: objCareAction,
  apiName: "propose-care-action",
  displayName: "Propose Care Action",
  description: "Allows the nursing actor to propose a new care action for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objCareAction,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records the independent governor's approval or rejection of a proposed care action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignOffHighRisk = defineCreateObjectAction({
  objectType: objCareAction,
  apiName: "sign-off-high-risk",
  displayName: "Sign Off High-Risk Action",
  description: "Obtains human sign-off for high or safety-critical actions before robot execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    riskLevel: reqStr(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateRobotUnit = defineCreateObjectAction({
  objectType: objMobilityRobot,
  apiName: "calibrate-robot-unit",
  displayName: "Calibrate Robot Unit",
  description: "Triggers a calibration cycle for the mobility/telepresence robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    batteryLevel: reqDbl(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureTelemetry = defineCreateObjectAction({
  objectType: objTelemetryRecord,
  apiName: "capture-telemetry",
  displayName: "Capture Telemetry",
  description: "Records a new telemetry measurement from robot sensors or patient-reported data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollPatient = defineCreateObjectAction({
  objectType: objNursingPatient,
  apiName: "enroll-patient",
  displayName: "Enroll Patient",
  description: "Registers a new patient into the home nursing practice with initial care level assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    dob: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
