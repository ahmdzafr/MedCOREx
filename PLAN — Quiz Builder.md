# Custom Quiz Builder

The builder is a Mocks & Drills resource and a shortcut inside the MedCORE Question Bank. It can draw from the six subject groups, with optional Discipline and System filters.

1. Optionally choose a subject group, discipline, and system, plus an MCQ count with 25 as the initial count. Show the live number of unique questions available and validate the count before starting.
2. Shuffle the selected subject's questions and sample without replacement, counting repeated stems only once. Store the ordered question IDs under a unique quiz ID so a reload preserves the set.
3. Open the existing practice screen. Each answer grades immediately and shows the five-layer breakdown. Keep the timer, flags, search, and review controls.
4. Show correct, incorrect, and unanswered totals on Finish. List saved quizzes in the builder with their completion counts, so a learner can resume or review them.
5. Save quiz definitions and progress with existing account sync. Keep quiz attempts separate from subject-wide progress and coverage. If a question disappears from the bank, resume with the remaining questions and show the updated count.

Discipline and System values come from the generated practice index. Identical normalized stems share a global family ID, including across subject groups, so the count and random sample stay unique when filters span groups.

Verify exact counts, filter combinations, repeat-stem handling, route reloads, and grading through the shared practice screen.
