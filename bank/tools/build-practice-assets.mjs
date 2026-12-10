// Generate the browser index and question files for the published question roster.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PATHS, idAliases } from './lib.mjs';
import { disciplinesFor, systemNames } from './taxonomy.mjs';

const chunkSize = 24;
const subjectOrder = ['medicine', 'surgery', 'eye-ent', 'obgyn', 'paeds', 'basic'];

export function publishedQuestions(rows) {
  const exclusions = path.join(PATHS.bankDir, 'practice-excluded-ids.json');
  if (!fs.existsSync(exclusions)) return rows;
  const excluded = new Set(JSON.parse(fs.readFileSync(exclusions, 'utf8')));
  const published = rows.filter(row => !excluded.has(row.id));
  for (const id of excluded) {
    if (!rows.some((row) => row.id === id)) {
      throw new Error(`excluded id ${id} is not in the question bank`);
    }
  }
  if (published.length + excluded.size !== rows.length) {
    throw new Error('published questions plus excluded ids must equal the bank');
  }
  return published;
}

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
  const disciplines = [...new Set(rows.flatMap(disciplinesFor).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const systems = [...new Set(rows.map(row => row.system).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const disciplineIds = new Map(disciplines.map((name, index) => [name, index]));
  const topics = [...new Set(rows.map(row => row.topic).filter(Boolean))];
  const topicIds = new Map(topics.map((name, index) => [name, index]));
  const systemIds = new Map(systems.map((name, index) => [name, index]));
  const familyIds = new Map();
  const exactQuestions = new Map();
  const duplicateEntries = [];
  const normalizeExact = text => text.normalize('NFC').trim().replace(/\s+/g, ' ');
  let nextFamilyId = 0;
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
    const stem = row.stem.trim().replace(/\s+/g, ' ').toLowerCase();
    if (!familyIds.has(stem)) familyIds.set(stem, nextFamilyId++);
    row.practiceFamilyId = familyIds.get(stem);
    // Include the discipline, system and keyed text so alternate versions stay available.
    const exactKey = JSON.stringify([
      row.group_id, row.subject_id, row.system, normalizeExact(row.stem),
      row.options.map(normalizeExact).sort(), normalizeExact(row.options[row.answer_index])
    ]);
    if (exactQuestions.has(exactKey)) duplicateEntries.push([row.id, exactQuestions.get(exactKey)]);
    else exactQuestions.set(exactKey, row.id);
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
    const index = questions.map(row => [
      row.id, revision(row), row.answer_index, row.options.length,
      row.practiceFamilyId, disciplineIds.get(disciplinesFor(row)[0]), systemIds.get(row.system), topicIds.get(row.topic) ?? null,
      disciplinesFor(row).slice(1).map(name => disciplineIds.get(name))
    ]);
    return { id, name: questions[0].group_name, index, chunks, search };
  });
  subjects.sort((a, b) => subjectOrder.indexOf(a.id) - subjectOrder.indexOf(b.id));
  const aliases = Object.fromEntries(Object.entries(idAliases).filter(([, id]) => ids.has(id)));
  fs.writeFileSync(path.join(output, 'index.json'), JSON.stringify({ chunkSize, disciplines, systems, systemNames, topics, aliases, duplicates: Object.fromEntries(duplicateEntries), subjects }));
  for (const filename of fs.readdirSync(output)) {
    if (filename.endsWith('.json') && !files.has(filename)) fs.unlinkSync(path.join(output, filename));
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const rows = fs.readFileSync(PATHS.canonical, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse);
  buildPracticeAssets(publishedQuestions(rows).sort(byPracticeOrder), path.join(PATHS.bankDir, 'practice'));
}

export function byPracticeOrder(a, b) {
  return a.group_name.localeCompare(b.group_name) || (a.ordinal ?? 0) - (b.ordinal ?? 0) || a.id.localeCompare(b.id);
}
