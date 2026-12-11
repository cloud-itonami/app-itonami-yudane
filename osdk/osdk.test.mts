import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { test } from "node:test";
import {
  APP_PACKAGE_ID,
  BEST_USE_BY_INTENT_CLASS,
  BEST_USE_CLASSES,
  COVERAGE_TARGET_BY_INTENT_CLASS,
  INTENT_CLASSES,
  K_ANON_MIN,
  PINNED_CLJS_TEXT_SHA256,
  PINNED_KOTOBA_CONSENT_CSS_SHA256,
  PINNED_KOTOBA_RUNTIME_SHA256,
  SCHEMA_EDN_IDENTS,
  UNREPRESENTABLE_ATTRIBUTES,
  VERDICT_KINDS,
  YUDANE_ADRS,
  YUDANE_ONTOLOGY_ID,
  YUDANE_ONTOLOGY_VERSION,
  YUDANE_VERSION,
  computeBestUse,
  computeEffectiveFlexKwh,
  computeRoute,
  computeTxCid,
  computeVerdict,
  type EavtDatom,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  assertSafeEndpoint,
  computeActionDigest,
  createYudaneOsdkRuntime,
  runGovernedAction,
} from "./runtime.mts";
import { runOsdkCli, verifyManifestIntegrity } from "./cli.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

