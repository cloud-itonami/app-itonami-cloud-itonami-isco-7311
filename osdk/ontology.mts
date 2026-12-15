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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7311 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopCrew = defineObject({
  apiName: "WorkshopCrew",
  displayName: "Workshop Crew",
  pluralDisplayName: "Workshop Crews",
  description: "A precision-instrument-making crew unit that performs fabrication, repair, and calibration tasks under the governor-gated actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    specializationCode: str(),
    memberCount: int(),
    activeSince: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationTask = defineObject({
  apiName: "FabricationTask",
  displayName: "Fabrication Task",
  pluralDisplayName: "Fabrication Tasks",
  description: "A discrete precision-instrument manufacturing or repair task scheduled within the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    instrumentType: str(),
    estimatedHours: dbl(),
    scheduledStart: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationRecord = defineObject({
  apiName: "CalibrationRecord",
  displayName: "Calibration Record",
  pluralDisplayName: "Calibration Records",
  description: "An audit-ledger entry documenting precision calibration of an instrument against reference standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentSerial: str(),
    toleranceDeviation: dbl(),
    calibrationDate: ts(),
    isWithinTolerance: bool(),
    nextCalibrationDue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or logistics order for raw materials, components, or reference standards used in instrument fabrication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    materialCategory: str(),
    quantityOrdered: int(),
    orderPlacedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable decision record produced by the InstrumentMakerGovernor during the :govern -> :decide pipeline stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorVersion: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorStateSnapshot = defineObject({
  apiName: "ActorStateSnapshot",
  displayName: "Actor State Snapshot",
  pluralDisplayName: "Actor State Snapshots",
  description: "A point-in-time capture of the InstrumentMakerActor langgraph state during the intake-advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    snapshotTakenAt: ts(),
    isInterrupted: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabricationTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresCalibration = defineLink({
  apiName: "taskRequiresCalibration",
  one: {
    object: objFabricationTask,
    metadata: {
      apiName: "calibrationRecords",
      displayName: "calibrationRecords",
      pluralDisplayName: "calibrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalibrationRecord,
    metadata: {
      apiName: "sourceTask",
      displayName: "sourceTask",
      pluralDisplayName: "sourceTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskConsumesSupply = defineLink({
  apiName: "taskConsumesSupply",
  one: {
    object: objFabricationTask,
    metadata: {
      apiName: "consumedOrders",
      displayName: "consumedOrders",
      pluralDisplayName: "consumedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "consumingTask",
      displayName: "consumingTask",
      pluralDisplayName: "consumingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewedDecisions = defineLink({
  apiName: "governorReviewedDecisions",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedSnapshots",
      displayName: "reviewedSnapshots",
      pluralDisplayName: "reviewedSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorStateSnapshot,
    metadata: {
      apiName: "reviewingDecision",
      displayName: "reviewingDecision",
      pluralDisplayName: "reviewingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewOperatesUnderGovernor = defineLink({
  apiName: "crewOperatesUnderGovernor",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedCrew",
      displayName: "governedCrew",
      pluralDisplayName: "governedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objFabricationTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a WorkshopCrew to a FabricationTask, updating the task's crew linkage and logging the assignment in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    instrumentType: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCalibrationResult = defineCreateObjectAction({
  objectType: objCalibrationRecord,
  apiName: "record-calibration-result",
  displayName: "Record Calibration Result",
  description: "Creates or updates a CalibrationRecord with measured tolerance deviation and pass/fail determination for an instrument.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentSerial: reqStr(),
    toleranceDeviation: reqDbl(),
    calibrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a GovernorDecision for human-in-the-loop approval when the governor pipeline reaches :escalate? or :request-approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorVersion: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Marks a SupplyOrder as fulfilled and records receipt timestamp, triggering downstream task-readiness checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    materialCategory: reqStr(),
    quantityOrdered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureActorState = defineCreateObjectAction({
  objectType: objActorStateSnapshot,
  apiName: "capture-actor-state",
  displayName: "Capture Actor State",
  description: "Snapshots the current InstrumentMakerActor langgraph state at the active pipeline stage for audit and replay purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    snapshotTakenAt: reqTs(),
    isInterrupted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
