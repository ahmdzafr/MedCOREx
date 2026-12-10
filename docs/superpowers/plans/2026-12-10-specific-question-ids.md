# Specific question IDs across the bank

**Superseded:** The completed cutover uses current IDs only. The old-ID compatibility proposal below was not retained.

**Goal:** Give every MCQ currently using `GEN` in its question ID a specific content code, while keeping its old ID usable.

**Starting point:** The canonical bank contains 7,232 questions. Of the 1,643 IDs with a `GEN` segment, 549 questions already have non-`GEN` system tags and 1,094 still have `GEN` as their system. Reusing the old suffix with the new code would collide with 139 existing IDs among the 549 already tagged.

## 1. Finish system classification

- [ ] Compare the verified Parts 1–3 review with current canonical records by ID; check classifications against the question being tested before applying them.
- [ ] Review the remaining `GEN` records in the existing work packets, checking each against the current question before applying it. The current bank, rather than the original report counts, determines completion.
- [ ] For questions with no organ-system fit, use approved, explicitly defined non-organ categories. General Pathology, including cell injury and cell death, is one concrete gap. Confirm category boundaries before adding codes.
- [ ] Verify there is exactly one accepted non-`GEN` system per question in scope and each change is recorded in the repair ledger.

## 2. Preserve lookups and history when changing IDs

- [ ] Trace stored question IDs through the editor, public bank, saved quizzes, and practice progress. Ensure each user-facing reader resolves old IDs to the new ID before lookup and deduplication.
- [ ] Generate the rename table from final system tags. Keep the old suffix when available; when it collides, allocate an unused suffix deterministically. Reserve existing IDs and aliases before allocating any new ID.
- [ ] Verify that every old ID maps directly to exactly one existing question; there are no duplicate destinations for different questions, alias chains, or changes to unrelated IDs.
- [ ] Update canonical IDs, alias data, and generated bank views together. Verify unchanged question count and question content, all bank checks, and saved quizzes and practice records containing old IDs.
