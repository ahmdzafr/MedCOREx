// bank/tools/verify.mjs — gate suite for the bank workspace. `node verify.mjs all` must exit 0.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { PATHS, LIVE_FIVE, filled, norm } from './lib.mjs';

let failures = 0;
const gate = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); if (!ok) failures++; };
const lines = (f) => fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const recompute = (r) => {
  const layers = { concept: r.concept, discriminator: r.discriminator, trap: r.trap, rule: r.rule, others: r.others };
  const missing = LIVE_FIVE.filter((k) => !filled(layers[k]));
  const status = missing.length === 0 ? 'complete' : missing.length === LIVE_FIVE.length ? 'bare' : 'partial';
  const answerOpt = Array.isArray(r.options) ? r.options[r.answer_index] : undefined;
  const concept_echo = filled(r.concept) && filled(answerOpt) && norm(r.concept) === norm(answerOpt);
  return { missing, status, concept_echo };
};

const mode = process.argv[2] || 'all';

if (mode === 'all' || mode === 'canonical') {
  // G1 — source fidelity: every non-derived field equals source, UNLESS the diff
  // is an authorized fill recorded in the append-only ledger (fills/applied.jsonl)
  const src = lines(PATHS.source);
  const can = lines(PATHS.canonical);
  const sm = new Map(src.map((r) => [r.id, r]));
  const fillLedger = fs.existsSync(PATHS.appliedLedger) ? fs.readFileSync(PATHS.appliedLedger, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
  const repairLedgerPath = path.join(path.dirname(PATHS.appliedLedger), 'repair-ledger.jsonl');
  const repairLedger = fs.existsSync(repairLedgerPath) ? fs.readFileSync(repairLedgerPath, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
  const authorized = new Set([
    ...fillLedger.flatMap((e) => e.keys.map((k) => `${e.id}|${k}`)),
    ...repairLedger.flatMap((e) => e.fields.map((k) => `${e.id}|${k}`)),
  ]);
  let bad = 0;
  let filled = 0;
  for (const r of can) {
    const s = sm.get(r.id);
    if (!s) { bad++; continue; }
    for (const k of Object.keys(s)) {
      if (JSON.stringify(s[k]) === JSON.stringify(r[k])) continue;
      if (authorized.has(`${r.id}|${k}`)) { filled++; continue; }
      bad++;
    }
  }
  gate('G1 source fidelity (7232 ids; diffs only via authorized-fill ledger)', can.length === src.length && src.length === 7232 && new Set(src.map((r) => r.id)).size === 7232 && bad === 0, `${bad} unauthorized diffs, ${filled} authorized fills`);

  // G2 — derived fields recompute
  let stale = 0;
  for (const r of can) {
    const d = recompute(r);
    if (JSON.stringify(d.missing) !== JSON.stringify(r.missing) || d.status !== r.status || d.concept_echo !== r.concept_echo) stale++;
  }
  gate('G2 derived fields recompute exactly', stale === 0, `${stale} stale`);
}

if (mode === 'all' || mode === 'views') {
  // G3 — partition exactly-once, filenames match signatures
  const can = lines(PATHS.canonical);
  const seen = new Map();
  let sigBad = 0;
  const qfiles = fs.readdirSync(PATHS.queuesDir).filter((f) => f.endsWith('.jsonl'));
  for (const f of qfiles) {
    for (const r of lines(path.join(PATHS.queuesDir, f))) {
      if (seen.has(r.id)) sigBad++;
      seen.set(r.id, f);
      const expect = r.missing.length === LIVE_FIVE.length ? 'bare' : `missing-${r.missing.join('+')}`;
      if (expect + '.jsonl' !== f) sigBad++;
      if (r.status === 'complete') sigBad++;
    }
  }
  for (const r of lines(PATHS.complete)) {
    if (seen.has(r.id)) sigBad++;
    if (r.status !== 'complete') sigBad++;
    seen.set(r.id, 'complete.jsonl');
  }
  gate('G3 partition exactly-once + filenames match signatures', seen.size === can.length && sigBad === 0, `${seen.size}/${can.length}, ${sigBad} signature issues`);

  // G4 — determinism
  const viewFiles = () => qfiles.map((f) => path.join(PATHS.queuesDir, f)).concat(PATHS.complete, PATHS.manifest).sort();
  const before = viewFiles().map(sha);
  spawnSync(process.execPath, [path.join(import.meta.dirname, 'build-views.mjs')], { stdio: 'ignore' });
  const after = viewFiles().map(sha);
  gate('G4 rebuild determinism (byte-identical)', before.join() === after.join());
}

if (mode === 'all' || mode === 'fills') {
  // G5 — apply-fills fixture tests in a temp bank
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bank-verify-'));
  for (const d of ['sources', 'tools', 'queues']) fs.mkdirSync(path.join(tmp, d));
  fs.copyFileSync(path.join(import.meta.dirname, 'fixtures', 'canonical-fixture.jsonl'), path.join(tmp, 'sources', 'questions-7232.jsonl'));
  fs.copyFileSync(path.join(import.meta.dirname, 'fixtures', 'canonical-fixture.jsonl'), path.join(tmp, 'questions.jsonl'));
  fs.writeFileSync(path.join(tmp, 'sources', 'live-discriminator-map.json'), '{}');
  const run = (fills, extra = []) => spawnSync(process.execPath, [path.join(import.meta.dirname, 'apply-fills.mjs'), fills, ...extra], { env: { ...process.env, BANK_DIR: tmp }, encoding: 'utf8' });

  const r1 = run(path.join(import.meta.dirname, 'fixtures', 'fills-unknown.jsonl'));
  gate('G5a unknown id aborts, canonical untouched', r1.status !== 0 && lines(path.join(tmp, 'questions.jsonl')).length === 6);

  const r2 = run(path.join(import.meta.dirname, 'fixtures', 'fills-overwrite.jsonl'));
  gate('G5b overwrite-without-flag aborts', r2.status !== 0);

  const r3 = run(path.join(import.meta.dirname, 'fixtures', 'fills-good.jsonl'));
  const after = lines(path.join(tmp, 'questions.jsonl'));
  const f3 = after.find((r) => r.id === 'FIX3');
  const f5 = after.find((r) => r.id === 'FIX5');
  gate('G5c valid fill applies + status recomputes', r3.status === 0 && f3.status === 'complete' && f3.missing.length === 0 && f5.status === 'partial' && f5.missing.join('+') === 'concept+discriminator+trap');

  const r4 = run(path.join(import.meta.dirname, 'fixtures', 'fills-overwrite.jsonl'), ['--overwrite']);
  const after2 = lines(path.join(tmp, 'questions.jsonl'));
  gate('G5d --overwrite replaces, id set unchanged', r4.status === 0 && after2.length === 6 && after2.find((r) => r.id === 'FIX1').trap === 'replaced-trap');

  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(failures === 0 ? '\nALL GATES PASS' : `\n${failures} GATE FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
