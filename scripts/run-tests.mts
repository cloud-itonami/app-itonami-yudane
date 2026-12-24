import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const CLJK_TEST_SUITES = [
  "test/yudane/methods/test_yudane_edn.cljk",
  "test/yudane/methods/test_analyze.cljk",
  "test/yudane/methods/test_kotoba.cljk",
  "test/yudane/methods/test_autorun.cljk",
  "test/yudane/methods/test_claim.cljk",
  "test/yudane/methods/test_revocation.cljc",
] as const;

export type CljkTestSuite = (typeof CLJK_TEST_SUITES)[number];
export type TestRunnerMode = "kbb" | "bb-staged";

export interface RunTestsOptions {
  repoRoot?: string;
  runner?: TestRunnerMode;
  kbbBin?: string;
  bbBin?: string;
  classpath?: string;
  dryRun?: boolean;
  planOnly?: boolean;
  json?: boolean;
  suites?: readonly string[];
}

export interface SuitePlan {
  suite: string;
  command: string;
  args: string[];
}

export interface SuiteResult extends SuitePlan {
  status: "planned" | "passed" | "failed";
  exitCode: number | null;
  stdout?: string;
  stderr?: string;
  error?: string;
}

export interface RunTestsPlan {
  mode: "dry-run" | "plan-only" | "execute";
  runner: TestRunnerMode;
  repoRoot: string;
  kbbBin: string;
  classpath: string;
  suiteCount: number;
  suites: SuitePlan[];
}

export interface RunTestsReport extends RunTestsPlan {
  ok: boolean;
  passed: number;
  failed: number;
  results: SuiteResult[];
}

const defaultRepoRoot = resolve(import.meta.dirname, "..");

export function parseRunTestsArgs(argv: readonly string[]): {
  dryRun: boolean;
  planOnly: boolean;
  json: boolean;
  runner: TestRunnerMode;
  suites: string[];
} {
  let dryRun = false;
  let planOnly = false;
  let json = false;
  let runner: TestRunnerMode = "kbb";
  const suites: string[] = [];

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--dry-run") {
      dryRun = true;
    } else if (token === "--plan-only") {
      planOnly = true;
    } else if (token === "--json") {
      json = true;
    } else if (token === "--runner" && argv[i + 1]) {
      const value = argv[i + 1];
      if (value !== "kbb" && value !== "bb-staged") {
        throw new Error(`Invalid --runner "${value}". Expected "kbb" or "bb-staged".`);
      }
      runner = value;
      i += 1;
    } else if (token.startsWith("--runner=")) {
      const value = token.slice("--runner=".length);
      if (value !== "kbb" && value !== "bb-staged") {
        throw new Error(`Invalid --runner "${value}". Expected "kbb" or "bb-staged".`);
      }
      runner = value;
    } else if (!token.startsWith("-")) {
      suites.push(token);
    }
  }

  return { dryRun, planOnly, json, runner, suites };
}

export function planCljkTests(options: RunTestsOptions = {}): RunTestsPlan {
  const repoRoot = resolve(options.repoRoot ?? defaultRepoRoot);
  const runner: TestRunnerMode = options.runner ?? "kbb";
  const kbbBin = options.kbbBin ?? "kbb";
  const bbBin = options.bbBin ?? "bb";
  const classpath = options.classpath ?? "src:test";
  const suiteList =
    options.suites && options.suites.length > 0 ? [...options.suites] : [...CLJK_TEST_SUITES];
  const mode: RunTestsPlan["mode"] = options.planOnly
    ? "plan-only"
    : options.dryRun
      ? "dry-run"
      : "execute";

  const suites: SuitePlan[] = suiteList.map((suite) =>
    runner === "bb-staged"
      ? {
          suite,
          command: bbBin,
          args: [
            "--classpath",
            "<staged>/src:<staged>/test:app/vendor/cljs:<staged>/shim",
            suite.replace(/\.cljk$/, ".cljc"),
          ],
        }
      : {
          suite,
          command: kbbBin,
          args: ["--classpath", classpath, suite],
        },
  );

  return {
    mode,
    runner,
    repoRoot,
    kbbBin: runner === "bb-staged" ? bbBin : kbbBin,
    classpath,
    suiteCount: suites.length,
    suites,
  };
}

