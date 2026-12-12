# Labs panel — design

**Date:** 2026-12-13
**Status:** built
**Scope:** the two remaining MCQ solvers (`resources/medcore-question-bank/`, `resources/medcore-fresh-mock-bank/`)

## Intent

Every MCQ solver should offer adult lab reference ranges without the reader leaving the
question: categorised by panel, searchable, in the units Pakistani labs report, with SI
conversion. One component, so the tool is identical everywhere and the data can never
drift between apps.

## Goals

- One data source, one UI, mounted by each solver.
- Inherit the host page's theme — no fixed colours, so it matches whichever accent the
  solver is wearing, light or dark.
- Reachable mid-question in one action: a toolbar button and the `L` key.
- Ranges, sex-specific values, SI toggle, interpretation bands, critical limits, causes
  and clinical notes visible without leaving the dialog.
- Gated like every other `/resources/` asset — a signed-in surface only.

## Non-goals

- No "check a report" value entry and no formula cards (the RxOS originals had both).
  This is a look-up panel for answering questions, not a bedside calculator.
- No editing of ranges per user.
- Not applied to the single-file past-paper keys, which carry their own inline engines.

## Anti-goals

- Four copies of the dataset.
- Hex colours or per-app overrides.
- A separate page that takes the reader out of the question.

## Approaches considered

1. **Shared module, mounted by each solver — chosen.** Three files in
   `/resources/shared-labs/`; each host adds one stylesheet link and two script tags.
   Guarantees uniformity, keeps the gate, minimal per-app footprint.
2. **Copy the files into each app folder.** Self-contained but four drifting copies.
3. **A separate gated page linked from the toolbars.** Cheapest, but leaving the question
   defeats "quickly see".

## What was built

| File | Role |
| --- | --- |
| `resources/shared-labs/labs-data.js` | `window.LABS` — 9 panels, 71 tests, ported unchanged from the RxOS original. |
| `resources/shared-labs/labs.js` | Mounts the trigger, builds the `<dialog>`, handles search / sex / units / keyboard. |
| `resources/shared-labs/labs.css` | Token-only styles, scoped to `.labs-*` and `#labsDlg`. |

Integration: one `<link>` in each host's `<head>`, and `labs-data.js` + `labs.js` before
the app's own scripts. The module finds `.toolbar` and appends a separator plus a **Labs**
button; if a page has no toolbar it falls back to a floating button.

Keyboard: `L` opens when focus is not in a field and no dialog is open. `Esc` closes
natively. The hosts' own key handlers already bail while any `dialog[open]` exists, so
question shortcuts stay quiet behind the panel.

## Removed

- `resources/grand-mock-five-layer-breakdowns/` and `resources/medcore-prediction-exam/`,
  at the owner's instruction, with their catalog entries and the next-site note.

## Left to the next person

- Value checking and formulas can be added later as a second tab without touching the data.
- The single-file past-paper keys could load the same three files if wanted.

## Revision — 2026-12-13 (owner feedback)

**Score removed from the toolbar.** The `✓ n ✗ n` readout duplicated the Right/Wrong tally already
in the rail, so it is gone from both solvers. `renderScore()` keeps a null guard in case the markup
returns.

**Timer redesigned, with sound.** The bare digits plus one round button became a pill: a mono
`TIMER` caption, tabular figures, and three kit `.icon-btn` controls — play/pause, reset, mute.
The pill carries a hard shadow in `--c2` while it runs. Sounds are synthesised with the Web Audio
API in `resources/shared-ui/sfx.js` (no audio files): start rises two notes, pause falls, reset
blips, a near-inaudible tick marks each five minutes, and answers get a small lift or drop. The
mute preference lives in `localStorage` under `medcorex.sfx` and is shared by both apps. The mute
button is a proper toggle: `aria-pressed` is true when muted.

**Labs trigger wears the kit.** It was a bespoke pill with its own colours and shadow; it is now
the site's own `.btn.sm`, so it inherits the same type, border, shadow and hover rotation as every
other button. `labs.css` sizes only the glyph and the shortcut chip. The floating fallback uses
`.btn` too.

