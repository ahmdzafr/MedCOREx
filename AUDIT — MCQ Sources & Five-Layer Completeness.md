# AUDIT — MCQ sources & five-layer completeness

Produced 1 Dec 2026 against `bank/questions.jsonl` at commit `cd0f4c9` (repo HEAD, 00:09).
Every number below was computed from the files, not estimated. Reproduction commands in §8.
Where a number contradicts `HANDOFF-CODEX.md`, the contradiction is flagged — two were found.

> **Status update — 4 Dec 2026:** the figures below are a historical snapshot at `cd0f4c9`.
> The bank has since advanced: **7,232 records, 5,000 with all five layers (69.1%)**;
> `bank/complete.jsonl` holds exactly **5,000** fully layered records; **2,232 remain incomplete**.
> The "3,570 / 49.4%" and "~61 hours remaining" lines below are superseded — keep them only as the
> 1 Dec baseline.

---

## 0. Summary

| | |
|---|---|
| Sources of MCQs in this repo | **7** (2 canonical, 5 derivative or uncaptured) |
| Canonical records | 7,232 (6,107 unique stems) |
| Records with all five layers | **3,570 — 49.4%** |
| Records with no layers at all | 918 — 12.7% |
| Scarcest layer | `trap` — 3,951 (54.6%) |
| Known key defects | 17 flagged, 80 malformed `others`, 2 contaminated `others` |
| Uncaptured questions outside the bank | **~1,050**, of which ~530 are novel and ~198 fully layered |
| Observed authoring throughput | 1,375 fills / 149 repairs over ~23 h → **~60 records/hour** |
| Remaining work at that rate | 3,662 incomplete → **~61 hours** of continuous agent time |

The single highest-value action is not more authoring. It is importing `grand-mock` (§6.1):
198 fully-layered records that already exist on disk and are not in the bank.

---

## 1. Source inventory

| # | Source | Questions | Five layers | Relationship to bank |
|---|---|---|---|---|
| S1 | `bank/sources/questions-7232.jsonl` | 7,232 | variable | **The frozen origin.** sha256 `f9eaa39bdadd09cb…`, pinned, never edited |
| S2 | `bank/sources/live-discriminator-map.json` | 2,787 keys | discriminator only | stem→discriminator harvest from the old live app; used to seed `discriminator` |
| S3 | `bank/questions.jsonl` | 7,232 | 3,570 complete | **Canonical.** S1 + authorized fills (§2) |
| S4 | `resources/medcore-question-bank/data.js` | 4,133 | 2,752 with `others` | Old live corpus. 684 questions not in the bank; 2,658 bank stems absent |
| S5 | `resources/medcore-fresh-mock-bank/data.js` | 400 (16×25) | 4 of 5 — no `others` | 374 already in bank, **26 not** |
| S6 | `resources/grand-mock-five-layer-breakdowns/data.js` | 200 | **5 of 5, all 200** | 2 exact in bank, **198 not**; 115 token-novel |
| S7 | `resources/medcore-systems-*.html` (10 pages) | 500 (10×50) | none — answers only | 499 of 500 are renders of bank questions. Not a source |
| S8 | `standalone-htmls-800-plus-mcq-architecture.html` | 822 | none — answers only | 802 in bank. Renders of recalled papers |
| S9 | `standalone-htmls-forge-master.html` | 301 | none — answers only | 1 exact in bank, **217 token-novel** |

### 1.1 S8 — the 822 recalled questions, by sitting

`Dec25` 187 · `May26` 177 · `Dec24` 171 · `Jun24` 147 · `Jun25` 140. All already present in the
bank, so this page is a *view*, not a source. Useful as a recall-frequency weight, not as content.

### 1.2 S7 — the system pages

Ten pages × 50 questions, each with `div.mcq`, `Q<n>`, options A–E and an `#ans-q<n>` answer block.
499 of 500 stems are verbatim in the bank (respiratory is 49/50 — one question is absent). These
pages are downstream renders and carry no unique content.

