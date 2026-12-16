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

export namespace YudaneBuildVerification {
  export type PropertyKeys =
    | 'buildDigest'
    | 'canonicalTargetId'
    | 'consentCheckPassed'
    | 'contentFreeCheckPassed'
    | 'createdAt'
    | 'degenerationCheckPassed'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'kAnonymityCheckPassed'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verdict'
    | 'verificationId';

  export interface Links {
    readonly verifiedOffers: IntentionOffer.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildDigest'
     */
    readonly buildDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentCheckPassed'
     */
    readonly consentCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentFreeCheckPassed'
     */
    readonly contentFreeCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DegenerationCheckPassed'
     */
    readonly degenerationCheckPassed: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KAnonymityCheckPassed'
     */
    readonly kAnonymityCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<YudaneBuildVerification, YudaneBuildVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YudaneBuildVerification.Props = keyof YudaneBuildVerification.Props,
  > = $Osdk.Instance<YudaneBuildVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YudaneBuildVerification.Props = keyof YudaneBuildVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface YudaneBuildVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'YudaneBuildVerification';
  primaryKeyApiName: 'verificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: YudaneBuildVerification.ObjectSet;
    props: YudaneBuildVerification.Props;
    linksType: YudaneBuildVerification.Links;
    strictProps: YudaneBuildVerification.StrictProps;
    requiredProps: 'verificationId';
    apiName: 'YudaneBuildVerification';
    description: "A verification record confirming that a build artifact satisfies yudane's structural safety invariants.";
    displayName: 'Yudane Build Verification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      verifiedOffers: $ObjectMetadata.Link<IntentionOffer, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildDigest'
       */
      buildDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentCheckPassed'
       */
      consentCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentFreeCheckPassed'
       */
      contentFreeCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DegenerationCheckPassed'
       */
      degenerationCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KAnonymityCheckPassed'
       */
      kAnonymityCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.YudaneBuildVerification';
    status: 'ACTIVE';
    titleProperty: 'verificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const YudaneBuildVerification = {
  type: 'object',
  apiName: 'YudaneBuildVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.YudaneBuildVerification',
  },
} satisfies YudaneBuildVerification & { internalDoNotUseMetadata: { rid: string } } as YudaneBuildVerification;
