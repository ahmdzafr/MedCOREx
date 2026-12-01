# Bank Work Queues — Manifest

- Canonical: `bank/questions.jsonl` — **7232 records**
- Source sha256: `f9eaa39bdadd09cb7fc0075b99935d53…` (frozen import, byte-faithful)
- Completeness standard: live-render five — concept, discriminator, trap, rule, others (hook is bonus content, not counted)
- Status: **complete 5000** · partial 1314 · bare 918
- concept_echo (concept === answer text): **2352** of 7232 — authored-concept rule applies to all future fills
- Live-vintage discriminators imported: **5409 of 7232 records** (from 2787 unique authored stems in the live bank — repeated stems each inherit their copy)

Regenerate: `node bank/tools/build-views.mjs && node bank/tools/verify.mjs all`

## Queues (miss-signature × group)

| queue | Basic Sciences | Eye & ENT | Medicine & Allied | Obstetrics & Gynaecology | Paediatrics | Surgery & Allied | total |
|---|---|---|---|---|---|---|---|
| `bare.jsonl` | 128 | 66 | 457 | 72 | 54 | 141 | **918** |
| `missing-discriminator+trap+rule+others.jsonl` | 24 | 125 | 417 | 163 | 77 | 99 | **905** |
| `missing-trap+rule+others.jsonl` | 0 | 0 | 386 | 0 | 0 | 23 | **409** |
| `complete.jsonl` | 1470 | 312 | 1795 | 363 | 352 | 708 | **5000** |
