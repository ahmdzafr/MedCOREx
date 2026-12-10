// bank/tools/apply-fills.mjs — apply authored layer fills to the canonical store, safely.
// Usage: node apply-fills.mjs <fills.jsonl> [--overwrite]
// Fills format (JSONL): {"id":"...","layers":{"others":{...},"trap":"..."}}
// - aborts on unknown id, non-layer field, or (without --overwrite) filling an already-filled layer
// - recomputes missing/status/concept_echo for touched records, then rebuilds views
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { PATHS, LIVE_FIVE, filled, norm } from './lib.mjs';

const args = process.argv.slice(2);
const fillsPath = args.find((a) => !a.startsWith('--'));
const overwrite = args.includes('--overwrite');
if (!fillsPath) { console.error('usage: apply-fills.mjs <fills.jsonl> [--overwrite]'); process.exit(2); }

const records = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const byId = new Map(records.map((r) => [r.id, r]));

const fills = fs.readFileSync(fillsPath, 'utf8').trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));

// ---- validation: abort before touching anything ----
const errors = [];
for (const f of fills) {
  if (!byId.has(f.id)) errors.push(`unknown id: ${f.id}`);
  const bad = Object.keys(f).filter((k) => k !== 'id' && k !== 'layers');
  if (bad.length) errors.push(`${f.id}: non-layer top-level field(s) ${bad.join(',')} — fills may only set id + layers`);
  for (const [k, v] of Object.entries(f.layers || {})) {
    if (!LIVE_FIVE.includes(k)) errors.push(`${f.id}: "${k}" is not one of ${LIVE_FIVE.join('/')}`);
    if (!overwrite && byId.has(f.id) && filled(byId.get(f.id)[k])) errors.push(`${f.id}: layer "${k}" already filled (use --overwrite to replace)`);
    if (!filled(v)) errors.push(`${f.id}: fill for "${k}" is empty`);
  }
}
if (errors.length) { console.error(`ABORT — ${errors.length} problem(s):`); for (const e of errors) console.error('  ' + e); process.exit(1); }

// ---- apply ----
let touched = 0;
for (const f of fills) {
  const rec = byId.get(f.id);
  for (const [k, v] of Object.entries(f.layers)) rec[k] = v;
  const layers = { concept: rec.concept, discriminator: rec.discriminator, trap: rec.trap, rule: rec.rule, others: rec.others };
  rec.missing = LIVE_FIVE.filter((k) => !filled(layers[k]));
  rec.status = rec.missing.length === 0 ? 'complete' : rec.missing.length === LIVE_FIVE.length ? 'bare' : 'partial';
  const answerOpt = Array.isArray(rec.options) ? rec.options[rec.answer_index] : undefined;
  rec.concept_echo = filled(rec.concept) && filled(answerOpt) && norm(rec.concept) === norm(answerOpt);
  touched++;
}

fs.writeFileSync(PATHS.canonical, records.map((r) => JSON.stringify(r)).join('\n') + '\n');

// audit trail: record every applied (id, layer) pair so verify can distinguish
// authorized fills from corruption. Append-only; never rewritten.
fs.mkdirSync(path.dirname(PATHS.appliedLedger), { recursive: true });
const ledger = fills.map((f) => JSON.stringify({ id: f.id, keys: Object.keys(f.layers), applied_at: new Date().toISOString() })).join('\n') + '\n';
fs.appendFileSync(PATHS.appliedLedger, ledger);
console.log(`applied ${touched} fill record(s) to canonical; ledger updated`);

const r = spawnSync(process.execPath, [path.join(import.meta.dirname, 'build-views.mjs')], { env: process.env, stdio: 'inherit' });
process.exit(r.status ?? 1);
