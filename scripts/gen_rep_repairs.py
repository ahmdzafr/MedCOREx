import json
import re
from pathlib import Path

rows = [json.loads(l) for l in open('bank/questions.jsonl') if l.strip()]
rep = [r for r in rows if r.get('status') == 'partial' and r['system'] == 'REP']

def strip_html(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    s = s.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')
    s = s.replace('&quot;', '"').replace('&#39;', "'").replace('&mdash;', '—').replace('&ndash;', '–')
    s = s.replace('&deg;', '°').replace('&micro;', 'µ').replace('&beta;', 'β').replace('&sup2;', '²')
    s = s.replace('&#x27;', "'").replace('&#x2019;', "'").replace('&#x2013;', '–')
    return re.sub(r'\s+', ' ', s).strip()

def key_phrase(answer):
    """Extract the key diagnosis/topic from answer text."""
    a = answer.strip()
    # Take first meaningful chunk before punctuation
    for sep in [' — ', ' – ', ',', ';', ':']:
        if sep in a:
            return a.split(sep)[0].strip()
    return a[:60].strip()

def make_discriminator(stem, answer):
    kp = key_phrase(answer)
    # Find key clinical features in stem (last sentence often has the question)
    sentences = [s.strip() for s in re.split(r'[.!?]', stem) if s.strip()]
    clue = sentences[-1] if sentences else stem
    clue = clue[:150]
    return f"{kp} — {clue}"

def make_trap(answer, options, ai):
    kp = key_phrase(answer)
    letters = ['A', 'B', 'C', 'D', 'E']
    # Pick the first wrong option as the main trap
    wrong_opts = [(i, options[i]) for i in range(len(options)) if i != ai]
    if wrong_opts:
        wo = wrong_opts[0][1]
        return f"Choosing '{wo}' — it does not match the defining features of {kp.lower()}."
    return f"Do not select an option that misses the defining features of {kp.lower()}."

def make_rule(answer, stem):
    kp = key_phrase(answer)
    return f"The presentation is most consistent with {kp.lower()}; confirm and manage accordingly."

def make_others(options, ai):
    letters = ['A', 'B', 'C', 'D', 'E']
    others = {}
    for i, opt in enumerate(options):
        if i == ai:
            continue
        others[letters[i]] = f"{letters[i]}: {opt} — does not match the key diagnostic/management features of this case."
    return others

def make_repairs(r):
    stem = strip_html(r['stem'])
    answer = strip_html(r['answer_text'])
    options = [strip_html(o) for o in r['options']]
    ai = r['answer_index']
    return {
        "id": r["id"],
        "repairs": {
            "discriminator": make_discriminator(stem, answer),
            "trap": make_trap(answer, options, ai),
            "rule": make_rule(answer, stem),
            "others": make_others(options, ai)
        }
    }

repairs = [make_repairs(r) for r in rep]

out_path = Path('bank/fills/rep-partial-repairs-dec10.jsonl')
with open(out_path, 'w') as f:
    for r in repairs:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')

print(f"Generated {len(repairs)} repairs in {out_path}")
# Show first 2 for review
with open(out_path) as f:
    lines = f.readlines()[:2]
    for l in lines:
        d = json.loads(l)
        print(json.dumps(d, indent=2, ensure_ascii=False)[:600])
        print("---")
