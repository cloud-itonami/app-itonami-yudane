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

export namespace IntentClassAggregate {
  export type PropertyKeys =
    | 'aggregateId'
    | 'bestUse'
    | 'computedAt'
    | 'consentedCount'
    | 'consentedFlexKwh'
    | 'coverageGap'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'intentClass'
    | 'offerCount'
    | 'refusedCount'
    | 'status'
    | 'targetOfferCount'
    | 'validationDigest';

  export interface Links {
    readonly offers: IntentionOffer.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateId'
     */
    readonly aggregateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BestUse'
     */
    readonly bestUse: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentedCount'
     */
    readonly consentedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentedFlexKwh'
     */
    readonly consentedFlexKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageGap'
     */
    readonly coverageGap: $PropType['integer'] | undefined;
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
     *   display name: 'IntentClass'
     */
    readonly intentClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferCount'
     */
    readonly offerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefusedCount'
     */
    readonly refusedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetOfferCount'
     */
    readonly targetOfferCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IntentClassAggregate, IntentClassAggregate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentClassAggregate.Props = keyof IntentClassAggregate.Props,
  > = $Osdk.Instance<IntentClassAggregate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntentClassAggregate.Props = keyof IntentClassAggregate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IntentClassAggregate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IntentClassAggregate';
  primaryKeyApiName: 'aggregateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IntentClassAggregate.ObjectSet;
    props: IntentClassAggregate.Props;
    linksType: IntentClassAggregate.Links;
    strictProps: IntentClassAggregate.StrictProps;
    requiredProps: 'aggregateId';
    apiName: 'IntentClassAggregate';
    description: undefined;
    displayName: 'Intent Class Aggregate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      offers: $ObjectMetadata.Link<IntentionOffer, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'aggregateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateId'
       */
      aggregateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BestUse'
       */
      bestUse: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentedCount'
       */
      consentedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentedFlexKwh'
       */
      consentedFlexKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageGap'
       */
      coverageGap: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IntentClass'
       */
      intentClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferCount'
       */
      offerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefusedCount'
       */
      refusedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetOfferCount'
       */
      targetOfferCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IntentClassAggregate';
    status: 'ACTIVE';
    titleProperty: 'intentClass';
    type: 'object';
    visibility: undefined;
  };
}

export const IntentClassAggregate = {
  type: 'object',
  apiName: 'IntentClassAggregate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'aggregateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IntentClassAggregate',
  },
} satisfies IntentClassAggregate & { internalDoNotUseMetadata: { rid: string } } as IntentClassAggregate;
