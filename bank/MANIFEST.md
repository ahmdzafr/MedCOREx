# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `94c29577281a476b220140d5375c70f9…` (source baseline with current question IDs)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 6006** · partial 651 · bare 575
- concept_echo (concept === answer text): **650** of 7232 — authored-concept rule applies to all future fills
- Records with a discriminator: **6006 of 7232** (live-bank import map covers 2787 unique stems)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 19 | 57 | 383 | 66 | 50 | 0 | **575** |
| `missing-discriminator+trap+rule+others.jsonl` | 0 | 101 | 323 | 153 | 74 | 0 | **651** |
| `complete.jsonl` | 1604 | 345 | 2347 | 379 | 360 | 971 | **6006** |
