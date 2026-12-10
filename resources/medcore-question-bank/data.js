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

const PRACTICE_ROOT = "/bank/practice/";
const questionChunks = new Map();
const MAX_CACHED_CHUNKS = 8;
const searchFiles = new Map();

async function practiceJSON(filename, cache = "default") {
  const response = await fetch(PRACTICE_ROOT + filename, { cache });
  if (!response.ok) throw new Error(`Question data unavailable (HTTP ${response.status}).`);
  return response.json();
}

async function loadQuestionBank() {
  const { subjects, chunkSize, disciplines = [], systems = [], systemNames = {}, topics = [], duplicates = {}, aliases = {} } = await practiceJSON("index.json", "no-cache");
  return {
    disciplines, systems, systemNames, aliases,
    subjects: subjects.map(({ id, name, index, chunks, search }) => {
      const questions = index.map(([id, revision, answer, optionCount, family, discipline, system, topic, additionalDisciplines = []], position) => ({
        id, revision, answer, optionCount, position, family: family ?? position,
        discipline: disciplines[discipline] ?? "",
        disciplines: [discipline, ...additionalDisciplines].map(code => disciplines[code]).filter(Boolean),
        system: systems[system] ?? "",
        topic: topics[topic] ?? "",
        duplicateOf: duplicates[id], chunk: chunks[Math.floor(position / chunkSize)], search
      }));
      return { id, name, questions, indexById: new Map(questions.map((q, i) => [q.id, i])) };
    })
  };
}

async function loadQuestion(details) {
  const filename = details.chunk;
  let request = questionChunks.get(filename);
  questionChunks.delete(filename);
  if (!request) request = practiceJSON(filename);
  questionChunks.set(filename, request);
  if (questionChunks.size > MAX_CACHED_CHUNKS) {
    questionChunks.delete(questionChunks.keys().next().value);
  }
  try {
    const rows = await request;
    const question = rows.find(row => row.id === details.id);
    if (!question) throw new Error("This question is missing from its file.");
    return { ...details, ...question };
  } catch (error) {
    if (questionChunks.get(filename) === request) questionChunks.delete(filename);
    throw error;
  }
}

function loadSearchIndex(filename) {
  let request = searchFiles.get(filename);
  if (request) {
    searchFiles.delete(filename);
    searchFiles.set(filename, request);
    return request;
  }
  request = practiceJSON(filename).catch(error => {
    if (searchFiles.get(filename) === request) searchFiles.delete(filename);
    throw error;
  });
  searchFiles.set(filename, request);
  if (searchFiles.size > 8) searchFiles.delete(searchFiles.keys().next().value);
  return request;
}
