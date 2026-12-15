import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTimeEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalState: {
      displayName: 'ApprovalState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    hoursWorked: {
      displayName: 'HoursWorked';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rateCardId: {
      displayName: 'RateCardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a time entry as approved, making it eligible for inclusion in invoice drafting.
   */
  export interface Params {
    readonly approvalState?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursWorked: ActionParam.PrimitiveType<'double'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rateCardId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a time entry as approved, making it eligible for inclusion in invoice drafting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTimeEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTimeEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a time entry as approved, making it eligible for inclusion in invoice drafting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalState]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hoursWorked
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} rateCardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface approveTimeEntry extends ActionDefinition<approveTimeEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTimeEntry';
    description: 'Mark a time entry as approved, making it eligible for inclusion in invoice drafting.';
    displayName: 'Approve Time Entry';
    modifiedEntities: {
      TehaiTimeEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTimeEntry.ParamsDefinition;
    rid: 'ri.action.approve-time-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-time-entry';

    signatures: approveTimeEntry.Signatures;
  };
  apiName: 'approveTimeEntry';
  type: 'action';
  unsanitizedApiName: 'approve-time-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTimeEntry: approveTimeEntry = {
  apiName: 'approveTimeEntry',
  type: 'action',
  unsanitizedApiName: 'approve-time-entry',
  osdkMetadata: $osdkMetadata,
};
