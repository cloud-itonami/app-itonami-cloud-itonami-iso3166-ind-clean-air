import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePortfolioRanking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committedCount: {
      displayName: 'CommittedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    rankingTimestamp: {
      displayName: 'RankingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rankingVersion: {
      displayName: 'RankingVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scoringWeights: {
      displayName: 'ScoringWeights';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCandidates: {
      displayName: 'TotalCandidates';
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
   * Ranks committed interventions by transparent priority score using exposure-reduction, equity, feasibility, and confidence weights.
   */
  export interface Params {
    readonly committedCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rankingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly rankingVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scoringWeights?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCandidates: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ranks committed interventions by transparent priority score using exposure-reduction, equity, feasibility, and confidence weights.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePortfolioRanking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePortfolioRanking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ranks committed interventions by transparent priority score using exposure-reduction, equity, feasibility, and confidence weights.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} committedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} rankingTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [rankingVersion]
 * @param {ActionParam.PrimitiveType<"string">} [scoringWeights]
 * @param {ActionParam.PrimitiveType<"integer">} totalCandidates
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePortfolioRanking extends ActionDefinition<computePortfolioRanking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePortfolioRanking';
    description: 'Ranks committed interventions by transparent priority score using exposure-reduction, equity, feasibility, and confidence weights.';
    displayName: 'Compute Portfolio Ranking';
    modifiedEntities: {
      PortfolioRanking: {
        created: true;
        modified: false;
      };
    };
    parameters: computePortfolioRanking.ParamsDefinition;
    rid: 'ri.action.compute-portfolio-ranking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-portfolio-ranking';

    signatures: computePortfolioRanking.Signatures;
  };
  apiName: 'computePortfolioRanking';
  type: 'action';
  unsanitizedApiName: 'compute-portfolio-ranking';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePortfolioRanking: computePortfolioRanking = {
  apiName: 'computePortfolioRanking',
  type: 'action',
  unsanitizedApiName: 'compute-portfolio-ranking',
  osdkMetadata: $osdkMetadata,
};
