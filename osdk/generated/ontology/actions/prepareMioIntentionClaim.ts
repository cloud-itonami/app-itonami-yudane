import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareMioIntentionClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    additionality: {
      displayName: 'Additionality';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    baselineMethod: {
      displayName: 'BaselineMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cohortSize: {
      displayName: 'CohortSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    doubleCountKey: {
      displayName: 'DoubleCountKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    flowClass: {
      displayName: 'FlowClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leakage: {
      displayName: 'Leakage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementSource: {
      displayName: 'MeasurementSource';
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
    offerId: {
      displayName: 'OfferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    offerVerdict: {
      displayName: 'OfferVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDeltaKwh: {
      displayName: 'OrderDeltaKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    preparedAt: {
      displayName: 'PreparedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceActor: {
      displayName: 'SourceActor';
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
  };

  /**
   * Prepare a consent-bound, content-free mio flow-improvement claim from a CONSENTED aggregate intention offer only (G1/G2/G3/G4, R1 seam).
   */
  export interface Params {
    readonly additionality: ActionParam.PrimitiveType<'double'>;

    readonly baselineMethod: ActionParam.PrimitiveType<'string'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly cohortSize: ActionParam.PrimitiveType<'integer'>;

    readonly doubleCountKey: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowClass: ActionParam.PrimitiveType<'string'>;

    readonly leakage: ActionParam.PrimitiveType<'double'>;

    readonly measurementSource: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly offerId: ActionParam.PrimitiveType<'string'>;

    readonly offerVerdict: ActionParam.PrimitiveType<'string'>;

    readonly orderDeltaKwh: ActionParam.PrimitiveType<'double'>;

    readonly preparedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Prepare a consent-bound, content-free mio flow-improvement claim from a CONSENTED aggregate intention offer only (G1/G2/G3/G4, R1 seam).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareMioIntentionClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareMioIntentionClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Prepare a consent-bound, content-free mio flow-improvement claim from a CONSENTED aggregate intention offer only (G1/G2/G3/G4, R1 seam).
 * @param {ActionParam.PrimitiveType<"double">} additionality
 * @param {ActionParam.PrimitiveType<"string">} baselineMethod
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"integer">} cohortSize
 * @param {ActionParam.PrimitiveType<"string">} doubleCountKey
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowClass
 * @param {ActionParam.PrimitiveType<"double">} leakage
 * @param {ActionParam.PrimitiveType<"string">} measurementSource
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} offerId
 * @param {ActionParam.PrimitiveType<"string">} offerVerdict
 * @param {ActionParam.PrimitiveType<"double">} orderDeltaKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} preparedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface prepareMioIntentionClaim extends ActionDefinition<prepareMioIntentionClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareMioIntentionClaim';
    description: 'Prepare a consent-bound, content-free mio flow-improvement claim from a CONSENTED aggregate intention offer only (G1/G2/G3/G4, R1 seam).';
    displayName: 'Prepare Mio Intention Claim';
    modifiedEntities: {
      MioIntentionClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareMioIntentionClaim.ParamsDefinition;
    rid: 'ri.action.prepare-mio-intention-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-mio-intention-claim';

    signatures: prepareMioIntentionClaim.Signatures;
  };
  apiName: 'prepareMioIntentionClaim';
  type: 'action';
  unsanitizedApiName: 'prepare-mio-intention-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareMioIntentionClaim: prepareMioIntentionClaim = {
  apiName: 'prepareMioIntentionClaim',
  type: 'action',
  unsanitizedApiName: 'prepare-mio-intention-claim',
  osdkMetadata: $osdkMetadata,
};
