import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCalibrationResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationDate: {
      displayName: 'CalibrationDate';
      multiplicity: false;
      nullable: false;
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
    instrumentSerial: {
      displayName: 'InstrumentSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWithinTolerance: {
      displayName: 'IsWithinTolerance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nextCalibrationDue: {
      displayName: 'NextCalibrationDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toleranceDeviation: {
      displayName: 'ToleranceDeviation';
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
   * Creates or updates a CalibrationRecord with measured tolerance deviation and pass/fail determination for an instrument.
   */
  export interface Params {
    readonly calibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentSerial: ActionParam.PrimitiveType<'string'>;

    readonly isWithinTolerance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nextCalibrationDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toleranceDeviation: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a CalibrationRecord with measured tolerance deviation and pass/fail determination for an instrument.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCalibrationResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCalibrationResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a CalibrationRecord with measured tolerance deviation and pass/fail determination for an instrument.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentSerial
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinTolerance]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextCalibrationDue]
 * @param {ActionParam.PrimitiveType<"double">} toleranceDeviation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCalibrationResult extends ActionDefinition<recordCalibrationResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCalibrationResult';
    description: 'Creates or updates a CalibrationRecord with measured tolerance deviation and pass/fail determination for an instrument.';
    displayName: 'Record Calibration Result';
    modifiedEntities: {
      CalibrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCalibrationResult.ParamsDefinition;
    rid: 'ri.action.record-calibration-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-calibration-result';

    signatures: recordCalibrationResult.Signatures;
  };
  apiName: 'recordCalibrationResult';
  type: 'action';
  unsanitizedApiName: 'record-calibration-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCalibrationResult: recordCalibrationResult = {
  apiName: 'recordCalibrationResult',
  type: 'action',
  unsanitizedApiName: 'record-calibration-result',
  osdkMetadata: $osdkMetadata,
};
