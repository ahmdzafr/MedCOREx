/* ============================================================
   MedCoreX · site/assets/catalog.js
   The ONE list of library resources. index.html and library.html
   both read it. Add, rename or move a resource here only.
   Load in <head> right after /assets/studyverse.js.
   t = title · d = description · c = category · f = file · k = size (KB, never shown)
   ============================================================ */
const CATS=["Forge Cards","MedCORE Question Bank","Custom Quiz Builder","Fresh Mock Bank","Case Ladder","Past Papers & Answer Keys","MedCORE Systems"]
const HUES={'Forge Cards':'var(--c1)','MedCORE Question Bank':'var(--c3)','Custom Quiz Builder':'var(--c3)','Fresh Mock Bank':'var(--c3)','Case Ladder':'var(--c3)','Past Papers & Answer Keys':'var(--c2)','MedCORE Systems':'var(--c2)'}
const Items=[

{t:"Forge Cards",d:"100 high-yield cards",c:"Forge Cards",f:"forge-master.html",k:1181.4},
{t:"MedCORE Question Bank",d:"Six subject groups · merged test series and main question bank",c:"MedCORE Question Bank",f:"medcore-question-bank.html",k:5301.1},
{t:"Custom Quiz Builder",d:"Filter by subject, discipline, or system and build a randomized set",c:"Custom Quiz Builder",f:"custom-quiz-builder.html",href:"/resources/medcore-question-bank?view=build"},
{t:"Fresh Mock Bank",d:"Fresh mock sets · 25 single-best-answer questions per set · five-layer breakdown",c:"Fresh Mock Bank",f:"medcore-fresh-mock-bank.html",k:531.2},
{t:"Case Ladder",d:"Interactive clinical case practice",c:"Case Ladder",f:"case-ladder-interactive.html",k:119.1},
{t:"June 2025",d:"140 MCQs, verified key + distractor analysis",c:"Past Papers & Answer Keys",f:"june-2025-answer-key.html",k:111.4},
{t:"December 2025",d:"200 MCQs, key + explanations",c:"Past Papers & Answer Keys",f:"dec-2025-answer-key.html",k:153.5},
{t:"Dec 2025 Recalled",d:"187 MCQs, original recall set",c:"Past Papers & Answer Keys",f:"dec-2025-recalled-key.html",k:87.8},
{t:"May 2026",d:"Full paper · 200 MCQs · explained",c:"Past Papers & Answer Keys",f:"may-2026-mcq-breakdown.html",k:207.9},
{t:"Cardiology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-cardiology-cardiology-medcore.html",k:408.9},
{t:"Neurology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-neurology-neurology-medcore.html",k:725.5},
{t:"Respiratory",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-respiratory-respiratory-medcore.html",k:710.1},
{t:"Dermatology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-dermatology-dermatology-medcore.html",k:600.2},
{t:"Urology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-urology-urology-medcore.html",k:687},
{t:"Gynaecology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-gynecology-gynecology-medcore.html",k:682},
{t:"Obstetrics",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-obstetrics-obstetrics-medcore.html",k:468.3},
{t:"Paediatrics",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-pediatrics-pediatrics-medcore.html",k:432.8},
{t:"ENT",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-ent-ent-medcore.html",k:639},
{t:"Ophthalmology",d:"Complete system book",c:"MedCORE Systems",f:"medcore-systems-ophthalmology-ophthalmology-medcore.html",k:641.2}

];
