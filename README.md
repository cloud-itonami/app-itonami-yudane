# 委 yudane — Human Intention Energy Engine

> 委 (yudane) = *to entrust*. The 意味変換 (meaning-translation) leg of the **Energy
> Order Protocol**, and the most charter-sensitive actor. Consented, aggregate member
> intention ("today WFH", "this load can wait", "heatwave tomorrow") becomes a
> controllable energy variable → 撓 tawami / 澪 mio.

The richest source of flexibility is human intention — but it is also the most dangerous
to touch. yudane's design puts the danger off the table **structurally**, not by promise:

- **consent-bound** — intention enters only via a member-signed, scoped, expiring,
  **revocable** capability (the ibuki revocable-leash). No capability ⇒ nothing is read.
- **content-free** — only an intention **class** + an **aggregate cohort** signal cross
  the membrane. There is no per-person field, by construction.
- **k-anonymous** — a cohort below the floor (5) is refused: no individual may be identifiable.
- **the degeneration series is unrepresentable** — 五人組 → 隣組 → Stasi → social-credit:
  no denunciation, no per-person score, symmetric/reciprocal visibility (Rider §2(c)).

```
verdict:  consented            (capability present + unexpired + reciprocal + cohort ≥ 5)
          refused-withdrawn / refused-no-capability / refused-expired / refused-not-reciprocal / refused-below-k-anon
consented ⇒ aggregate flex offer crosses to tawami/mio;  else nothing.
```

## Gates

- **G1 consent-bound** — member-signed capability required; expired ⇒ refused (revocable leash).
- **G2 content-free / k-anonymous** — aggregate-only; the degeneration series is unrepresentable.
- **G3 reciprocal-transparent** — reciprocal + logged (moyai); consent revocable.
- **G4 translation-only** — yudane never controls; hikari actuates under Council gate.
- **G5 kotoba-eavt-native** — append-only content-addressed EAVT commit-DAG (`:yudane/derived` + `:yudane/sourcing`).
- **G6 murakumo-only-narration** — narration defaults to Murakumo no-VKE mesh.
- **G7 no-server-key** — the capability is member-signed in the member's own runtime;
  yudane is the bearer, never a held key.

## Run (Node 24 + `pnpm@10.17.1` + Palantir Foundry OSDK)

```bash
pnpm install --frozen-lockfile
pnpm run check                                               # check:sdk + tsc + osdk validate + tests
pnpm run test:cljk                                           # run all 5 .cljk suites via kbb
node scripts/run-tests.mts --runner bb-staged                # run all 5 .cljk suites via staged bb
pnpm --dir app run test                                      # build ClojureScript domain + 6 local-only checks
node app/scripts/android-apk.mts --dry-run --json            # plan Android APK build without signing
```

## Palantir Foundry OSDK (`osdk/`)

- **Ontology**: `ri.ontology.itonami.ontology.app-itonami-yudane` (`app-itonami-yudane`), generated deterministically with `@osdk/maker@0.94.0` and `@osdk/generator@2.95.0`.
- **5 ObjectTypes**: `IntentionOffer`, `IntentClassAggregate`, `IntentionLedgerTx`, `MioIntentionClaim`, `YudaneBuildVerification`.
- **3 LinkTypes**: `class-aggregate-offers`, `offer-ledger-txs`, `offer-mio-claims`.
- **5 ActionTypes**: `record-intention-offer`, `compute-intent-class-aggregate`, `append-intention-tx`, `prepare-mio-intention-claim`, `record-yudane-verification` — all fail-closed under two-phase `VALIDATE_ONLY` → `VALIDATE_AND_EXECUTE`, Charter Gates **G1–G7**, Green-Cross (`ADR-2608130100`), Credential Cards (`ADR-0093`), and 100% EDN parity with `resources/yudane/kotoba/ontology.yudane.edn`.

OBSERVATION + TRANSLATION ONLY. Content-free; never a who-intends-what registry.
ADR-2606211200 · Energy Order Protocol (intention leg).
