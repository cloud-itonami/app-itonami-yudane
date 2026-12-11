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

export namespace MioIntentionClaim {
  export type PropertyKeys =
    | 'additionality'
    | 'baselineMethod'
    | 'claimId'
    | 'cohortSize'
    | 'doubleCountKey'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowClass'
    | 'leakage'
    | 'measurementSource'
    | 'name'
    | 'offerId'
    | 'offerVerdict'
    | 'orderDeltaKwh'
    | 'preparedAt'
    | 'sourceActor'
    | 'status'
    | 'validationDigest';

  export interface Links {
    readonly offer: $SingleLinkAccessor<IntentionOffer>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Additionality'
     */
    readonly additionality: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaselineMethod'
     */
    readonly baselineMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CohortSize'
     */
    readonly cohortSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DoubleCountKey'
     */
    readonly doubleCountKey: $PropType['string'] | undefined;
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
     *   display name: 'FlowClass'
     */
    readonly flowClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Leakage'
     */
    readonly leakage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementSource'
     */
    readonly measurementSource: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferId'
     */
    readonly offerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfferVerdict'
     */
    readonly offerVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderDeltaKwh'
     */
    readonly orderDeltaKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreparedAt'
     */
    readonly preparedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceActor'
     */
    readonly sourceActor: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MioIntentionClaim, MioIntentionClaim.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioIntentionClaim.Props = keyof MioIntentionClaim.Props,
  > = $Osdk.Instance<MioIntentionClaim, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MioIntentionClaim.Props = keyof MioIntentionClaim.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MioIntentionClaim extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MioIntentionClaim';
  primaryKeyApiName: 'claimId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MioIntentionClaim.ObjectSet;
    props: MioIntentionClaim.Props;
    linksType: MioIntentionClaim.Links;
    strictProps: MioIntentionClaim.StrictProps;
    requiredProps: 'claimId';
    apiName: 'MioIntentionClaim';
    description: undefined;
    displayName: 'Mio Intention Claim';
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
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Additionality'
       */
      additionality: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaselineMethod'
       */
      baselineMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CohortSize'
       */
      cohortSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DoubleCountKey'
       */
      doubleCountKey: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FlowClass'
       */
      flowClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Leakage'
       */
      leakage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementSource'
       */
      measurementSource: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferId'
       */
      offerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfferVerdict'
       */
      offerVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderDeltaKwh'
       */
      orderDeltaKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreparedAt'
       */
      preparedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceActor'
       */
      sourceActor: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.MioIntentionClaim';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const MioIntentionClaim = {
  type: 'object',
  apiName: 'MioIntentionClaim',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MioIntentionClaim',
  },
} satisfies MioIntentionClaim & { internalDoNotUseMetadata: { rid: string } } as MioIntentionClaim;
