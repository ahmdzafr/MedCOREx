# Key conflicts — records where the answer key or option set was wrong

The original 16 conflicts below were **repaired** on 2026-11-30 via `bank/fills/repair-ledger.jsonl` (applied through `bank/tools/apply-repairs.mjs`, authorized in gate G1). Further repairs corrected `RENREN0R`'s options, `HEMHEM2C`'s answer key, `MEDGEN77`'s answer key, and `PHMCNS0B`'s options and answer key. All 20 records now have the five required live layers and are marked complete.

| id | stem topic | key said | repaired to | basis |
|---|---|---|---|---|
| PTHEND08 | Addison disease electrolyte pattern | D — low Na, low K | C — low Na, high K | Aldosterone deficiency retains K; record's own `rule` states K is retained |
| PHYCVS0G | Shock with low CVP, low CO, low SVR | D — obstructive shock | A — anaphylactic (distributive) | Low SVR defines distributive shock; record's own `rule` argues anaphylaxis |
| PHYGEN0A | Mondor disease of the breast | B — duct ectasia | D — superficial thrombophlebitis | Record's own `rule` defines Mondor as thrombophlebitis of breast veins |
| PHYGEN0N | Shock after road traffic accident | B — cardiogenic | C — haemorrhagic | Post-RTA shock is haemorrhagic until proven otherwise; record's own `rule` |
| PHMCVS0V | Mechanism of action of valsartan | A — xanthine oxidase inhibitor | C — ARB | Valsartan is an AT1 blocker; record's own `rule` describes AT1 blockade |
| PTHHEM03 | Penicillin-induced haemolytic anaemia | C — type III | B — type II | Drug-induced haemolysis is antibody-mediated cytotoxicity (type II) |
| PTHREN0B | Amyloid in multiple myeloma | D — transthyretin | B — AL (light chain) | Myeloma produces AL amyloid; record's own `rule` says AL |
| PTHREN0D | Polyuria, hypernatraemia, no response to water deprivation | D — primary polydipsia | B — nephrogenic DI | No response to water deprivation = nephrogenic DI; record's own `rule` |
| PHMGEN0J | Enzyme inhibited by aspirin | (peritoneum options) | COX enzyme options | Options were peritoneum structures; replaced with COX/Lipoxygenase/CYP450/PLA2 |
| EYEEYE03 | First examination in a childhood squint | B — fundus examination | A — monocular visual acuity | Record's own `rule` says visual acuity is first step in squint work-up |
| ANTGEN1H | Thenar space nerve compression | A — axillary nerve | B — median nerve | Thenar space supplied by median nerve; record's own `rule` confirms |
| PTHGIT0Q | Pancreatic ductal adenocarcinoma | C — TP53 | B — KRAS | KRAS mutated in >90% of PDAC; record's own `rule` states KRAS |
| PTHGIT18 | Coeliac disease picture | D — tropical sprue | A — coeliac disease | Villous atrophy + IELs + dermatitis herpetiformis = coeliac; record's own `rule` |
| PTHGIT0M | Dermatitis herpetiformis | (EEG wave options) | DH/Psoriasis/Lichen planus/Pemphigus | Options were EEG waves; replaced with dermatological conditions, answer A |
| PHMCVS1L | HTN + T2DM + microalbuminuria | (chemo agent options) | ACEi/ARB/HCTZ/Amlodipine | Options were chemo agents; replaced with antihypertensives, answer A |
| PHMCNS0B | HELLP syndrome at 30 weeks | A — complete steroid course then deliver | B — stabilize and proceed to prompt delivery; give steroids only if they do not delay delivery | HELLP requires prompt delivery after stabilization; corticosteroids must not postpone indicated delivery |
| ENTENT0U | Age in acute suppurative otitis media | ("months"/"years") | 6 mo / 1.5 yr / 5 yr / 10 yr | Numerals stripped from options; rule says peaks 6–24 months, answer B |
| RENREN0R | Cause of bladder squamous cell carcinoma | A — options were unrelated drug names | A — schistosomiasis option restored; distractors now match the question | Original options contradicted the stem and rule; answer letter A retained |
| HEMHEM2C | Malaria species with crescent-shaped gametocytes | C — *P. malariae* | B — *P. falciparum* | Crescent gametocytes are characteristic of *P. falciparum*; the original key contradicted the stem and rule |
| MEDGEN77 | Reperfusion after STEMI in a patient who took sildenafil | B — fibrinolysis should be avoided | C — neither PCI nor fibrinolysis is contraindicated by sildenafil | Sildenafil contraindicates nitrates, not reperfusion; select PCI/fibrinolysis by standard STEMI criteria |

`RENREN0R`'s `answer_text` still contains the imported value `Aspirin`, `HEMHEM2C`'s still says `Plasmodium malariae`, `MEDGEN77`'s still says `Fibrinolysis`, and `PHMCNS0B`'s still says `Start MgSO4, give betamethasone × 2 doses 24 h apart, then deliver`; the authorized repair tool does not support editing that field. Their answer keys and rules are corrected, and all required layers are complete.
