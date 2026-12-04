// Generate the browser index and on-demand question files from the complete view.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PATHS } from './lib.mjs';

const chunkSize = 24;
const subjectOrder = ['medicine', 'surgery', 'eye-ent', 'obgyn', 'paeds', 'basic'];

function revision(row) {
  const source = JSON.stringify([row.stem, row.options, row.answer_index]);
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function buildPracticeAssets(rows, output) {
  const groups = new Map();
  const ids = new Set();
  const files = new Set(['index.json']);
  fs.mkdirSync(output, { recursive: true });
  function writeAsset(prefix, value) {
    const contents = JSON.stringify(value);
    const fingerprint = crypto.createHash('sha256').update(contents).digest('hex').slice(0, 16);
    const filename = `${prefix}-${fingerprint}.json`;
    files.add(filename);
    const target = path.join(output, filename);
    if (!fs.existsSync(target)) fs.writeFileSync(target, contents);
    return filename;
  }

  for (const row of rows) {
    if (ids.has(row.id)) throw new Error(`Duplicate question ID: ${row.id}`);
    ids.add(row.id);
    if (!groups.has(row.group_id)) groups.set(row.group_id, []);
    groups.get(row.group_id).push(row);
  }

  const subjects = [...groups.entries()].map(([id, questions]) => {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Invalid subject ID: ${id}`);
    const chunks = [];
    for (let start = 0; start < questions.length; start += chunkSize) {
      chunks.push(writeAsset(id, questions.slice(start, start + chunkSize).map(row => ({
        id: row.id,
        q: row.stem,
        options: row.options,
        layers: {
          concept: row.concept, discriminator: row.discriminator, trap: row.trap,
          rule: row.rule, others: row.others, hook: row.hook
        }
      }))));
    }
    const search = writeAsset(`${id}-search`, questions.map(row => [row.stem, ...row.options]));
    // A stem's first position identifies its family without carrying the stem in the index.
    const stems = new Map();
    const index = questions.map((row, position) => {
      const stem = row.stem.trim().replace(/\s+/g, ' ').toLowerCase();
      const family = stems.get(stem);
      if (family === undefined) stems.set(stem, position);
      const entry = [row.id, revision(row), row.answer_index, row.options.length];
      if (family !== undefined) entry.push(family);
      return entry;
    });
    return { id, name: questions[0].group_name, index, chunks, search };
  });
  subjects.sort((a, b) => subjectOrder.indexOf(a.id) - subjectOrder.indexOf(b.id));
  fs.writeFileSync(path.join(output, 'index.json'), JSON.stringify({ chunkSize, subjects }));
  for (const filename of fs.readdirSync(output)) {
    if (filename.endsWith('.json') && !files.has(filename)) fs.unlinkSync(path.join(output, filename));
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const rows = fs.readFileSync(PATHS.complete, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
  buildPracticeAssets(rows, path.join(path.dirname(PATHS.complete), 'practice'));
}
