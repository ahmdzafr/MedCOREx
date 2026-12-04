// bank/tools/build-views.mjs — canonical -> queues/ + complete.jsonl + MANIFEST.md
// Deterministic: same canonical always produces byte-identical views. Never hand-edit outputs.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { buildPracticeAssets } from './build-practice-assets.mjs';
import { PATHS, LIVE_FIVE, filled } from './lib.mjs';

const records = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').map((l) => JSON.parse(l));

const byGroup = (a, b) => a.group_name.localeCompare(b.group_name) || (a.ordinal ?? 0) - (b.ordinal ?? 0) || a.id.localeCompare(b.id);
const signatureOf = (r) => {
  const layers = { concept: r.concept, discriminator: r.discriminator, trap: r.trap, rule: r.rule, others: r.others };
  const missing = LIVE_FIVE.filter((k) => !filled(layers[k]));
  return missing.length === LIVE_FIVE.length ? 'bare' : `missing-${missing.join('+')}`;
};

const queues = new Map(); // signature -> records[]
const complete = [];
for (const r of records) {
  if (r.status === 'complete' && Array.isArray(r.missing)) complete.push(r);
  else {
    const sig = signatureOf(r);
    if (!queues.has(sig)) queues.set(sig, []);
    queues.get(sig).push(r);
  }
}

// regenerate queues dir: clear stale *.jsonl first, then write current set
for (const f of fs.readdirSync(PATHS.queuesDir)) if (f.endsWith('.jsonl')) fs.unlinkSync(path.join(PATHS.queuesDir, f));
for (const [sig, recs] of [...queues.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  recs.sort(byGroup);
  fs.writeFileSync(path.join(PATHS.queuesDir, `${sig}.jsonl`), recs.map((r) => JSON.stringify(r)).join('\n') + '\n');
}

complete.sort(byGroup);
fs.writeFileSync(PATHS.complete, complete.map((r) => JSON.stringify(r)).join('\n') + '\n');

buildPracticeAssets(complete, path.join(path.dirname(PATHS.complete), 'practice'));

// ---- manifest ----
const shasum = crypto.createHash('sha256').update(fs.readFileSync(PATHS.source)).digest('hex');
const crossTab = new Map(); // signature -> {row: group->count, total}
for (const [sig, recs] of queues) {
  const row = {};
  for (const r of recs) row[r.group_name] = (row[r.group_name] || 0) + 1;
  crossTab.set(sig, { row, total: recs.length });
}
const groups = [...new Set(records.map((r) => r.group_name))].sort();
const echoCount = records.filter((r) => r.concept_echo).length;
const discImported = records.filter((r) => filled(r.discriminator)).length;
const LIVE_DISC_UNIQUE = Object.keys(JSON.parse(fs.readFileSync(PATHS.discMap, 'utf8'))).length;
const sum = (recs) => recs.length;

let md = `# Bank Work Queues — Manifest\n\n`;
md += `- Canonical: \`bank/questions.jsonl\` — **${records.length} records**\n`;
md += `- Source sha256: \`${shasum.slice(0, 32)}…\` (frozen import, byte-faithful)\n`;
md += `- Completeness standard: live-render five — ${LIVE_FIVE.join(', ')} (hook is bonus content, not counted)\n`;
md += `- Status: **complete ${complete.length}** · partial ${sum(records.filter((r) => r.status === 'partial'))} · bare ${sum(records.filter((r) => r.status === 'bare'))}\n`;
md += `- concept_echo (concept === answer text): **${echoCount}** of ${records.length} — authored-concept rule applies to all future fills\n`;
md += `- Live-vintage discriminators imported: **${discImported} of ${records.length} records** (from ${LIVE_DISC_UNIQUE} unique authored stems in the live bank — repeated stems each inherit their copy)\n\n`;
md += `Regenerate: \`node bank/tools/build-views.mjs && node bank/tools/verify.mjs all\`\n\n`;
md += `## Queues (miss-signature × group)\n\n| queue | ${groups.join(' | ')} | total |\n|---|${groups.map(() => '---').join('|')}|---|\n`;
for (const [sig, { row, total }] of [...crossTab.entries()].sort(([a], [b]) => b.total - a.total || a.localeCompare(b))) {
  md += `| \`${sig}.jsonl\` | ${groups.map((g) => row[g] || 0).join(' | ')} | **${total}** |\n`;
}
md += `| \`complete.jsonl\` | ${groups.map((g) => complete.filter((r) => r.group_name === g).length).join(' | ')} | **${complete.length}** |\n`;

fs.writeFileSync(PATHS.manifest, md);
console.log(`views rebuilt: ${queues.size} queues, complete ${complete.length}, total ${complete.length + [...queues.values()].reduce((a, r) => a + r.length, 0)}`);
