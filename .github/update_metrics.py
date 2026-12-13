"""Refresh public counters independently and preserve the last successful values."""
import datetime
import json
import os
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


def stars():
    total = 0
    page = 1
    while True:
        url = f'https://api.github.com/users/mrazhou/repos?type=owner&per_page=100&page={page}'
        headers = {'Authorization': 'Bearer ' + os.environ['GH_TOKEN']} if os.getenv('GH_TOKEN') else {}
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=20) as response:
            repos = json.load(response)
        total += sum(repo['stargazers_count'] for repo in repos if not repo['fork'])
        if len(repos) < 100:
            return total
        page += 1


for counter in (citations, stars):
    try:
        data[counter.__name__] = dict(value=counter(), date=date)
    except Exception as error:
        print(f'::warning::{counter.__name__} unavailable, keeping previous count ({error})')

snapshot = json.dumps(data, separators=(',', ':'))
path.write_text(snapshot + '\n')
path.with_suffix('.js').write_text(prefix + snapshot + ';\n')
