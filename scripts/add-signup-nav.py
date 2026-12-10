#!/usr/bin/env python3
"""Add Signup link to the main nav links on all shell pages.

Pages that already use the shared header pattern get:
  <a href="/signup">Signup</a>
added after the About link in <nav class="links">.

Skips signup/index.html itself (you're already there).
"""

from pathlib import Path

ROOT = Path("/Users/ahmdzafr/Documents/MedCoreX")

# All pages with the shared shell (site-frame + studyverse)
PAGES = [
    "index.html",
    "about/index.html",
    "account/index.html",
    "login/index.html",
    "stats/index.html",
    "404.html",
    "resources/index.html",
    "resources/grand-mock-five-layer-breakdowns/index.html",
    "resources/medcore-fresh-mock-bank/index.html",
    "resources/medcore-prediction-exam/index.html",
    "resources/medcore-question-bank/index.html",
    "resources/standalone-htmls-case-ladder-interactive.html",
    "resources/standalone-htmls-dec-2025-answer-key.html",
    "resources/standalone-htmls-dec-2025-recalled-key.html",
    "resources/standalone-htmls-forge-master.html",
    "resources/standalone-htmls-june-2025-answer-key.html",
    "resources/standalone-htmls-magic-table-medical-licensing.html",
    "resources/standalone-htmls-may-2026-mcq-breakdown.html",
    # Camp B pages transformed to shell:
    "resources/medcore-cheat-card.html",
    "resources/medcore-memory-master-core.html",
    "resources/medcore-systems-cardiology-cardiology-medcore.html",
    "resources/medcore-systems-dermatology-dermatology-medcore.html",
    "resources/medcore-systems-ent-ent-medcore.html",
    "resources/medcore-systems-gynecology-gynecology-medcore.html",
    "resources/medcore-systems-neurology-neurology-medcore.html",
    "resources/medcore-systems-obstetrics-obstetrics-medcore.html",
    "resources/medcore-systems-ophthalmology-ophthalmology-medcore.html",
    "resources/medcore-systems-pediatrics-pediatrics-medcore.html",
    "resources/medcore-systems-respiratory-respiratory-medcore.html",
    "resources/medcore-systems-urology-urology-medcore.html",
    "resources/nre-recall-sheets-repeat-offenders.html",
    "resources/qbank-logic-first-high-yield-logic-first-high-yield-bank.html",
    "resources/standalone-htmls-800-plus-mcq-architecture.html",
    "resources/standalone-htmls-disease-symptom-clusters.html",
]

OLD = '''    <nav class="links" aria-label="Main">
      <a href="/library">Library</a>
      <a data-auth-only hidden href="/stats">Stats</a>
      <a href="/about">About</a>
    </nav>'''

NEW = '''    <nav class="links" aria-label="Main">
      <a href="/library">Library</a>
      <a data-auth-only hidden href="/stats">Stats</a>
      <a href="/about">About</a>
      <a href="/signup">Signup</a>
    </nav>'''

SKIP = {"signup/index.html"}

for rel in PAGES:
    if rel in SKIP:
        print(f"SKIP (is signup page): {rel}")
        continue
    p = ROOT / rel
    if not p.exists():
        print(f"MISSING: {rel}")
        continue
    text = p.read_text(encoding="utf-8")
    if OLD not in text:
        # Check if signup already present in nav
        if 'href="/signup"' in text and "<nav class=" in text:
            print(f"ALREADY HAS SIGNUP: {rel}")
        else:
            print(f"PATTERN NOT FOUND: {rel}")
        continue
    text = text.replace(OLD, NEW, 1)
    p.write_text(text, encoding="utf-8")
    print(f"ADDED signup: {rel}")

print("Done.")
