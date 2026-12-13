"""Save only valid cumulative regional totals. GET never increments the counter."""
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen

path = Path('assets/visitors.json')
previous = json.loads(path.read_text())
request = Request('https://qing-zhou-views.chautsing.workers.dev/views',
                  headers={'Origin': 'https://mrazhou.github.io'})
with urlopen(request, timeout=20) as response:
    counts = json.load(response)

if not isinstance(counts, dict) or not counts or not all(
    re.fullmatch('[A-Z]{2}', code) and type(value) is int and 0 < value < 2**53
    for code, value in counts.items()
):
    raise ValueError('Invalid visitor totals. Keeping the previous snapshot.')
if any(counts.get(code, 0) < value for code, value in previous.items()):
    raise ValueError('Missing or decreased totals. Keeping the previous snapshot.')

if previous != counts:
    path.write_text(json.dumps(counts, sort_keys=True, separators=(',', ':')) + '\n')
