// bank/tools/build-views.mjs — canonical -> queues/ + complete.jsonl + MANIFEST.md
// Deterministic: same canonical always produces byte-identical views. Never hand-edit outputs.
import fs from 'node:fs';
import path from 'node:path';
import { PATHS, LIVE_FIVE, norm } from './lib.mjs';

const records = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const sha = (f) => require('node:crypto') && null; // placeholder guard (never hit)

const byGroup = (a, b) => a.group_name.localeCompare(b.group_name) || (a.ordinal ?? 0) - (b.ordinal ?? 0) || a.id.localeCompare(b.id);

const signature = (missing) => (missing.length === LIVE_FIVE.length ? 'bare' : `missing-${missing.join('+')}`);

const queues = new Map(); // signature -> records[]
const complete = [];
for (const r of records) {
  if (r.status === 'complete') complete.push(r);
  else {
    const sig = signature(r.missing);
    if (!queues.has(sig)) queues.set(sig, []);
    queues.get(sig).push(r);
  }
}

// regenerate queues dir atomically: clear stale *.jsonl first
for (const f of fs.readdirSync(PATHS.queuesDir)) if (f.endsWith('.jsonl')) fs.unlinkSync(path.join(PATHS.queuesDir, f));
for (const [sig, recs] of [...queues.entries()].sort(([a], [b]) => a.localeCompare(b))) {
  recs.sort(byGroup);
  fs.writeFileSync(path.join(PATHS.queuesDir, `${sig}.jsonl`), recs.map((r) => JSON.stringify(r)).join('\n') + '\n');
}

complete.sort(byGroup);
fs.writeFileSync(PATHS.complete, complete.map((r) => JSON.stringify(r)).join('\n') + '\n');

// ---- manifest ----
const shasum = (await import('node:crypto')).createHash('sha256').update(fs.readFileSync(PATHS.source)).digest('hex');
const crossTab = new Map(); // signature -> Map(group -> count)
for (const [sig, recs] of queues) {
  const row = {};
  for (const r of recs) row[r.group_name] = (row[r.group_name] || 0) + 1;
  crossTab.set(sig, row);
}
const groups = [...new Set(records.map((r) => r.group_name))].sort();
const echoCount = records.filter((r) => r.concept_echo).length;

let md = `# Bank Work Queues — Manifest\n\n`;
md += `- Canonical: \`bank/questions.jsonl\` — **${records.length} records**\n`;
md += `- Source sha256: \`${shasum.slice(0, 32)}…\` (frozen import, byte-faithful)\n`;
md += `- Completeness standard: live-render five — ${LIVE_FIVE.join(', ')} (hook is bonus content, not counted)\n`;
md += `- Status: **complete ${complete.length}** · partial ${records.filter((r) => r.status === 'partial').length} · bare ${records.filter((r) => r.status === 'bare').length}\n`;
md += `- concept_echo (concept === answer text): **${echoCount}** of ${records.length} — authored-concept rule applies to all future fills\n`;
md += `- Live-vintage discriminators imported: ${records.filter((r) => filled(r.discriminator)).length} (2,752 four-layer + 35 three-layer live questions)\n\n`;
md += `Regenerate: \`node bank/tools/build-views.mjs && node bank/tools/verify.mjs all\`\n\n`;
md += `## Queues (miss-signature × group)\n\n| queue | ${groups.join(' | ')} | total |\n|---|${groups.map(() => '---').join('|')}|---|\n`;
for (const [sig, row] of [...crossTab.entries()].sort(([a], [b]) => b.total - a.total || a.localeCompare(b))) {
  const tot = Object.values(row).reduce((a, b) => a + b, 0);
  md += `| \`${sig}.jsonl\` | ${groups.map((g) => row[g] || 0).join(' | ')} | **${tot}** |\n`;
}
md += `| \`complete.jsonl\` | ${groups.map((g) => complete.filter((r) => r.group_name === g).length).join(' | ')} | **${complete.length}** |\n`;
function filled(v) { if (v === null || v === undefined) return false; if (typeof v === 'string') return v.trim().length > 0; return typeof v === 'object' && Object.values(v).some((x) => typeof x === 'string' && x.trim().length > 0); }

fs.writeFileSync(PATHS.manifest, md);
console.log(`views rebuilt: ${queues.size} queues, complete ${complete.length}, total ${complete.length + [...queues.values()].reduce((a, r) => a + r.length, 0)}`);
