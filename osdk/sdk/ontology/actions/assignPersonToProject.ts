import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignPersonToProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedHours: {
      displayName: 'AllocatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    roleTitle: {
      displayName: 'RoleTitle';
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
    utilizationPercent: {
      displayName: 'UtilizationPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Allocate a person to a project role, checking capacity against demand via the shiwake module.
   */
  export interface Params {
    readonly allocatedHours: ActionParam.PrimitiveType<'double'>;

    readonly assignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly roleTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilizationPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allocate a person to a project role, checking capacity against demand via the shiwake module.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignPersonToProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignPersonToProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allocate a person to a project role, checking capacity against demand via the shiwake module.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [assignedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} roleTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [utilizationPercent]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface assignPersonToProject extends ActionDefinition<assignPersonToProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignPersonToProject';
    description: 'Allocate a person to a project role, checking capacity against demand via the shiwake module.';
    displayName: 'Staff Assignment';
    modifiedEntities: {
      TehaiStaffingAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignPersonToProject.ParamsDefinition;
    rid: 'ri.action.assign-person-to-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-person-to-project';

    signatures: assignPersonToProject.Signatures;
  };
  apiName: 'assignPersonToProject';
  type: 'action';
  unsanitizedApiName: 'assign-person-to-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignPersonToProject: assignPersonToProject = {
  apiName: 'assignPersonToProject',
  type: 'action',
  unsanitizedApiName: 'assign-person-to-project',
  osdkMetadata: $osdkMetadata,
};
