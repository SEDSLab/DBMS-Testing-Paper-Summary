"""Independent leads only. A citation or a reading-list entry is not an admission rule."""
import argparse
import html
import re
import urllib.request
from pathlib import Path

from fetch_papers import DB, METHOD, load, norm

SOURCES = {
    'SQLancer': 'https://sqlancer.github.io/impact/',
    'awesome-dbms-testing': 'https://raw.githubusercontent.com/wengsy150943/awesome-dbms-testing/main/README.md',
}


def titles(source, text):
    if source == 'SQLancer':
        return [(html.unescape(title), url) for url, title in re.findall(
            r'<th scope="row"><a href="(https?://[^"]+)">([^<>]+)</a></th>\s*<td class="impact-num">\d{4}', text)]
    section = text.split('## DBMS Testing\n', 1)[1].split('\n## ', 1)[0]
    return re.findall(r'^- \[([^\]]+)\]\((https?://[^)]+)\)', section, re.M)


def check(papers, output, files):
    known = {norm(p['title']) for p in papers}
    links = {s.lower() for p in papers for s in (p['doi'], p['url']) if s}
    errors = []
    rows = ['source\tlink\tcandidate']
    for name, url in SOURCES.items():
        try:
            if files:
                data = files[list(SOURCES).index(name)].read_text(encoding='utf8')
            else:
                with urllib.request.urlopen(url, timeout=45) as f:
                    data = f.read().decode('utf8')
            records = titles(name, data)
            if len(records) < 30:
                raise ValueError('Check source format')
            print(name, len(records), 'records')
            for title, link in records:
                if norm(title) in known or link.lower() in links:
                    continue
                if DB.search(title) or METHOD.search(title) or re.search('TSGuard|Pisco|query planner', title, re.I):
                    rows.append(f'{name}\t{link}\t{title}')
        except (OSError, ValueError, IndexError) as error:
            errors.append(name)
            print(f'::warning::{name} cross-check unavailable ({error})')
            rows.append(f'{name}\t{url}\tSOURCE UNAVAILABLE')
    output.mkdir(exist_ok=True, parents=True)
    (output / 'leads.tsv').write_text('\n'.join(rows)+'\n', encoding='utf8')
    if errors:
        print('Review manually:', ', '.join(errors))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--files', nargs=2, type=Path)
    parser.add_argument('--audit', type=Path, default=Path(__file__).resolve().parents[2] / 'audit')
    args = parser.parse_args()
    check(load(), args.audit, args.files)
