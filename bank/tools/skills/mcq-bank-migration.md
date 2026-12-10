# Skill: mcq-bank-migration

## Overview

Use this skill when an MCQ bank needs structural work: reclassifying generic system tags, renaming question IDs to match their system tags, fixing answer-key/text mismatches, retiring exact duplicates, rebuilding generated practice views, and deploying.

**Trigger:** The user says "fix all MCQs", "migrate IDs", "retire duplicates", "rebuild practice assets", or asks to publish the full question roster to drills and Quiz Builder.

## The Iron Law

```
NO BANK VIEW IS REBUILT UNTIL THE VERIFICATION COMMAND PASSES
NO PUBLICATION HAPPENS UNTIL ALL GATES ARE GREEN
NO DEPLOYMENT HAPPENS UNTIL DETERMINISM IS CONFIRMED
```

If you haven't run the verification command in this message, you cannot claim the bank is fixed.

## When NOT to Use

- One-off question edits (use the bank's sanctioned fill/repair tools directly)
- Adding new questions (source-only, then canonical rebuild)
- Changing UI styling in the learner app

## Configuration (fill in for your project)

Before starting, define these in a project config block at the top of your working session:

| Setting | Example | Purpose |
|---|---|---|
| `CANONICAL_PATH` | `bank/questions.jsonl` | Master question store |
| `SOURCE_PATH` | `bank/sources/questions-7232.jsonl` | Frozen source baseline |
| `VIEWS_PATH` | `bank/practice/` | Generated practice/drill assets |
| `VERIFY_CMD` | `node bank/tools/verify.mjs all` | Gate suite |
| `BUILD_CMD` | `node bank/tools/build-views.mjs` | View regeneration |
| `SYSTEM_CODES` | `['CNS','CVS','END',...]` | Allowed system tags |
| `ID_PATTERN` | `^[A-Z]{3}([A-Z]{3})([0-9A-Z]{2})$` | ID: subject + system + suffix |
| `EXPLANATION_LAYERS` | `['concept','discriminator','trap','rule','others']` | Required explanation fields |
| `PUBLISH_RULE` | `status !== 'bare'` | Which questions go into drills |

## Phase 1: Audit the Bank

Before changing anything, inventory what exists.

**Steps:**

- [ ] Run the verification command and note results.
- [ ] Count statuses: complete, partial, bare.
- [ ] Count unclassified/generic-discipline questions.
- [ ] Find system mismatches: ID embedded system ≠ stored system tag.
- [ ] Find answer/text mismatches: `answer_text !== options[answer_index]`.
- [ ] Find exact duplicates: group by (normalized stem, sorted normalized options, answer_index); groups with >1 member are duplicates.
- [ ] Record baseline counts in a scratch file: `bank/fills/audit-YYYY-MM-DD.jsonl`.

**Done when:** You can state exact counts: total, complete, partial, bare, mismatches, duplicates, unclassified.

## Phase 2: Classify Systems & Disciplines

Every question needs a specific system tag and a resolvable discipline.

**Steps:**

- [ ] For each generic question, assign one valid system code from `SYSTEM_CODES`.
- [ ] Map broad groups to specific disciplines via the project's discipline logic.
- [ ] Never invent a system code that isn't in `SYSTEM_CODES`.
- [ ] Record each assignment as a proposed repair: `{"id":"...","repairs":{"system":"CNS"}}`.

**Done when:** Zero questions have a generic/unclassified system, and zero have an unresolvable discipline.

## Phase 3: Rename IDs to Match System Tags

Format: `SUBJECT + SYSTEM + 2-char suffix`.

**Steps:**

- [ ] Compute `wanted = subject_id + system + suffix` for every renamed question.
- [ ] Detect collisions: if `wanted` already exists for a different question, allocate an unused suffix deterministically.
- [ ] Build an old→new ID map (aliases) so saved quizzes, stats, and editor lookup keep working.
- [ ] Do NOT delete aliases after migration; old IDs must keep resolving.

**Done when:** Zero question IDs contain the old generic system segment, and every ID's middle segment equals its `system` field.

## Phase 4: Repair Answer Keys, Text, and Explanations

**Steps:**

- [ ] Verify every complete question: `answer_text === options[answer_index]`. Fix mismatches (key wins; correct the text).
- [ ] Verify `others` keys are exactly the wrong option letters, never the answer letter.
- [ ] Verify each `others` value starts with `<LETTER>:` and is non-empty.
- [ ] Verify explanation layers (`concept`, `discriminator`, `trap`, `rule`) are non-empty for complete questions.
- [ ] Record each field change in an append-only repair ledger.

**Done when:** The repair tool applies zero errors; derived fields recompute exactly (0 stale).

## Phase 5: Retire Exact Duplicates

**Steps:**

- [ ] Group questions by exact duplicate signature: normalized stem + sorted normalized options + answer index.
- [ ] For each group with more than one member, keep one (prefer complete, then earliest ordinal, then lowest ID).
- [ ] Remove retired IDs from both canonical store and frozen source baseline.
- [ ] Record each retirement in an append-only retirement ledger with `kept_id` and reason.
- [ ] Remove retired IDs from the practice exclusion list if present.

**Done when:** Zero exact-duplicate groups remain; source and canonical still match apart from retired rows.

## Phase 6: Build Views

**Steps:**

- [ ] Edit the practice-asset builder if the publication rule changes (e.g., "publish all non-bare questions").
- [ ] Run the build command.
- [ ] Confirm outputs: complete view, queues, practice chunks, index, manifest.

**Done when:** The build command exits 0 and the determinism check is byte-identical.

## Phase 7: Verify All Gates

**Steps:**

- [ ] Run the full verification command.
- [ ] All gates must pass.
- [ ] If any gate fails, stop and fix before deploying.

**Done when:** All gates pass.

## Phase 8: Deploy

**Steps:**

- [ ] Commit all changed files.
- [ ] Stage a clean copy from the commit.
- [ ] Run the deployment command.
- [ ] Confirm the new deployment appears and the practice index loads.

**Done when:** Production deployment shows the current commit and the practice index loads.

## File Map (generic)

| File/Path | Responsibility |
|---|---|
| Canonical store | Master question records |
| Frozen source baseline | Edited only via sanctioned tools |
| Taxonomy / discipline logic | Valid system codes and discipline mapping |
| Canonical builder | Rebuilds canonical from source + discriminator map |
| View builder | Regenerates queues, complete view, practice assets, manifest |
| Practice builder | Builds drill/quiz assets; defines publication rule |
| Verification suite | Gate checks |
| Repair tool | Applies answer/system repairs with ledger |
| Repair ledger | Append-only audit of authorized field changes |
| Retirement ledger | Append-only audit of retired duplicate IDs |
| ID alias map | Old ID → new ID lookup (never deleted after migration) |
| Practice exclusion list | IDs kept in bank but hidden from drills/Quiz Builder |
| Learner app | Quiz builder, drills, alias resolution |
| Data loader | Loads practice index; exposes aliases |
| Stats dashboard | Resolves old IDs via aliases |

## Task Structure Example

```markdown
### Task 1: Audit and record baseline counts

**Files:**
- Read: canonical question store
- Create: `bank/fills/audit-YYYY-MM-DD.jsonl`

**Interfaces:**
- Consumes: canonical question records
- Produces: JSONL with complete/partial/bare, mismatch, duplicate counts

- [ ] **Step 1: Run canonical verification**

Run: `VERIFY_CMD canonical`
Expected: All canonical gates pass

- [ ] **Step 2: Write audit counts**

Create one JSONL line per category with exact counts.

- [ ] **Step 3: Commit the audit**

```bash
git add bank/fills/audit-YYYY-MM-DD.jsonl
git commit -m "Audit bank baseline before migration"
```
```

## Self-Review Checklist

After completing all phases:

- [ ] **Spec coverage:** Can I point to a phase for every user request (classify, rename, repair, dedupe, build, deploy)?
- [ ] **Step scan:** Does every step let me write exactly one reasonable thing? No "TBD" or "handle edge cases".
- [ ] **Type consistency:** Do system codes in taxonomy match what the practice builder publishes?
- [ ] **Review focus:** Did I check answer/text mismatches, duplicate groups, missing explanation layers, and ID collisions?
- [ ] **Proportion:** Is the skill shorter than the code it describes? If not, replace bodies with signatures and assertions.

## Execution Handoff

Save this skill to a skills directory, then ask:

**"Plan complete and saved. Please review the plan. Does it capture what you want, and which execution approach should we use?"**

- **Subagent-driven** — A fresh subagent implements each task and a fresh reviewer checks it before the next one starts. Most thorough; costs a fresh context per task.
- **Native** — I implement every task myself in this session, then one fresh verifier checks the whole branch. Fastest; no independent review until the end.

**For this plan I recommend subagent-driven**, because the phases depend on each other's interfaces (classify → rename → repair → dedupe → build → verify) and a shipped mistake corrupts thousands of questions.

## Red Flags — STOP

| Thought | Reality |
|---------|---------|
| "I'll just edit canonical by hand" | Breaks source fidelity; use the pipeline |
| "I'll remove old IDs from aliases" | Breaks saved quizzes and stats; aliases are permanent |
| "I'll hardcode a count in the gate" | Breaks when duplicates are retired; use consistency checks |
| "I'll deploy before determinism passes" | Non-deterministic views; verify first |
| "I'll skip the audit" | You won't know what changed or what was lost |

---

**Note:** This is a draft. Save it as a skill file, then ask the user to review before executing any phase. Replace the configuration block with your project's actual paths and codes before first use.