### 1.3 Why S4 is not a subset of the bank

S4 predates the bank import by 22 minutes (`6082f3b` 00:48 vs `ab9e91b` 01:10) and comes from a
different authoring effort. Overlap is 3,449 stems:

- S4's 4,133 = 3,449 shared + **684 old-only**
- bank's 6,107 = 3,449 shared + **2,658 bank-only**

The 684 are prose vignettes ("bird's beak", "apple-core", "string of pearls") whose *topics* the
bank already covers (Meckel's: 1 in S4, 4 in bank). Only 2 of the 684 appear anywhere else in
`resources/`. They are unique wordings, not unique content.

---

## 2. The two indexes

Two different things, often conflated:

**Content index** — the five layers. Being authored now, 49.4% done. Governs whether a question's
breakdown is complete.

**Filter index** — where a question belongs. Fully populated today, nothing to author:

| Field | Values | Coverage | Usable as a filter |
|---|---|---|---|
| `group_id` / `group_name` | 6 | 100% | yes |
| `system` | 16 codes | 100% (sums to exactly 7,232, no nulls) | yes |
| `topic` | 5,264 unique free strings | 100% populated, **22.4% unusable** | no |

`topic` unusability: 1,140 records whose topic is just a subject/system name ("Respiratory",
"General medicine"), plus 721 shorter than 12 characters. Union = 1,618 (22.4%). Disease-level
filtering needs a new tag; system-level filtering needs nothing.

---

## 3. Audit by group × system

Cell = `total / complete`.

| Group | GEN | GIT | REP | REN | CVS | HEM | RSP | END | CNS | MSK | ENT | EYE | INF | SKN | TOX | PSY | total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Basic Sciences | 621/296 | 135/71 | 25/14 | 48/23 | 128/75 | 29/16 | 121/77 | 123/66 | 111/66 | 77/47 | 11/6 | 13/6 | 73/33 | 13/8 | 93/54 | 1/0 | 1,622 |
| Eye & ENT | · | · | · | · | · | · | · | · | · | · | 278/135 | 225/100 | · | · | · | · | 503 |
| Medicine & Allied | 446/207 | 170/97 | 2/0 | 500/280 | 326/154 | 394/211 | 239/97 | 174/78 | 175/73 | 292/138 | · | · | 74/28 | 146/75 | 25/13 | 92/54 | 3,055 |
| Obstetrics & Gynaecology | · | · | 598/271 | · | · | · | · | · | · | · | · | · | · | · | · | · | 598 |
| Paediatrics | 181/92 | 64/40 | 1/1 | 5/2 | 39/19 | 3/2 | 39/23 | 30/22 | 66/35 | 4/3 | 3/3 | 2/2 | 28/15 | 5/2 | 13/8 | · | 483 |
| Surgery & Allied | 395/160 | 327/138 | 3/2 | 10/0 | 43/23 | 3/2 | 27/15 | 71/45 | 36/16 | 4/0 | 3/2 | · | 46/26 | 2/2 | 1/1 | · | 971 |
| **TOTAL** | 1,643/755 | 696/346 | 629/288 | 563/305 | 536/271 | 429/231 | 426/212 | 398/211 | 388/190 | 377/188 | 295/146 | 240/108 | 221/102 | 166/87 | 132/76 | 93/54 | **7,232** |

### 3.1 Group-level completeness

| Group | Records | Complete | % | Partial | Bare |
|---|---|---|---|---|---|
| Paediatrics | 483 | 269 | **55.7%** | 160 | 54 |
| Basic Sciences | 1,622 | 858 | 52.9% | 636 | 128 |
| Medicine & Allied | 3,055 | 1,505 | 49.3% | 1,093 | 457 |
| Eye & ENT | 503 | 235 | 46.7% | 202 | 66 |
| Obstetrics & Gynaecology | 598 | 271 | 45.3% | 255 | 72 |
| Surgery & Allied | 971 | 432 | **44.5%** | 398 | 141 |

### 3.2 Observations that matter for the quiz builder

1. **`GEN` is the largest system** (1,643, 22.7% of the bank) and the least complete (46.0%). A
   "General Medicine" practice set is the weakest available.
2. **Systems cut across groups.** Respiratory exists in four groups (medicine 239, basic 121,
   paeds 39, surgery 27). Cross-group system filters are the natural default.
3. **Two systems are group-locked:** `ENT` (278 of 295) and `EYE` (225 of 240) sit almost entirely
   in Eye & ENT; `REP` is 598 of 629 in OB/GYN. For these, group and system filters are redundant.
4. **`PSY` is the thinnest system** — 93 records, 54 complete. Complete-only sets cannot exceed 54.
5. **`GEN` means different things per group** — 446 records in Medicine & Allied, 621 in Basic
   Sciences, 395 in Surgery, 181 in Paediatrics. Never present "GEN" as a filter without the group
   beside it.

---

## 4. Five-layer completeness

`complete` = all of `concept`, `discriminator`, `trap`, `rule`, `others` non-empty. `hook` is a
bonus layer and never counted (as specified in `HANDOFF-CODEX.md`).

### 4.1 By layer

| Layer | Filled | % of 7,232 |
|---|---|---|
| `concept` | 6,080 | 84.1% |
| `discriminator` | 4,460 | 61.7% |
| `rule` | 4,082 | 56.4% |
| `others` | 4,057 | 56.1% |
| **`trap`** | **3,951** | **54.6%** ← scarcest |
| `hook` (bonus, uncounted) | 3,180 | 44.0% |

### 4.2 By system

| sys | concept | discriminator | trap | rule | others | complete |
|---|---|---|---|---|---|---|
| GEN | 82.0% | 57.3% | 53.0% | 55.0% | 54.6% | 46.0% |
| GIT | 79.0% | 62.2% | 54.5% | 56.5% | 56.3% | 49.7% |
| REP | 86.3% | 54.5% | 49.6% | 51.0% | 50.9% | 45.8% |
| REN | 86.7% | 68.2% | 58.4% | 59.9% | 59.7% | 54.2% |
| CVS | 85.8% | 64.6% | 55.8% | 58.2% | 57.8% | 50.6% |
| HEM | 86.0% | 63.9% | 59.0% | 61.5% | 60.8% | 53.8% |
| RSP | 81.5% | 65.7% | 53.3% | 57.7% | 57.0% | 49.8% |
| END | 83.9% | 66.3% | 57.8% | 59.0% | 59.0% | 53.0% |
| CNS | 86.6% | 65.2% | 54.6% | 55.2% | 55.2% | 49.0% |
| MSK | 85.7% | 63.9% | 57.0% | 57.8% | 57.6% | 49.9% |
| ENT | 85.4% | 54.9% | 54.6% | 57.3% | 56.3% | 49.5% |
| EYE | 86.7% | 55.0% | 50.0% | 48.8% | 48.8% | 45.0% |
| INF | 85.1% | 61.1% | 50.7% | 51.1% | 50.7% | 46.2% |
| SKN | 82.5% | 71.1% | 55.4% | 55.4% | 54.8% | 52.4% |
| TOX | 87.9% | 65.2% | 63.6% | 68.9% | 68.2% | 57.6% |
| PSY | 88.2% | 73.1% | 60.2% | 60.2% | 60.2% | 58.1% |

`trap` is the binding constraint everywhere — no system exceeds 63.6% on it, and `complete` can
never exceed `trap`.

### 4.3 By missing-layer signature (the work queues)

| Count | Missing | Queue file |
|---|---|---|
| 3,570 | — (complete) | — |
| 1,203 | discriminator+trap+rule+others | `missing-discriminator+trap+rule+others` |
| 918 | all five (bare) | `bare` |
| 890 | trap+rule+others | `missing-trap+rule+others` |
| 232 | discriminator | `missing-discriminator` |
| 158 | discriminator+trap | `missing-discriminator+trap` |
| 137 | concept+discriminator+rule+others | `missing-concept+discriminator+rule+others` |
| 97 | concept+discriminator+trap | `missing-concept+discriminator+trap` |
| 15 | discriminator+trap+others | `missing-discriminator+trap+others` |
| 10 | discriminator+others | `missing-discriminator+others` |
| 2 | discriminator+rule+others | `missing-discriminator+rule+others` |

The active queue (`missing-concept+discriminator+trap+others`) is now empty — closed at `cd0f4c9`.

### 4.4 Correction to `HANDOFF-CODEX.md`

§4 rule 5 states: *"`rule` is almost always already present; do not touch it."* **This is false.**
`rule` is filled on 4,082 of 7,232 records (56.4%); **3,150 records lack it**, and it appears in six
of the eleven queue signatures. Any agent following the handoff literally will under-fill. The
instruction should read: *"`rule` is filled on 56% of records. Author it when the queue signature
lists it; never overwrite an existing one."*

---

## 5. Defect register

Each defect: scope, why it matters, and a copy-paste prompt. Prompts assume
`cd ~/Documents/MedCoreX` and the five sanctioned tools in `HANDOFF-CODEX.md` §3.

### P1 — 3,662 records incomplete (severity: primary)

The main body of work. 918 bare, 2,744 partial. At the observed 60 records/hour this is ~61 hours.

```
Work in ~/Documents/MedCoreX. Read HANDOFF-CODEX.md first, in full, and follow it exactly.

Author fills for the largest queue that still has records, in batches of 25:
1. node bank/tools/dump-queue.mjs "bank/queues/missing-discriminator+trap+rule+others.jsonl" 25 2>/dev/null
2. For each record decide from its own `rule` field (or, if rule is missing, from the stem and
   options) whether the answer key and option set are sound. Sound -> author a fill. Wrong key or
   overwritten options -> author a repair in bank/fills/repairs.jsonl, apply it, then fill.
3. node bank/tools/check-fills.mjs bank/fills/batch-XXX-NN.jsonl
4. node bank/tools/apply-fills.mjs  bank/fills/batch-XXX-NN.jsonl
5. node bank/tools/verify.mjs all      -> must print ALL GATES PASS
6. git add bank && commit && push, then confirm HEAD == origin/main.

Note: `rule` is MISSING on 43.6% of records and is listed in the queue signature. Author it.
Report after each batch: complete before/after, filled, repaired, gate result, sha.
```

### P2 — 17 records with a flagged key conflict (severity: high, cheap)

These have `key_conflict = true`; the answer letter contradicts the record's own `rule`. Five are
already marked `complete`, so the conflict survived a fill and is now shipping.

```
MEDCNS1N  MEDCNS3R  MEDGEN4O  MEDGIT0D  MEDGIT1C  HEMHEM6N  SRGCNS06  SRGCNS08
SRGGEN8G  SRGGEN9N  SRGGIT1B  SRGGIT1T  SRGGIT4D  SRGGIT66  SRGGIT6B  ONGREPBH  ANTGEN1J
```

```
cd ~/Documents/MedCoreX
for id in MEDCNS1N MEDCNS3R MEDGEN4O MEDGIT0D MEDGIT1C HEMHEM6N SRGCNS06 SRGCNS08 \
          SRGGEN8G SRGGEN9N SRGGIT1B SRGGIT1T SRGGIT4D SRGGIT66 SRGGIT6B ONGREPBH ANTGEN1J; do
  grep -m1 "\"$id\"" bank/questions.jsonl
done

For each: decide the correct answer from the record's own `rule` plus the option set. Write a repair
line {"id":"…","repairs":{"answer_letter":"X","answer_index":n}} (index is 0-based) into
bank/fills/repairs.jsonl, apply with bank/tools/apply-repairs.mjs, then run bank/tools/verify.mjs all.
If the rule itself is wrong, repair `options` instead and state the reasoning in the commit message.
Do not skip any of the 17.
```

### P3 — 80 records whose `others` does not cover every wrong option (severity: medium)

76 are four-option records with one wrong option left unexplained (typically D); 3 are five-option;
1 is a two-option record. The five-layer reveal will show a wrong option with no explanation.
`check-fills` forbids authoring these, so they predate the tool.

```
List them:
python3 - <<'EOF'
import json
for l in open('bank/questions.jsonl'):
    r=json.loads(l); o=r['others']
    if not o: continue
    wrong={chr(65+i) for i in range(len(r['options']))}-{r['answer_letter']}
    if set(o)!=wrong: print(r['id'], len(r['options']), sorted(o), 'missing:', sorted(wrong-set(o)))
EOF

For each id, author the missing `others` line(s) in the exact contract format
("<letter>: 1-2 clinical sentences, >=30 chars, never states the correct answer") and apply with
bank/tools/apply-fills.mjs using --overwrite on that record only, then verify.
```

### P4 — 2 records with the answer letter inside `others` (severity: high, trivial)

`MEDGIT1J` and `MEDGIT1W`. The reveal currently explains why the *correct* option is wrong.

```
cd ~/Documents/MedCoreX
grep -E '"MEDGIT1J"|"MEDGIT1W"' bank/questions.jsonl

Rewrite each `others` object so its keys are exactly the wrong-option letters (never the answer
letter) and each value begins "<letter>: ". Apply with
node bank/tools/apply-fills.mjs bank/fills/repairs.jsonl --overwrite, then verify.
```

### P5 — 1,125 repeated-stem groups (severity: **not a defect — do not "fix"**)

1,124 stem groups repeat (1,123 pairs, 1 triple). Only **29** are identical on
options+answer+system+group. The rest are deliberate variants: same vignette, different question
asked, so the correct letter moves.

```
MEDCNS06  ans=D  "Transfer to ICU for monitoring"                            complete
MEDCNS3O  ans=B  "Transfer to ICU for monitoring and possible ventilation"   partial
```

Consequences:
- **Do not delete any of them.** Gate G1 asserts exactly 7,232 ids; removal fails the gate.
- **Dedupe belongs in the set builder, not the bank.** A generated set must contain at most one
  variant per stem. Exact duplicates (the 29) are dropped at export.

### P6 — 1,618 records with an unusable `topic` label (severity: low, blocks disease filters)

1,140 topics are literally a subject/system name ("Respiratory" ×44, "General medicine" ×333);
721 are under 12 characters. Union 1,618 (22.4%).

```
Do not rewrite topics yet. This only matters when a disease-level filter is wanted.
When it is: dump the 1,618 by the query in AUDIT section 8, and rewrite each topic to
"<disease> — <the one discriminating feature>" in the same style as the 5,614 already-good ones.
Apply through the fill tool as a `topic` layer repair; never hand-edit questions.jsonl.
```

### P7 — the served app is 2,658 questions behind (severity: high, blocks the quiz builder)

`resources/medcore-question-bank/data.js` holds 4,133 questions; the bank has 6,107 unique stems.
684 served questions do not exist in the bank. See `PLAN — Quiz Builder.md` §3.

```
Write bank/tools/export-app.mjs:
  - read bank/questions.jsonl (read-only)
  - drop records identical on stem+options+answer+system+group (29 groups)
  - emit resources/medcore-question-bank/data.js in the existing `const SUBJECTS = [...]` shape,
    grouped by group_id, each question carrying q, options, answer, layers,
    plus id, group, system, status, topic
  - print: records in, out, exact dups dropped, per-group counts
Run it, diff the counts against AUDIT section 3, commit data.js and the tool together.
Before the first run, freeze the 684 old-only stems to bank/sources/live-app-orphans.jsonl
with a sha256 pin.
```

### P8 — `HANDOFF-CODEX.md` §4 rule 5 is wrong (severity: medium, causes under-filling)

See §4.4. Fix the sentence before the next batch is delegated.

```
Edit HANDOFF-CODEX.md section 4, rule 5. Replace "`rule` is almost always already present; do not
touch it" with: "`rule` is filled on 4,082 of 7,232 records (56.4%). Author it whenever the queue
signature lists it; never overwrite an existing one." Also correct section 2's complete count to
3,570 and the queue table to the values in AUDIT section 4.3.
```

### P9 — 62 records with fewer than four options (severity: low, UI edge case)

50 have three options, 12 have two. `others` then covers only 1–2 wrong letters, and the reveal
layout assumes four. Exactly one of the 62 is marked `complete` (`MEDGEN9P`, three options).

```
Check the 12 two-option records first: python3 -c "import json;[print(json.loads(l)['id'],len(json.loads(l)['options'])) for l in open('bank/questions.jsonl') if len(json.loads(l)['options'])==2]"
If an option was truncated by the import, repair `options` to four plausible choices and re-key.
If genuinely two-option, leave the data alone and make the picker filter them out by default.
```

### P10 — 143 groups where variants disagree on the answer (severity: informational)

Expected consequence of P5, not a defect — but it means **layer text is not transferable between
variants**. When filling a partial variant, never copy the completed twin's `discriminator` or
`others`; the correct answer differs.

---

## 6. Importable corpora (work that already exists)

### 6.1 `grand-mock` — 200 questions, all five layers complete

Highest-value item in this audit. 198 are not in the bank by stem; token analysis shows 115 novel,
61 related, 24 near-duplicate. Importing the novel ones adds ~115 fully-layered records — **+1.6
percentage points of completion for the cost of a conversion script.**

```
Write bank/tools/import-source.mjs that ingests a source JSON into bank/fills/ in the exact fill
contract. For resources/grand-mock-five-layer-breakdowns/data.js:
  - convert each question to a new canonical record: id GM-###, group "grand-mock", system inferred
    from the stem (RSP/CVS/REN/…), topic = layers.concept, stem, options, answer_index/letter
  - run a near-duplicate check against existing stems (token Jaccard >= 0.5) and skip those,
    reporting them separately
  - emit fills only, never write questions.jsonl directly
Then: check-fills -> apply-fills -> verify -> commit.
```

Note: adding records changes the id set, which gate G1 checks against the frozen 7,232-record
source. **This import must be a deliberate gate change** — either extend the pinned source with a
second frozen file and teach G1 to sum both, or park grand-mock in a sidecar file the app reads
alongside the bank. Decide before writing the importer.

### 6.2 `forge-master` — 301 questions, answers only, 217 token-novel

Terse shorthand style ("58M, crushing chest pain 70 min, ST elevation II/III/aVF…"), options A–E,
answer present, no five-layer breakdown. 4-option format. Genuinely separate corpus.

```
Parse resources/standalone-htmls-forge-master.html:
  class="mcq-q"><span class="mcq-q-num">Q<n>.</span>…, then the mcq-options block, then the answer
Convert each to a candidate record with stem expanded from shorthand to full sentences, and
author the five layers. Cost: ~5 hours at the observed 60 records/hour. Do this after P1 is done,
not before — the bank's own 3,662 are worth more per hour than expanding 301 terse questions.
```

### 6.3 `fresh-mock` — 400 questions, 4 of 5 layers, 26 outside the bank

374 already exist in the bank. The 26 outside it carry `concept`, `discriminator`, `trap`, `rule`
and need only `others` authored — the cheapest possible fill.

```
Extract the 26 non-matching questions from resources/medcore-fresh-mock-bank/data.js (match on
normalized stem against bank/questions.jsonl). For each, author only `others` in the standard
contract and import as new records, following the same gate decision as 6.1.
```

### 6.4 `live-app` orphans — 684 questions, no layers

Old wordings of topics the bank already covers. Freeze them to
`bank/sources/live-app-orphans.jsonl` so they are never lost, and leave them unserved. Do not
author layers for them — the topics are already covered in the bank.

---

## 7. Sequencing

| Order | Action | Effort | Why first |
|---|---|---|---|
| 1 | P8 — fix the handoff's `rule` claim | 5 min | Every subsequent batch is affected |
| 2 | P4 + P2 — 2 contaminated + 17 conflicting keys | ~1 h | Cheap, and 5 conflicting keys are shipping as `complete` today |
| 3 | P7 — export tool + freeze the 684 | ~3 h | Unblocks the quiz builder; makes every later fill visible on the site |
| 4 | 6.1 — grand-mock import | ~4 h | +115 complete records without authoring a single layer |
| 5 | P1 — the 3,662 | ~61 h | The bulk; runs in the background of everything else |
| 6 | P3 — 80 malformed `others` | ~2 h | Cosmetic but visible in every reveal |
| 7 | 6.3 — fresh-mock 26 | ~1 h | Only `others` needed |
| 8 | P6 — topic labels | ~8 h | Only when a disease-level filter is wanted |
| 9 | 6.2 — forge-master 301 | ~5 h | Lowest value per hour |

Steps 1–4 total about 8 hours and move the bank from 49.4% to about 51% *and* put 2,658 invisible
questions in front of users. Step 5 is the long tail.

---

## 8. Reproduction commands

```bash
cd ~/Documents/MedCoreX

# record / stem counts, duplicate structure
python3 -c "
import json,collections
rows=[json.loads(l) for l in open('bank/questions.jsonl')]
print(len(rows), len(set(r['stem'] for r in rows)))
by=collections.defaultdict(list)
for r in rows: by[r['stem']].append(r)
print('dup groups:', sum(1 for v in by.values() if len(v)>1))"

# status and layer coverage
python3 -c "
import json,collections
rows=[json.loads(l) for l in open('bank/questions.jsonl')]
print(collections.Counter(r['status'] for r in rows))
for k in ['concept','discriminator','trap','rule','others','hook']:
    print(k, sum(1 for r in rows if r[k]))"

# group x system matrix  -> section 3
# per-system layer coverage -> section 4.2
# others defects -> P3 / P4
# unusable topics (1,618) ->
python3 -c "
import json
PLACE={'respiratory','cardiovascular','gastrointestinal','haematology','pharmacology',
'general medicine','general surgery','renal & urology','musculoskeletal & rheumatology',
'paediatrics','obstetrics & gynaecology','unspecified — needs review','medicine','surgery',
'anatomy','physiology','pathology','biochemistry','community medicine','psychiatry',
'dermatology','ophthalmology','otorhinolaryngology','forensic medicine','respiratory system',
'endocrinology','infectious disease'}
rows=[json.loads(l) for l in open('bank/questions.jsonl')]
ids={r['id'] for r in rows if r['topic'].strip().lower() in PLACE or len(r['topic'].strip())<12}
print(len(ids))"

# source overlap (data.js vs bank)
node -e "
const fs=require('fs');
const S=eval(fs.readFileSync('resources/medcore-question-bank/data.js','utf8').match(/=\s*(\[[\s\S]*\])/)[1]);
const b=new Set(fs.readFileSync('bank/questions.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l).stem));
let n=0,o=0;for(const s of S)for(const q of s.questions){n++;if(!b.has(q.q))o++}
console.log('data.js',n,'not in bank',o)"

# acceptance gate
node bank/tools/verify.mjs all
```

---

## 9. Open decisions

1. **How grand-mock and the other imports enter the bank.** Gate G1 pins 7,232 ids; any import
   needs either a second pinned source that G1 sums, or a sidecar file. This is the one
   architectural decision blocking §6.
2. **Whether `topic` gets rewritten** (P6, 1,618 records, ~8 h) or whether disease-level filtering
   waits for a proper tag field. The quiz builder does not need it.
3. **Whether the 62 sub-four-option records are filtered out** of generated sets or repaired (P9).
