# MedCoreX

Private medical exam preparation platform with a study library, clinical MCQ practice, five-layer explanations, and account-based progress tracking.

Live site: https://medcorex.pages.dev

## Features

- 28 study resources across six categories: Core Books, Mocks & Drills, Past Papers & Answer Keys, Quick Reference, Frameworks & Interactive, and MedCORE Systems.
- Custom quizzes filtered by subject group, discipline, and system, with a live unique-question count.
- Subject-based question practice with explanations, flags, timers, and statistics.
- Five explanation layers: concept, discriminator, examiner trap, rule, and incorrect-option analysis. Hooks are optional bonus content.
- Email/password authentication, signup codes, protected study resources, and progress synchronization.

## Architecture

The frontend uses plain HTML, CSS, and JavaScript. Cloudflare Pages hosts the files; Pages Functions implement authentication, access control, and progress APIs.

| Location | Purpose |
| --- | --- |
| `assets/catalog.js` | Shared resource catalog |
| `assets/studyverse*` | Shared design system and browser utilities |
| `resources/` | Books, practice applications, and reference material |
| `resources/medcore-question-bank/data.js` | Loads the practice index, question batches, and search data on demand |
| `bank/questions.jsonl` | Canonical question bank |
| `bank/complete.jsonl` | Generated view of fully layered questions |
| `bank/practice/` | Generated index and question files used by Quiz Builder, Question Bank, and Stats |
| `bank/tools/` | Controlled authoring, repair, and verification tools |
| `functions/` | Cloudflare Pages Functions and access gates |
| `medcore-sync.js` | Browser progress and account synchronization |
| `wrangler.toml` | Pages configuration and D1 bindings |

Authentication uses the D1 binding `medcore_db`; progress uses `medcore_progress_db`. Browser storage caches practice progress, with the main bank using `medcorex.qb` and stable question IDs plus revision checks. Production requests read deployed Cloudflare files and databases, rather than fetching content from GitHub at runtime.

## Local development

Install Node.js and authenticate Wrangler with a Cloudflare account that can access the project:

```sh
npx wrangler login
npx wrangler pages dev .
```

For the question bank, solver, quiz builder, mock apps, and how to carry them into the next site, see [`NEXT-SITE-RESOURCES.md`](NEXT-SITE-RESOURCES.md).

The configured Pages output directory is the repository root. Authenticated routes require suitable local D1 schemas and bindings; production schemas and data are not automatically copied into local development. Keep credentials and session cookies out of source control.

## Question-bank maintenance

Read `HANDOFF-CODEX.md` before modifying bank content. It documents the approved fill and repair tools; its historical counts and deployment notes should be checked against the current code and manifest.

Do not manually edit canonical records, frozen sources, generated queues, or generated complete views. Use the sanctioned tools, lint fills before applying them, and run:

```sh
node bank/tools/verify.mjs all
```

Current completion counts are recorded in `bank/MANIFEST.md`. The audit document contains a dated source inventory. See the Quiz Builder plan for its workflow and storage design.

## Deployment

Review changes and verify the bank when its content changes. The bank view builder regenerates `bank/practice/` alongside `bank/complete.jsonl`. Include `bank/practice/` when staging a Pages deployment. With authorized Cloudflare access, a direct deployment can be made using:

```sh
npx wrangler pages deploy . --project-name medcorex --branch main
```

A GitHub push should not be assumed to trigger deployment without checking the project's Cloudflare integration. Verify the production deployment and protected routes after releases. Never commit secrets, database exports containing personal data, or authenticated browser state.

## Ownership

Maintained for Ahmad Zafar (`ahmdzafr`). This is a private project; no license granting redistribution is provided.
