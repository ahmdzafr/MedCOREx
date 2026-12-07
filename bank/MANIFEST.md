# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `f9eaa39bdadd09cb7fc0075b99935d53…` (frozen import, byte-faithful)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 5988** · partial 669 · bare 575
- concept_echo (concept === answer text): **653** of 7232 — authored-concept rule applies to all future fills
- Records with a discriminator: **5988 of 7232** (live-bank import map covers 2787 unique stems)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 19 | 57 | 383 | 66 | 50 | 0 | **575** |
| `missing-discriminator+trap+rule+others.jsonl` | 0 | 117 | 324 | 154 | 74 | 0 | **669** |
| `complete.jsonl` | 1603 | 329 | 2347 | 378 | 360 | 971 | **5988** |
