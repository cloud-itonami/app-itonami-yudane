import { defineCreateObjectAction, defineLink, defineObject } from "@osdk/maker";
import {
  BEST_USE_CLASSES,
  CLAIM_FLOW_CLASSES,
  EXECUTION_MODES,
  EXECUTION_PLANES,
  INTENT_CLASSES,
  MEASUREMENT_SOURCES,
  OFFER_ROUTES,
  OPERATION_STATUSES,
  SOURCING_MODES,
  VERDICT_KINDS,
} from "./constants.mts";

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

// ── ObjectTypes (5) ──────────────────────────────────────────────────────────

export const intentionOffer = defineObject({
  apiName: "IntentionOffer",
  displayName: "Intention Offer",
  pluralDisplayName: "Intention Offers",
  primaryKeyPropertyApiName: "offerId",
  titlePropertyApiName: "name",
  properties: {
    offerId: str(),
    aggregateId: str(),
    name: str(),
    intentClass: str(),
    cohortSize: int(),
    capabilityRef: str(),
    capExpiryH: dbl(),
    reciprocal: bool(),
    rawFlexKwh: dbl(),
    effectiveFlexKwh: dbl(),
    verdict: str(),
    route: str(),
    bestUse: str(),
    sourcing: str(),
    source: str(),
    note: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    recordedAt: ts(),
  },
});

export const intentClassAggregate = defineObject({
  apiName: "IntentClassAggregate",
  displayName: "Intent Class Aggregate",
  pluralDisplayName: "Intent Class Aggregates",
  primaryKeyPropertyApiName: "aggregateId",
  titlePropertyApiName: "intentClass",
  properties: {
    aggregateId: str(),
    intentClass: str(),
    bestUse: str(),
    offerCount: int(),
    consentedCount: int(),
    refusedCount: int(),
    consentedFlexKwh: dbl(),
    targetOfferCount: int(),
    coverageGap: int(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    computedAt: ts(),
  },
});

export const intentionLedgerTx = defineObject({
  apiName: "IntentionLedgerTx",
  displayName: "Intention Ledger Tx",
  pluralDisplayName: "Intention Ledger Txs",
  primaryKeyPropertyApiName: "txId",
  titlePropertyApiName: "txCid",
  properties: {
    txId: str(),
    offerId: str(),
    asOf: str(),
    prevCid: str(),
    txCid: str(),
    datomCount: int(),
    datomsJson: str(),
    derivedFlag: bool(),
    sourcing: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    appendedAt: ts(),
  },
});

export const mioIntentionClaim = defineObject({
  apiName: "MioIntentionClaim",
  displayName: "Mio Intention Claim",
  pluralDisplayName: "Mio Intention Claims",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "name",
  properties: {
    claimId: str(),
    offerId: str(),
    name: str(),
    flowClass: str(),
    sourceActor: str(),
    offerVerdict: str(),
    cohortSize: int(),
    orderDeltaKwh: dbl(),
    baselineMethod: str(),
    additionality: dbl(),
    measurementSource: str(),
    doubleCountKey: str(),
    leakage: dbl(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    preparedAt: ts(),
  },
});

export const yudaneBuildVerification = defineObject({
  apiName: "YudaneBuildVerification",
  displayName: "Yudane Build Verification",
  pluralDisplayName: "Yudane Build Verifications",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "packageId",
  properties: {
    verificationId: str(),
    packageId: str(),
    version: str(),
    executionPlane: str(),
    sdkSha256: str(),
    runtimePinSha256: str(),
    consentCssSha256: str(),
    cljsTextPinSha256: str(),
    cljkSuitesPassed: int(),
    zeroShellAndMjsVerified: bool(),
    egressPermitted: bool(),
    noServerKeyVerified: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

// ── LinkTypes (3) ────────────────────────────────────────────────────────────

export const classAggregateOffers = defineLink({
  apiName: "class-aggregate-offers",
  one: { object: intentClassAggregate, metadata: { apiName: "offers" } },
  toMany: { object: intentionOffer, metadata: { apiName: "classAggregate" } },
  manyForeignKeyProperty: "aggregateId",
});

export const offerLedgerTxs = defineLink({
  apiName: "offer-ledger-txs",
  one: { object: intentionOffer, metadata: { apiName: "ledgerTxs" } },
  toMany: { object: intentionLedgerTx, metadata: { apiName: "offer" } },
  manyForeignKeyProperty: "offerId",
});

export const offerMioClaims = defineLink({
  apiName: "offer-mio-claims",
  one: { object: intentionOffer, metadata: { apiName: "mioClaims" } },
  toMany: { object: mioIntentionClaim, metadata: { apiName: "offer" } },
  manyForeignKeyProperty: "offerId",
});

// ── ActionTypes (5) ──────────────────────────────────────────────────────────

export const recordIntentionOffer = defineCreateObjectAction({
  objectType: intentionOffer,
  apiName: "record-intention-offer",
  displayName: "Record Intention Offer",
  description:
    "Record an aggregate, content-free cohort intention offer and enforce Yudane consent/k-anonymity/reciprocity gates G1-G7 (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    offerId: { customParameterType: "string", required: true },
    aggregateId: { customParameterType: "string", required: true },
    name: { customParameterType: "string", required: true },
    intentClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(INTENT_CLASSES),
    },
    cohortSize: { customParameterType: "integer", required: true },
    capabilityRef: { customParameterType: "string", required: true },
    capExpiryH: { customParameterType: "double", required: true },
    reciprocal: { customParameterType: "boolean", required: true },
    rawFlexKwh: { customParameterType: "double", required: true },
    effectiveFlexKwh: { customParameterType: "double", required: true },
    verdict: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(VERDICT_KINDS),
    },
    route: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OFFER_ROUTES),
    },
    bestUse: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(BEST_USE_CLASSES),
    },
    sourcing: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(SOURCING_MODES),
    },
    source: { customParameterType: "string", required: true },
    note: { customParameterType: "string", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    recordedAt: { customParameterType: "timestamp", required: true },
  },
});

