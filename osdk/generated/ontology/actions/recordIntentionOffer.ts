import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordIntentionOffer {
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
    capabilityRef: {
      displayName: 'CapabilityRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capExpiryH: {
      displayName: 'CapExpiryH';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    cohortSize: {
      displayName: 'CohortSize';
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
    effectiveFlexKwh: {
      displayName: 'EffectiveFlexKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    note: {
      displayName: 'Note';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    offerId: {
      displayName: 'OfferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rawFlexKwh: {
      displayName: 'RawFlexKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reciprocal: {
      displayName: 'Reciprocal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    route: {
      displayName: 'Route';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    source: {
      displayName: 'Source';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcing: {
      displayName: 'Sourcing';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an aggregate, content-free cohort intention offer and enforce Yudane consent/k-anonymity/reciprocity gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
   */
  export interface Params {
    readonly aggregateId: ActionParam.PrimitiveType<'string'>;

    readonly bestUse: ActionParam.PrimitiveType<'string'>;

    readonly capabilityRef: ActionParam.PrimitiveType<'string'>;

    readonly capExpiryH: ActionParam.PrimitiveType<'double'>;

    readonly cohortSize: ActionParam.PrimitiveType<'integer'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly effectiveFlexKwh: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly intentClass: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly note: ActionParam.PrimitiveType<'string'>;

    readonly offerId: ActionParam.PrimitiveType<'string'>;

    readonly rawFlexKwh: ActionParam.PrimitiveType<'double'>;

    readonly reciprocal: ActionParam.PrimitiveType<'boolean'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly route: ActionParam.PrimitiveType<'string'>;

    readonly source: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an aggregate, content-free cohort intention offer and enforce Yudane consent/k-anonymity/reciprocity gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordIntentionOffer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordIntentionOffer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an aggregate, content-free cohort intention offer and enforce Yudane consent/k-anonymity/reciprocity gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).
 * @param {ActionParam.PrimitiveType<"string">} aggregateId
 * @param {ActionParam.PrimitiveType<"string">} bestUse
 * @param {ActionParam.PrimitiveType<"string">} capabilityRef
 * @param {ActionParam.PrimitiveType<"double">} capExpiryH
 * @param {ActionParam.PrimitiveType<"integer">} cohortSize
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"double">} effectiveFlexKwh
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} intentClass
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} note
 * @param {ActionParam.PrimitiveType<"string">} offerId
 * @param {ActionParam.PrimitiveType<"double">} rawFlexKwh
 * @param {ActionParam.PrimitiveType<"boolean">} reciprocal
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} route
 * @param {ActionParam.PrimitiveType<"string">} source
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdict
 */
export interface recordIntentionOffer extends ActionDefinition<recordIntentionOffer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordIntentionOffer';
    description: 'Record an aggregate, content-free cohort intention offer and enforce Yudane consent/k-anonymity/reciprocity gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).';
    displayName: 'Record Intention Offer';
    modifiedEntities: {
      IntentionOffer: {
        created: true;
        modified: false;
      };
    };
    parameters: recordIntentionOffer.ParamsDefinition;
    rid: 'ri.action.record-intention-offer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-intention-offer';

    signatures: recordIntentionOffer.Signatures;
  };
  apiName: 'recordIntentionOffer';
  type: 'action';
  unsanitizedApiName: 'record-intention-offer';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordIntentionOffer: recordIntentionOffer = {
  apiName: 'recordIntentionOffer',
  type: 'action',
  unsanitizedApiName: 'record-intention-offer',
  osdkMetadata: $osdkMetadata,
};
