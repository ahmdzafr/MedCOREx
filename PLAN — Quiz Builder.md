# PLAN — Quiz Builder (custom MCQ practice sets)

Status: proposed. Nothing built yet.
Goal: on `medcorex.pages.dev`, build a practice set of N questions filtered by group and system,
then practise it in the existing rail (flag, revisit, expand breakdowns mid-set).

---

## 1. What the user does

1. Opens `/resources/medcore-question-bank/`, clicks **Build a set**.
2. Picks group(s) and system(s) — multi-select, with live counts.
3. Sets question count (default 25).
4. Clicks **Generate** → lands in the existing practice screen at `#/s/<set-id>`.

Inside the set: everything the current rail does — flag, jump, confidence lock-in, five-layer
reveal, timer, resume. No new question screen is written.

---

## 2. Decisions (made, not open)

| # | Decision | Why |
|---|---|---|
| D1 | Export the bank to `data.js`; serve the bank, not the old live snapshot | The served file is 4,133 questions from a pre-import corpus; the bank is 7,232 records / 6,107 unique stems. 2,658 bank questions have never been visible. |
| D2 | Freeze the 684 old-only questions to `bank/sources/live-app-orphans.jsonl` (sha256 pinned) before exporting | They exist nowhere else in the repo. Fifteen minutes, removes the only irreversible step. Not served, not deleted. |
| D3 | Export is a sanctioned tool: `bank/tools/export-app.mjs`, run after `build-views` | `data.js` becomes a derived artifact like `bank/complete.jsonl`. Never hand-edited, never stale. Every completed batch improves the quizzes with no extra work. |
| D4 | Exact-duplicate suppression at export only (29 groups) | 1,095 of the 1,124 repeated-stem groups are deliberate variants (same vignette, different question). They stay in the bank. |
| D5 | Stem-uniqueness enforced per generated set, not per bank | The promise is "never see the same vignette twice in my 25", not "the bank has no shared vignettes". |
| D6 | Default filter: complete layers only, toggleable | Only 3,570 of 7,232 have all five layers. Partial records still answer correctly but show a gappy breakdown. |
| D7 | If the pool is smaller than the requested count: trim and say so, live, before generating | No error dialogs, no silent short sets. |
| D8 | Picker lives on the question-bank page as a panel | One screen: build, generate, start. |
| D9 | Sets are pseudo-subjects, addressed `#/s/<set-id>` | Progress, flags, resume and the timer already key off a subject id — zero engine changes. |
| D10 | Deterministic order from a seed in the URL | Same link rebuilds the same set with no database. ~10 lines. Droppable if it annoys. |
| D11 | No disease-level tagging now | `topic` is free text (5,264 unique strings, ~10% placeholders). The picker gains a third dropdown later without redesign. |

---

## 3. Data layer

### 3.1 What reaches the browser

Per question, added to the current shape:

```
id       MEDRSP0E
group    medicine          (6 values)
system   RSP               (16 values)
status   complete          (complete | partial | bare)
topic    "COPD diagnosis — smoking + chronic cough + irreversible FEV1/FVC <0.7"
```

Existing `q`, `options`, `answer`, `layers` unchanged. Cost: roughly +15–20% on the 4.8 MB file.

Filter coverage today: group and system are populated on 100% of records (16 systems summing to
exactly 7,232, no nulls). Nothing needs authoring for this feature.

### 3.2 `bank/tools/export-app.mjs`

- Input: `bank/questions.jsonl` (read-only).
- Drop exact duplicates: same stem + options + answer + system + group (29 groups).
- Keep one record per distinct (stem, options, answer) — variants survive.
- Emit `resources/medcore-question-bank/data.js` in the current `const SUBJECTS = [...]` form,
  grouped by `group_id`, each question carrying the five fields above.
- Print a summary: records in, records out, exact dups dropped, per-group counts.
- No writes to `bank/`. Does not touch the ledgers, queues or gates.

Wired into the per-batch loop in `HANDOFF-CODEX.md` as step 6b, after `verify.mjs all`.

### 3.3 Pool sizes the picker can promise

| System | total | complete |
|---|---|---|
| GEN | 1,643 | 755 |
| GIT | 696 | 346 |
| REP | 629 | 288 |
| REN | 563 | 305 |
| CVS | 536 | 271 |
| HEM | 429 | 231 |
| **RSP** | **426** | **212** |
| END | 398 | 211 |
| CNS | 388 | 190 |
| MSK | 377 | 188 |
| ENT | 295 | 146 |
| EYE | 240 | 108 |
| INF | 221 | 102 |
| SKN | 166 | 87 |
| TOX | 132 | 76 |
| PSY | 93 | 54 |

Respiratory alone clears 25 with room to spare, complete-only.

---

## 4. Picker behaviour

- **Groups:** six checkboxes, all on by default.
- **Systems:** sixteen chips with live counts, reflecting current group selection. Multi-select.
- **Count:** number box, default 25, ceiling shown live (`25 of 212 available`).
- **Complete layers only:** on by default.
- **Generate:** draws the pool, shuffles from the seed, enforces one variant per stem, cuts to N,
  writes the pseudo-subject, navigates to `#/s/<set-id>`.
- **Empty/too-small pool:** button disables and states the reason in place.

Set id: `set-<hash>` derived from the seed + filters + count, so the same id always rebuilds the
same questions. Stored in `localStorage` under the existing `medcore.qb` progress key, so it resumes
like any other subject and can be deleted from the bank page.

---

## 5. Build order

1. `bank/sources/live-app-orphans.jsonl` — freeze the 684, sha256 pin, commit.
2. `bank/tools/export-app.mjs` — export with the five fields, exact-dupe suppression, summary output.
3. Regenerate `data.js`, eyeball counts against §3.3, confirm the app still runs unchanged.
4. Picker panel: filters + counts + generate, writing a pseudo-subject.
5. Rail integration: confirm flag/revisit/breakdown/timer/resume all behave on a generated set.
6. Wire export into the batch loop in `HANDOFF-CODEX.md`.

Steps 1–3 are independent of 4–6 and safe to ship alone.

## 6. Acceptance

- Export summary counts match `bank/questions.jsonl` minus 29 exact duplicates.
- A respiratory set of 25 (complete-only) contains no repeated stem and no question outside RSP.
- Requesting 500 with complete-only reports the real ceiling and never silently under-delivers.
- Existing subject practice and progress are unaffected.
- `node bank/tools/verify.mjs all` still passes; gate G1 (7,232 records) untouched.

## 7. Out of scope

Disease-level tags, exam mode (single pass, no jump-back), server-side generation, and any change
to the bank's records, ledgers, queues or gates.
