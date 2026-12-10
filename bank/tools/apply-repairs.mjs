// bank/tools/apply-repairs.mjs — apply core-field repairs to the canonical store.
// Usage: node apply-repairs.mjs <repairs.jsonl>
// Repair format (JSONL): {"id":"...","repairs":{"answer_letter":"C","answer_index":2}}
//                       or {"id":"...","repairs":{"options":[...],"answer_letter":"C","answer_index":2}}
// - aborts on unknown id
// - validates answer_index matches answer_letter position when both are present
// - validates that options contain two to five non-empty strings when present
// - appends to fills/repairs.jsonl (append-only, never rewritten)
// - recomputes missing/status/concept_echo for touched records, then rebuilds views
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { PATHS, LIVE_FIVE, filled, norm } from './lib.mjs';

import { systemNames } from './taxonomy.mjs';

const args = process.argv.slice(2);
const repairsPath = args.find((a) => !a.startsWith('--'));
if (!repairsPath) { console.error('usage: node apply-repairs.mjs <repairs.jsonl>'); process.exit(2); }

const records = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const byId = new Map(records.map((r) => [r.id, r]));

const repairs = fs.readFileSync(repairsPath, 'utf8').trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));

// ---- validation: abort before touching anything ----
const errors = [];
for (const r of repairs) {
  if (!byId.has(r.id)) { errors.push(`unknown id: ${r.id}`); continue; }
  const rep = r.repairs || {};
  const validFields = ['answer_letter', 'answer_index', 'answer_text', 'options', 'group_id', 'group_name', 'subject_id', 'subject_name', 'system', 'stem', 'rule', 'concept', 'discriminator', 'trap', 'others', 'hook', 'key_conflict'];
  const bad = Object.keys(rep).filter((k) => !validFields.includes(k));
  if (bad.length) errors.push(`${r.id}: unknown repair field(s) ${bad.join(',')}`);
  if ('key_conflict' in rep && rep.key_conflict !== 0) errors.push(`${r.id}: repairs can only clear key_conflict`);
  if (rep.options) {
    if (!Array.isArray(rep.options) || (rep.options.length < 2 || rep.options.length > 5)) errors.push(`${r.id}: options must contain two to five entries`);
    else if (!rep.options.every((o) => typeof o === 'string' && o.trim().length > 0)) errors.push(`${r.id}: all options must be non-empty strings`);
  }
  const cur = byId.get(r.id);
  const updated = { ...cur, ...rep };
  if (['options', 'answer_letter', 'answer_index'].some(key => key in rep) &&
      (!Number.isInteger(updated.answer_index) || updated.answer_index < 0 ||
        updated.answer_index >= updated.options?.length ||
        updated.answer_letter !== 'ABCDE'[updated.answer_index])) {
    errors.push(`${r.id}: answer index and letter must identify the same available option`);
  }
  if (rep.answer_text !== undefined && updated.options?.[updated.answer_index] !== rep.answer_text) {
    errors.push(`${r.id}: answer_text must match the keyed option`);
  }
  if (['group_id', 'group_name', 'subject_id', 'subject_name'].some(key => key in rep) &&
      !records.some(row => ['group_id', 'group_name', 'subject_id', 'subject_name'].every(key => row[key] === updated[key]))) {
    errors.push(`${r.id}: unknown subject and group combination`);
  }
  if ('system' in rep && !Object.hasOwn(systemNames, updated.system) && !records.some(row => row.system === updated.system)) {
    errors.push(`${r.id}: unknown system code`);
  }
  // A repair must change each declared field.
  for (const [k, v] of Object.entries(rep)) {
    if (JSON.stringify(cur[k]) === JSON.stringify(v)) errors.push(`${r.id}: field "${k}" already has this value (no-op repair)`);
  }
}
if (errors.length) { console.error(`ABORT — ${errors.length} problem(s):`); for (const e of errors) console.error('  ' + e); process.exit(1); }

// ---- apply ----
let touched = 0;
for (const r of repairs) {
  const rec = byId.get(r.id);
  const rep = r.repairs || {};
  for (const [k, v] of Object.entries(rep)) rec[k] = v;
  // recompute derived fields
  const layers = { concept: rec.concept, discriminator: rec.discriminator, trap: rec.trap, rule: rec.rule, others: rec.others };
  rec.missing = LIVE_FIVE.filter((k) => !filled(layers[k]));
  rec.status = rec.missing.length === 0 ? 'complete' : rec.missing.length === LIVE_FIVE.length ? 'bare' : 'partial';
  const answerOpt = Array.isArray(rec.options) ? rec.options[rec.answer_index] : undefined;
  rec.concept_echo = filled(rec.concept) && filled(answerOpt) && norm(rec.concept) === norm(answerOpt);
  touched++;
}

fs.writeFileSync(PATHS.canonical, records.map((r) => JSON.stringify(r)).join('\n') + '\n');

// audit trail: record every repaired (id, field) pair so verify can distinguish
// authorized repairs from corruption. Append-only; never rewritten.
fs.mkdirSync(path.dirname(PATHS.appliedLedger), { recursive: true });
const repairLedger = path.join(path.dirname(PATHS.appliedLedger), 'repair-ledger.jsonl');
const ledger = repairs.map((r) => JSON.stringify({ id: r.id, fields: Object.keys(r.repairs || {}), applied_at: new Date().toISOString() })).join('\n') + '\n';
fs.appendFileSync(repairLedger, ledger);
console.log(`applied ${touched} repair record(s) to canonical; repair ledger updated`);

const r = spawnSync(process.execPath, [path.join(import.meta.dirname, 'build-views.mjs')], { env: process.env, stdio: 'inherit' });
process.exit(r.status ?? 1);
