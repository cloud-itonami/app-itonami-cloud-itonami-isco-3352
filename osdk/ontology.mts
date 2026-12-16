import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFilingIntakeRecord = defineObject({
  apiName: "FilingIntakeRecord",
  displayName: "Filing Intake Record",
  pluralDisplayName: "Filing Intake Records",
  description: "A tax or excise return received at the office, tracked from intake through archival.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnCode: str(),
    intakeTimestamp: ts(),
    filingStatus: str(),
    isArchived: bool(),
    documentCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnReceiptLog = defineObject({
  apiName: "ReturnReceiptLog",
  displayName: "Return Receipt Log",
  pluralDisplayName: "Return Receipt Logs",
  description: "An immutable log entry recording issuance or acknowledgment of a return receipt.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    issuedAt: ts(),
    acknowledgedBy: str(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditAppointment = defineObject({
  apiName: "AuditAppointment",
  displayName: "Audit Appointment",
  pluralDisplayName: "Audit Appointments",
  description: "A scheduled appointment for a tax or excise audit at the office.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    auditScope: str(),
    isConfirmed: bool(),
    durationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOfficeSupplyOrder = defineObject({
  apiName: "OfficeSupplyOrder",
  displayName: "Office Supply Order",
  pluralDisplayName: "Office Supply Orders",
  description: "A procurement order for office supplies needed by the tax/excise documentation team.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    isFulfilled: bool(),
    orderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the governor actor to gate operations within the documentation workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    allowedOperations: str(),
    isActive: bool(),
    enforcedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorSession = defineObject({
  apiName: "ActorSession",
  displayName: "Actor Session",
  pluralDisplayName: "Actor Sessions",
  description: "A session record for the governor-gated actor performing documentation and logistics tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionIdentity: str(),
    startedAt: ts(),
    endedAt: ts(),
    isActive: bool(),
    operationsExecuted: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFilingHasReceipt = defineLink({
  apiName: "filingHasReceipt",
  one: {
    object: objFilingIntakeRecord,
    metadata: {
      apiName: "receiptLogs",
      displayName: "receiptLogs",
      pluralDisplayName: "receiptLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnReceiptLog,
    metadata: {
      apiName: "filingRecord",
      displayName: "filingRecord",
      pluralDisplayName: "filingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingTriggersAudit = defineLink({
  apiName: "filingTriggersAudit",
  one: {
    object: objFilingIntakeRecord,
    metadata: {
      apiName: "auditAppointments",
      displayName: "auditAppointments",
      pluralDisplayName: "auditAppointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditAppointment,
    metadata: {
      apiName: "filingRecord",
      displayName: "filingRecord",
      pluralDisplayName: "filingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSessionExecutedUnder = defineLink({
  apiName: "actorSessionExecutedUnder",
  one: {
    object: objActorSession,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "actorSession",
      displayName: "actorSession",
      pluralDisplayName: "actorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSessionManagedSupply = defineLink({
  apiName: "actorSessionManagedSupply",
  one: {
    object: objActorSession,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficeSupplyOrder,
    metadata: {
      apiName: "actorSession",
      displayName: "actorSession",
      pluralDisplayName: "actorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditAppointmentRequiresFiling = defineLink({
  apiName: "auditAppointmentRequiresFiling",
  one: {
    object: objAuditAppointment,
    metadata: {
      apiName: "relatedFilings",
      displayName: "relatedFilings",
      pluralDisplayName: "relatedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingIntakeRecord,
    metadata: {
      apiName: "auditAppointment",
      displayName: "auditAppointment",
      pluralDisplayName: "auditAppointment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFilingIntake = defineCreateObjectAction({
  objectType: objFilingIntakeRecord,
  apiName: "register-filing-intake",
  displayName: "Register Filing Intake",
  description: "Creates a new filing intake record when a tax or excise return is received at the office.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnCode: reqStr(),
    intakeTimestamp: reqTs(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogReturnReceipt = defineCreateObjectAction({
  objectType: objReturnReceiptLog,
  apiName: "log-return-receipt",
  displayName: "Log Return Receipt",
  description: "Records a new return receipt issuance or acknowledgment in the immutable log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    issuedAt: reqTs(),
    acknowledgedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleAuditAppointment = defineCreateObjectAction({
  objectType: objAuditAppointment,
  apiName: "schedule-audit-appointment",
  displayName: "Schedule Audit Appointment",
  description: "Creates a new audit appointment entry for a scheduled tax or excise audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    auditScope: reqStr(),
    isConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objOfficeSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Initiates a new office supply procurement order for documentation team needs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy rule to gate operations within the actor workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    allowedOperations: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartActorSession = defineCreateObjectAction({
  objectType: objActorSession,
  apiName: "start-actor-session",
  displayName: "Start Actor Session",
  description: "Initiates a new governor-gated actor session for documentation and logistics tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionIdentity: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
