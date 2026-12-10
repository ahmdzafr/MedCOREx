# MedCOREx tagging system — current state and unfinished work

Generated from the canonical bank. The question ID is the permanent lookup value. Exam group, discipline, system and topic are separate metadata.

## Summary

- Canonical records: **7,232**.
- Current system tags: **22**.
- Records still under the broad **GEN** system: **1,095**.
- Records with **Unclassified** discipline: **2,604**. The current complete-question Quiz Builder index has **1,837** distinct families under that filter.
- Distinct topic strings: **5,264**. Topic text is not a controlled hierarchy.

## How tagging works

| Field | Stored value | Use |
|---|---|---|
| ID | One canonical ID, such as SRGGIT95 | Lookup and question history. Prefixes can be historical and must not determine filters. |
| Exam group | group_id and group_name | Broad exam bucket and quiz blueprint. |
| Discipline | Derived from subject metadata and taxonomy rules | Specialty or basic-science subject. May have more than one browse label for NUT questions. |
| System | system code | Primary content area used for system filters. Current schema assigns one. |
| Topic | Free-text topic | Text search. Quality and granularity vary. |
| Status | complete, partial, bare | Teaching-layer completion, independent of classification. |

## Exam groups and current discipline labels

Counts in this table count discipline memberships. Nutrition overlap questions can contribute to two labels while remaining one bank record.

| Exam group | Discipline memberships |
|---|---|
| Medicine & Allied | Dermatology (146), Haematology (393), Musculoskeletal & Rheumatology (287), Psychiatry (92), Renal & Urology (500), Unclassified (1635) |
| Basic Sciences | Anatomy (278), Biochemistry (94), Community Medicine (115), Forensic Medicine (61), Paediatrics (14), Pathology (272), Pharmacology (656), Physiology (148) |
| Eye & ENT | Ophthalmology (225), Otorhinolaryngology (278) |
| Surgery & Allied | General Surgery (2), Unclassified (969) |
| Paediatrics | Biochemistry (6), Paediatrics (484) |
| Obstetrics & Gynaecology | Obstetrics & Gynaecology (598) |

## Current system inventory

| Code | Name | Records |
|---|---|---:|
| BRST | Breast | 31 |
| BST | Epidemiology and biostatistics | 26 |
| CNS | Central nervous system | 446 |
| CVS | Cardiovascular | 575 |
| DEV | Growth and development | 5 |
| END | Endocrine | 426 |
| ENT | Ear, nose and throat | 320 |
| EYE | Ophthalmic | 243 |
| FOR | Forensic medicine | 9 |
| GEN | General | 1,095 |
| GIT | Gastrointestinal | 789 |
| HEM | Haematology | 452 |
| INF | Infectious disease | 258 |
| MSK | Musculoskeletal | 431 |
| NUT | Nutrition | 20 |
| PSY | Psychiatry | 95 |
| REN | Renal and urinary | 587 |
| REP | Reproductive | 642 |
| RSP | Respiratory | 451 |
| SKN | Skin | 177 |
| TOX | Toxicology | 146 |
| TRM | Trauma, burns and triage | 8 |

## Unfinished classification work

### GEN system review — 1,095 records

These records still need a content judgment. Read stem, options, answer, concept, discriminator, trap and rule. Decide the primary system or document why the item belongs in a non-organ content category. The candidate suggestions in the earlier review queue are hints only. This report embeds the current canonical versions below.

### Unclassified discipline review

**2,604 records** need a specific discipline assignment. Current taxonomy derives Unclassified when subject_name repeats Medicine & Allied or Surgery & Allied, except two manually mapped Crohn questions. The NUT overlap rule adds Biochemistry and Paediatrics as browse disciplines to NUT questions; it does not duplicate records or change their source exam group. Discipline assignments should be stored explicitly when the classification is reviewed, rather than inferred from an ID prefix.

### Other known classification limits

- The GEN code is still exposed in system filters while the content review is unfinished.
- Several non-organ categories are currently carried in the system field, including BST, DEV, FOR, NUT and TRM. Decide the long-term label and inclusion rule for cross-system content before retiring GEN entirely.
- Topic strings include generic labels and answer-like strings. A topic cleanup is separate from assigning systems.
- This is a historical classification snapshot with current question IDs. Use the live bank for current system tags.

## Review every remaining GEN question

Each entry below is from bank/questions.jsonl at report generation. The current key is recorded for context, not independently validated by this tagging audit.

