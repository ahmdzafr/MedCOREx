#!/usr/bin/env python3
"""Remove the original (non-shared) footers from the 4 Camp B pages that
already had one, so only the shared <footer class="foot"> remains."""

from pathlib import Path

ROOT = Path("/Users/ahmdzafr/Documents/MedCoreX/resources")

REMOVALS = {
    "nre-recall-sheets-repeat-offenders.html": '''<footer>
  <div class="wrap">
    <p><b>Repeat offenders</b> — 40 rapid-fire repeats · 40 surgical test pairings · 3 clinical dossiers · 1 flip deck</p>
    <p>source material: six high-yield NRE revision sheets (recreated for active recall) · NRE–I / PMDC prep system</p>
  </div>
</footer>''',
    "qbank-logic-first-high-yield-logic-first-high-yield-bank.html": '''  <footer>Bank the easy points first — the hard questions shouldn't have to carry the paper.</footer>''',
    "standalone-htmls-800-plus-mcq-architecture.html": (
        '''</main><footer><div class="fin ui"><span>MCQ Architecture</span><span>Full reference bank</span></div></footer>''',
        '''</main>''',
    ),
    "standalone-htmls-disease-symptom-clusters.html": '''<footer class="site"><div class="foot-inner">
<span>Sep 22, 2026 &middot; 12 organ systems / 203 diseases &middot; classics only &middot; vignette-stem clusters</span>
<span>Prepared for Ahmad</span>
</div></footer>''',
}

for name, entry in REMOVALS.items():
    p = ROOT / name
    text = p.read_text(encoding="utf-8")
    if isinstance(entry, tuple):
        old, new = entry
    else:
        old, new = entry, ""
    if old not in text:
        print(f"NOT FOUND (already removed?): {name}")
        continue
    text = text.replace(old, new, 1)
    # Clean up double blank lines left behind
    text = text.replace("\n\n\n", "\n\n")
    p.write_text(text, encoding="utf-8")
    print(f"REMOVED original footer: {name}")

print("Done.")
