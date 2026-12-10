// bank/tools/build-canonical.mjs — source baseline + discriminator map -> bank/questions.jsonl
// Reads each source record verbatim, adds exactly four derived fields, writes JSONL.
import fs from 'node:fs';
import { PATHS, LIVE_FIVE, filled, norm } from './lib.mjs';

const discMap = JSON.parse(fs.readFileSync(PATHS.discMap, 'utf8'));

const out = [];
for (const line of fs.readFileSync(PATHS.source, 'utf8').trim().split('\n')) {
  const rec = JSON.parse(line);
  const discriminator = discMap[norm(rec.stem)] ?? null;

  const layers = {
    concept: rec.concept,
    discriminator,
    trap: rec.trap,
    rule: rec.rule,
    others: rec.others,
  };
  const missing = LIVE_FIVE.filter((k) => !filled(layers[k]));
  const status = missing.length === 0 ? 'complete' : missing.length === LIVE_FIVE.length ? 'bare' : 'partial';
  const answerOpt = Array.isArray(rec.options) ? rec.options[rec.answer_index] : undefined;
  const concept_echo = filled(rec.concept) && filled(answerOpt) && norm(rec.concept) === norm(answerOpt);

  out.push(JSON.stringify({ ...rec, discriminator, missing, status, concept_echo }));
}

fs.writeFileSync(PATHS.canonical, out.join('\n') + '\n');
console.log(`canonical written: ${out.length} records`);
