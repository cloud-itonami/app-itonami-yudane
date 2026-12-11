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
    cljkSuitesPassed: {
      displayName: 'CljkSuitesPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cljsTextPinSha256: {
      displayName: 'CljsTextPinSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentCssSha256: {
      displayName: 'ConsentCssSha256';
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
    executionPlane: {
      displayName: 'ExecutionPlane';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noServerKeyVerified: {
      displayName: 'NoServerKeyVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    packageId: {
      displayName: 'PackageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimePinSha256: {
      displayName: 'RuntimePinSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkSha256: {
      displayName: 'SdkSha256';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zeroShellAndMjsVerified: {
      displayName: 'ZeroShellAndMjsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.
   */
  export interface Params {
    readonly cljkSuitesPassed: ActionParam.PrimitiveType<'integer'>;

    readonly cljsTextPinSha256: ActionParam.PrimitiveType<'string'>;

    readonly consentCssSha256: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly noServerKeyVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly packageId: ActionParam.PrimitiveType<'string'>;

    readonly runtimePinSha256: ActionParam.PrimitiveType<'string'>;

    readonly sdkSha256: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly version: ActionParam.PrimitiveType<'string'>;

    readonly zeroShellAndMjsVerified: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.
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
 * Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.
 * @param {ActionParam.PrimitiveType<"integer">} cljkSuitesPassed
 * @param {ActionParam.PrimitiveType<"string">} cljsTextPinSha256
 * @param {ActionParam.PrimitiveType<"string">} consentCssSha256
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"boolean">} noServerKeyVerified
 * @param {ActionParam.PrimitiveType<"string">} packageId
 * @param {ActionParam.PrimitiveType<"string">} runtimePinSha256
 * @param {ActionParam.PrimitiveType<"string">} sdkSha256
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 * @param {ActionParam.PrimitiveType<"string">} version
 * @param {ActionParam.PrimitiveType<"boolean">} zeroShellAndMjsVerified
 */
export interface recordYudaneVerification extends ActionDefinition<recordYudaneVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordYudaneVerification';
    description: 'Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.';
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
