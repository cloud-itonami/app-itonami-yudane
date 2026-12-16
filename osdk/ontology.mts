import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntentionOffer = defineObject({
  apiName: "IntentionOffer",
  displayName: "Intention Offer",
  pluralDisplayName: "Intention Offers",
  description: "A consent-bound, scoped, expiring offer that translates a member intention class into a controllable energy variable.",
  primaryKeyPropertyApiName: "offerId",
  titlePropertyApiName: "offerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    offerId: str(),
    aggregateId: str(),
    name: str(),
    intentClass: str(),
    cohortSize: int(),
    capabilityRef: str(),
    capExpiryH: dbl(),
    claimId: str(),
    verificationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntentClassAggregate = defineObject({
  apiName: "IntentClassAggregate",
  displayName: "Intent Class Aggregate",
  pluralDisplayName: "Intent Class Aggregates",
  description: "A k-anonymous cohort aggregate of member intentions within a single intent class, enforcing the minimum cohort floor.",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "aggregateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    aggregateId: str(),
    intentClassName: str(),
    cohortCount: int(),
    kAnonymityFloor: int(),
    totalFlexKwh: dbl(),
    reciprocityRate: dbl(),
    lastUpdated: ts(),
    txId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioIntentionClaim = defineObject({
  apiName: "MioIntentionClaim",
  displayName: "Mio Intention Claim",
  pluralDisplayName: "Mio Intention Claims",
  description: "A member-signed, scoped, expiring, revocable capability claim that authorizes intention entry into the yudane membrane.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    memberRef: str(),
    scope: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revoked: bool(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntentionLedgerTx = defineObject({
  apiName: "IntentionLedgerTx",
  displayName: "Intention Ledger Transaction",
  pluralDisplayName: "Intention Ledger Transactions",
  description: "An immutable ledger transaction recording an intention entry, modification, or revocation event.",
  primaryKeyPropertyApiName: "txId",
  titlePropertyApiName: "txId",
  implementsInterfaces: interfaceMapping,
  properties: {
    txId: str(),
    claimId: str(),
    aggregateId: str(),
    txType: str(),
    payloadDigest: str(),
    signedAt: ts(),
    immutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYudaneBuildVerification = defineObject({
  apiName: "YudaneBuildVerification",
  displayName: "Yudane Build Verification",
  pluralDisplayName: "Yudane Build Verifications",
  description: "A verification record confirming that a build artifact satisfies yudane's structural safety invariants.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    buildDigest: str(),
    consentCheckPassed: bool(),
    contentFreeCheckPassed: bool(),
    kAnonymityCheckPassed: bool(),
    degenerationCheckPassed: bool(),
    verdict: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAggregateOffers = defineLink({
  apiName: "aggregateOffers",
  one: {
    object: objIntentClassAggregate,
    metadata: {
      apiName: "offers",
      displayName: "offers",
      pluralDisplayName: "offers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionOffer,
    metadata: {
      apiName: "aggregate",
      displayName: "aggregate",
      pluralDisplayName: "aggregate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "aggregateId",
});

export const linkClaimAuthorizesOffer = defineLink({
  apiName: "claimAuthorizesOffer",
  one: {
    object: objMioIntentionClaim,
    metadata: {
      apiName: "authorizedOffers",
      displayName: "authorizedOffers",
      pluralDisplayName: "authorizedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionOffer,
    metadata: {
      apiName: "authorizingClaim",
      displayName: "authorizingClaim",
      pluralDisplayName: "authorizingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimRecordsTx = defineLink({
  apiName: "claimRecordsTx",
  one: {
    object: objMioIntentionClaim,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionLedgerTx,
    metadata: {
      apiName: "authorizingClaim",
      displayName: "authorizingClaim",
      pluralDisplayName: "authorizingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkTxAffectsAggregate = defineLink({
  apiName: "txAffectsAggregate",
  one: {
    object: objIntentionLedgerTx,
    metadata: {
      apiName: "affectedAggregates",
      displayName: "affectedAggregates",
      pluralDisplayName: "affectedAggregates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentClassAggregate,
    metadata: {
      apiName: "affectingTx",
      displayName: "affectingTx",
      pluralDisplayName: "affectingTx",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "txId",
});

export const linkVerificationCoversOffer = defineLink({
  apiName: "verificationCoversOffer",
  one: {
    object: objYudaneBuildVerification,
    metadata: {
      apiName: "verifiedOffers",
      displayName: "verifiedOffers",
      pluralDisplayName: "verifiedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionOffer,
    metadata: {
      apiName: "verifyingRecord",
      displayName: "verifyingRecord",
      pluralDisplayName: "verifyingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yudaneIntentionEnergyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yudaneIntentionEnergyGovernedRecords",
      displayName: "yudaneIntentionEnergyGovernedRecords",
      pluralDisplayName: "yudaneIntentionEnergyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionOffer,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yudaneIntentionEnergyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yudaneIntentionEnergyDomainItems",
      displayName: "yudaneIntentionEnergyDomainItems",
      pluralDisplayName: "yudaneIntentionEnergyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntentionOffer,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAppendIntentionTx = defineCreateObjectAction({
  objectType: objIntentionLedgerTx,
  apiName: "append-intention-tx",
  displayName: "Append Intention Transaction",
  description: "Appends a new immutable intention ledger transaction under a valid, unrevoked capability claim.",
  status: "active",
  parameterConfiguration: {
    txId: reqStr(),
    claimId: reqStr(),
    aggregateId: reqStr(),
    txType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeIntentClassAggregate = defineCreateObjectAction({
  objectType: objIntentClassAggregate,
  apiName: "compute-intent-class-aggregate",
  displayName: "Compute Intent Class Aggregate",
  description: "Recomputes the k-anonymous aggregate for an intent class, enforcing the minimum cohort floor of 5.",
  status: "active",
  parameterConfiguration: {
    aggregateId: reqStr(),
    intentClassName: reqStr(),
    cohortCount: reqInt(),
    kAnonymityFloor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareMioIntentionClaim = defineCreateObjectAction({
  objectType: objMioIntentionClaim,
  apiName: "prepare-mio-intention-claim",
  displayName: "Prepare Mio Intention Claim",
  description: "Issues a new scoped, expiring, revocable capability claim via the ibuki revocable-leash mechanism.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    memberRef: reqStr(),
    scope: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordIntentionOffer = defineCreateObjectAction({
  objectType: objIntentionOffer,
  apiName: "record-intention-offer",
  displayName: "Record Intention Offer",
  description: "Records a new consent-bound intention offer linking an aggregate cohort signal to an energy variable.",
  status: "active",
  parameterConfiguration: {
    offerId: reqStr(),
    aggregateId: reqStr(),
    name: reqStr(),
    intentClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordYudaneVerification = defineCreateObjectAction({
  objectType: objYudaneBuildVerification,
  apiName: "record-yudane-verification",
  displayName: "Record Yudane Verification",
  description: "Records a structural safety verification confirming consent-boundary, content-free, k-anonymity, and degeneration-series invariants.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    buildDigest: reqStr(),
    consentCheckPassed: reqBool(),
    contentFreeCheckPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
