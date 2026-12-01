# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `f9eaa39bdadd09cb7fc0075b99935d53…` (frozen import, byte-faithful)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 3916** · partial 2398 · bare 918
- concept_echo (concept === answer text): **2395** of 7232 — authored-concept rule applies to all future fills
- Live-vintage discriminators imported: **4806 of 7232 records** (from 2787 unique authored stems in the live bank — repeated stems each inherit their copy)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 128 | 66 | 457 | 72 | 54 | 141 | **918** |
| `missing-concept+discriminator+rule+others.jsonl` | 24 | 8 | 63 | 9 | 10 | 23 | **137** |
| `missing-concept+discriminator+trap.jsonl` | 0 | 0 | 11 | 0 | 1 | 0 | **12** |
| `missing-discriminator.jsonl` | 62 | 15 | 91 | 10 | 14 | 40 | **232** |
| `missing-discriminator+trap.jsonl` | 63 | 12 | 46 | 16 | 9 | 12 | **158** |
| `missing-discriminator+trap+rule+others.jsonl` | 24 | 125 | 417 | 163 | 77 | 163 | **969** |
| `missing-trap+rule+others.jsonl` | 215 | 38 | 386 | 54 | 44 | 153 | **890** |
| `complete.jsonl` | 1106 | 239 | 1584 | 274 | 274 | 439 | **3916** |
