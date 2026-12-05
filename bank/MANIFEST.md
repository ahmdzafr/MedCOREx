# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `f9eaa39bdadd09cb7fc0075b99935d53…` (frozen import, byte-faithful)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 5297** · partial 1158 · bare 777
- concept_echo (concept === answer text): **2319** of 7232 — authored-concept rule applies to all future fills
- Live-vintage discriminators imported: **5649 of 7232 records** (from 2787 unique authored stems in the live bank — repeated stems each inherit their copy)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 128 | 66 | 457 | 72 | 54 | 0 | **777** |
| `missing-discriminator+trap+rule+others.jsonl` | 24 | 125 | 417 | 163 | 77 | 0 | **806** |
| `missing-trap+rule+others.jsonl` | 0 | 0 | 352 | 0 | 0 | 0 | **352** |
| `complete.jsonl` | 1470 | 312 | 1828 | 363 | 353 | 971 | **5297** |