// Minimal deterministic EDN parser for resources/yudane/kotoba/*.edn and schema.edn
function tokenizeEdn(src: string): string[] {
  const re = /[\s,]+|;[^\n]*|(#:[a-zA-Z0-9._-]+\{|#\{|\[|\]|\{|\}|"(?:\\.|[^"\\])*"|[^\s,\[\]{}]+)/g;
  const out: string[] = [];
  for (const m of src.matchAll(re)) {
    if (m[1]) out.push(m[1]);
  }
  return out;
}

function parseEdn(src: string): unknown {
  const toks = tokenizeEdn(src);
  let i = 0;

  function parseOne(): unknown {
    const t = toks[i++];
    if (t === "[") {
      const arr: unknown[] = [];
      while (toks[i] !== "]") arr.push(parseOne());
      i += 1;
      return arr;
    }
    if (t === "#{") {
      const set = new Set<unknown>();
      while (toks[i] !== "}") set.add(parseOne());
      i += 1;
      return set;
    }
    if (t.startsWith("#:") && t.endsWith("{")) {
      const ns = t.slice(2, -1);
      const map: Record<string, unknown> = {};
      while (toks[i] !== "}") {
        const rawKey = String(parseOne());
        const key =
          rawKey.startsWith(":") && !rawKey.includes("/")
            ? `:${ns}/${rawKey.slice(1)}`
            : rawKey;
        const v = parseOne();
        map[key] = v;
      }
      i += 1;
      return map;
    }
    if (t === "{") {
      const map: Record<string, unknown> = {};
      while (toks[i] !== "}") {
        const k = String(parseOne());
        const v = parseOne();
        map[k] = v;
      }
      i += 1;
      return map;
    }
    if (t.startsWith('"')) {
      return JSON.parse(t);
    }
    if (t === "true") return true;
    if (t === "false") return false;
    if (t === "nil") return null;
    if (/^-?\d+$/.test(t)) return Number.parseInt(t, 10);
    if (/^-?\d+\.\d+$/.test(t)) return Number.parseFloat(t);
    return t;
  }

  return parseOne();
}

function stripLeadingColon(kw: string): string {
  return kw.startsWith(":") ? kw.slice(1) : kw;
}

test("EDN ontology, seed, and schema parity: 100% match with resources/yudane/kotoba/*.edn and schema.edn", async () => {
  const ednSource = await readFile(
    join(repoRoot, "resources/yudane/kotoba/ontology.yudane.edn"),
    "utf8",
  );
  const parsed = parseEdn(ednSource) as Array<Record<string, unknown>>;
  assert.equal(parsed.length, 1);
  const ont = parsed[0];

  assert.equal(ont[":ontology/id"], YUDANE_ONTOLOGY_ID);
  assert.equal(ont[":ontology/version"], YUDANE_ONTOLOGY_VERSION);
  assert.deepEqual(ont[":ontology/adr"], [...YUDANE_ADRS]);

  // 1. All 4 intent classes
  const ednClasses = Array.from(ont[":ontology/intent-classes"] as Set<string>)
    .map(stripLeadingColon)
    .sort();
  assert.deepEqual(ednClasses, [...INTENT_CLASSES].sort());

  // 2. All 5 verdict kinds
  const verdictMap = parseEdn(String(ont[":ontology/verdict-kinds"])) as Record<string, string>;
  const ednVerdicts = Object.keys(verdictMap).map(stripLeadingColon).sort();
  assert.deepEqual(ednVerdicts, [...VERDICT_KINDS].sort());

  // 3. Consent params (k-anon-min = 5)
  const consentParams = parseEdn(String(ont[":ontology/consent-params"])) as Record<string, number>;
  assert.equal(consentParams[":k-anon-min"], K_ANON_MIN);

  // 4. All best-use mappings
  const bestUseMap = parseEdn(String(ont[":ontology/best-use"])) as Record<string, string>;
  const normalizedBestUse: Record<string, string> = {};
  for (const [k, v] of Object.entries(bestUseMap)) {
    normalizedBestUse[stripLeadingColon(k)] = stripLeadingColon(v);
  }
  assert.deepEqual(normalizedBestUse, { ...BEST_USE_BY_INTENT_CLASS });
  const uniqueBestUseValues = Array.from(new Set(Object.values(normalizedBestUse))).sort();
  assert.deepEqual(uniqueBestUseValues, [...BEST_USE_CLASSES].sort());

  // 5. All 6 unrepresentable forbidden attributes
  const ednUnrepresentable = (ont[":ontology/unrepresentable"] as string[]).slice().sort();
  assert.deepEqual(ednUnrepresentable, [...UNREPRESENTABLE_ATTRIBUTES].sort());

  // 6. Seed parity: 8 offers (4 consented = 12800 kWh, 4 refused across all 4 refusal gates)
  const seedSource = await readFile(join(repoRoot, "resources/yudane/kotoba/seed.edn"), "utf8");
  const seedRows = parseEdn(seedSource) as Array<Record<string, unknown>>;
  assert.equal(seedRows.length, 8);
  const verdictById: Record<string, string> = {};
  let consentedFlexTotal = 0;
  for (const row of seedRows) {
    const id = String(row[":yudane.offer/id"]);
    const v = computeVerdict({
      capabilityRef: row[":yudane.offer/capability"] as string | null,
      capExpiryH: Number(row[":yudane.offer/cap-expiry-h"] ?? 0),
      reciprocal: Boolean(row[":yudane.offer/reciprocal"]),
      cohortSize: Number(row[":yudane.offer/cohort-size"] ?? 0),
    });
    verdictById[id] = v;
    consentedFlexTotal += computeEffectiveFlexKwh(v, Number(row[":yudane.offer/flex-kwh"] ?? 0));
  }
  assert.equal(verdictById["presence-wfh-01"], "consented");
  assert.equal(verdictById["defer-laundry-01"], "consented");
  assert.equal(verdictById["schedule-office-01"], "consented");
  assert.equal(verdictById["seasonal-precool-01"], "consented");
  assert.equal(verdictById["small-cohort-01"], "refused-below-k-anon");
  assert.equal(verdictById["no-cap-01"], "refused-no-capability");
  assert.equal(verdictById["expired-cap-01"], "refused-expired");
  assert.equal(verdictById["non-reciprocal-01"], "refused-not-reciprocal");
  assert.equal(consentedFlexTotal, 12800);

  // 7. schema.edn parity (19 :db/ident attributes)
  const schemaSource = await readFile(join(repoRoot, "schema.edn"), "utf8");
  const schemaRows = parseEdn(schemaSource) as Array<Record<string, unknown>>;
  const schemaIdents = schemaRows.map((r) => String(r[":db/ident"])).sort();
  assert.deepEqual(schemaIdents, [...SCHEMA_EDN_IDENTS].sort());
});

test("OSDK schema exposes exact 5 ObjectTypes and 5 ActionTypes with deterministic manifest", async () => {
  assert.deepEqual(Object.keys($Objects).sort(), [
    "IntentClassAggregate",
    "IntentionLedgerTx",
    "IntentionOffer",
    "MioIntentionClaim",
    "YudaneBuildVerification",
  ]);
  assert.deepEqual(Object.keys($Actions).sort(), [
    "appendIntentionTx",
    "computeIntentClassAggregate",
    "prepareMioIntentionClaim",
    "recordIntentionOffer",
    "recordYudaneVerification",
  ]);
  const manifest = await verifyManifestIntegrity();
  assert.match(manifest.sdkSha256, /^[0-9a-f]{64}$/);
  assert.ok(manifest.fileCount > 0);
});

test("assertSafeEndpoint enforces loopback-only and refuses port 8788 & *.gftd.*", () => {
  assert.doesNotThrow(() => assertSafeEndpoint("http://127.0.0.1:18926"));
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /RESERVED_PORT_8788/);
  assert.throws(() => assertSafeEndpoint("https://api.gftd.example"), /FORBIDDEN_HOST/);
  assert.throws(() => assertSafeEndpoint("https://external.example.com"), /NON_LOOPBACK/);
});

