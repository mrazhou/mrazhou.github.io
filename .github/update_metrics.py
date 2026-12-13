"""Refresh Google Scholar citations and preserve the last successful count."""
import datetime
import json
import re
import urllib.request
from pathlib import Path

path = Path('assets/metrics.json')
prefix = 'window.qzMetrics = '
data = json.loads(path.read_text())
date = datetime.datetime.now(datetime.timezone.utc).date().isoformat()


def citations():
    url = 'https://scholar.google.com/citations?user=DyI5gRcAAAAJ&hl=en'
    with urllib.request.urlopen(url, timeout=20) as response:
        html = response.read().decode()
    match = re.search(r'class="gsc_rsb_std">([\d,]+)<', html)
    if not match or 'Qing Zhou' not in html:
        raise ValueError('Profile unavailable')
    return int(match[1].replace(',', ''))


try:
    data = {'citations': dict(value=citations(), date=date)}
except Exception as error:
    print(f'::warning::Google Scholar unavailable, keeping previous count ({error})')
    data = {'citations': data['citations']}

snapshot = json.dumps(data, separators=(',', ':'))
path.write_text(snapshot + '\n')
path.with_suffix('.js').write_text(prefix + snapshot + ';\n')