function stageCljkAsCljc(repoRoot: string): string {
  const stageRoot = mkdtempSync(join(tmpdir(), "yudane-cljk-stage-"));
  const copyDir = (relDir: string) => {
    const absDir = join(repoRoot, relDir);
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (/\.clj[ck]$/.test(entry.name)) {
          const rel = relative(repoRoot, full).replace(/\.cljk$/, ".cljc");
          const dest = join(stageRoot, rel);
          mkdirSync(dirname(dest), { recursive: true });
          copyFileSync(full, dest);
        }
      }
    };
    walk(absDir);
  };
  copyDir("src");
  copyDir("test");

  const shimDir = join(stageRoot, "shim/kotoba/lang");
  mkdirSync(shimDir, { recursive: true });
  writeFileSync(
    join(shimDir, "edn.cljc"),
    `(ns kotoba.lang.edn
  (:refer-clojure :exclude [read-string])
  (:require [clojure.edn :as edn]))

(defn read-string
  ([s] (edn/read-string s))
  ([opts s] (edn/read-string opts s)))
`,
    "utf8",
  );
  return stageRoot;
}

export function runCljkTests(options: RunTestsOptions = {}): RunTestsReport {
  const plan = planCljkTests(options);

  if (plan.mode !== "execute") {
    return {
      ...plan,
      ok: true,
      passed: 0,
      failed: 0,
      results: plan.suites.map((item) => ({
        ...item,
        status: "planned",
        exitCode: 0,
      })),
    };
  }

  let stageRoot: string | null = null;
  try {
    if (plan.runner === "bb-staged") {
      stageRoot = stageCljkAsCljc(plan.repoRoot);
    }

    const results: SuiteResult[] = [];
    let passed = 0;
    let failed = 0;

    for (const item of plan.suites) {
      if (!options.json) {
        console.log(`== ${item.suite} ==`);
      }

      const execCommand = item.command;
      const execArgs =
        plan.runner === "bb-staged" && stageRoot
          ? [
              "--classpath",
              [
                join(stageRoot, "src"),
                join(stageRoot, "test"),
                join(plan.repoRoot, "app/vendor/cljs"),
                join(stageRoot, "shim"),
              ].join(":"),
              join(stageRoot, item.suite.replace(/\.cljk$/, ".cljc")),
            ]
          : item.args;

      const res = spawnSync(execCommand, execArgs, {
        cwd: plan.repoRoot,
        encoding: "utf8",
        stdio: options.json ? "pipe" : "inherit",
      });

      const ok = !res.error && res.status === 0;
      if (ok) {
        passed += 1;
      } else {
        failed += 1;
        if (!options.json) {
          console.error(`FAILED: ${item.suite}`);
        }
      }

      results.push({
        suite: item.suite,
        command: execCommand,
        args: execArgs,
        status: ok ? "passed" : "failed",
        exitCode: res.status,
        stdout: options.json ? res.stdout ?? "" : undefined,
        stderr: options.json ? res.stderr ?? "" : undefined,
        error: res.error ? res.error.message : undefined,
      });
    }

    return {
      ...plan,
      ok: failed === 0,
      passed,
      failed,
      results,
    };
  } finally {
    if (stageRoot) {
      rmSync(stageRoot, { recursive: true, force: true });
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const parsed = parseRunTestsArgs(process.argv.slice(2));
  const report = runCljkTests({
    runner: parsed.runner,
    dryRun: parsed.dryRun,
    planOnly: parsed.planOnly,
    json: parsed.json,
    suites: parsed.suites.length > 0 ? parsed.suites : undefined,
  });

  if (parsed.json) {
    console.log(JSON.stringify(report, null, 2));
  } else if (report.mode !== "execute") {
    console.log(
      `[yudane:${report.mode}] runner=${report.runner} ${report.suiteCount} suites planned (classpath=${report.classpath})`,
    );
    for (const s of report.suites) {
      console.log(`  ${s.command} ${s.args.join(" ")}`);
    }
  } else {
    console.log(`[yudane] runner=${report.runner} ${report.passed}/${report.suiteCount} suites passed`);
  }

  process.exit(report.ok ? 0 : 1);
}