test("Two-phase VALIDATE_ONLY -> VALIDATE_AND_EXECUTE workflow across all 5 actions + client queries", async () => {
  const runtime = createYudaneOsdkRuntime();
  const now = "2026-12-12T00:00:00.000Z";
  const manifest = await verifyManifestIntegrity();

  const offerBase = {
    offerId: "presence-wfh-01",
    aggregateId: "class:presence-shift",
    name: "WFH-day cohort -> HVAC pre-conditioning",
    intentClass: "presence-shift",
    cohortSize: 40,
    capabilityRef: "cap:cohort-a:datom-transact@graph:yudane",
    capExpiryH: 24,
    reciprocal: true,
    rawFlexKwh: 2600,
    effectiveFlexKwh: 2600,
    verdict: "consented",
    route: "flex-offer",
    bestUse: computeBestUse("presence-shift"),
    sourcing: "representative",
    source: "seed:resources/yudane/kotoba/seed.edn",
    note: "consented aggregate offer",
    egressPermitted: false,
    recordedAt: now,
  };

  // Direct execute without prior VALIDATE_ONLY must fail closed
  const unvalidatedExec = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...offerBase, dryRunVerified: true, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(unvalidatedExec.executed, false);
  assert.equal(unvalidatedExec.validationResult, "INVALID");
  assert.match(unvalidatedExec.failureMessages.join(" "), /VALIDATION_REQUIRED_BEFORE_EXECUTE/);

  // Phase 1: VALIDATE_ONLY
  const val1 = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...offerBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(val1.validationResult, "VALID");
  assert.equal(val1.executed, false);
  assert.equal(runtime.hasValidationTicket(val1.validationDigest), true);

  // Phase 2: VALIDATE_AND_EXECUTE
  const exec1 = await runGovernedAction(
    runtime,
    "record-intention-offer",
    {
      ...offerBase,
      dryRunVerified: true,
      validationDigest: val1.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(exec1.validationResult, "VALID");
  assert.equal(exec1.executed, true);
  assert.equal(runtime.hasValidationTicket(val1.validationDigest), false);

  // Single-use ticket replay must fail closed
  const replay = await runGovernedAction(
    runtime,
    "record-intention-offer",
    {
      ...offerBase,
      dryRunVerified: true,
      validationDigest: val1.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(replay.executed, false);
  assert.equal(replay.validationResult, "INVALID");

  // Also record a refused (below k-anon) offer to confirm zero effective flex and claim refusal
  const refusedOfferBase = {
    offerId: "small-cohort-01",
    aggregateId: "class:presence-shift",
    name: "Tiny cohort (below k-anonymity)",
    intentClass: "presence-shift",
    cohortSize: 3,
    capabilityRef: "cap:cohort-e:datom-transact@graph:yudane",
    capExpiryH: 24,
    reciprocal: true,
    rawFlexKwh: 200,
    effectiveFlexKwh: 0,
    verdict: "refused-below-k-anon",
    route: "refused",
    bestUse: computeBestUse("presence-shift"),
    sourcing: "representative",
    source: "seed:resources/yudane/kotoba/seed.edn",
    note: "cohort 3 < k-anon 5",
    egressPermitted: false,
    recordedAt: now,
  };
  const refVal = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...refusedOfferBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(refVal.validationResult, "VALID");
  const refExec = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...refusedOfferBase, dryRunVerified: true, validationDigest: refVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(refExec.executed, true);

  // Compute intent class aggregate
  const aggBase = {
    aggregateId: "class:presence-shift",
    intentClass: "presence-shift",
    bestUse: "peak-shave",
    offerCount: 2,
    consentedCount: 1,
    refusedCount: 1,
    consentedFlexKwh: 2600,
    targetOfferCount: COVERAGE_TARGET_BY_INTENT_CLASS["presence-shift"],
    coverageGap: 0,
    egressPermitted: false,
    computedAt: now,
  };
  const aggVal = await runGovernedAction(
    runtime,
    "compute-intent-class-aggregate",
    { ...aggBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(aggVal.validationResult, "VALID");
  const aggExec = await runGovernedAction(
    runtime,
    "compute-intent-class-aggregate",
    { ...aggBase, dryRunVerified: true, validationDigest: aggVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(aggExec.executed, true);

  // G5: Append two chained EAVT ledger transactions
  const datoms1: EavtDatom[] = [
    [":db/add", "yudane-offer:presence-wfh-01", ":yudane.obs/verdict", ":consented"],
    [":db/add", "yudane-offer:presence-wfh-01", ":yudane/derived", true],
  ];
  const cid1 = computeTxCid(datoms1, "");
  const tx1Base = {
    txId: "tx-001",
    offerId: "presence-wfh-01",
    asOf: now,
    prevCid: "",
    txCid: cid1,
    datomCount: datoms1.length,
    datomsJson: JSON.stringify(datoms1),
    derivedFlag: true,
    sourcing: "representative",
    egressPermitted: false,
    appendedAt: now,
  };
  const tx1Val = await runGovernedAction(
    runtime,
    "append-intention-tx",
    { ...tx1Base, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(tx1Val.validationResult, "VALID");
  const tx1Exec = await runGovernedAction(
    runtime,
    "append-intention-tx",
    { ...tx1Base, dryRunVerified: true, validationDigest: tx1Val.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(tx1Exec.executed, true);
  assert.equal(runtime.getLedgerHeadCid(), cid1);

  const datoms2: EavtDatom[] = [
    [":db/add", "yudane-offer:small-cohort-01", ":yudane.obs/verdict", ":refused-below-k-anon"],
    [":db/add", "yudane-offer:small-cohort-01", ":yudane/derived", true],
  ];
  const cid2 = computeTxCid(datoms2, cid1);
  const tx2Base = {
    txId: "tx-002",
    offerId: "small-cohort-01",
    asOf: now,
    prevCid: cid1,
    txCid: cid2,
    datomCount: datoms2.length,
    datomsJson: JSON.stringify(datoms2),
    derivedFlag: true,
    sourcing: "representative",
    egressPermitted: false,
    appendedAt: now,
  };
  const tx2Val = await runGovernedAction(
    runtime,
    "append-intention-tx",
    { ...tx2Base, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(tx2Val.validationResult, "VALID");
  const tx2Exec = await runGovernedAction(
    runtime,
    "append-intention-tx",
    { ...tx2Base, dryRunVerified: true, validationDigest: tx2Val.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(tx2Exec.executed, true);
  assert.equal(runtime.getLedgerHeadCid(), cid2);

  // R1 seam: Prepare mio intention claim for CONSENTED offer
  const claimBase = {
    claimId: "yudane-presence-wfh-01",
    offerId: "presence-wfh-01",
    name: "consented aggregate flex: WFH-day cohort -> HVAC pre-conditioning",
    flowClass: "intention",
    sourceActor: "yudane",
    offerVerdict: "consented",
    cohortSize: 40,
    orderDeltaKwh: 2600,
    baselineMethod: "counterfactual: fixed-schedule operation ignoring consented aggregate intention",
    additionality: 0.7,
    measurementSource: "signed-meter",
    doubleCountKey: "yudane:presence-wfh-01",
    leakage: 0.1,
    egressPermitted: false,
    preparedAt: now,
  };
  const claimVal = await runGovernedAction(
    runtime,
    "prepare-mio-intention-claim",
    { ...claimBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(claimVal.validationResult, "VALID");
  const claimExec = await runGovernedAction(
    runtime,
    "prepare-mio-intention-claim",
    { ...claimBase, dryRunVerified: true, validationDigest: claimVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(claimExec.executed, true);

  // Record build verification
  const verBase = {
    verificationId: "verify-local-001",
    packageId: APP_PACKAGE_ID,
    version: YUDANE_VERSION,
    executionPlane: "local-node24",
    sdkSha256: manifest.sdkSha256,
    runtimePinSha256: PINNED_KOTOBA_RUNTIME_SHA256,
    consentCssSha256: PINNED_KOTOBA_CONSENT_CSS_SHA256,
    cljsTextPinSha256: PINNED_CLJS_TEXT_SHA256,
    cljkSuitesPassed: 5,
    zeroShellAndMjsVerified: true,
    egressPermitted: false,
    noServerKeyVerified: true,
    verifiedAt: now,
  };
  const verVal = await runGovernedAction(
    runtime,
    "record-yudane-verification",
    { ...verBase, dryRunVerified: false, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(verVal.validationResult, "VALID");
  const verExec = await runGovernedAction(
    runtime,
    "record-yudane-verification",
    { ...verBase, dryRunVerified: true, validationDigest: verVal.validationDigest, status: "verified" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(verExec.executed, true);

  // Query objects via @osdk/client
  const offersPage = await runtime.client($Objects.IntentionOffer).fetchPage({ $pageSize: 10 });
  assert.equal(offersPage.data.length, 2);

  const txsPage = await runtime.client($Objects.IntentionLedgerTx).fetchPage({ $pageSize: 10 });
  assert.equal(txsPage.data.length, 2);

  const claimsPage = await runtime.client($Objects.MioIntentionClaim).fetchPage({ $pageSize: 10 });
  assert.equal(claimsPage.data.length, 1);
  assert.equal(claimsPage.data[0].flowClass, "intention");
  assert.equal(claimsPage.data[0].orderDeltaKwh, 2600);
});

test("Charter gates G1-G7 fail closed on every consent, k-anon, reciprocity, degeneration, dispatch, and secret violation", async () => {
  const runtime = createYudaneOsdkRuntime();
  const now = "2026-12-12T00:00:00.000Z";
  const baseOffer = {
    offerId: "offer-test-01",
    aggregateId: "class:presence-shift",
    name: "Aggregate cohort offer",
    intentClass: "presence-shift",
    cohortSize: 40,
    capabilityRef: "cap:cohort-a:datom-transact@graph:yudane",
    capExpiryH: 24,
    reciprocal: true,
    rawFlexKwh: 1000,
    effectiveFlexKwh: 1000,
    verdict: "consented",
    route: "flex-offer",
    bestUse: "peak-shave",
    sourcing: "representative",
    source: "seed",
    note: "ok",
    egressPermitted: false,
    dryRunVerified: false,
    status: "validated",
    recordedAt: now,
  };

  // G1: consent-bound (missing capability or expired capability cannot claim consented)
  const g1NoCap = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, capabilityRef: "", verdict: "consented" },
    "VALIDATE_ONLY",
  );
  assert.equal(g1NoCap.validationResult, "INVALID");
  assert.match(g1NoCap.failureMessages.join(" "), /G1_CONSENT_BOUND_VIOLATION/);

  const g1Expired = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, capExpiryH: 0, verdict: "consented" },
    "VALIDATE_ONLY",
  );
  assert.equal(g1Expired.validationResult, "INVALID");
  assert.match(g1Expired.failureMessages.join(" "), /G1_CONSENT_BOUND_VIOLATION/);

  // G3: reciprocal-transparent (non-reciprocal cannot claim consented)
  const g3NonRecip = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, reciprocal: false, verdict: "consented" },
    "VALIDATE_ONLY",
  );
  assert.equal(g3NonRecip.validationResult, "INVALID");
  assert.match(g3NonRecip.failureMessages.join(" "), /G3_RECIPROCAL_TRANSPARENT_VIOLATION/);

  // G2: k-anonymity floor (cohortSize < 5 cannot claim consented)
  const g2SmallCohort = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, cohortSize: 3, verdict: "consented" },
    "VALIDATE_ONLY",
  );
  assert.equal(g2SmallCohort.validationResult, "INVALID");
  assert.match(g2SmallCohort.failureMessages.join(" "), /G2_K_ANON_FLOOR_VIOLATION/);

  // G2: degeneration series attributes are unrepresentable
  for (const forbidden of [
    ":yudane.person/intent-content",
    ":yudane.person/score",
    ":yudane/denunciation",
    ":yudane/surveil",
  ]) {
    const res = await runGovernedAction(
      runtime,
      "record-intention-offer",
      { ...baseOffer, note: `Forbidden ${forbidden}` },
      "VALIDATE_ONLY",
    );
    assert.equal(res.validationResult, "INVALID");
    assert.match(res.failureMessages.join(" "), /G2_CONTENT_FREE_DEGENERATION_VIOLATION/);
  }

  // G4: translation-only (:yudane/dispatch and :yudane/trade are unrepresentable)
  for (const forbidden of [":yudane/dispatch", ":yudane/trade"]) {
    const res = await runGovernedAction(
      runtime,
      "record-intention-offer",
      { ...baseOffer, note: `Forbidden ${forbidden}` },
      "VALIDATE_ONLY",
    );
    assert.equal(res.validationResult, "INVALID");
    assert.match(res.failureMessages.join(" "), /G4_TRANSLATION_ONLY_VIOLATION/);
  }

  // G5: kotoba-eavt-native (tampered txCid & broken prevCid)
  const validDatoms: EavtDatom[] = [
    [":db/add", "yudane-offer:offer-test-01", ":yudane/derived", true],
  ];
  const badCidRes = await runGovernedAction(
    runtime,
    "append-intention-tx",
    {
      txId: "tx-bad-cid",
      offerId: "offer-test-01",
      asOf: now,
      prevCid: "",
      txCid: `b${"0".repeat(64)}`,
      datomCount: 1,
      datomsJson: JSON.stringify(validDatoms),
      derivedFlag: true,
      sourcing: "representative",
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      appendedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(badCidRes.validationResult, "INVALID");
  assert.match(badCidRes.failureMessages.join(" "), /G5_KOTOBA_EAVT_CHAIN_VIOLATION/);

  // G1/G2 claim seam: refused offer or below k-anon cohort cannot emit a mio claim
  const refusedClaimRes = await runGovernedAction(
    runtime,
    "prepare-mio-intention-claim",
    {
      claimId: "yudane-refused-claim",
      offerId: "small-cohort-01",
      name: "Illegal claim from refused offer",
      flowClass: "intention",
      sourceActor: "yudane",
      offerVerdict: "refused-below-k-anon",
      cohortSize: 3,
      orderDeltaKwh: 200,
      baselineMethod: "counterfactual",
      additionality: 0.7,
      measurementSource: "signed-meter",
      doubleCountKey: "yudane:small-cohort-01",
      leakage: 0.1,
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      preparedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(refusedClaimRes.validationResult, "INVALID");
  assert.match(refusedClaimRes.failureMessages.join(" "), /G1_CONSENT_BOUND_CLAIM_VIOLATION/);
  assert.match(refusedClaimRes.failureMessages.join(" "), /G2_K_ANON_FLOOR_VIOLATION/);

  // G7 + ADR-2608130100 + ADR-0093: egressPermitted: true & raw secrets rejected
  const g7Egress = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, egressPermitted: true },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Egress.validationResult, "INVALID");
  assert.match(g7Egress.failureMessages.join(" "), /G7_NO_SERVER_KEY_EGRESS_VIOLATION/);

  const g7Secret = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, source: "server_key=yudane-forbidden-demo" },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Secret.validationResult, "INVALID");
  assert.match(g7Secret.failureMessages.join(" "), /G7_NO_SERVER_KEY_SECRET_VIOLATION/);

  const pemMarker = ["-----BEGIN", "PRIVATE", "KEY-----"].join(" ");
  const g7Pem = await runGovernedAction(
    runtime,
    "record-intention-offer",
    { ...baseOffer, source: pemMarker },
    "VALIDATE_ONLY",
  );
  assert.equal(g7Pem.validationResult, "INVALID");
  assert.match(g7Pem.failureMessages.join(" "), /G7_NO_SERVER_KEY_SECRET_VIOLATION/);
});

test("OSDK CLI status and validate succeed with zero .sh/.mjs/package-lock.json hygiene", async () => {
  const status = await runOsdkCli(["status"]);
  assert.equal(status.ok, true);

  const validate = await runOsdkCli(["validate"]);
  assert.equal(validate.ok, true);
  assert.match(String(validate.sdkSha256), /^[0-9a-f]{64}$/);
  assert.match(String(validate.ledgerHeadCid), /^b[0-9a-f]{64}$/);

  assert.equal(computeRoute("consented"), "flex-offer");
  assert.equal(computeRoute("refused-expired"), "refused");
  const d1 = computeActionDigest("record-intention-offer", { a: 1, b: 2 });
  const d2 = computeActionDigest("record-intention-offer", { b: 2, a: 1 });
  assert.equal(d1, d2);
});
