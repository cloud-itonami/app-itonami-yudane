import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendIntentionTx {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appendedAt: {
      displayName: 'AppendedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    asOf: {
      displayName: 'AsOf';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomCount: {
      displayName: 'DatomCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomsJson: {
      displayName: 'DatomsJson';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    derivedFlag: {
      displayName: 'DerivedFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    offerId: {
      displayName: 'OfferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    prevCid: {
      displayName: 'PrevCid';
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
    txCid: {
      displayName: 'TxCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txId: {
      displayName: 'TxId';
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
   * Append a content-free, content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the intention ledger (G5).
   */
  export interface Params {
    readonly appendedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly asOf: ActionParam.PrimitiveType<'string'>;

    readonly datomCount: ActionParam.PrimitiveType<'integer'>;

    readonly datomsJson: ActionParam.PrimitiveType<'string'>;

    readonly derivedFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly offerId: ActionParam.PrimitiveType<'string'>;

    readonly prevCid: ActionParam.PrimitiveType<'string'>;

    readonly sourcing: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly txCid: ActionParam.PrimitiveType<'string'>;

    readonly txId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a content-free, content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the intention ledger (G5).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendIntentionTx.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendIntentionTx.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a content-free, content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the intention ledger (G5).
 * @param {ActionParam.PrimitiveType<"timestamp">} appendedAt
 * @param {ActionParam.PrimitiveType<"string">} asOf
 * @param {ActionParam.PrimitiveType<"integer">} datomCount
 * @param {ActionParam.PrimitiveType<"string">} datomsJson
 * @param {ActionParam.PrimitiveType<"boolean">} derivedFlag
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} offerId
 * @param {ActionParam.PrimitiveType<"string">} prevCid
 * @param {ActionParam.PrimitiveType<"string">} sourcing
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} txCid
 * @param {ActionParam.PrimitiveType<"string">} txId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendIntentionTx extends ActionDefinition<appendIntentionTx.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendIntentionTx';
    description: 'Append a content-free, content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the intention ledger (G5).';
    displayName: 'Append Intention Tx';
    modifiedEntities: {
      IntentionLedgerTx: {
        created: true;
        modified: false;
      };
    };
    parameters: appendIntentionTx.ParamsDefinition;
    rid: 'ri.action.append-intention-tx';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-intention-tx';

    signatures: appendIntentionTx.Signatures;
  };
  apiName: 'appendIntentionTx';
  type: 'action';
  unsanitizedApiName: 'append-intention-tx';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendIntentionTx: appendIntentionTx = {
  apiName: 'appendIntentionTx',
  type: 'action',
  unsanitizedApiName: 'append-intention-tx',
  osdkMetadata: $osdkMetadata,
};
