// bank/tools/lib.mjs — shared constants + primitives for the bank workspace
import fs from 'node:fs';
import path from 'node:path';

export const LIVE_FIVE = ['concept', 'discriminator', 'trap', 'rule', 'others'];

// A layer value counts as filled when: non-empty trimmed string,
// or an object (non-array) with at least one non-empty-string value.
export function filled(v) {
  if (v === null || v === undefined) return false;
  if (typeof v === 'string') return v.trim().length > 0;
  if (typeof v === 'object') {
    return Object.values(v).some((x) => typeof x === 'string' && x.trim().length > 0);
  }
  return false;
}

export function norm(s) {
  return String(s).replace(/\s+/g, ' ').trim().toLowerCase();
}

const BANK = process.env.BANK_DIR || path.resolve(import.meta.dirname, '..');

export const PATHS = {
  bankDir: BANK,
  source: path.join(BANK, 'sources', 'questions-7232.jsonl'),
  discMap: path.join(BANK, 'sources', 'live-discriminator-map.json'),
  canonical: path.join(BANK, 'questions.jsonl'),
  appliedLedger: path.join(BANK, 'fills', 'applied.jsonl'),
  queuesDir: path.join(BANK, 'queues'),
  complete: path.join(BANK, 'complete.jsonl'),
  manifest: path.join(BANK, 'MANIFEST.md'),
};

export const idAliases = JSON.parse(fs.readFileSync(new URL('../id-aliases.json', import.meta.url), 'utf8'));
export const resolveQuestionId = id => Object.hasOwn(idAliases, id) ? idAliases[id] : id;
