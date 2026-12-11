import { createHash } from "node:crypto";

export const ONTOLOGY_RID = "ri.ontology.itonami.ontology.app-itonami-yudane" as const;
export const ONTOLOGY_API_NAME = "app-itonami-yudane" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Yudane Human Intention Energy Engine Ontology" as const;

export const APP_PACKAGE_ID = "network.itonami.yudane" as const;
export const APP_STORAGE_KEY = "itonami.yudane.v1" as const;
export const YUDANE_VERSION = "0.2.0" as const;
export const YUDANE_ONTOLOGY_ID = "yudane" as const;
export const YUDANE_ONTOLOGY_VERSION = "0.1.0" as const;

export const YUDANE_ADRS = [
  "2606211200",
  "2606111400",
  "2606082400",
  "2606112300",
  "2605262130",
  "2605312345",
] as const;

export const K_ANON_MIN = 5 as const;

export const INTENT_CLASSES = [
  "presence-shift",
  "defer-flexible",
  "schedule-known",
  "seasonal-prep",
] as const;
export type IntentClass = (typeof INTENT_CLASSES)[number];

export const BEST_USE_CLASSES = [
  "flexibility",
  "peak-shave",
  "renewable-absorb",
] as const;
export type BestUseClass = (typeof BEST_USE_CLASSES)[number];

export const BEST_USE_BY_INTENT_CLASS: Readonly<Record<IntentClass, BestUseClass>> = {
  "presence-shift": "peak-shave",
  "defer-flexible": "renewable-absorb",
  "schedule-known": "flexibility",
  "seasonal-prep": "renewable-absorb",
};

export const COVERAGE_TARGET_BY_INTENT_CLASS: Readonly<Record<IntentClass, number>> = {
  "presence-shift": 2,
  "defer-flexible": 2,
  "schedule-known": 2,
  "seasonal-prep": 2,
};

export const VERDICT_KINDS = [
  "consented",
  "refused-no-capability",
  "refused-expired",
  "refused-not-reciprocal",
  "refused-below-k-anon",
] as const;
export type ConsentVerdict = (typeof VERDICT_KINDS)[number];

export const OFFER_ROUTES = ["flex-offer", "refused"] as const;
export type OfferRoute = (typeof OFFER_ROUTES)[number];

export const UNREPRESENTABLE_ATTRIBUTES = [
  ":yudane.person/intent-content",
  ":yudane.person/score",
  ":yudane/denunciation",
  ":yudane/surveil",
  ":yudane/dispatch",
  ":yudane/trade",
] as const;
export type UnrepresentableAttribute = (typeof UNREPRESENTABLE_ATTRIBUTES)[number];

export const SCHEMA_EDN_IDENTS = [
  ":ontology/adr",
  ":ontology/best-use",
  ":ontology/consent-params",
  ":ontology/id",
  ":ontology/intent-classes",
  ":ontology/node-kinds",
  ":ontology/unrepresentable",
  ":ontology/verdict-kinds",
  ":ontology/version",
  ":yudane.offer/cap-expiry-h",
  ":yudane.offer/capability",
  ":yudane.offer/cohort-size",
  ":yudane.offer/flex-kwh",
  ":yudane.offer/id",
  ":yudane.offer/intent-class",
  ":yudane.offer/name",
  ":yudane.offer/note",
  ":yudane.offer/reciprocal",
  ":yudane.offer/type",
] as const;

export const SOURCING_MODES = ["representative", "authoritative"] as const;
export type SourcingMode = (typeof SOURCING_MODES)[number];

export const CLAIM_FLOW_CLASSES = ["intention"] as const;
export type ClaimFlowClass = (typeof CLAIM_FLOW_CLASSES)[number];

export const MEASUREMENT_SOURCES = ["signed-meter"] as const;
export type MeasurementSource = (typeof MEASUREMENT_SOURCES)[number];

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = ["validated", "planned", "verified", "rejected"] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["awai-vm-linux", "local-node24"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const PINNED_KOTOBA_RUNTIME_SHA256 =
  "5a950051c484a992caba0ad9edff780938648f9cade0b18f2d016812742ee6fb" as const;
export const PINNED_KOTOBA_CONSENT_CSS_SHA256 =
  "eb1caab0619c5ca4428df637ae140bc3774582fa3f0b95a44bbd39b27b6b9086" as const;
export const PINNED_CLJS_TEXT_SHA256 =
  "4f62e846a620ec49f5c84a69f6788b97cff4e53d4248beb02b4b41434d58a55b" as const;

export const CHARTER_GATES = {
  G1: "consent-bound",
  G2: "content-free-k-anonymous",
  G3: "reciprocal-transparent",
  G4: "translation-only",
  G5: "kotoba-eavt-native",
  G6: "murakumo-only-narration",
  G7: "no-server-key",
} as const;

export const GREEN_CROSS_POLICY = {
  adr: "ADR-2608130100",
  credentialCardAdr: "ADR-0093",
  egressPermitted: false,
  keychainProhibited: true,
  noServerKey: true,
  reservedPort: 8788,
} as const;

// ── Pure consent & analytical helpers (parity with src/yudane/methods/analyze.cljk & kotoba.cljk) ──

export interface ConsentEvaluationInput {
  capabilityRef: string | null | undefined;
  capExpiryH: number;
  reciprocal: boolean;
  cohortSize: number;
}

export function computeVerdict(input: ConsentEvaluationInput): ConsentVerdict {
  if (!input.capabilityRef || input.capabilityRef.trim().length === 0) {
    return "refused-no-capability";
  }
  if (!(Number(input.capExpiryH) > 0)) {
    return "refused-expired";
  }
  if (!input.reciprocal) {
    return "refused-not-reciprocal";
  }
  if (Math.trunc(Number(input.cohortSize)) < K_ANON_MIN) {
    return "refused-below-k-anon";
  }
  return "consented";
}

export function computeRoute(verdict: ConsentVerdict): OfferRoute {
  return verdict === "consented" ? "flex-offer" : "refused";
}

export function computeEffectiveFlexKwh(verdict: ConsentVerdict, rawFlexKwh: number): number {
  return verdict === "consented" ? rawFlexKwh : 0;
}

export function computeBestUse(intentClass: IntentClass): BestUseClass {
  return BEST_USE_BY_INTENT_CLASS[intentClass];
}

export type EavtDatom = [":db/add", string, string, string | number | boolean];

function formatCanonicalJsonValue(value: unknown): string {
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value === null) return "null";
  if (typeof value === "number") {
    return Number.isInteger(value) ? String(value) : String(value);
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => formatCanonicalJsonValue(v)).join(",")}]`;
  }
  return JSON.stringify(value);
}

export function canonicalLedgerPayload(datoms: readonly EavtDatom[], prevCid: string): string {
  return `{"datoms":[${datoms.map((d) => formatCanonicalJsonValue(d)).join(",")}],"prev":${formatCanonicalJsonValue(prevCid)}}`;
}

export function computeTxCid(datoms: readonly EavtDatom[], prevCid = ""): string {
  const canonical = canonicalLedgerPayload(datoms, prevCid);
  const digest = createHash("sha256").update(canonical, "utf8").digest("hex");
  return `b${digest}`;
}
