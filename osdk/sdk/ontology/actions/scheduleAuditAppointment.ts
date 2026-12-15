import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleAuditAppointment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditScope: {
      displayName: 'AuditScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new audit appointment entry for a scheduled tax or excise audit.
   */
  export interface Params {
    readonly auditScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new audit appointment entry for a scheduled tax or excise audit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleAuditAppointment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleAuditAppointment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new audit appointment entry for a scheduled tax or excise audit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConfirmed
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleAuditAppointment extends ActionDefinition<scheduleAuditAppointment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleAuditAppointment';
    description: 'Creates a new audit appointment entry for a scheduled tax or excise audit.';
    displayName: 'Schedule Audit Appointment';
    modifiedEntities: {
      AuditAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleAuditAppointment.ParamsDefinition;
    rid: 'ri.action.schedule-audit-appointment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-audit-appointment';

    signatures: scheduleAuditAppointment.Signatures;
  };
  apiName: 'scheduleAuditAppointment';
  type: 'action';
  unsanitizedApiName: 'schedule-audit-appointment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleAuditAppointment: scheduleAuditAppointment = {
  apiName: 'scheduleAuditAppointment',
  type: 'action',
  unsanitizedApiName: 'schedule-audit-appointment',
  osdkMetadata: $osdkMetadata,
};
