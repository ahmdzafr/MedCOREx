# Question bank editor filters

The existing question ID is the only question identifier. Filter the current
metadata independently of the ID prefix.

| Field | Meaning | Crohn disease example |
| --- | --- | --- |
| Exam group | Broad exam grouping used to assemble quizzes | Surgery & Allied |
| Discipline | Specialty used to organize the question | General Surgery |
| System | Organ system recorded in the bank | GIT |
| Topic | Existing topic label | Crohn's disease |

Use the command from the repository root or pass an absolute script path.
Defaults to CSV for spreadsheet review. Use JSONL for full records with their
options, keys, and teaching layers.

```sh
node bank/tools/filter-editor.mjs --id SRGGIT95
node bank/tools/filter-editor.mjs --exam-group surgery --system GIT --explanations missing
node bank/tools/filter-editor.mjs --discipline "General Surgery" --topic crohn --format jsonl
```

Exam group accepts its code or name. System accepts the bank's system code.
Topic supports substring matching. All filters combine. Status accepts
`complete`, `partial`, or `bare`. Explanation coverage accepts `full`,
`partial`, `none`, or `missing` (both partial and none).

Where the legacy subject repeats a broad Allied group, the editor shows
Unclassified unless a specific discipline has been assigned in the editor
mapping. Start with the existing fields and classify more records as they are
reviewed. The filter reads the canonical bank and does not apply edits.
