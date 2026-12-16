<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yudane — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yudane-v1`
- **Display Name**: Yudane Intention Energy Engine
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yudaneIntentionEnergyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yudaneIntentionEnergyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `IntentionOffer` (PK: `offerId`) — A consent-bound, scoped, expiring offer that translates a member intention class into a controllable energy variable.
- `IntentClassAggregate` (PK: `aggregateId`) — A k-anonymous cohort aggregate of member intentions within a single intent class, enforcing the minimum cohort floor.
- `MioIntentionClaim` (PK: `claimId`) — A member-signed, scoped, expiring, revocable capability claim that authorizes intention entry into the yudane membrane.
- `IntentionLedgerTx` (PK: `txId`) — An immutable ledger transaction recording an intention entry, modification, or revocation event.
- `YudaneBuildVerification` (PK: `verificationId`) — A verification record confirming that a build artifact satisfies yudane's structural safety invariants.
