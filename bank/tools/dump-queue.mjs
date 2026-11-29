// bank/tools/dump-queue.mjs — print the first N queue records, skipping known-bad ids.
// Usage: node dump-queue.mjs <queue.jsonl> [n=25]
// Skip list: bank/SKIP-IDS.txt (one id per line, # comments allowed)
import fs from 'node:fs';
import path from 'node:path';
import { PATHS } from './lib.mjs';

const qPath = process.argv[2];
const n = Number(process.argv[3] || 25);
if (!qPath) { console.error('usage: node dump-queue.mjs <queue.jsonl> [n]'); process.exit(2); }

const skipFile = path.join(path.dirname(PATHS.canonical), 'SKIP-IDS.txt');
const skip = new Set(
  fs.existsSync(skipFile)
    ? fs.readFileSync(skipFile, 'utf8').split('\n').map((l) => l.split('#')[0].trim()).filter(Boolean)
    : []
);

const L = String.fromCharCode;
const recs = fs.readFileSync(qPath, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
const picked = recs.filter((r) => !skip.has(r.id)).slice(0, n);

for (const r of picked) {
  console.log('=== ' + r.id + ' | ' + r.subject_name + ' / ' + String(r.topic).slice(0, 70));
  console.log('Q: ' + r.stem);
  r.options.forEach((o, i) => console.log('  ' + L(65 + i) + ') ' + o));
  console.log('ANS: ' + r.answer_letter);
  console.log('RULE: ' + String(r.rule || '').slice(0, 460));
  console.log();
}
console.error('picked ' + picked.length + ' of ' + recs.length + ' (skipped ' + (recs.length - picked.length) + ' total incl. tail)');
