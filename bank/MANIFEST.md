# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7165 records**
- Source sha256: `b3f5650230a417f797065285139e72e7…` (source baseline with current question IDs)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 5940** · partial 650 · bare 575
- concept_echo (concept === answer text): **634** of 7165 — authored-concept rule applies to all future fills
- Records with a discriminator: **5940 of 7165** (live-bank import map covers 2787 unique stems)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 19 | 57 | 383 | 66 | 50 | 0 | **575** |
| `missing-discriminator+trap+rule+others.jsonl` | 0 | 101 | 322 | 153 | 74 | 0 | **650** |
| `complete.jsonl` | 1584 | 343 | 2312 | 376 | 356 | 969 | **5940** |
