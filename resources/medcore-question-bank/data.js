/* MedCORE Question Bank · loads the generated complete view from the canonical bank */
const TIPS = [
  "Syllabus is the spine",
  "MCQs are the bloodstream",
  "The error log is sacred",
  "Name the discriminator",
  "Read the last line first",
  "Commit before you check",
  "Wrong answers are data",
  "Space for next, 1 to 5 to answer",
  "Concept before recall",
  "Trap is in the wording",
  "Rule out before ruling in",
  "High-yield links compound"
];

const REQUIRED_LAYERS = ["concept", "discriminator", "trap", "rule"];
const SUBJECT_ORDER = ["medicine", "surgery", "eye-ent", "obgyn", "paeds", "basic"];

function questionRevision(row) {
  const source = JSON.stringify([row.stem, row.options, row.answer_index]);
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

async function loadQuestionBank() {
  const response = await fetch("/bank/complete.jsonl", { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load /bank/complete.jsonl (HTTP ${response.status}).`);
  }

  const source = await response.text();
  const subjects = new Map();
  const ids = new Set();
  let count = 0;

  for (const [index, line] of source.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;

    let row;
    try {
      row = JSON.parse(line);
    } catch (error) {
      throw new Error(`Invalid question-bank JSON on line ${index + 1}: ${error.message}`);
    }

    if (typeof row.id !== "string" || !row.id.trim() ||
        typeof row.group_id !== "string" || !row.group_id.trim() ||
        typeof row.group_name !== "string" || !row.group_name.trim() ||
        typeof row.stem !== "string" || !row.stem.trim() ||
        !Array.isArray(row.options) || row.options.length < 2 || row.options.length > 5 ||
        !row.options.every(option => typeof option === "string") ||
        !Number.isInteger(row.answer_index) ||
        row.answer_index < 0 || row.answer_index >= row.options.length) {
      throw new Error(`Question-bank record on line ${index + 1} has an invalid core schema.`);
    }
    if (ids.has(row.id)) {
      throw new Error(`Duplicate question ID in complete bank: ${row.id}.`);
    }
    ids.add(row.id);

    for (const layer of REQUIRED_LAYERS) {
      if (typeof row[layer] !== "string" || !row[layer].trim()) {
        throw new Error(`Question ${row.id} is missing its required ${layer} layer.`);
      }
    }
    if (!row.others || typeof row.others !== "object" || Array.isArray(row.others) ||
        !Object.keys(row.others).length) {
      throw new Error(`Question ${row.id} has no wrong-answer explanations.`);
    }

    let subject = subjects.get(row.group_id);
    if (!subject) {
      subject = {
        id: row.group_id,
        name: row.group_name,
        questions: [],
        indexById: new Map()
      };
      subjects.set(row.group_id, subject);
    } else if (subject.name !== row.group_name) {
      throw new Error(`Question group ${row.group_id} has inconsistent names.`);
    }

    const question = {
      id: row.id,
      revision: questionRevision(row),
      q: row.stem,
      options: row.options,
      answer: row.answer_index,
      layers: {
        concept: row.concept,
        discriminator: row.discriminator,
        trap: row.trap,
        rule: row.rule,
        others: row.others,
        hook: row.hook
      }
    };
    subject.indexById.set(question.id, subject.questions.length);
    subject.questions.push(question);
    count++;
  }

  if (!count) {
    throw new Error("The complete question bank contains no questions.");
  }

  const order = new Map(SUBJECT_ORDER.map((id, index) => [id, index]));
  return {
    subjects: [...subjects.values()].sort((a, b) =>
      (order.get(a.id) ?? SUBJECT_ORDER.length) - (order.get(b.id) ?? SUBJECT_ORDER.length)
    ),
    count
  };
}
