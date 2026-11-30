# HANDOFF — MedCoreX answer-bank completion (read this first)

Written 30 Nov 2026 for a fresh agent picking up the work. Everything below is verified against the
repo at commit `2a63f69`. Do not improvise around the sanctioned tools; they exist because hand-editing
the data already broke it twice.

---

## 1. What this repo is

`~/Documents/MedCoreX` — private GitHub repo `ahmdzafr/MedCoreX`. One canonical question bank of
**7,232** exam questions (`bank/questions.jsonl`). Each question renders **five layers** in the live app:

| layer | meaning |
|---|---|
| `concept` | short topic label with the mechanism phrase |
| `discriminator` | the single feature that separates this diagnosis from its mimics, plus the mechanism |
| `trap` | the named trap the examiner is exploiting ("Organism trap — …") |
| `rule` | pre-existing authored text (source data, already present) |
| `others` | per wrong option, one line explaining why that option dies |

`hook` is a bonus layer and is **never counted**. Completeness = all five of the above filled.

Source of truth for untouched fields is the frozen file `bank/sources/questions-7232.jsonl`
(sha256 starts `f9eaa39bdadd09cb`). Never edit it.

**The live site is not deployed from this repo.** Nothing deploys until Ahmad says so.

## 2. Current state (verified)

```
complete   3464 / 7232   (47.9%)
partial    2850
bare        918
queue: missing-concept+discriminator+trap+others   106 remaining
HEAD 2a63f69 == origin/main
node bank/tools/verify.mjs all   -> ALL GATES PASS
fills/applied.jsonl        1269 entries (append-only fill ledger)
fills/repair-ledger.jsonl   126 entries (append-only repair ledger)
```

Queue sizes, largest first (each is a different missing-layer signature):

```
1203  missing-discriminator+trap+rule+others
 918  bare
 890  missing-trap+rule+others
 232  missing-discriminator
 158  missing-discriminator+trap
 137  missing-concept+discriminator+rule+others
 106  missing-concept+discriminator+trap+others   <-- active
  97  missing-concept+discriminator+trap
  15  missing-discriminator+trap+others
  10  missing-discriminator+others
   2  missing-discriminator+rule+others
```

## 3. The only five tools you may use

All under `bank/tools/`. There is no other write path.

```bash
# 1. inspect the next N records of a queue (skip-list aware; prints to stderr)
node bank/tools/dump-queue.mjs "bank/queues/<queue>.jsonl" 25 2>/dev/null

# 2. read-only lint of an authored fill file — run this BEFORE every apply
node bank/tools/check-fills.mjs bank/fills/<batch>.jsonl

# 3. apply authored fills (aborts on anything invalid; recomputes status; rebuilds views)
node bank/tools/apply-fills.mjs bank/fills/<batch>.jsonl

# 4. apply a core-field repair (wrong key / corrupted option set); append-only ledger
node bank/tools/apply-repairs.mjs bank/fills/repairs.jsonl

# 5. the acceptance gate — must print ALL GATES PASS and exit 0
node bank/tools/verify.mjs all
```

`bank/queues/*.jsonl`, `bank/complete.jsonl` and `bank/MANIFEST.md` are **derived**. Never hand-edit
them; `apply-fills` / `apply-repairs` / `build-views` regenerate them.

## 4. The fill contract (exact)

One JSON object per line, nothing else in the file:

```json
{"id":"MEDXXX","layers":{"concept":"…","discriminator":"…","trap":"…","others":{"B":"B: …","C":"C: …","D":"D: …"}}}
```

Rules, all enforced by `check-fills.mjs`:

1. `others` keys are **exactly the wrong-option letters** — never the answer letter, never all four.
2. Every `others` value starts with the letter and a colon: `"B: …"`. 1–2 clinical sentences, ≥ 30 chars.
3. `others` never states the correct answer. It kills the wrong option only.
4. `concept`, `discriminator`, `trap` are plain strings (≥ 10 chars). `trap` is named: `"<X> trap — <why>"`.
5. Only the layers that are *missing* for that record go in the fill. `rule` is almost always already
   present; do not touch it.
6. Author in chunks of ~8–9 records, apply per chunk. A malformed record then fails after 9 lines,
   not after 100.
