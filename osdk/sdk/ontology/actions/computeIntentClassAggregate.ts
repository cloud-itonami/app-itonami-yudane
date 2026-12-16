import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeIntentClassAggregate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateId: {
      displayName: 'AggregateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cohortCount: {
      displayName: 'CohortCount';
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
    intentClassName: {
      displayName: 'IntentClassName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kAnonymityFloor: {
      displayName: 'KAnonymityFloor';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reciprocityRate: {
      displayName: 'ReciprocityRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalFlexKwh: {
      displayName: 'TotalFlexKwh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    txId: {
      displayName: 'TxId';
      multiplicity: false;
      nullable: true;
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
   * Recomputes the k-anonymous aggregate for an intent class, enforcing the minimum cohort floor of 5.
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cohortCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intentClassName: ActionParam.PrimitiveType<'string'>;

    readonly kAnonymityFloor: ActionParam.PrimitiveType<'integer'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reciprocityRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalFlexKwh?: ActionParam.PrimitiveType<'double'> | null;

    readonly txId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes the k-anonymous aggregate for an intent class, enforcing the minimum cohort floor of 5.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeIntentClassAggregate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeIntentClassAggregate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes the k-anonymous aggregate for an intent class, enforcing the minimum cohort floor of 5.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} cohortCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intentClassName
 * @param {ActionParam.PrimitiveType<"integer">} kAnonymityFloor
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [reciprocityRate]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [totalFlexKwh]
 * @param {ActionParam.PrimitiveType<"string">} [txId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeIntentClassAggregate extends ActionDefinition<computeIntentClassAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeIntentClassAggregate';
    description: 'Recomputes the k-anonymous aggregate for an intent class, enforcing the minimum cohort floor of 5.';
    displayName: 'Compute Intent Class Aggregate';
    modifiedEntities: {
      IntentClassAggregate: {
        created: true;
        modified: false;
      };
    };
    parameters: computeIntentClassAggregate.ParamsDefinition;
    rid: 'ri.action.compute-intent-class-aggregate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-intent-class-aggregate';

    signatures: computeIntentClassAggregate.Signatures;
  };
  apiName: 'computeIntentClassAggregate';
  type: 'action';
  unsanitizedApiName: 'compute-intent-class-aggregate';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeIntentClassAggregate: computeIntentClassAggregate = {
  apiName: 'computeIntentClassAggregate',
  type: 'action',
  unsanitizedApiName: 'compute-intent-class-aggregate',
  osdkMetadata: $osdkMetadata,
};
