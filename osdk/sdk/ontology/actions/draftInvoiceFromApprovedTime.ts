import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftInvoiceFromApprovedTime {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxAmount: {
      displayName: 'TaxAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Generate an invoice draft from all approved time entries for a project using the PSA capability library.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly taxAmount: ActionParam.PrimitiveType<'double'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate an invoice draft from all approved time entries for a project using the PSA capability library.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftInvoiceFromApprovedTime.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftInvoiceFromApprovedTime.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate an invoice draft from all approved time entries for a project using the PSA capability library.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"double">} taxAmount
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftInvoiceFromApprovedTime extends ActionDefinition<draftInvoiceFromApprovedTime.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftInvoiceFromApprovedTime';
    description: 'Generate an invoice draft from all approved time entries for a project using the PSA capability library.';
    displayName: 'Draft Invoice';
    modifiedEntities: {
      TehaiInvoiceDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: draftInvoiceFromApprovedTime.ParamsDefinition;
    rid: 'ri.action.draft-invoice-from-approved-time';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-invoice-from-approved-time';

    signatures: draftInvoiceFromApprovedTime.Signatures;
  };
  apiName: 'draftInvoiceFromApprovedTime';
  type: 'action';
  unsanitizedApiName: 'draft-invoice-from-approved-time';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftInvoiceFromApprovedTime: draftInvoiceFromApprovedTime = {
  apiName: 'draftInvoiceFromApprovedTime',
  type: 'action',
  unsanitizedApiName: 'draft-invoice-from-approved-time',
  osdkMetadata: $osdkMetadata,
};
