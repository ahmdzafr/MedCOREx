# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `f9eaa39bdadd09cb7fc0075b99935d53…` (frozen import, byte-faithful)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 2221** · partial 4093 · bare 918
- concept_echo (concept === answer text): **2398** of 7232 — authored-concept rule applies to all future fills
- Live-vintage discriminators imported: **3809 of 7232 records** (from 2787 unique authored stems in the live bank — repeated stems each inherit their copy)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 128 | 66 | 457 | 72 | 54 | 141 | **918** |
| `missing-concept+discriminator+rule+others.jsonl` | 24 | 8 | 63 | 9 | 10 | 23 | **137** |
| `missing-concept+discriminator+trap.jsonl` | 4 | 1 | 81 | 2 | 5 | 4 | **97** |
| `missing-concept+discriminator+trap+others.jsonl` | 96 | 36 | 380 | 54 | 57 | 28 | **651** |
| `missing-discriminator.jsonl` | 62 | 15 | 91 | 10 | 14 | 40 | **232** |
| `missing-discriminator+others.jsonl` | 2 | 3 | 4 | 1 | 0 | 0 | **10** |
| `missing-discriminator+rule+others.jsonl` | 0 | 0 | 0 | 0 | 0 | 2 | **2** |
| `missing-discriminator+trap.jsonl` | 63 | 12 | 46 | 16 | 9 | 12 | **158** |
| `missing-discriminator+trap+others.jsonl` | 8 | 0 | 5 | 0 | 1 | 1 | **15** |
| `missing-discriminator+trap+rule+others.jsonl` | 258 | 125 | 417 | 163 | 77 | 163 | **1203** |
| `missing-others.jsonl` | 228 | 60 | 196 | 79 | 84 | 51 | **698** |
| `missing-trap+rule+others.jsonl` | 215 | 38 | 386 | 54 | 44 | 153 | **890** |
| `complete.jsonl` | 534 | 139 | 929 | 138 | 128 | 353 | **2221** |
