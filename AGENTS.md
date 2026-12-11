# AGENTS.md — `cloud-itonami/app-itonami-yudane`

## Canonical Execution & Tooling Rules

1. **Awai VM-First Verification**: Verify OSDK generation, typechecks, and tests on Node 24 both locally and inside Awai VM (`awai-vm`, Linux `aarch64`). Never invoke macOS GUI, Keychain, TCC, or live Android signing during automated verification — exercise `app/scripts/android-apk.mts` via `--dry-run` / `--plan-only` and unit tests.
2. **Zero `.sh` and Zero `.mjs` Scripts**: Every automation, build, test, and OSDK script in this repository must be typed TypeScript (`.mts`/`.ts`) or browser ES modules (`.js`). `git ls-files '*.sh' '*.mjs' '*package-lock.json'` must always remain empty (`app/src-tauri/gen/android/gradlew` is a generated Gradle wrapper and preserved untouched).
3. **Strict `pnpm`-Only**: Never invoke `npm` or commit `package-lock.json`. Use `pnpm` (`pnpm@10.17.1`) with Node 24 (`>=22.18 <25`).
4. **Palantir Foundry OSDK Governance (`osdk/`)**:
   - All 5 ObjectTypes (`IntentionOffer`, `IntentClassAggregate`, `IntentionLedgerTx`, `MioIntentionClaim`, `YudaneBuildVerification`) and 5 ActionTypes (`record-intention-offer`, `compute-intent-class-aggregate`, `append-intention-tx`, `prepare-mio-intention-claim`, `record-yudane-verification`) enforce two-phase `VALIDATE_ONLY` -> `VALIDATE_AND_EXECUTE` with single-use payload-bound validation digests.
   - Regenerate checked-in OSDK artifacts with `pnpm run generate:sdk` and verify byte-for-byte determinism with `pnpm run check:sdk`.
   - Maintain 100% parity between `osdk/constants.mts` and `resources/yudane/kotoba/ontology.yudane.edn`, `resources/yudane/kotoba/seed.edn`, and `schema.edn`.
5. **Yudane Charter Gates G1–G7 & Green-Cross Security (`ADR-2608130100`, `ADR-0093`)**:
   - **G1 (`consent-bound`)**: An offer crosses only with a member-signed capability that is present and unexpired (`capExpiryH > 0`, ibuki revocable-leash, `ADR-2606111400`). Missing capability -> `refused-no-capability`; expired -> `refused-expired`; refused offers emit `0` effective flex and zero Mio claims.
   - **G2 (`content-free-k-anonymous`)**: Only intention CLASS + aggregate cohort size (`>= 5` k-anonymity floor) cross the membrane. Cohort `< 5` -> `refused-below-k-anon`. The surveillance degeneration series (`:yudane.person/intent-content`, `:yudane.person/score`, `:yudane/denunciation`, `:yudane/surveil`) is structurally unrepresentable and fail-closed rejected.
   - **G3 (`reciprocal-transparent`)**: Exchange must be reciprocal and logged (`reciprocal === true`, Rider §2(c) symmetry); non-reciprocal -> `refused-not-reciprocal`.
   - **G4 (`translation-only`)**: Observation + translation only; never emit or accept `:yudane/dispatch` or `:yudane/trade`.
   - **G5 (`kotoba-eavt-native`)**: Enforce content-addressed SHA-256 `txCid` chaining (`"b" + sha256(canonical)`) and `:yudane/derived true` on `IntentionLedgerTx`.
   - **G6 (`murakumo-only-narration`)**: Any narration defaults to the Murakumo no-VKE mesh.
   - **G7 (`no-server-key`)**: Platform holds no server key; enforce local-only zero egress (`egressPermitted === false`, zero `INTERNET` permission, zero raw secrets or Credential Card material in OSDK objects or logs).
6. **Host & Port Isolation**:
   - Never bind, restart, or touch port `8788` (Yataverse OSDK server).
   - Never target `*.gftd.*` hosts, external orgs, or out-of-scope repos.
