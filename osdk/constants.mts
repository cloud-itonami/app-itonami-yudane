export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yudane" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yudane-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yudaneintentionenergy" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYudane" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yudane Intention Energy Engine" as const;
export const ONTOLOGY_SUMMARY = "Consent-bound, k-anonymous ontology for translating member intention classes into controllable energy variables via the Yudane meaning-translation leg of the Energy Order Protocol." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yudaneIntentionEnergyToRepositoryAnchor",
    "fromObject": "IntentionOffer",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yudaneIntentionEnergyToCanonicalParent",
    "fromObject": "IntentionOffer",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/yudane-intention-energy-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntentionOffer": "offerId",
  "IntentClassAggregate": "aggregateId",
  "MioIntentionClaim": "claimId",
  "IntentionLedgerTx": "txId",
  "YudaneBuildVerification": "verificationId"
} as const;
export const ACTION_BINDINGS = {
  "append-intention-tx": {
    "objectType": "IntentionLedgerTx",
    "primaryKey": "txId"
  },
  "compute-intent-class-aggregate": {
    "objectType": "IntentClassAggregate",
    "primaryKey": "aggregateId"
  },
  "prepare-mio-intention-claim": {
    "objectType": "MioIntentionClaim",
    "primaryKey": "claimId"
  },
  "record-intention-offer": {
    "objectType": "IntentionOffer",
    "primaryKey": "offerId"
  },
  "record-yudane-verification": {
    "objectType": "YudaneBuildVerification",
    "primaryKey": "verificationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
