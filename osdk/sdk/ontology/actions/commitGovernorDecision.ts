import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cityCode: {
      displayName: 'CityCode';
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
    equityScore: {
      displayName: 'EquityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feasibilityScore: {
      displayName: 'FeasibilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interventionName: {
      displayName: 'InterventionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pm25ExposureReduction: {
      displayName: 'Pm25ExposureReduction';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    stateCode: {
      displayName: 'StateCode';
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
  };

  /**
   * Commits a candidate intervention into the portfolio when evidence and council approval are independently verified.
   */
  export interface Params {
    readonly cityCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feasibilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interventionName: ActionParam.PrimitiveType<'string'>;

    readonly pm25ExposureReduction?: ActionParam.PrimitiveType<'double'> | null;

    readonly stateCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a candidate intervention into the portfolio when evidence and council approval are independently verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a candidate intervention into the portfolio when evidence and council approval are independently verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [equityScore]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [feasibilityScore]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interventionName
 * @param {ActionParam.PrimitiveType<"double">} [pm25ExposureReduction]
 * @param {ActionParam.PrimitiveType<"string">} stateCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitGovernorDecision extends ActionDefinition<commitGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitGovernorDecision';
    description: 'Commits a candidate intervention into the portfolio when evidence and council approval are independently verified.';
    displayName: 'Commit Governor Decision';
    modifiedEntities: {
      AirQualityIntervention: {
        created: true;
        modified: false;
      };
    };
    parameters: commitGovernorDecision.ParamsDefinition;
    rid: 'ri.action.commit-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-governor-decision';

    signatures: commitGovernorDecision.Signatures;
  };
  apiName: 'commitGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'commit-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitGovernorDecision: commitGovernorDecision = {
  apiName: 'commitGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'commit-governor-decision',
  osdkMetadata: $osdkMetadata,
};
