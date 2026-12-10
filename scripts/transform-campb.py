#!/usr/bin/env python3
"""Transform Camp B orphan pages into the shared MedCoreX shell.

For each target page:
  1. Add <link rel="stylesheet" href="/assets/studyverse.css?v=lightweight"> to <head>
  2. Add <script src="/assets/studyverse.js"></script> to <head>
  3. Add <meta name="color-scheme" content="light dark"> to <head>
  4. Change <body> to <body class="site-frame">
  5. Insert the shared <header class="nav nav-study"> (with .appearance theme toggle)
     right after <body class="site-frame">
  6. Insert shared <footer class="foot"> before </body>
  7. Insert <script src="/auth-nav.js?v=lightweight" defer></script> before </body>
"""

from pathlib import Path
import re

ROOT = Path("/Users/ahmdzafr/Documents/MedCoreX/resources")

TARGETS = [
    "medcore-cheat-card.html",
    "medcore-memory-master-core.html",
    "medcore-systems-cardiology-cardiology-medcore.html",
    "medcore-systems-dermatology-dermatology-medcore.html",
    "medcore-systems-ent-ent-medcore.html",
    "medcore-systems-gynecology-gynecology-medcore.html",
    "medcore-systems-neurology-neurology-medcore.html",
    "medcore-systems-obstetrics-obstetrics-medcore.html",
    "medcore-systems-ophthalmology-ophthalmology-medcore.html",
    "medcore-systems-pediatrics-pediatrics-medcore.html",
    "medcore-systems-respiratory-respiratory-medcore.html",
    "medcore-systems-urology-urology-medcore.html",
    "nre-recall-sheets-repeat-offenders.html",
    "qbank-logic-first-high-yield-logic-first-high-yield-bank.html",
    "standalone-htmls-800-plus-mcq-architecture.html",
    "standalone-htmls-disease-symptom-clusters.html",
]

# Shared header (matches camp A pattern exactly) with .appearance theme toggle
HEADER = '''<!--NAV-->
<header class="nav nav-study">
  <div class="wrap">
    <a class="logo" href="/"><span class="logo-mark"><svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 4.2v16.3"/><path d="M12 5.6c-3 0-3 2.3 0 2.3s3 2.3 0 2.3-3 2.3 0 2.3 3 2.3 0 2.3"/><circle cx="12" cy="3.3" r="1.35" fill="currentColor" stroke="none"/></svg></span>MedCoreX</a>
    <nav class="links" aria-label="Main">
      <a href="/library">Library</a>
      <a data-auth-only hidden href="/stats">Stats</a>
      <a href="/about">About</a>
    </nav>
    <div class="nav-actions">
      <details class="appearance">
        <summary aria-label="Appearance" title="Appearance"><svg width="22" height="22" aria-hidden="true" focusable="false"><use href="/assets/icons/palette.svg#palette"/></svg></summary>
        <div class="engine" data-sv-engine></div>
      </details>
      <span class="nav-account"><a href="/login" id="navAuth">Sign in</a></span>
    </div>
  </div>
</header>
<!--/NAV-->
'''

# Shared footer (matches camp A pattern exactly)
FOOTER = '''<!--FOOTER-->
<footer class="foot"><div class="wrap foot-in">
  <div>
    <div class="logo" style="font-size:1.2rem"><span class="logo-mark" style="width:30px;height:30px;font-size:.8rem"><svg viewBox="0 0 24 24" style="width:1.15em;height:1.15em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 4.2v16.3"/><path d="M12 5.6c-3 0-3 2.3 0 2.3s3 2.3 0 2.3-3 2.3 0 2.3"/><circle cx="12" cy="3.3" r="1.35" fill="currentColor" stroke="none"/></svg></span>MedCoreX</div>
    <p class="foot-tag">A genuinely great study resource — curated with discipline, and kept current and exact.</p>
  </div>
  <nav class="foot-links" aria-label="Footer">
    <a href="/">Home</a><a href="/library">Library</a><a href="/about">About</a><a data-auth-only hidden href="/stats">Stats</a><a href="/login" id="footAuth">Sign in</a>
  </nav>
  <div class="foot-legal">
    <span>© 2026 MedCoreX. All rights reserved. · Developed by AHMDZAFR</span>
    <span>·</span>
    <span>read · learn · repeat</span>
  </div>
</div></footer>
<!--/FOOTER-->
'''

HEAD_LINKS = '<link rel="stylesheet" href="/assets/studyverse.css?v=lightweight">'
HEAD_SCRIPT = '<script src="/assets/studyverse.js"></script>'
META_COLOR = '<meta name="color-scheme" content="light dark">'
AUTH_NAV = '<script src="/auth-nav.js?v=lightweight" defer></script>'


def transform(path: Path) -> str:
    text = path.read_text(encoding="utf-8")

    # Already processed?
    if 'class="site-frame"' in text:
        return f"SKIP (already site-frame): {path.name}"

    # --- head additions ---
    # Insert meta color-scheme after <meta charset...>
    if META_COLOR not in text:
        text = text.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n' + META_COLOR, 1)
        text = text.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + META_COLOR, 1)

    # Insert studyverse.css link before </head>
    if HEAD_LINKS not in text:
        text = text.replace('</head>', HEAD_LINKS + '\n</head>', 1)

    # Insert studyverse.js script before </head>
    if HEAD_SCRIPT not in text:
        text = text.replace('</head>', HEAD_SCRIPT + '\n</head>', 1)

    # --- body tag ---
    text = text.replace('<body>', '<body class="site-frame">', 1)
    text = text.replace('<body class="site-frame">', '<body class="site-frame">\n' + HEADER, 1)

    # --- footer + auth-nav before </body> ---
    if AUTH_NAV not in text:
        text = text.replace('</body>', AUTH_NAV + '\n' + FOOTER + '\n</body>', 1)

    path.write_text(text, encoding="utf-8")
    return f"OK: {path.name}"


if __name__ == "__main__":
    for name in TARGETS:
        p = ROOT / name
        if not p.exists():
            print(f"MISSING: {name}")
            continue
        print(transform(p))
