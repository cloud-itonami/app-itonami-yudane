import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordYudaneVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildDigest: {
      displayName: 'BuildDigest';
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
    consentCheckPassed: {
      displayName: 'ConsentCheckPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    contentFreeCheckPassed: {
      displayName: 'ContentFreeCheckPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    degenerationCheckPassed: {
      displayName: 'DegenerationCheckPassed';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kAnonymityCheckPassed: {
      displayName: 'KAnonymityCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    verdict: {
      displayName: 'Verdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a structural safety verification confirming consent-boundary, content-free, k-anonymity, and degeneration-series invariants.
   */
  export interface Params {
    readonly buildDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentCheckPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly contentFreeCheckPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly degenerationCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kAnonymityCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a structural safety verification confirming consent-boundary, content-free, k-anonymity, and degeneration-series invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordYudaneVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordYudaneVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a structural safety verification confirming consent-boundary, content-free, k-anonymity, and degeneration-series invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} consentCheckPassed
 * @param {ActionParam.PrimitiveType<"boolean">} contentFreeCheckPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [degenerationCheckPassed]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kAnonymityCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verdict]
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 */
export interface recordYudaneVerification extends ActionDefinition<recordYudaneVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordYudaneVerification';
    description: 'Records a structural safety verification confirming consent-boundary, content-free, k-anonymity, and degeneration-series invariants.';
    displayName: 'Record Yudane Verification';
    modifiedEntities: {
      YudaneBuildVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: recordYudaneVerification.ParamsDefinition;
    rid: 'ri.action.record-yudane-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-yudane-verification';

    signatures: recordYudaneVerification.Signatures;
  };
  apiName: 'recordYudaneVerification';
  type: 'action';
  unsanitizedApiName: 'record-yudane-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordYudaneVerification: recordYudaneVerification = {
  apiName: 'recordYudaneVerification',
  type: 'action',
  unsanitizedApiName: 'record-yudane-verification',
  osdkMetadata: $osdkMetadata,
};
