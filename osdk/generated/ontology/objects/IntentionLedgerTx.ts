import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntentionOffer } from './IntentionOffer.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IntentionLedgerTx {
  export type PropertyKeys =
    | 'appendedAt'
    | 'asOf'
    | 'datomCount'
    | 'datomsJson'
    | 'derivedFlag'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'offerId'
    | 'prevCid'
    | 'sourcing'
    | 'status'
    | 'txCid'
    | 'txId'
    | 'validationDigest';

  export interface Links {
    readonly offer: $SingleLinkAccessor<IntentionOffer>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppendedAt'
     */
    readonly appendedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AsOf'
     */
    readonly asOf: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomCount'
     */
    readonly datomCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomsJson'
     */
    readonly datomsJson: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DerivedFlag'
     */
    readonly derivedFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferId'
     */
    readonly offerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrevCid'
     */
    readonly prevCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sourcing'
     */
    readonly sourcing: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TxCid'
     */
    readonly txCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TxId'
     */
    readonly txId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IntentionLedgerTx, IntentionLedgerTx.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentionLedgerTx.Props = keyof IntentionLedgerTx.Props,
  > = $Osdk.Instance<IntentionLedgerTx, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentionLedgerTx.Props = keyof IntentionLedgerTx.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IntentionLedgerTx extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IntentionLedgerTx';
  primaryKeyApiName: 'txId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IntentionLedgerTx.ObjectSet;
    props: IntentionLedgerTx.Props;
    linksType: IntentionLedgerTx.Links;
    strictProps: IntentionLedgerTx.StrictProps;
    requiredProps: 'txId';
    apiName: 'IntentionLedgerTx';
    description: undefined;
    displayName: 'Intention Ledger Tx';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      offer: $ObjectMetadata.Link<IntentionOffer, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'txId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppendedAt'
       */
      appendedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AsOf'
       */
      asOf: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomCount'
       */
      datomCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomsJson'
       */
      datomsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DerivedFlag'
       */
      derivedFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferId'
       */
      offerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrevCid'
       */
      prevCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sourcing'
       */
      sourcing: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TxCid'
       */
      txCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TxId'
       */
      txId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IntentionLedgerTx';
    status: 'ACTIVE';
    titleProperty: 'txCid';
    type: 'object';
    visibility: undefined;
  };
}

export const IntentionLedgerTx = {
  type: 'object',
  apiName: 'IntentionLedgerTx',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'txId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IntentionLedgerTx',
  },
} satisfies IntentionLedgerTx & { internalDoNotUseMetadata: { rid: string } } as IntentionLedgerTx;
