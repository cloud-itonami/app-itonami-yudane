// AWAI-3502: the app stays on the device, and every action's example runs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { expect } from "./expect.mts";

interface PackageJson {
  itonami: {
    id: string;
    storageKey: string;
  };
}

interface DescriptorJson {
  schema: string;
  operations: unknown[];
  "local-state": {
    schema: string;
  };
}

interface TauriConfJson {
  identifier: string;
  app: {
    security: {
      csp: string;
    };
  };
}

interface CapabilityJson {
  permissions: string[];
}

interface ReleaseJson {
  files: Record<string, string>;
}

interface DomainAction {
  name: string;
  example: string;
}

interface CompiledDomainContext extends vm.Context {
  globalThis?: CompiledDomainContext;
  itonami?: {
    app: {
      run: {
        actions: () => Iterable<DomainAction>;
        run: (name: string, input: string) => { edn: string };
      };
    };
  };
}

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p: string): Promise<string> => readFile(resolve(root, p), "utf8");
const meta = JSON.parse(await read("package.json")) as PackageJson;

test("descriptor declares local state and no external operation", async () => {
  const d = JSON.parse(await read("dist/descriptor.json")) as DescriptorJson;
  expect(d.schema).toBe("kotoba.app.client-runtime.v1");
  expect(d.operations).toEqual([]);
  expect(d["local-state"].schema).toBe(meta.itonami.storageKey);
});

test("shipped JavaScript has no network API", async () => {
  for (const f of await readdir(resolve(root, "dist"))) {
    if (!f.endsWith(".js")) continue;
    const s = await read("dist/" + f);
    for (const api of [
      /\bfetch\s*\(/,
      /XMLHttpRequest/,
      /WebSocket/,
      /EventSource/,
      /sendBeacon/,
      /importScripts/,
    ]) {
      assert.doesNotMatch(s, api, `${f}: ${api}`);
    }
  }
});

test("CSP is strict in the page and in Tauri", async () => {
  const conf = JSON.parse(await read("src-tauri/tauri.conf.json")) as TauriConfJson;
  const html = await read("dist/index.html");
  const htmlCspMatch = html.match(/Content-Security-Policy" content="([^"]+)"/);
  assert.ok(htmlCspMatch && htmlCspMatch[1], "index.html must declare Content-Security-Policy");
  for (const csp of [conf.app.security.csp, htmlCspMatch[1]]) {
    assert.match(csp, /default-src 'none'/);
    assert.match(csp, /connect-src ipc: http:\/\/ipc\.localhost;/);
    assert.doesNotMatch(csp, /unsafe-|https?:\/\/(?!ipc\.localhost)/);
  }
  assert.equal(conf.identifier, meta.itonami.id);
});

test("the host grants only read-only host info", async () => {
  const cap = JSON.parse(await read("src-tauri/capabilities/main.json")) as CapabilityJson;
  assert.deepEqual(cap.permissions, ["allow-awai-host-info"]);
  assert.match(await read("src-tauri/Cargo.toml"), /tauri = \{ version = "=3\.0\.0-alpha\.6"/);
});

test("release.json pins every shipped file", async () => {
  const rel = JSON.parse(await read("dist/release.json")) as ReleaseJson;
  for (const [name, digest] of Object.entries(rel.files)) {
    assert.equal(
      createHash("sha256").update(await readFile(resolve(root, "dist", name))).digest("hex"),
      digest,
      name,
    );
  }
  assert.ok(rel.files["domain.js"]);
});

test("every action's example runs in the compiled domain", async () => {
  const ctx: CompiledDomainContext = vm.createContext({ console });
  ctx.globalThis = ctx;
  vm.runInContext(await read("dist/domain.js"), ctx, { filename: "domain.js" });
  assert.ok(ctx.itonami?.app.run, "compiled domain must expose itonami.app.run");
  const api = ctx.itonami.app.run;
  const actions = Array.from(api.actions());
  assert.ok(actions.length > 0);
  for (const a of actions) {
    const r = api.run(a.name, a.example);
    assert.equal(typeof r.edn, "string", a.name);
    assert.ok(r.edn.length > 0, a.name);
  }
});
