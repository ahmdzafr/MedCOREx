import fs from 'node:fs';
import { PATHS, norm, filled } from './lib.mjs';

const ledgerPath = new URL('../fills/concept-echoes-reviewed.jsonl', import.meta.url);
const ledgers = fs.existsSync(ledgerPath)
  ? fs.readFileSync(ledgerPath, 'utf8').split('\n').filter(Boolean).map(JSON.parse)
  : [];
const replacements = new Map(ledgers.map(({ id, concept }) => [id, concept]));
const records = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').map(JSON.parse);
let changed = 0;

for (const record of records) {
  const replacement = replacements.get(record.id);
  if (!replacement) continue;
  const answer = record.options?.[record.answer_index];
  if (!record.key_conflict && filled(record.concept) && filled(answer) && norm(record.concept) === norm(answer)) {
    record.concept = replacement;
    changed++;
  }
}

if (changed) {
  fs.writeFileSync(PATHS.canonical, records.map(record => JSON.stringify(record)).join('\n') + '\n');
  console.log(`Updated ${changed} reviewed concepts.`);
} else {
  console.log('No reviewed concept echoes remain.');
}
