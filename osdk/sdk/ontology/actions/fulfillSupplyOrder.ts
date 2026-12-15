import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderPlacedAt: {
      displayName: 'OrderPlacedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderReference: {
      displayName: 'OrderReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityOrdered: {
      displayName: 'QuantityOrdered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks a SupplyOrder as fulfilled and records receipt timestamp, triggering downstream task-readiness checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly orderPlacedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderReference: ActionParam.PrimitiveType<'string'>;

    readonly quantityOrdered: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a SupplyOrder as fulfilled and records receipt timestamp, triggering downstream task-readiness checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a SupplyOrder as fulfilled and records receipt timestamp, triggering downstream task-readiness checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderPlacedAt]
 * @param {ActionParam.PrimitiveType<"string">} orderReference
 * @param {ActionParam.PrimitiveType<"integer">} quantityOrdered
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillSupplyOrder extends ActionDefinition<fulfillSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillSupplyOrder';
    description: 'Marks a SupplyOrder as fulfilled and records receipt timestamp, triggering downstream task-readiness checks.';
    displayName: 'Fulfill Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillSupplyOrder.ParamsDefinition;
    rid: 'ri.action.fulfill-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-supply-order';

    signatures: fulfillSupplyOrder.Signatures;
  };
  apiName: 'fulfillSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'fulfill-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillSupplyOrder: fulfillSupplyOrder = {
  apiName: 'fulfillSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'fulfill-supply-order',
  osdkMetadata: $osdkMetadata,
};
