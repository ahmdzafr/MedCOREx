import json
from pathlib import Path

canonical_path = Path('bank/questions.jsonl')
source_path = Path('bank/sources/questions-7232.jsonl')
ledger_path = Path('bank/fills/duplicate-retirements-dec10.jsonl')

rows = [json.loads(l) for l in canonical_path.read_text().strip().split('\n')]
by_id = {r['id']: r for r in rows}

def norm(s):
    return s.strip().lower()

def group_key(r):
    return (
        norm(r['stem']),
        tuple(sorted(norm(o) for o in r['options'])),
        r['answer_index'],
    )

groups = {}
for r in rows:
    groups.setdefault(group_key(r), []).append(r)

retirements = []
keep_ids = set(by_id)
for members in groups.values():
    if len(members) < 2:
        continue
    members.sort(key=lambda r: (r['status'] != 'complete', r.get('ordinal') or 10**9, r['id']))
    keep = members[0]
    for extra in members[1:]:
        retirements.append({
            'id': extra['id'],
            'kept_id': keep['id'],
            'reason': 'exact duplicate question (same stem, options, and key)',
        })
        keep_ids.discard(extra['id'])

new_rows = [r for r in rows if r['id'] in keep_ids]
assert len(new_rows) == len(rows) - len(retirements)
assert len({r['id'] for r in new_rows}) == len(new_rows)

source_rows = [json.loads(l) for l in source_path.read_text().strip().split('\n')]
source_kept = [r for r in source_rows if r['id'] in keep_ids]
assert len(source_kept) == len(new_rows)

source_path.write_text('\n'.join(json.dumps(r) for r in source_kept) + '\n')
canonical_path.write_text('\n'.join(json.dumps(r) for r in new_rows) + '\n')
ledger_path.write_text('\n'.join(json.dumps(r) for r in retirements) + '\n')

print('retired', len(retirements), 'exact duplicate copies')
print('canonical now', len(new_rows))
