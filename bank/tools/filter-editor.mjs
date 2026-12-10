// Query the canonical bank for editorial review. Outputs CSV or full JSONL.
import fs from 'node:fs';
import { disciplinesFor } from './taxonomy.mjs';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: {
    id: { type: 'string' },
    'exam-group': { type: 'string' },
    discipline: { type: 'string' },
    system: { type: 'string' },
    topic: { type: 'string' },
    status: { type: 'string' },
    explanations: { type: 'string' },
    format: { type: 'string', default: 'csv' },
  },
});

if (!['csv', 'jsonl'].includes(values.format)) throw new Error('Format must be csv or jsonl.');
if (values.status && !['complete', 'partial', 'bare'].includes(values.status)) {
  throw new Error('Status must be complete, partial, or bare.');
}
if (values.explanations && !['full', 'partial', 'none', 'missing'].includes(values.explanations)) {
  throw new Error('Explanations must be full, partial, none, or missing.');
}

const questions = fs.readFileSync(new URL('../questions.jsonl', import.meta.url), 'utf8')
  .trim().split('\n').map(line => JSON.parse(line));

const normalized = value => String(value ?? '').trim().toLowerCase();
const matches = (query, ...fields) => !query || fields.some(field => normalized(field) === normalized(query));
const csv = value => '"' + String(value ?? '').replaceAll('"', '""') + '"';
const columns = ['id', 'exam_group', 'discipline', 'system', 'topic', 'status', 'explanation_coverage', 'stem'];

if (values.format === 'csv') console.log(columns.join(','));
for (const q of questions) {
  const disciplines = disciplinesFor(q);
  const discipline = disciplines.join(' · ');
  const wrong = q.options.map((_, index) => 'ABCDE'[index]).filter(letter => letter !== q.answer_letter);
  const missing = wrong.filter(letter => !q.others?.[letter]?.trim());
  const coverage = missing.length === 0 ? 'full' : missing.length === wrong.length ? 'none' : 'partial';
  if (!matches(values.id && values.id.toUpperCase(), q.id) ||
      !matches(values['exam-group'], q.group_name, q.group_id) ||
      !matches(values.discipline, ...disciplines) ||
      !matches(values.system, q.system) ||
      !normalized(q.topic).includes(normalized(values.topic)) ||
      !matches(values.status, q.status) ||
      (values.explanations === 'missing' ? !missing.length : !matches(values.explanations, coverage))) continue;

  const row = { ...q, exam_group: q.group_name, discipline, disciplines, explanation_coverage: coverage,
    missing_explanation_letters: missing };
  console.log(values.format === 'jsonl' ? JSON.stringify(row) : columns.map(column => csv(row[column])).join(','));
}
