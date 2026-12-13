# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **6600 records**
- Source sha256: `707d0a298274b663514f47d928fd733f…` (source baseline with current question IDs)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 6600** · partial 0 · bare 0
- concept_echo (concept === answer text): **634** of 6600 — authored-concept rule applies to all future fills
- Records with a discriminator: **6600 of 6600** (live-bank import map covers 2787 unique stems)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `complete.jsonl` | 1586 | 446 | 2636 | 531 | 432 | 969 | **6600** |
