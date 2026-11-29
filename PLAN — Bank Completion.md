# Bank Completion Workspace — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the merged 7,232-question bank into a single canonical store with derived, drift-proof work queues per miss-signature, so Ahmad can fill explanation gaps category-by-category while the live site stays untouched.

**Architecture:** One frozen source import → one canonical working store (`bank/questions.jsonl`) with computed status fields → one deterministic view-builder that regenerates all queue files, `complete.jsonl`, and `MANIFEST.md` from canonical. Fills are applied only through a gated script that verifies every application. `verify.mjs` re-derives everything and asserts reconciliation; nothing is hand-moved between files, ever.

**Tech Stack:** Node.js (no dependencies), JSONL, git.

**Spec:** This conversation — Ahmad's plan (full 7,232 local; categorical files per miss type; live untouched; finished categories accumulate into the all-five-layers file) amended by the agreed fixes (single canonical store with status field; queues as derived views; fills applied via gated script).

## Global Constraints

- Live site `medcorex.pages.dev` is **not deployed to, touched, or rebuilt** during this plan.
- The old repo `~/Desktop/Project/MedCoreX` is **read-only** for this task — import copies, never moves.
- Canonical completeness standard = the five layers the live app renders (pinned from `app.js` line 71): `concept`, `discriminator`, `trap`, `rule`, `others`.
- `hook` is **not** a substitute for `discriminator` — proven distinct (only 24/2,993 stem-matched texts equal). `hook` is carried as bonus content, never counted toward completeness, never deleted.
- Source of record: `~/Desktop/Project/MedCoreX/questions.jsonl` (sha256 `f9eaa39bdadd09cb7fc0075b99935d53d0af83a4bca39549ec251d07190b200f`, 7,232 lines). Id-set verified equal to `hub-data/merged/questions.jsonl` (7,232 ids).
- All scripts pure Node, zero npm dependencies, deterministic output (no timestamps in generated files).
- Every record appears in **exactly one** view: one signature queue or `complete.jsonl`. Sum = 7,232, always.
- Generated files are never hand-edited; regeneration is always from `bank/questions.jsonl`.

## Review Focus

1. **Silent content mutation** — import/categorize must not alter stem/options/answer/layers text for any record; a reasonable person expects the 7,232 questions to come through byte-faithful. Test: Task 5 gate re-compares every non-derived field against the frozen source.
2. **Partition drift** — a question appearing in two queues, or in a queue and `complete.jsonl`, or dropped entirely. Test: Task 4 partition-sum gate (exactly-once, sum 7,232).
3. **Derived-field staleness** — stored `status`/`missing`/`concept_echo` disagreeing with recomputed layer presence after fills. Test: Task 5 recompute gate over all records.
4. **apply-fills overreach** — a fills file touching an unknown id, overwriting an existing layer, or altering a non-layer field. Test: Task 5 fixture tests assert abort on each.
5. **concept echo masquerading as depth** — `concept` equal to the answer text counts as *present* for status but must be flagged; a reasonable person expects the manifest to show how many "present" concepts are echoes. Test: Task 3 `concept_echo` flag gate + manifest count.

---

### Task 1: Workspace scaffold + frozen source import

**Files:**
- Create: `bank/sources/questions-7232.jsonl` (byte-faithful copy of source)
- Create: `bank/tools/import.mjs`
- Create: `bank/tools/lib.mjs` (shared: `norm()`, `filled()`, `LIVE_FIVE`, path constants)

**Interfaces:**
- Produces: `LIVE_FIVE = ['concept','discriminator','trap','rule','others']`; `filled(v)` (string non-empty after trim, or object with ≥1 non-empty-string value); `norm(s)` (collapse whitespace, trim, lowercase); `PATHS` object with all bank paths.

- [ ] **Step 1: Write `bank/tools/lib.mjs`** with `LIVE_FIVE`, `filled(v)`, `norm(s)`, `PATHS` exactly as named above.

- [ ] **Step 2: Copy source, verify bytes**

```bash
mkdir -p bank/sources bank/tools bank/queues
cp ~/Desktop/Project/MedCoreX/questions.jsonl bank/sources/questions-7232.jsonl
shasum -a 256 bank/sources/questions-7232.jsonl
```
Expected: `f9eaa39bdadd09cb7fc0075b99935d53d0af83a4bca39549ec251d07190b200f`

- [ ] **Step 3: Verify source parses and counts**

Run: `node -e "const l=require('fs').readFileSync('bank/sources/questions-7232.jsonl','utf8').trim().split('\n'); console.log(l.length, new Set(l.map(r=>JSON.parse(r).id)).size)"`
Expected: `7232 7232`

- [ ] **Step 4: Commit**

```bash
git add bank && git commit -m "feat(bank): freeze 7,232-question source import with sha256 pin"
```

### Task 2: Discriminator harvest from live vintage

**Files:**
- Create: `bank/sources/live-discriminator-map.json`

**Interfaces:**
- Consumes: `norm()` from Task 1; mirrored live app at `resources/medcore-question-bank/data.js`.
- Produces: JSON object mapping normalized stem → authored `discriminator` string, only where the live record's discriminator is filled. Later import (Task 3) consumes this.

- [ ] **Step 1: Write a one-shot harvest script inline** (eval `data.js` in a vm context, build `Map(norm(stem) → discriminator)` for records with `layers.discriminator` filled; first occurrence wins; emit sorted-key JSON).

- [ ] **Step 2: Verify harvest**

