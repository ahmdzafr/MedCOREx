# Key conflicts — records where the answer key is medically wrong

These records cannot be completed honestly: writing `others` means writing "why this option dies" for every wrong option, and where the key itself is wrong that would require a false statement. They are skipped, left `partial`, and listed here for a decision. Fixing a key is a content edit to the frozen source, which is outside the fill pipeline.

| id | stem topic | key says | medicine says | why |
|---|---|---|---|---|
| PTHEND08 | Addison disease electrolyte pattern | D — low sodium **and low potassium** | C — low sodium, **high** potassium | Aldosterone deficiency retains potassium; the record's own `rule` states potassium is retained, contradicting its key. |
| PHYCVS0G | Shock with low CVP, low CO, low SVR | D — obstructive shock | A — anaphylactic (distributive) shock | Low SVR defines distributive shock; obstructive shock gives a raised CVP. The record's own `rule` argues for anaphylaxis. |
| PHYGEN0A | Mondor disease of the breast | B — duct ectasia | D — superficial thrombophlebitis | The record's own `rule` states Mondor disease *is* superficial thrombophlebitis of breast veins, then keys duct ectasia. |
| PHYGEN0N | Shock a few hours after a road traffic accident | B — cardiogenic | C — haemorrhagic (hypovolaemic) | The record's own `rule` opens "haemorrhagic shock until proven otherwise" and calls cardiogenic uncommon, then keys cardiogenic. |
| PHMCVS0V | Mechanism of action of valsartan | A — xanthine oxidase inhibitor | C — angiotensin II receptor blocker | Valsartan is an ARB; the record's own `rule` describes AT1 blockade. Option A describes allopurinol. |
| PTHHEM03 | Penicillin-induced haemolytic anaemia, hypersensitivity type | C — type III | B — type II | Drug-induced haemolysis is antibody-mediated cytotoxicity; the record's own `rule` says type II. |
| PTHREN0B | Amyloid in multiple myeloma | D — transthyretin | B — AL (light chain) | Myeloma produces AL amyloid; the record's own `rule` says AL, then keys transthyretin. |
| PTHREN0D | Polyuria, hypernatraemia, no response to water deprivation | D — primary polydipsia | B — nephrogenic diabetes insipidus | Primary polydipsia concentrates urine after deprivation; the record's own `rule` describes nephrogenic DI. |
| PHMGEN0J | Enzyme inhibited by aspirin in eicosanoid synthesis | A — greater omentum | (no valid option) | Options are peritoneal structures; the question asks for cyclooxygenase. |
| EYEEYE03 | First examination in a childhood squint | B — fundus examination | A — monocular visual acuity | The record's own `rule` says "the first step in every squint work-up is recording the visual acuity of each eye separately", then keys fundus. |
| ENTENT0U | Most likely age in acute suppurative otitis media | B — "years" | (option text corrupted) | The four options read "months", "years", "years", "years" — the numerals were stripped in the source, so no option is a usable statement. |
