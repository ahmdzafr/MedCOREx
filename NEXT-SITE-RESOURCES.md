# MedCoreX resources for the next site

This repo is the local working copy for the current MedCoreX site and its substantial learning tools. Keep refining these assets here while the next site's frontend is designed. The next site can consume the question bank and practice behavior after its interface is ready.

## Core assets

| Asset | Location | What it contains |
| --- | --- | --- |
| Canonical MCQ bank | `bank/questions.jsonl` | Source records and stable IDs for all six subject groups. This is the source of truth for question content. |
| Complete bank view | `bank/complete.jsonl` | Generated view containing questions with the full explanation layers. |
| Practice data | `bank/practice/` | Generated index, question chunks, and search data consumed by the current app and quiz builder. |
| MCQ solver / practice app | `resources/medcore-question-bank/` | Question rendering, instant grading, five-layer explanations, filtering, search, timer, flags, and review. |
| Quiz builder | `resources/medcore-question-bank/` | Integrated into the same app; builds randomized filtered quizzes and resumes saved quiz sessions. |
| Stats and account sync | `stats/`, `medcore-sync.js`, `functions/` | Progress views, browser/account synchronization, authentication, and related APIs. |
| Other mock apps | `resources/medcore-question-bank/`, `resources/medcore-fresh-mock-bank/` | Separate practice and mock-exam experiences that may also be candidates for the next site. |
| Shared Labs panel | `resources/shared-labs/` | One reference-range panel (data + UI) mounted by each MCQ solver's practice toolbar. |
| Resource catalog | `assets/catalog.js` and `resources/` | Existing resource metadata and the wider study library. |

## How the current solver gets its questions

`resources/medcore-question-bank/index.html` loads `app.js`, `data.js`, and `style.css`. The loader in `data.js` requests `bank/practice/index.json`, then fetches question chunks and search indexes on demand. The generated practice view is built from the canonical bank; it should not be edited by hand.

The practice app and builder share one UI and question-loading layer. The builder's current behavior and storage expectations are documented in `PLAN — Quiz Builder.md`. Question-bank source, fill, repair, and verification rules are documented in `HANDOFF-CODEX.md` and `bank/MANIFEST.md`.

## Source-of-truth rules

- Edit or repair question content through the approved tools in `HANDOFF-CODEX.md`.
- After approved bank edits, regenerate views with `node bank/tools/build-views.mjs` and run `node bank/tools/verify.mjs all`.
- Treat `bank/complete.jsonl` and `bank/practice/` as generated deployment artifacts, not authoring sources.
- Keep stable question IDs and revision checks when adapting the solver to a new frontend so saved answers and quizzes can continue to resolve.
- Keep quiz attempts separate from subject-wide practice progress, as specified in `PLAN — Quiz Builder.md`.
- Keep the existing site and new-site frontend work in separate paths or repositories once the new frontend is started. Do not copy the bank into a second independently edited source.

## New-site question taxonomy

The new site should use an explicit taxonomy rather than carrying forward the current overlapping filters:

```json
{
  "exam_group": "basic-sciences",
  "disciplines": ["pharmacology"],
  "systems": ["cns"]
}
```

- `exam_group` is one required top-level exam section, such as Basic Sciences or Medicine & Allied.
- `disciplines` is a list of one or more controlled-vocabulary disciplines, such as Pharmacology, Physiology, or Medicine & Allied. It may contain more than one when the question genuinely tests multiple disciplines.
- `systems` is a list of zero or more controlled-vocabulary systems, such as CNS or CVS. Multiple tags are appropriate when the tested concept genuinely spans systems.
- Store stable IDs in question records and keep display labels in a shared taxonomy registry. Do not use the display text itself as the permanent identifier.
- Define multi-select filter behavior explicitly: a question matches a selected discipline or system when it has at least one selected tag (OR within a field); selected fields combine with AND. Keep matching question IDs unique in counts and quiz samples.

### Mapping from the current bank

The current canonical rows already distinguish `group_id`/`group_name` from `subject_id`/`subject_name`, and have one `system` value. The current builder filters by group and by a generated `discipline` value derived from `subject_name`; those values can overlap (for example, both can be Medicine & Allied). The new taxonomy must not silently equate the current `subject_name` with a universally clean discipline. Migrate `group_id` to `exam_group` only after checking its vocabulary, map `subject_name` to `disciplines[]` through a reviewed mapping table, and map `system` to a one-item `systems[]` array where valid. Leave ambiguous, absent, or cross-system classifications for review instead of guessing.

This gives learners clearer filter meanings and better support for cross-disciplinary questions. It also increases tagging work and requires careful mapping and QA. Keep the current bank fields usable until the new mappings are reviewed; stable question IDs allow taxonomy changes without changing quiz references.

## Local development

The current site uses plain HTML, CSS, and JavaScript with Cloudflare Pages Functions. From the repository root, the existing local preview command is:

```sh
npx wrangler pages dev .
```

This preview serves the full current site. The MCQ app expects the repository-root paths `/assets/`, `/resources/`, and `/bank/practice/`; a new frontend will need to preserve or deliberately adapt those data endpoints. Authenticated features also depend on the configured D1 bindings described in `README.md`.

## Current bank snapshot

The checked-in `bank/MANIFEST.md` records 7,232 canonical records, of which 5,297 are complete under the current five-layer standard. Use the manifest as the current count source; refresh it after bank work rather than relying on this summary.

## Suggested next-site handoff

When the new frontend is ready to connect, first decide whether it will consume this repository's generated JSON endpoints directly or whether the app will be moved into the new frontend repository. In either case, retain one canonical bank, stable IDs, a documented schema, and a repeatable view-generation step. Migrate the practice app and builder together because they share question loading, filters, session handling, and progress behavior.