Run: `node -e "const m=require('./bank/sources/live-discriminator-map.json'); console.log(Object.keys(m).length)"`
Expected: `3809` (live discriminators filled among 4,553 stem-matched; first-occurrence dedupe may reduce — accept printed value, record it in MANIFEST)

- [ ] **Step 3: Commit**

```bash
git add bank/sources/live-discriminator-map.json && git commit -m "feat(bank): harvest live-vintage discriminator map by normalized stem"
```

### Task 3: Canonical working store with computed status

**Files:**
- Create: `bank/tools/build-canonical.mjs`
- Create: `bank/questions.jsonl`

**Interfaces:**
- Consumes: frozen source (Task 1), discriminator map (Task 2), `lib.mjs`.
- Produces: `bank/questions.jsonl` — 7,232 records, each = all source fields verbatim + `discriminator` (string or null) + `missing` (array of `LIVE_FIVE` keys empty for that record, in `LIVE_FIVE` order) + `status` (`"complete"` | `"partial"` | `"bare"` from `missing.length`: 0 / 1–4 / 5) + `concept_echo` (boolean: `norm(concept) === norm(options[answer_index])`).

- [ ] **Step 1: Write `build-canonical.mjs`** — one record per source line, field-for-field copy (never re-serialize source fields through transforms that could alter text), add the four derived fields, write JSONL.

- [ ] **Step 2: Verify content fidelity + derived correctness**

Run: `node bank/tools/verify.mjs canonical` (Task 5 provides verify.mjs; until then inline check): id-set equal to source, every non-derived field deep-equal to source record, `missing` recomputes consistently.
Expected: `7232 records; 0 content diffs; derived OK`

- [ ] **Step 3: Commit**

```bash
git add bank/questions.jsonl bank/tools/build-canonical.mjs && git commit -m "feat(bank): canonical store — schema unified, discriminator imported, status computed"
```

### Task 4: View builder — queues, complete.jsonl, MANIFEST

**Files:**
- Create: `bank/tools/build-views.mjs`
- Create (derived): `bank/queues/<signature>.jsonl`, `bank/complete.jsonl`, `bank/MANIFEST.md`

**Interfaces:**
- Consumes: `bank/questions.jsonl`, `lib.mjs`.
- Produces: one queue file per distinct `missing` signature, named `missing-<k1>+<k2>.jsonl` (keys joined `+`, in `LIVE_FIVE` order; all-five → `bare.jsonl`); records ordered by `group_name` then `ordinal` then `id`; `complete.jsonl` = all `status:"complete"` records; `MANIFEST.md` = signature × group cross-tab, totals, concept_echo count, source sha256, regeneration command.

- [ ] **Step 1: Write `build-views.mjs`** — partition by `missing` key-set; stable sort; write all views in one pass.

- [ ] **Step 2: Run and check partition**

Run: `node bank/tools/build-views.mjs && node -e "sum of queue counts + complete count"`
Expected: sum = `7232`; no id in more than one view.

- [ ] **Step 3: Determinism gate**

Run: `node bank/tools/build-views.mjs` twice; `git status --porcelain bank/queues bank/complete.jsonl bank/MANIFEST.md`
Expected: empty (byte-identical rebuilds).

- [ ] **Step 4: Commit**

```bash
git add bank && git commit -m "feat(bank): derived work queues, complete view, manifest — deterministic rebuild"
```

### Task 5: verify.mjs — the full gate suite + apply-fills with fixture tests

**Files:**
- Create: `bank/tools/verify.mjs`
- Create: `bank/tools/apply-fills.mjs`
- Create: `bank/tools/fixtures/` (synthetic mini-bank: 6 records covering complete / partial / bare / echo / unknown-id / overwrite cases)

**Interfaces:**
- Consumes: everything above.
- Produces: `apply-fills.mjs <fills.jsonl>` — takes records `{id, layers:{...}}`; aborts on unknown id or non-layer field; by default only fills keys that are currently empty (`--overwrite` to replace); recomputes `missing`/`status`/`concept_echo` per touched record; then rebuilds views. `verify.mjs [canonical|views|fills|all]` runs the gates below.

- [ ] **Step 1: Write `verify.mjs` gates** — G1 source fidelity (7,232 ids; every non-derived field equals the frozen source UNLESS the diff is recorded in the append-only fills ledger `bank/fills/applied.jsonl` as an authorized fill); G2 derived recompute (stored `missing`/`status`/`concept_echo` == recomputed, all records); G3 partition (exactly-once, sum 7,232, signature==filename, no complete-in-queue); G4 determinism (rebuild → byte-identical); G5 apply-fills fixture tests (unknown id aborts; overwrite-without-flag aborts; valid fill updates only target layers + derived; id set unchanged).

- [ ] **Step 2: Write `apply-fills.mjs`** per interface above.

- [ ] **Step 3: Run full suite**

Run: `node bank/tools/verify.mjs all`
Expected: every gate PASS, exit 0.

- [ ] **Step 4: Commit**

```bash
git add bank && git commit -m "feat(bank): verification gates + gated fill application with fixture tests"
```

### Task 6: Final gate run, manifest review, handoff

- [ ] **Step 1:** `node bank/tools/verify.mjs all` → PASS.
- [ ] **Step 2:** Read `MANIFEST.md` — confirm cross-tab sums to 7,232 and the six largest queues match the counts already measured this session (bare ≈ 917, one-layer ≈ 1,305, etc.).
- [ ] **Step 3:** Commit any manifest fix-ups; report 3 lines to Ahmad: workspace path, gate status, biggest buckets.
