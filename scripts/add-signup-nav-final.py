#!/usr/bin/env python3
"""Add Signup link to the last 4 pages with an extra nav link after About."""

from pathlib import Path

ROOT = Path("/Users/ahmdzafr/Documents/MedCoreX")

PAGES = {
    "resources/grand-mock-five-layer-breakdowns/index.html": '''      <a href="/library#mocks-drills">Mocks & Drills</a>''',
    "resources/medcore-fresh-mock-bank/index.html": '''      <a href="/library#mocks-drills">Mocks & Drills</a>''',
    "resources/medcore-prediction-exam/index.html": '''      <a href="#/" id="navExam" aria-current="page">Prediction Exam</a>''',
    "resources/medcore-question-bank/index.html": '''      <a href="/library#mocks-drills">Mocks & Drills</a>''',
}

INSERT_AFTER = '''      <a href="/about">About</a>
      <a href="/signup">Signup</a>'''

for rel, extra_link in PAGES.items():
    p = ROOT / rel
    text = p.read_text(encoding="utf-8")
    if 'href="/signup"' in text:
        print(f"ALREADY HAS SIGNUP: {rel}")
        continue
    # Insert signup after About, before the extra link
    old = f'''      <a href="/about">About</a>
{extra_link}'''
    new = f'''      <a href="/about">About</a>
      <a href="/signup">Signup</a>
{extra_link}'''
    if old in text:
        text = text.replace(old, new, 1)
        p.write_text(text, encoding="utf-8")
        print(f"ADDED signup: {rel}")
    else:
        print(f"PATTERN NOT FOUND: {rel}")

print("Done.")
