# MadMedics MCQ Solver — React prototype

This is a React web app prototype for the MadMedics question bank and quiz builder. It is kept separate from the existing MedCoreX implementation.

## Run locally

From this directory:

```sh
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. During local development, `vite.config.js` reads the existing generated files from `../bank/practice/` in place. It does not copy or modify the canonical bank. The expected bank API is the current practice-view format documented in the MedCoreX repo README.

To create a static production bundle, run `npm run build`. Production integration still needs a configured `/bank/practice/` data endpoint (or a reviewed versioned export) and the MadMedics frontend's shared layout and authentication.

## Current prototype behavior

- Loads the generated practice index and question chunks on demand.
- Supports subject-group practice and a quiz builder with the current legacy group, discipline, and single-system filters.
- Samples unique stem families without replacement.
- Grades answers immediately and displays the five required explanation layers.
- Persists answers, flags, timer state, quiz definitions, and quiz position in `localStorage` under `madmedics.solver.v1`.
- Lists saved quizzes for resuming and reviewing.

The new multi-discipline and multi-system taxonomy is not yet wired into this prototype. Apply it only after the approved question-ID keyed mapping has been reviewed. Account sync and Cloudflare integration are also not included.
