import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import {
  CLJK_TEST_SUITES,
  planCljkTests,
  runCljkTests,
} from "../scripts/run-tests.mts";
import {
  ANDROID_APK_SPEC,
  computeSha256File,
  planAndroidApkBuild,
  runAndroidApkBuild,
} from "../app/scripts/android-apk.mts";

const repoRoot = resolve(import.meta.dirname, "..");

test("scripts/run-tests.mts plans all 5 canonical .cljk suites in dry-run and plan-only modes", () => {
  const plan = planCljkTests({ dryRun: true, repoRoot });
  assert.equal(plan.mode, "dry-run");
  assert.equal(plan.suiteCount, 5);
  assert.equal(plan.classpath, "src:test");
  assert.deepEqual(
    plan.suites.map((s) => s.suite),
    [...CLJK_TEST_SUITES],
  );
  for (const s of plan.suites) {
    assert.equal(s.command, "kbb");
    assert.deepEqual(s.args, ["--classpath", "src:test", s.suite]);
  }

  const report = runCljkTests({ planOnly: true, repoRoot });
  assert.equal(report.ok, true);
  assert.equal(report.mode, "plan-only");
  assert.equal(report.results.length, 5);
  assert.ok(report.results.every((r) => r.status === "planned"));
});

test("scripts/run-tests.mts CLI supports --dry-run --json, --plan-only --json, and --runner bb-staged", () => {
  for (const flag of ["--dry-run", "--plan-only"]) {
    const res = spawnSync(
      process.execPath,
      [join(repoRoot, "scripts/run-tests.mts"), flag, "--json"],
      { cwd: repoRoot, encoding: "utf8" },
    );
    assert.equal(res.status, 0, res.stderr);
    const parsed = JSON.parse(res.stdout) as {
      ok: boolean;
      mode: string;
      runner: string;
      suiteCount: number;
      suites: Array<{ suite: string }>;
    };
    assert.equal(parsed.ok, true);
    assert.equal(parsed.mode, flag.slice(2));
    assert.equal(parsed.runner, "kbb");
    assert.equal(parsed.suiteCount, 5);
    assert.deepEqual(
      parsed.suites.map((s) => s.suite),
      [...CLJK_TEST_SUITES],
    );
  }

  const staged = planCljkTests({ dryRun: true, runner: "bb-staged", repoRoot });
  assert.equal(staged.runner, "bb-staged");
  assert.equal(staged.kbbBin, "bb");
  assert.equal(staged.suiteCount, 5);
  assert.ok(staged.suites.every((s) => s.command === "bb" && s.args[2].endsWith(".cljc")));
});

test("app/scripts/android-apk.mts discovers latest NDK and emits deterministic pnpm + tauri plan", async () => {
  const tempRoot = await mkdtemp(join(tmpdir(), "yudane-android-test-"));
  try {
    const fakeSdk = join(tempRoot, "sdk");
    await mkdir(join(fakeSdk, "ndk/26.3.11579264"), { recursive: true });
    await mkdir(join(fakeSdk, "ndk/27.2.12479018"), { recursive: true });

    const plan = planAndroidApkBuild({
      appRoot: join(repoRoot, "app"),
      dryRun: true,
      env: {
        HOME: tempRoot,
        ANDROID_HOME: fakeSdk,
      },
    });
    assert.equal(plan.mode, "dry-run");
    assert.equal(plan.packageId, ANDROID_APK_SPEC.packageId);
    assert.equal(plan.target, "aarch64");
    assert.equal(plan.androidHome, fakeSdk);
    assert.equal(plan.ndkHome, join(fakeSdk, "ndk/27.2.12479018"));
    assert.equal(plan.ndkSource, "discovered");
    assert.ok(plan.steps.some((s) => s === "pnpm run build"));
    assert.ok(plan.steps.some((s) => s.includes("android build --debug --apk --target aarch64 --ci")));
    assert.ok(!plan.steps.some((s) => /\bnpm\s/.test(s)));

    const explicitPlan = planAndroidApkBuild({
      appRoot: join(repoRoot, "app"),
      planOnly: true,
      env: {
        HOME: tempRoot,
        ANDROID_HOME: fakeSdk,
        NDK_HOME: join(fakeSdk, "ndk/26.3.11579264"),
      },
    });
    assert.equal(explicitPlan.mode, "plan-only");
    assert.equal(explicitPlan.ndkHome, join(fakeSdk, "ndk/26.3.11579264"));
    assert.equal(explicitPlan.ndkSource, "env");

    const sampleFile = join(tempRoot, "sample.apk");
    await writeFile(sampleFile, "yudane-test-apk-bytes", "utf8");
    const digest = await computeSha256File(sampleFile);
    assert.match(digest, /^[0-9a-f]{64}$/);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

test("app/scripts/android-apk.mts CLI supports --dry-run --json and --plan-only --json without SDK", async () => {
  const dryRes = await runAndroidApkBuild({
    appRoot: join(repoRoot, "app"),
    dryRun: true,
    env: { HOME: "/nonexistent-home-for-yudane-dry-run" },
  });
  assert.equal(dryRes.ok, true);
  assert.equal(dryRes.apkSha256, null);
  assert.equal(dryRes.ndkSource, "unresolved");

  for (const flag of ["--dry-run", "--plan-only"]) {
    const res = spawnSync(
      process.execPath,
      [join(repoRoot, "app/scripts/android-apk.mts"), flag, "--json"],
      {
        cwd: join(repoRoot, "app"),
        env: { PATH: process.env.PATH ?? "", HOME: "/nonexistent-home-for-yudane-dry-run" },
        encoding: "utf8",
      },
    );
    assert.equal(res.status, 0, res.stderr);
    const parsed = JSON.parse(res.stdout) as {
      ok: boolean;
      mode: string;
      packageId: string;
      target: string;
      steps: string[];
    };
    assert.equal(parsed.ok, true);
    assert.equal(parsed.mode, flag.slice(2));
    assert.equal(parsed.packageId, "network.itonami.yudane");
    assert.equal(parsed.target, "aarch64");
    assert.ok(parsed.steps.length >= 4);
  }
});
