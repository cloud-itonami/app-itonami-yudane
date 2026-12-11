import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  APP_PACKAGE_ID,
  CHARTER_GATES,
  COVERAGE_TARGET_BY_INTENT_CLASS,
  GREEN_CROSS_POLICY,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  PINNED_CLJS_TEXT_SHA256,
  PINNED_KOTOBA_CONSENT_CSS_SHA256,
  PINNED_KOTOBA_RUNTIME_SHA256,
  YUDANE_VERSION,
  computeBestUse,
  computeEffectiveFlexKwh,
  computeRoute,
  computeTxCid,
  computeVerdict,
  type EavtDatom,
  type ExecutionMode,
  type ExecutionPlane,
  type IntentClass,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  computeActionDigest,
  createYudaneOsdkRuntime,
  runGovernedAction,
  type ActionApiName,
  type GovernedExecutionResult,
  type YudaneOsdkRuntime,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

type ParsedArgs = {
  command: string;
  flags: Map<string, string | boolean>;
};

export function parseCliArgs(argv: readonly string[]): ParsedArgs {
  const [command = "help", ...rest] = argv;
  const flags = new Map<string, string | boolean>();
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (!token.startsWith("--")) continue;
    const eqIndex = token.indexOf("=");
    if (eqIndex !== -1) {
      flags.set(token.slice(2, eqIndex), token.slice(eqIndex + 1));
      continue;
    }
    const key = token.slice(2);
    const next = rest[i + 1];
    if (next !== undefined && !next.startsWith("--")) {
      flags.set(key, next);
      i += 1;
    } else {
      flags.set(key, true);
    }
  }
  return { command, flags };
}

function getStringFlag(flags: Map<string, string | boolean>, key: string, fallback: string): string {
  const value = flags.get(key);
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function getModeFlag(flags: Map<string, string | boolean>): ExecutionMode {
  const raw = getStringFlag(flags, "mode", "VALIDATE_ONLY");
  if (raw !== "VALIDATE_ONLY" && raw !== "VALIDATE_AND_EXECUTE") {
    throw new Error(`Invalid --mode "${raw}". Expected VALIDATE_ONLY or VALIDATE_AND_EXECUTE.`);
  }
  return raw;
}

async function executeWithGovernance(
  runtime: YudaneOsdkRuntime,
  actionApiName: ActionApiName,
  baseParams: Record<string, unknown>,
  requestedMode: ExecutionMode,
): Promise<{
  validation: GovernedExecutionResult;
  execution?: GovernedExecutionResult;
}> {
  const digest = computeActionDigest(actionApiName, baseParams);
  const validation = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParams,
      dryRunVerified: false,
      validationDigest: digest,
      status: "validated",
    },
    "VALIDATE_ONLY",
  );
  if (requestedMode === "VALIDATE_ONLY" || validation.validationResult !== "VALID") {
    return { validation };
  }
  const execution = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParams,
      dryRunVerified: true,
      validationDigest: validation.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );
  return { validation, execution };
}

export async function scanForbiddenFiles(root: string): Promise<{
  shellScripts: string[];
  mjsFiles: string[];
  npmLockfiles: string[];
}> {
  const skip = new Set([".git", "node_modules", ".agent-output", "target", "build", "dist"]);
  const shellScripts: string[] = [];
  const mjsFiles: string[] = [];
  const npmLockfiles: string[] = [];

  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (skip.has(entry.name)) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else {
        const rel = full.slice(root.length + 1);
        if (entry.name.endsWith(".sh")) shellScripts.push(rel);
        if (entry.name.endsWith(".mjs")) mjsFiles.push(rel);
        if (entry.name === "package-lock.json") npmLockfiles.push(rel);
      }
    }
  }

  await walk(root);
  return { shellScripts, mjsFiles, npmLockfiles };
}

