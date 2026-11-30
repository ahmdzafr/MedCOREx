// bank/tools/check-fills.mjs — read-only pre-apply lint for authored fill files.
// Usage: node check-fills.mjs <fills.jsonl> [--overwrite]
// Exit 0 = clean, 1 = problems. Never writes anything.
// Checks (the things that have actually bitten us):
//  - JSON parses, id exists in canonical
//  - top-level keys are only id + layers
//  - layers keys are within the live five
//  - others object keys are exactly the WRONG option letters (never the answer letter)
//  - every others value starts with "<LETTER>:" and is >= MINLEN chars
//  - concept / discriminator / trap are non-empty strings >= 10 chars
//  - layers not already filled in canonical (unless --overwrite)
import fs from 'node:fs';
import { PATHS, LIVE_FIVE, filled } from './lib.mjs';

const MINLEN = 30;
const args = process.argv.slice(2);
const fillsPath = args.find((a) => !a.startsWith('--'));
const overwrite = args.includes('--overwrite');
if (!fillsPath) {
  console.error('usage: node check-fills.mjs <fills.jsonl> [--overwrite]');
  process.exit(2);
}

const can = new Map(
  fs
    .readFileSync(PATHS.canonical, 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l))
    .map((r) => [r.id, r])
);

const problems = [];
const seen = new Set();
let ok = 0;

const raw = fs.readFileSync(fillsPath, 'utf8').trim();
if (!raw) {
  console.error('ABORT — file is empty');
  process.exit(1);
}

for (const [i, line] of raw.split('\n').entries()) {
  const at = `line ${i + 1}`;
  let f;
  try {
    f = JSON.parse(line);
  } catch (e) {
    problems.push(`${at}: invalid JSON — ${e.message}`);
    continue;
  }
  if (!f.id) {
    problems.push(`${at}: missing id`);
    continue;
  }
  if (seen.has(f.id)) problems.push(`${f.id}: duplicate id inside this file`);
  seen.add(f.id);

  const rec = can.get(f.id);
  if (!rec) {
    problems.push(`${f.id}: unknown id (not in canonical)`);
    continue;
  }

  const extra = Object.keys(f).filter((k) => k !== 'id' && k !== 'layers');
  if (extra.length) problems.push(`${f.id}: non-layer top-level field(s) ${extra.join(',')}`);

  const layers = f.layers || {};
  const keys = Object.keys(layers);
  if (!keys.length) problems.push(`${f.id}: empty layers`);

  for (const k of keys) {
    if (!LIVE_FIVE.includes(k)) problems.push(`${f.id}: "${k}" is not one of ${LIVE_FIVE.join('/')}`);
    if (!overwrite && filled(rec[k])) problems.push(`${f.id}: layer "${k}" already filled (needs --overwrite)`);
    if (!filled(layers[k])) problems.push(`${f.id}: layer "${k}" is empty`);
  }

  for (const k of ['concept', 'discriminator', 'trap']) {
    const v = layers[k];
    if (v !== undefined && (typeof v !== 'string' || v.trim().length < 10)) {
      problems.push(`${f.id}: "${k}" must be a string of at least 10 chars`);
    }
  }

  if (layers.others !== undefined) {
    const o = layers.others;
    if (typeof o !== 'object' || o === null || Array.isArray(o)) {
      problems.push(`${f.id}: "others" must be an object of letter -> text`);
    } else {
      const wrong = rec.options
        .map((_, idx) => String.fromCharCode(65 + idx))
        .filter((L) => L !== rec.answer_letter)
        .sort()
        .join('');
      const got = Object.keys(o).sort().join('');
      if (got !== wrong) {
        problems.push(`${f.id}: others keys "${got}" but wrong-option letters are "${wrong}" (answer is ${rec.answer_letter})`);
      }
      for (const [L, v] of Object.entries(o)) {
        if (typeof v !== 'string' || !v.trim()) {
          problems.push(`${f.id}: others[${L}] is not a non-empty string`);
          continue;
        }
        if (!v.trimStart().startsWith(`${L}:`)) problems.push(`${f.id}: others[${L}] must start with "${L}:"`);
        if (v.trim().length < MINLEN) problems.push(`${f.id}: others[${L}] is only ${v.trim().length} chars (min ${MINLEN})`);
      }
    }
  }

  ok++;
}

if (problems.length) {
  console.error(`ABORT — ${problems.length} problem(s) in ${fillsPath}:`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`OK — ${ok} fill record(s) in ${fillsPath} (no problems)`);
