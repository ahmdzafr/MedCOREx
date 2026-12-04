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
let searchFile;
let searchPromise;

async function practiceJSON(filename, cache = "default") {
  const response = await fetch(PRACTICE_ROOT + filename, { cache });
  if (!response.ok) throw new Error(`Question data unavailable (HTTP ${response.status}).`);
  return response.json();
}

async function loadQuestionBank() {
  const { subjects, chunkSize } = await practiceJSON("index.json", "no-cache");
  return {
    subjects: subjects.map(({ id, name, index, chunks, search }) => {
      const questions = index.map(([id, revision, answer, optionCount, family], position) => ({
        id, revision, answer, optionCount, position, family: family ?? position,
        chunk: chunks[Math.floor(position / chunkSize)], search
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
  if (searchFile !== filename) {
    searchFile = filename;
    searchPromise = practiceJSON(filename).catch(error => {
      if (searchFile === filename) searchFile = undefined;
      throw error;
    });
  }
  return searchPromise;
}
