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
    bestUse: {
      displayName: 'BestUse';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consentedCount: {
      displayName: 'ConsentedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    consentedFlexKwh: {
      displayName: 'ConsentedFlexKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    coverageGap: {
      displayName: 'CoverageGap';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    intentClass: {
      displayName: 'IntentClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    offerCount: {
      displayName: 'OfferCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    refusedCount: {
      displayName: 'RefusedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetOfferCount: {
      displayName: 'TargetOfferCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compute aggregate-only intention-class flexibility totals and coverage gaps (G2 content-free, zero per-person profiles).
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly bestUse: ActionParam.PrimitiveType<'string'>;

    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly consentedCount: ActionParam.PrimitiveType<'integer'>;

    readonly consentedFlexKwh: ActionParam.PrimitiveType<'double'>;

    readonly coverageGap: ActionParam.PrimitiveType<'integer'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly intentClass: ActionParam.PrimitiveType<'string'>;

    readonly offerCount: ActionParam.PrimitiveType<'integer'>;

    readonly refusedCount: ActionParam.PrimitiveType<'integer'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly targetOfferCount: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute aggregate-only intention-class flexibility totals and coverage gaps (G2 content-free, zero per-person profiles).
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
 * Compute aggregate-only intention-class flexibility totals and coverage gaps (G2 content-free, zero per-person profiles).
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"string">} bestUse
 * @param {ActionParam.PrimitiveType<"timestamp">} computedAt
 * @param {ActionParam.PrimitiveType<"integer">} consentedCount
 * @param {ActionParam.PrimitiveType<"double">} consentedFlexKwh
 * @param {ActionParam.PrimitiveType<"integer">} coverageGap
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} intentClass
 * @param {ActionParam.PrimitiveType<"integer">} offerCount
 * @param {ActionParam.PrimitiveType<"integer">} refusedCount
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} targetOfferCount
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeIntentClassAggregate extends ActionDefinition<computeIntentClassAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeIntentClassAggregate';
    description: 'Compute aggregate-only intention-class flexibility totals and coverage gaps (G2 content-free, zero per-person profiles).';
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