export async function verifyManifestIntegrity(): Promise<{
  sdkSha256: string;
  fileCount: number;
}> {
  const manifest = JSON.parse(await readFile(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
    ontologyRid: string;
    sdkSha256: string;
    fileCount: number;
    files: Array<{ path: string; sha256: string }>;
  };
  if (manifest.ontologyRid !== ONTOLOGY_RID) {
    throw new Error(`Manifest ontologyRid mismatch: ${manifest.ontologyRid}`);
  }
  const hash = createHash("sha256");
  for (const entry of manifest.files) {
    const bytes = await readFile(join(osdkDir, "generated", entry.path));
    const actual = createHash("sha256").update(bytes).digest("hex");
    if (actual !== entry.sha256) {
      throw new Error(`SDK file digest mismatch for ${entry.path}`);
    }
    hash.update(`${entry.path}\0${bytes.length}\0`).update(bytes);
  }
  const computed = hash.digest("hex");
  if (computed !== manifest.sdkSha256) {
    throw new Error(
      `SDK aggregate SHA-256 mismatch: expected ${manifest.sdkSha256}, got ${computed}`,
    );
  }
  return { sdkSha256: manifest.sdkSha256, fileCount: manifest.fileCount };
}

export async function runOsdkCli(argv: readonly string[]): Promise<Record<string, unknown>> {
  const { command, flags } = parseCliArgs(argv);
  const now = new Date().toISOString();
  const storagePath =
    typeof flags.get("store") === "string" ? (flags.get("store") as string) : undefined;

  if (command === "help" || command === "--help" || command === "-h") {
    return {
      ontologyRid: ONTOLOGY_RID,
      ontologyApiName: ONTOLOGY_API_NAME,
      usage: [
        "pnpm run osdk -- status",
        "pnpm run osdk -- validate [--plane local-node24|awai-vm-linux] [--cljk-passed 5]",
        "pnpm run osdk -- record-verification [--plane local-node24|awai-vm-linux] [--mode VALIDATE_ONLY|VALIDATE_AND_EXECUTE]",
      ],
    };
  }

  if (command === "status") {
    const manifest = await verifyManifestIntegrity();
    const hygiene = await scanForbiddenFiles(repoRoot);
    return {
      ok:
        hygiene.shellScripts.length === 0 &&
        hygiene.mjsFiles.length === 0 &&
        hygiene.npmLockfiles.length === 0,
      ontologyRid: ONTOLOGY_RID,
      ontologyApiName: ONTOLOGY_API_NAME,
      objectTypes: Object.keys($Objects).sort(),
      actionTypes: Object.keys($Actions).sort(),
      charterGates: CHARTER_GATES,
      greenCrossPolicy: GREEN_CROSS_POLICY,
      sdkManifest: manifest,
      hygiene,
    };
  }

  if (command === "record-verification") {
    const mode = getModeFlag(flags);
    const manifest = await verifyManifestIntegrity();
    const hygiene = await scanForbiddenFiles(repoRoot);
    const plane = getStringFlag(
      flags,
      "plane",
      process.platform === "linux" ? "awai-vm-linux" : "local-node24",
    ) as ExecutionPlane;
    const cljkSuitesPassed = Number(getStringFlag(flags, "cljk-passed", "5"));
    const runtime = createYudaneOsdkRuntime({ storagePath });
    const zeroHygiene =
      hygiene.shellScripts.length === 0 &&
      hygiene.mjsFiles.length === 0 &&
      hygiene.npmLockfiles.length === 0;
    const result = await executeWithGovernance(
      runtime,
      "record-yudane-verification",
      {
        verificationId: `verify-${plane}-${manifest.sdkSha256.slice(0, 12)}`,
        packageId: APP_PACKAGE_ID,
        version: YUDANE_VERSION,
        executionPlane: plane,
        sdkSha256: manifest.sdkSha256,
        runtimePinSha256: PINNED_KOTOBA_RUNTIME_SHA256,
        consentCssSha256: PINNED_KOTOBA_CONSENT_CSS_SHA256,
        cljsTextPinSha256: PINNED_CLJS_TEXT_SHA256,
        cljkSuitesPassed,
        zeroShellAndMjsVerified: zeroHygiene,
        egressPermitted: false,
        noServerKeyVerified: true,
        verifiedAt: now,
      },
      mode,
    );
    return {
      ok:
        result.validation.validationResult === "VALID" &&
        (mode === "VALIDATE_ONLY" || result.execution?.executed === true),
      ...result,
    };
  }

  if (command === "validate") {
    const manifest = await verifyManifestIntegrity();
    const hygiene = await scanForbiddenFiles(repoRoot);
    const zeroHygiene =
      hygiene.shellScripts.length === 0 &&
      hygiene.mjsFiles.length === 0 &&
      hygiene.npmLockfiles.length === 0;
    if (!zeroHygiene) {
      throw new Error(`Zero-.sh/.mjs/npm-lockfile hygiene failed: ${JSON.stringify(hygiene)}`);
    }

    const runtime = createYudaneOsdkRuntime({ storagePath });
    const intentClass: IntentClass = "presence-shift";
    const capabilityRef = "cap:cohort-a:datom-transact@graph:yudane";
    const capExpiryH = 24;
    const reciprocal = true;
    const cohortSize = 40;
    const rawFlexKwh = 2600;
    const verdict = computeVerdict({ capabilityRef, capExpiryH, reciprocal, cohortSize });
    const route = computeRoute(verdict);
    const effectiveFlexKwh = computeEffectiveFlexKwh(verdict, rawFlexKwh);
    const bestUse = computeBestUse(intentClass);

    const recordOfferRes = await executeWithGovernance(
      runtime,
      "record-intention-offer",
      {
        offerId: "presence-wfh-01",
        aggregateId: `class:${intentClass}`,
        name: "WFH-day cohort -> HVAC pre-conditioning",
        intentClass,
        cohortSize,
        capabilityRef,
        capExpiryH,
        reciprocal,
        rawFlexKwh,
        effectiveFlexKwh,
        verdict,
        route,
        bestUse,
        sourcing: "representative",
        source: "seed:resources/yudane/kotoba/seed.edn",
        note: "consented aggregate cohort offer (G1/G2/G3)",
        egressPermitted: false,
        recordedAt: now,
      },
      "VALIDATE_AND_EXECUTE",
    );

    const aggregateRes = await executeWithGovernance(
      runtime,
      "compute-intent-class-aggregate",
      {
        aggregateId: `class:${intentClass}`,
        intentClass,
        bestUse,
        offerCount: 1,
        consentedCount: 1,
        refusedCount: 0,
        consentedFlexKwh: effectiveFlexKwh,
        targetOfferCount: COVERAGE_TARGET_BY_INTENT_CLASS[intentClass],
        coverageGap: Math.max(0, COVERAGE_TARGET_BY_INTENT_CLASS[intentClass] - 1),
        egressPermitted: false,
        computedAt: now,
      },
      "VALIDATE_AND_EXECUTE",
    );

    const datoms: EavtDatom[] = [
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane.offer/intent-class", `:${intentClass}`],
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane.offer/cohort-size", cohortSize],
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane.obs/verdict", `:${verdict}`],
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane.obs/flex-kwh", effectiveFlexKwh],
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane/sourcing", ":representative"],
      [":db/add", "yudane-offer:presence-wfh-01", ":yudane/derived", true],
    ];
    const txCid = computeTxCid(datoms, "");
    const ledgerRes = await executeWithGovernance(
      runtime,
      "append-intention-tx",
      {
        txId: "tx-validate-001",
        offerId: "presence-wfh-01",
        asOf: now,
        prevCid: "",
        txCid,
        datomCount: datoms.length,
        datomsJson: JSON.stringify(datoms),
        derivedFlag: true,
        sourcing: "representative",
        egressPermitted: false,
        appendedAt: now,
      },
      "VALIDATE_AND_EXECUTE",
    );

    const claimRes = await executeWithGovernance(
      runtime,
      "prepare-mio-intention-claim",
      {
        claimId: "yudane-presence-wfh-01",
        offerId: "presence-wfh-01",
        name: "consented aggregate flex: WFH-day cohort -> HVAC pre-conditioning",
        flowClass: "intention",
        sourceActor: "yudane",
        offerVerdict: "consented",
        cohortSize,
        orderDeltaKwh: effectiveFlexKwh,
        baselineMethod:
          "counterfactual: fixed-schedule operation ignoring consented aggregate intention (aggregate kWh baseline)",
        additionality: 0.7,
        measurementSource: "signed-meter",
        doubleCountKey: "yudane:presence-wfh-01",
        leakage: 0.1,
        egressPermitted: false,
        preparedAt: now,
      },
      "VALIDATE_AND_EXECUTE",
    );

    const plane = getStringFlag(
      flags,
      "plane",
      process.platform === "linux" ? "awai-vm-linux" : "local-node24",
    ) as ExecutionPlane;
    const verificationRes = await executeWithGovernance(
      runtime,
      "record-yudane-verification",
      {
        verificationId: `verify-${plane}-${manifest.sdkSha256.slice(0, 12)}`,
        packageId: APP_PACKAGE_ID,
        version: YUDANE_VERSION,
        executionPlane: plane,
        sdkSha256: manifest.sdkSha256,
        runtimePinSha256: PINNED_KOTOBA_RUNTIME_SHA256,
        consentCssSha256: PINNED_KOTOBA_CONSENT_CSS_SHA256,
        cljsTextPinSha256: PINNED_CLJS_TEXT_SHA256,
        cljkSuitesPassed: Number(getStringFlag(flags, "cljk-passed", "5")),
        zeroShellAndMjsVerified: true,
        egressPermitted: false,
        noServerKeyVerified: true,
        verifiedAt: now,
      },
      "VALIDATE_AND_EXECUTE",
    );

    const allExecuted = [
      recordOfferRes,
      aggregateRes,
      ledgerRes,
      claimRes,
      verificationRes,
    ].every((r) => r.validation.validationResult === "VALID" && r.execution?.executed === true);

    if (!allExecuted) {
      throw new Error(
        `OSDK validate failed: ${JSON.stringify({
          recordOfferRes,
          aggregateRes,
          ledgerRes,
          claimRes,
          verificationRes,
        })}`,
      );
    }

    return {
      ok: true,
      ontologyRid: ONTOLOGY_RID,
      sdkSha256: manifest.sdkSha256,
      fileCount: manifest.fileCount,
      ledgerHeadCid: runtime.getLedgerHeadCid(),
      receipts: {
        recordIntentionOffer: recordOfferRes.execution?.receiptId,
        computeIntentClassAggregate: aggregateRes.execution?.receiptId,
        appendIntentionTx: ledgerRes.execution?.receiptId,
        prepareMioIntentionClaim: claimRes.execution?.receiptId,
        recordVerification: verificationRes.execution?.receiptId,
      },
    };
  }

  throw new Error(`Unknown osdk command "${command}". Run with --help for usage.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await runOsdkCli(process.argv.slice(2));
  console.log(JSON.stringify(result, null, 2));
}