7. `--overwrite` only to correct your own mistake in the same batch. Never to re-author someone else's
   completed work.

Style anchor (from a shipped, verified record):

```json
{"id":"MEDRSP54","layers":{"concept":"Community-acquired pneumonia — Streptococcus pneumoniae",
"discriminator":"High-grade fever, productive cough with rusty sputum and pleuritic chest pain with lobar consolidation on chest X-ray in a healthy adult is community-acquired pneumonia, most commonly caused by Streptococcus pneumoniae.",
"trap":"Organism trap — rusty sputum and lobar consolidation are classic for pneumococcus",
"others":{"A":"A: Klebsiella pneumoniae is associated with alcoholism and produces currant-jelly sputum.",
"C":"C: Staphylococcus aureus is associated with post-influenza pneumonia and produces multiple abscesses.",
"D":"D: Pseudomonas aeruginosa is associated with hospital-acquired or cystic fibrosis pneumonia, not community-acquired lobar pneumonia in a healthy adult."}}}
```

## 5. The per-batch loop

```bash
cd ~/Documents/MedCoreX

# a. inspect
node bank/tools/dump-queue.mjs "bank/queues/missing-concept+discriminator+trap+others.jsonl" 25 2>/dev/null

# b. author  bank/fills/batch-cdto-NN.jsonl   (chunks of ~8)
#    split the dump: clean records -> fills; conflicted records -> repairs.jsonl (see §6)

# c. lint, apply, gate
node bank/tools/check-fills.mjs bank/fills/batch-cdto-NN.jsonl
node bank/tools/apply-repairs.mjs bank/fills/repairs.jsonl      # only if repairs exist
node bank/tools/apply-fills.mjs  bank/fills/batch-cdto-NN.jsonl
node bank/tools/verify.mjs all

# d. commit — ONLY the bank directory
git add bank
git -c user.name="ahmdzafr" -c user.email="ahmdzafr@users.noreply.github.com" \
    commit -q -m "feat(bank): cdto queue — N records completed + M keys repaired"
git push -q origin main
git rev-parse HEAD && git ls-remote origin main | cut -f1     # the two must match

# e. remaining count
grep -c . "bank/queues/missing-concept+discriminator+trap+others.jsonl"
```

**Never `git add .`** — the repo root currently holds unrelated untracked junk
(`fix-json.js`, `fix-json.mjs`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `scripts/`,
`wrangler.local.jsonc`, a modified `.gitignore`). Commit `bank` only.

## 6. Conflicts: repair, never skip

The source data is corrupt in roughly 15–25 % of records, clustered in Pathology, Pharmacology and
Neurology. Two shapes:

* **Wrong key** — `answer_letter` contradicts the record's own `rule` text.
* **Overwritten options** — the option set belongs to a different question entirely.

Repair with `apply-repairs.mjs`, then fill the record normally. Do not skip, do not drop the record,
do not "leave it for later" — the skip list has been cleared twice already and every cleared id had to
be repaired anyway.

`bank/fills/repairs.jsonl`:

```json
{"id":"MEDXXX","repairs":{"answer_letter":"C","answer_index":2}}
{"id":"MEDYYY","repairs":{"options":["…","…","…","…"],"answer_letter":"A","answer_index":0}}
```

Gotchas that have already cost time:

* `answer_index` is **0-based** and must match the letter (A→0 … D→3).
* **No-op repairs abort the whole run.** If the letter/index is already correct and only the options
  need replacing, send `options` alone — do not repeat an unchanged `answer_letter`/`answer_index`.
* Replacing `options` does not re-check the key; if the new option order moves the answer, send the
  corrected letter and index with it.
* Decide the repair from the record's own `rule` field plus medical correctness, and write the reason
  down in the commit message.

## 7. Failure modes already seen (do not repeat)

1. A trailing empty key `,"""}}` appended after every `others` object in one batch — `check-fills`
   now catches the shape, but read your own file back once before applying.
2. A fill authored against the *wrong record's* content (an EEG concept applied to a colonoscopy
   question). Always re-read `dump-queue` output immediately before authoring that chunk.
