# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **6590 records**
- Source sha256: `cb9f1438f12c798d3f94c133d4cd0dc8…` (source baseline with current question IDs)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 6590** · partial 0 · bare 0
- concept_echo (concept === answer text): **634** of 6590 — authored-concept rule applies to all future fills
- Records with a discriminator: **6590 of 6590** (live-bank import map covers 2787 unique stems)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `complete.jsonl` | 1584 | 444 | 2634 | 529 | 430 | 969 | **6590** |