export const computeIntentClassAggregate = defineCreateObjectAction({
  objectType: intentClassAggregate,
  apiName: "compute-intent-class-aggregate",
  displayName: "Compute Intent Class Aggregate",
  description:
    "Compute aggregate-only intention-class flexibility totals and coverage gaps (G2 content-free, zero per-person profiles).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    aggregateId: { customParameterType: "string", required: true },
    intentClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(INTENT_CLASSES),
    },
    bestUse: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(BEST_USE_CLASSES),
    },
    offerCount: { customParameterType: "integer", required: true },
    consentedCount: { customParameterType: "integer", required: true },
    refusedCount: { customParameterType: "integer", required: true },
    consentedFlexKwh: { customParameterType: "double", required: true },
    targetOfferCount: { customParameterType: "integer", required: true },
    coverageGap: { customParameterType: "integer", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    computedAt: { customParameterType: "timestamp", required: true },
  },
});

export const appendIntentionTx = defineCreateObjectAction({
  objectType: intentionLedgerTx,
  apiName: "append-intention-tx",
  displayName: "Append Intention Tx",
  description:
    "Append a content-free, content-addressed SHA-256 chained Kotoba EAVT Datom transaction to the intention ledger (G5).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    txId: { customParameterType: "string", required: true },
    offerId: { customParameterType: "string", required: true },
    asOf: { customParameterType: "string", required: true },
    prevCid: { customParameterType: "string", required: true },
    txCid: { customParameterType: "string", required: true },
    datomCount: { customParameterType: "integer", required: true },
    datomsJson: { customParameterType: "string", required: true },
    derivedFlag: { customParameterType: "boolean", required: true },
    sourcing: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(SOURCING_MODES),
    },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    appendedAt: { customParameterType: "timestamp", required: true },
  },
});

export const prepareMioIntentionClaim = defineCreateObjectAction({
  objectType: mioIntentionClaim,
  apiName: "prepare-mio-intention-claim",
  displayName: "Prepare Mio Intention Claim",
  description:
    "Prepare a consent-bound, content-free mio flow-improvement claim from a CONSENTED aggregate intention offer only (G1/G2/G3/G4, R1 seam).",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    claimId: { customParameterType: "string", required: true },
    offerId: { customParameterType: "string", required: true },
    name: { customParameterType: "string", required: true },
    flowClass: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(CLAIM_FLOW_CLASSES),
    },
    sourceActor: { customParameterType: "string", required: true },
    offerVerdict: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(VERDICT_KINDS),
    },
    cohortSize: { customParameterType: "integer", required: true },
    orderDeltaKwh: { customParameterType: "double", required: true },
    baselineMethod: { customParameterType: "string", required: true },
    additionality: { customParameterType: "double", required: true },
    measurementSource: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(MEASUREMENT_SOURCES),
    },
    doubleCountKey: { customParameterType: "string", required: true },
    leakage: { customParameterType: "double", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    preparedAt: { customParameterType: "timestamp", required: true },
  },
});

export const recordYudaneVerification = defineCreateObjectAction({
  objectType: yudaneBuildVerification,
  apiName: "record-yudane-verification",
  displayName: "Record Yudane Verification",
  description:
    "Record deterministic OSDK SHA-256, vendor pin integrity, zero-.sh/.mjs hygiene, and G7 local-only verification.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    verificationId: { customParameterType: "string", required: true },
    packageId: { customParameterType: "string", required: true },
    version: { customParameterType: "string", required: true },
    executionPlane: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_PLANES),
    },
    sdkSha256: { customParameterType: "string", required: true },
    runtimePinSha256: { customParameterType: "string", required: true },
    consentCssSha256: { customParameterType: "string", required: true },
    cljsTextPinSha256: { customParameterType: "string", required: true },
    cljkSuitesPassed: { customParameterType: "integer", required: true },
    zeroShellAndMjsVerified: { customParameterType: "boolean", required: true },
    egressPermitted: { customParameterType: "boolean", required: true },
    noServerKeyVerified: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    verifiedAt: { customParameterType: "timestamp", required: true },
  },
});
