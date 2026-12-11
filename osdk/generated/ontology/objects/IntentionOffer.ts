import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntentClassAggregate } from './IntentClassAggregate.js';
import type { IntentionLedgerTx } from './IntentionLedgerTx.js';
import type { MioIntentionClaim } from './MioIntentionClaim.js';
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

export namespace IntentionOffer {
  export type PropertyKeys =
    | 'aggregateId'
    | 'bestUse'
    | 'capabilityRef'
    | 'capExpiryH'
    | 'cohortSize'
    | 'dryRunVerified'
    | 'effectiveFlexKwh'
    | 'egressPermitted'
    | 'executionMode'
    | 'intentClass'
    | 'name'
    | 'note'
    | 'offerId'
    | 'rawFlexKwh'
    | 'reciprocal'
    | 'recordedAt'
    | 'route'
    | 'source'
    | 'sourcing'
    | 'status'
    | 'validationDigest'
    | 'verdict';

  export interface Links {
    readonly classAggregate: $SingleLinkAccessor<IntentClassAggregate>;
    readonly ledgerTxs: IntentionLedgerTx.ObjectSet;
    readonly mioClaims: MioIntentionClaim.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BestUse'
     */
    readonly bestUse: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapabilityRef'
     */
    readonly capabilityRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapExpiryH'
     */
    readonly capExpiryH: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CohortSize'
     */
    readonly cohortSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFlexKwh'
     */
    readonly effectiveFlexKwh: $PropType['double'] | undefined;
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
     *   display name: 'IntentClass'
     */
    readonly intentClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Note'
     */
    readonly note: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferId'
     */
    readonly offerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RawFlexKwh'
     */
    readonly rawFlexKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Reciprocal'
     */
    readonly reciprocal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Route'
     */
    readonly route: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Source'
     */
    readonly source: $PropType['string'] | undefined;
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
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verdict'
     */
    readonly verdict: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IntentionOffer, IntentionOffer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentionOffer.Props = keyof IntentionOffer.Props,
  > = $Osdk.Instance<IntentionOffer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentionOffer.Props = keyof IntentionOffer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IntentionOffer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IntentionOffer';
  primaryKeyApiName: 'offerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IntentionOffer.ObjectSet;
    props: IntentionOffer.Props;
    linksType: IntentionOffer.Links;
    strictProps: IntentionOffer.StrictProps;
    requiredProps: 'offerId';
    apiName: 'IntentionOffer';
    description: undefined;
    displayName: 'Intention Offer';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      classAggregate: $ObjectMetadata.Link<IntentClassAggregate, false>;
      ledgerTxs: $ObjectMetadata.Link<IntentionLedgerTx, true>;
      mioClaims: $ObjectMetadata.Link<MioIntentionClaim, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'offerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestUse'
       */
      bestUse: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapabilityRef'
       */
      capabilityRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapExpiryH'
       */
      capExpiryH: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CohortSize'
       */
      cohortSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFlexKwh'
       */
      effectiveFlexKwh: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IntentClass'
       */
      intentClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Note'
       */
      note: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferId'
       */
      offerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RawFlexKwh'
       */
      rawFlexKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Reciprocal'
       */
      reciprocal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Route'
       */
      route: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Source'
       */
      source: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verdict'
       */
      verdict: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IntentionOffer';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const IntentionOffer = {
  type: 'object',
  apiName: 'IntentionOffer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'offerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IntentionOffer',
  },
} satisfies IntentionOffer & { internalDoNotUseMetadata: { rid: string } } as IntentionOffer;