3. The same id appearing in two consecutive batches because it was already filled — `apply-fills`
   aborts on "layer already filled". Fix by deleting that line from the new batch, not by
   `--overwrite`.
4. Duplicate queue entries about the same topic (`DRMSKN3G` / `DRMSKN0E`, scabies) — only the record
   still present in the queue needs filling.
5. Writing a `.mjs` and running it in the same shell invocation — a race bit once. Write, then run.

## 8. Definition of done, per batch

* `check-fills` → `OK — N fill record(s) … (no problems)`
* `apply-fills` → `applied N fill record(s) to canonical; ledger updated` then `views rebuilt`
* `verify.mjs all` → `ALL GATES PASS`, exit 0
* `git rev-parse HEAD` equals `git ls-remote origin main | cut -f1`
* queue count dropped by exactly the number of records you filled

## 9. Plan

1. **Finish the active queue** — 106 records, ~5 batches of 25. GI, General Medicine, Infectious
   Disease, Respiratory, Toxicology and most of OB/Gyn are already behind us; what is left is the tail
   of OB/Gyn plus whatever follows.
2. **Then `missing-discriminator+trap+rule+others` (1,203).** Before authoring, run a conflict sweep:
   dump 100 at a time, flag every record whose key contradicts its `rule` or whose options are
   off-topic, repair in bulk, then fill. This queue is three layers wide and the corruption density in
   it has not been measured yet.
3. **Then the rest by size:** `bare` 918, `missing-trap+rule+others` 890, `missing-discriminator` 232,
   and the small tails.
4. Report after every batch: before/after complete count, keys repaired, gates, commit sha.

## 10. Master prompt for the new agent

Paste this as the first message. It is self-contained.

```
You are taking over an existing, half-finished data-completion job. Work inside
~/Documents/MedCoreX. Read HANDOFF-CODEX.md in that directory first, in full, and follow it exactly —
it contains the only sanctioned tools, the exact fill format, and the failure modes that have already
broken this data twice.

The job: complete the five-layer answer bank in bank/questions.jsonl (7,232 records, currently 3,464
complete). Each record needs concept, discriminator, trap and others filled; rule is already present.
The active work queue is bank/queues/missing-concept+discriminator+trap+others.jsonl with 106 records
left.

Loop, per batch of 25:
1. node bank/tools/dump-queue.mjs "bank/queues/missing-concept+discriminator+trap+others.jsonl" 25 2>/dev/null
2. Read every dumped record carefully. For each, decide from its own `rule` field whether the answer
   key and option set are sound.
   - Sound record -> author a fill into bank/fills/batch-cdto-NN.jsonl (chunks of ~8 records).
   - Wrong key or overwritten options -> author a repair into bank/fills/repairs.jsonl using the rules
     in HANDOFF-CODEX.md section 6, apply it, then fill the record normally. Never skip a record.
3. node bank/tools/check-fills.mjs bank/fills/batch-cdto-NN.jsonl
4. node bank/tools/apply-repairs.mjs bank/fills/repairs.jsonl   (only if repairs exist)
5. node bank/tools/apply-fills.mjs bank/fills/batch-cdto-NN.jsonl
6. node bank/tools/verify.mjs all      -> must print ALL GATES PASS
7. git add bank && git commit && git push origin main, then confirm HEAD matches origin/main.

Hard rules:
- Never edit bank/questions.jsonl, bank/queues/*, bank/complete.jsonl or bank/sources/* by hand.
- Never `git add .` — commit the bank directory only. The repo root has unrelated untracked files.
- Never deploy anything. The live site stays untouched until the owner says so.
- Never invent content you cannot justify from the record's own rule field. If a record is genuinely
  ambiguous, repair the most defensible reading and state the reasoning in the commit message.
- `others` explains only why the wrong options die. It never states the correct answer.
- Word-for-word fidelity matters more than speed. A wrong fill is worse than a slow one.

Report after each batch: complete count before/after, records filled, keys repaired, gate result,
commit sha, remaining queue count. Then continue with the next batch without asking for permission.
When the queue reaches zero, move to missing-discriminator+trap+rule+others (1,203) and start with a
conflict sweep as described in HANDOFF-CODEX.md section 9.
```
