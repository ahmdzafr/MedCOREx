# Question Bank Quality Plan

Scope starts with the 5,000 fully explained questions served to learners.

1. **Automate the baseline.** Run `node bank/tools/verify.mjs all` and `node bank/tools/audit-quality.mjs --json`. The latter provides question IDs and evidence. Run both again after each approved repair batch.
2. **Resolve grading risks first.** Compare the answer index, option text, recorded rationale, and individual distractor explanations. Verify clinical judgments against appropriate primary references. Separate stale metadata from wrong answer keys.
3. **Audit classification.** Review subject, discipline, and system tags against the concept tested. Distinguish multidisciplinary items from misclassified items. Verify both flagged items and a sample from every group.
4. **Improve item quality.** Review duplicates for meaningful differences, rewrite conspicuous option-length cues without adding filler, and check each explanation layer for accuracy, relevance, and consistency.
5. **Record decisions.** Track question ID, finding, evidence, proposed or approved change, and verification status. Report unresolved items and coverage. Structural pass results do not certify clinical accuracy.

The initial length check counts words. The longest-choice score splits credit uniformly among tied longest options. Random guessing uses each item's option count. Flag for review when the keyed option is at least three words longer and at least 1.5 times the length of the next-longest option.

## Batch 06 — exact repeats

The generated index links 153 repeats to a representative question. A repeat must match normalized stem, option set, keyed option text, subject group, discipline, and system. Regular practice and Stats skip untouched copies, while answered, flagged, and in-progress copies remain in scope. Existing saved quizzes still resolve every original ID. No source question or historical answer is removed.
