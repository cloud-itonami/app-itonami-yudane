// Build the debug Android APK (aarch64) for the Itonami Store id network.itonami.yudane (AWAI-3502).
// Requires: Android SDK + NDK 27, JDK 21, Rust target aarch64-linux-android.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { accessSync, constants, existsSync, readdirSync, statSync } from "node:fs";
import { readFile, rm } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ANDROID_APK_SPEC = {
  packageId: "network.itonami.yudane",
  target: "aarch64",
  profile: "debug",
  apkRelativePath: "src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk",
  cleanDirs: [
    "src-tauri/gen/android/app/build/outputs/apk",
    "src-tauri/gen/android/app/build/intermediates/apk",
  ],
} as const;

export interface AndroidApkOptions {
  appRoot?: string;
  env?: NodeJS.ProcessEnv;
  dryRun?: boolean;
  planOnly?: boolean;
  json?: boolean;
}

export interface AndroidApkPlan {
  mode: "dry-run" | "plan-only" | "execute";
  packageId: string;
  target: string;
  appRoot: string;
  androidHome: string;
  ndkHome: string | null;
  ndkSource: "env" | "discovered" | "unresolved";
  tauriBin: string;
  tauriInstalled: boolean;
  cleanDirs: string[];
  apkPath: string;
  steps: string[];
}

export interface AndroidApkResult extends AndroidApkPlan {
  ok: boolean;
  apkSha256: string | null;
}

const defaultAppRoot = resolve(import.meta.dirname, "..");

export function parseAndroidApkArgs(argv: readonly string[]): {
  dryRun: boolean;
  planOnly: boolean;
  json: boolean;
} {
  let dryRun = false;
  let planOnly = false;
  let json = false;
  for (const token of argv) {
    if (token === "--dry-run") dryRun = true;
    else if (token === "--plan-only") planOnly = true;
    else if (token === "--json") json = true;
  }
  return { dryRun, planOnly, json };
}

function isExecutable(filePath: string): boolean {
  try {
    accessSync(filePath, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

export function discoverLatestNdk(androidHome: string): string | null {
  const ndkRoot = join(androidHome, "ndk");
  if (!existsSync(ndkRoot)) return null;
  const entries = readdirSync(ndkRoot)
    .map((name) => join(ndkRoot, name))
    .filter((fullPath) => {
      try {
        return statSync(fullPath).isDirectory();
      } catch {
        return false;
      }
    })
    .sort();
  return entries.length > 0 ? entries[entries.length - 1] : null;
}

export async function computeSha256File(filePath: string): Promise<string> {
  const bytes = await readFile(filePath);
  return createHash("sha256").update(bytes).digest("hex");
}

export function planAndroidApkBuild(options: AndroidApkOptions = {}): AndroidApkPlan {
  const appRoot = resolve(options.appRoot ?? defaultAppRoot);
  const env = options.env ?? process.env;
  const home = env.HOME || homedir();
  const androidHome =
    env.ANDROID_HOME && env.ANDROID_HOME.length > 0
      ? env.ANDROID_HOME
      : join(home, "Library/Android/sdk");

  let ndkHome: string | null = null;
  let ndkSource: AndroidApkPlan["ndkSource"] = "unresolved";
  if (env.NDK_HOME && env.NDK_HOME.length > 0) {
    ndkHome = env.NDK_HOME;
    ndkSource = "env";
  } else {
    const discovered = discoverLatestNdk(androidHome);
    if (discovered) {
      ndkHome = discovered;
      ndkSource = "discovered";
    }
  }

  const tauriBin = join(appRoot, "node_modules/.bin/tauri");
  const tauriInstalled = isExecutable(tauriBin);
  const cleanDirs = ANDROID_APK_SPEC.cleanDirs.map((rel) => join(appRoot, rel));
  const apkPath = join(appRoot, ANDROID_APK_SPEC.apkRelativePath);
  const mode: AndroidApkPlan["mode"] = options.planOnly
    ? "plan-only"
    : options.dryRun
      ? "dry-run"
      : "execute";

  const steps: string[] = [];
  if (!tauriInstalled) {
    steps.push("pnpm install --frozen-lockfile");
  }
  steps.push(
    "pnpm run build",
    `rm -rf ${cleanDirs.join(" ")}`,
    `${tauriBin} android build --debug --apk --target ${ANDROID_APK_SPEC.target} --ci`,
    `sha256(${apkPath})`,
  );

  return {
    mode,
    packageId: ANDROID_APK_SPEC.packageId,
    target: ANDROID_APK_SPEC.target,
    appRoot,
    androidHome,
    ndkHome,
    ndkSource,
    tauriBin,
    tauriInstalled,
    cleanDirs,
    apkPath,
    steps,
  };
}

function runCommandOrThrow(
  bin: string,
  args: string[],
  cwd: string,
  env: NodeJS.ProcessEnv,
): void {
  const res = spawnSync(bin, args, {
    cwd,
    env,
    stdio: "inherit",
  });
  if (res.error) {
    throw res.error;
  }
  if (res.status !== 0) {
    throw new Error(`Command failed (${res.status}): ${bin} ${args.join(" ")}`);
  }
}

export async function runAndroidApkBuild(options: AndroidApkOptions = {}): Promise<AndroidApkResult> {
  const plan = planAndroidApkBuild(options);
  if (plan.mode !== "execute") {
    return {
      ...plan,
      ok: true,
      apkSha256: null,
    };
  }

  if (!plan.ndkHome) {
    throw new Error(
      `NDK_HOME is unset and no Android NDK directory was found under ${join(plan.androidHome, "ndk")}`,
    );
  }

  const childEnv: NodeJS.ProcessEnv = {
    ...(options.env ?? process.env),
    ANDROID_HOME: plan.androidHome,
    NDK_HOME: plan.ndkHome,
  };

  if (!plan.tauriInstalled) {
    runCommandOrThrow("pnpm", ["install", "--frozen-lockfile"], plan.appRoot, childEnv);
  }

  runCommandOrThrow("pnpm", ["run", "build"], plan.appRoot, childEnv);

  // AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
  for (const dir of plan.cleanDirs) {
    await rm(dir, { recursive: true, force: true });
  }

  runCommandOrThrow(
    plan.tauriBin,
    ["android", "build", "--debug", "--apk", "--target", plan.target, "--ci"],
    plan.appRoot,
    childEnv,
  );

  if (!existsSync(plan.apkPath)) {
    throw new Error(`Expected APK was not produced at ${plan.apkPath}`);
  }

  const apkSha256 = await computeSha256File(plan.apkPath);
  return {
    ...plan,
    ok: true,
    apkSha256,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const parsed = parseAndroidApkArgs(process.argv.slice(2));
  const result = await runAndroidApkBuild({
    dryRun: parsed.dryRun,
    planOnly: parsed.planOnly,
    json: parsed.json,
  });

  if (parsed.json) {
    console.log(JSON.stringify(result, null, 2));
  } else if (result.mode !== "execute") {
    console.log(
      `[yudane:android:${result.mode}] package=${result.packageId} target=${result.target} ANDROID_HOME=${result.androidHome} NDK_HOME=${result.ndkHome ?? "(unresolved)"}`,
    );
    for (const step of result.steps) {
      console.log(`  - ${step}`);
    }
  } else {
    console.log(`${result.apkSha256}  ${result.apkPath}`);
  }
}
