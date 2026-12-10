#!/usr/bin/env python3
"""Add Signup link to remaining pages with variant nav markup."""

from pathlib import Path

ROOT = Path("/Users/ahmdzafr/Documents/MedCoreX")

PAGES = [
    "stats/index.html",
    "resources/grand-mock-five-layer-breakdowns/index.html",
    "resources/medcore-fresh-mock-bank/index.html",
    "resources/medcore-prediction-exam/index.html",
    "resources/medcore-question-bank/index.html",
    "resources/standalone-htmls-forge-master.html",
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

# Variant patterns
VARIANTS = [
    # aria-current on Stats
    ('''    <nav class="links" aria-label="Main">
      <a href="/library">Library</a>
      <a data-auth-only hidden href="/stats" aria-current="page">Stats</a>
      <a href="/about">About</a>
    </nav>''',
     '''    <nav class="links" aria-label="Main">
      <a href="/library">Library</a>
      <a data-auth-only hidden href="/stats" aria-current="page">Stats</a>
      <a href="/about">About</a>
      <a href="/signup">Signup</a>
    </nav>'''),
    # aria-current on Library
    ('''    <nav class="links" aria-label="Main">
      <a href="/library" aria-current="page">Library</a>
      <a data-auth-only hidden href="/stats">Stats</a>
      <a href="/about">About</a>
    </nav>''',
     '''    <nav class="links" aria-label="Main">
      <a href="/library" aria-current="page">Library</a>
      <a data-auth-only hidden href="/stats">Stats</a>
      <a href="/about">About</a>
      <a href="/signup">Signup</a>
    </nav>'''),
]

for rel in PAGES:
    p = ROOT / rel
    text = p.read_text(encoding="utf-8")
    if 'href="/signup"' in text and "<nav class=" in text:
        print(f"ALREADY HAS SIGNUP: {rel}")
        continue
    replaced = False
    for old, new in VARIANTS:
        if old in text:
            text = text.replace(old, new, 1)
            p.write_text(text, encoding="utf-8")
            print(f"ADDED signup (variant): {rel}")
            replaced = True
            break
    if not replaced:
        print(f"STILL NOT FOUND: {rel}")

print("Done.")
