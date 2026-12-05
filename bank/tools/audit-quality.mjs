// Read-only audit. Run with --json to export counts and the question-ID review queue.
import fs from 'node:fs';
import { PATHS } from './lib.mjs';

const normalize = text => typeof text === 'string'
  ? text.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
  : '';
const rows = fs.readFileSync(PATHS.complete, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line));
const findings = [];
const bySubject = new Map();
const byStem = new Map();
const byId = new Map();
const keyLetters = 'ABCDE';
const segment = new Intl.Segmenter('en', { granularity: 'word' });
const counts = () => ({ assessed: 0, uniqueLongest: 0, tiedLongest: 0, random: 0, longestStrategy: 0, largeGap: 0 });
const total = counts();

function flag(row, code, evidence) {
  findings.push({ id: row.id, subject: row.group_name, system: row.system, code, evidence });
}

for (const row of rows) {
  if (byId.has(row.id)) flag(row, 'duplicate_id', row.id);
  byId.set(row.id, row);
  const stem = normalize(row.stem);
  if (!stem) flag(row, 'missing_stem', null);
  if (stem) byStem.set(stem, [...(byStem.get(stem) ?? []), row]);
  for (const key of ['group_id', 'group_name', 'subject_id', 'subject_name', 'system']) {
    if (!normalize(row[key])) flag(row, 'missing_classification', key);
  }
  const options = Array.isArray(row.options) ? row.options.map(normalize) : [];
  if (options.length < 2 || options.length > 5 || options.includes('')) {
    flag(row, 'invalid_options', options.length);
    continue;
  }
  if (new Set(options).size !== options.length) flag(row, 'duplicate_option', null);
  const index = row.answer_index;
  if (!Number.isInteger(index) || index < 0 || index >= options.length) {
    flag(row, 'invalid_key', index);
    continue;
  }
  if (row.answer_letter !== keyLetters[index] || normalize(row.answer_text) !== options[index]) {
    flag(row, 'key_metadata_mismatch', { index, letter: row.answer_letter });
  }
  if (row.key_conflict) flag(row, 'recorded_key_conflict', row.key_conflict);
  for (const layer of ['concept', 'discriminator', 'trap', 'rule']) {
    if (!normalize(row[layer])) flag(row, 'missing_layer', layer);
  }
  const expected = options.map((_, i) => keyLetters[i]).filter((_, i) => i !== index).sort();
  const actual = Object.keys(row.others ?? {}).sort();
  if (JSON.stringify(expected) !== JSON.stringify(actual) || actual.some(letter => !normalize(row.others[letter]))) {
    flag(row, 'distractor_breakdown_mismatch', { expected, actual });
  }
  const lengths = options.map(option => [...segment.segment(option)].filter(token => token.isWordLike).length);
  const longestWrong = Math.max(...lengths.filter((_, i) => i !== index));
  const gap = lengths[index] - longestWrong;
  const tieSize = lengths.filter(length => length === lengths[index]).length;
  const largeGap = gap >= 3 && lengths[index] >= 1.5 * longestWrong;
  if (largeGap) flag(row, 'longest_key_large_gap', { wordsByOption: lengths, answer: keyLetters[index] });
  if (!bySubject.has(row.group_name)) bySubject.set(row.group_name, counts());
  for (const stats of [total, bySubject.get(row.group_name)]) {
    stats.assessed++;
    stats.uniqueLongest += Number(gap > 0);
    stats.tiedLongest += Number(gap === 0);
    stats.random += 1 / options.length;
    stats.longestStrategy += gap >= 0 ? 1 / tieSize : 0;
    stats.largeGap += Number(largeGap);
  }
}

for (const matches of byStem.values()) {
  if (matches.length < 2) continue;
  const sets = Map.groupBy(matches, row => JSON.stringify((row.options ?? []).map(normalize).sort()));
  for (const identical of sets.values()) {
    if (identical.length < 2) continue;
    const answers = new Set(identical.map(row => normalize(row.options?.[row.answer_index])));
    flag(identical[0], answers.size > 1 ? 'duplicate_question_conflicting_keys' : 'duplicate_question',
      { ids: identical.map(row => row.id), subjects: [...new Set(identical.map(row => row.group_name))] });
  }
}

const percents = stats => ({
  assessed: stats.assessed,
  uniquelyLongestPct: +(100 * stats.uniqueLongest / stats.assessed).toFixed(1),
  tiedLongestPct: +(100 * stats.tiedLongest / stats.assessed).toFixed(1),
  longestStrategyPct: +(100 * stats.longestStrategy / stats.assessed).toFixed(1),
  randomPct: +(100 * stats.random / stats.assessed).toFixed(1),
  largeGap: stats.largeGap
});
const summary = {
  scope: 'Complete question bank',
  questions: rows.length,
  distinctStems: byStem.size,
  repeatedStemGroups: [...byStem.values()].filter(group => group.length > 1).length,
  lengthBias: percents(total),
  bySubject: Object.fromEntries([...bySubject].map(([name, stats]) => [name, percents(stats)])),
  findings: findings.reduce((acc, finding) => {
    acc[finding.code] = (acc[finding.code] ?? 0) + 1;
    return acc;
  }, {})
};
console.log(JSON.stringify(process.argv.includes('--json') ? { summary, findings } : summary, null, 2));
