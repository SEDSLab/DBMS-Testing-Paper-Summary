"""Collect attributed abstracts for the catalog and for screening new papers."""
import argparse
import json
import re
import time
import ssl
from collections import Counter
from datetime import date
from pathlib import Path
from urllib.parse import urlencode, urlsplit, unquote
from urllib.request import Request, urlopen
from urllib.error import HTTPError

from lxml import html
import fetch_papers as fp

AUDIT = fp.ROOT.parent / 'audit'
CROSSREF = 'https://api.crossref.org/works'
OPENALEX = 'https://api.openalex.org/works'
AGENT = 'DBMS-Testing-Paper-Summary/1.0 (https://github.com/SEDSLab/DBMS-Testing-Paper-Summary)'
TLS = ssl.create_default_context()
try:
    import certifi
    TLS.load_verify_locations(certifi.where())
except ImportError:
    pass


def clean(text):
    text = re.sub(r'^\s*abstract\s*[:.—-]?\s*', '', ' '.join(text.split()), flags=re.I)
    if (100 <= len(text) <= 15000 and not text.endswith(('...', '…'))
            and not re.search(r'\b(?:the|a|an|and|of|to|correct)$', text, re.I)):
        return text


def put(index, title, text, source):
    key = fp.norm(title)
    text = clean(text or '')
    if text and len(key) >= 12 and source.startswith('https://'):
        index.setdefault(key, dict(abstract=text, abstractSource=source))


def crossref(index, items, wanted):
    for item in items:
        doi = item['DOI'].lower()
        if doi not in wanted or not item.get('abstract'):
            continue
        root = html.fragment_fromstring(item['abstract'], create_parent=True)
        for tag in root.xpath('.//script|.//style'):
            tag.drop_tree()
        text = ' '.join(root.itertext())
        for title in wanted[doi]:
            if any(fp.norm(t) == fp.norm(title) for t in item.get('title', [])):
                put(index, title, text, CROSSREF + '/' + doi)


def inverted(index):
    words = sorted((pos, word) for word, positions in (index or {}).items() for pos in positions)
    if any(i != pos for i, (pos, _) in enumerate(words)):
        return ''
    return ' '.join(word for _, word in words)


def page_abstract(raw, url):
    doc = html.fromstring(raw.decode('utf8', 'replace'))
    host = urlsplit(url).hostname
    selectors = {
        'arxiv.org': '//blockquote[contains(@class,"abstract")]',
        'www.usenix.org': '//div[contains(@class,"field-name-field-paper-description")]//div[contains(@class,"field-items")]',
        'conf.researchr.org': '//label[normalize-space()="Abstract"]/following-sibling::div[1]',
    }
    for node in doc.xpath(selectors[host]):
        text = clean(' '.join(node.itertext()))
        if text:
            return text


def priority(row):
    """Check likely DBMS papers first. Rotate the rest between weekly runs."""
    title = row['title']
    db = fp.DB.search(title)
    high = bool(re.search(r'\b(?:dbms|database engine|metamorphic testing|isolation anomal)', title, re.I))
    return (not fp.strong(row), not high, not db, -int(row['year']))


class Collector:
    def __init__(self, index):
        self.index = index
        self.errors = Counter()
        self.calls = Counter()
        self.stop = time.monotonic() + 720
        self.disabled = set()

    def request(self, url, params=None):
        host = urlsplit(url).hostname
        if host in self.disabled or time.monotonic() >= self.stop:
            return
        if params:
            url += '?' + urlencode(params)
        if self.calls[host]:
            time.sleep(3.1 if host == 'arxiv.org' else 0.55)
        self.calls[host] += 1
        try:
            req = Request(url, headers={'User-Agent': AGENT})
            with urlopen(req, timeout=15, context=TLS) as f:
                if urlsplit(f.url).hostname != host:
                    raise ValueError('unexpected redirect')
                raw = f.read(12_000_000)
            return json.loads(raw) if host.startswith('api.') else raw
        except (OSError, ValueError) as e:
            code = e.code if isinstance(e, HTTPError) else type(e).__name__
            self.errors[f'{host} {code}'] += 1
            if code in (401, 403, 429) or (code != 404 and self.errors[f'{host} {code}'] >= 4):
                self.disabled.add(host)

    def dois(self, papers):
        wanted = {}
        for p in papers:
            doi = unquote((p.get('doi') or '').lower().removeprefix('https://doi.org/'))
            if (fp.norm(p['title']) not in self.index and not doi.startswith('10.48550/')
                    and re.fullmatch(r'10\.\d{4,9}/[^,\s:]+', doi)):
                wanted.setdefault(doi, set()).add(p['title'])
        for start in range(0, len(wanted), 30):
            batch = list(wanted)[start:start+30]
            result = self.request(CROSSREF, dict(filter=','.join('doi:'+d for d in batch),
                                                 select='title,DOI,abstract', rows=len(batch)))
            if result:
                crossref(self.index, result['message']['items'], wanted)

    def lookup(self, p):
        doi = p.get('doi') or ''
        identifier = p['source'].split('/')[-1] if p['source'].startswith('https://openalex.org/W') else doi
        if not identifier:
            if p.get('accepted'):
                data = self.request(CROSSREF, {'query.title':p['title'], 'rows':3,
                                               'select':'title,DOI,abstract'})
                for item in (data or {}).get('message', {}).get('items', []):
                    if item.get('DOI'):
                        crossref(self.index, [item], {item['DOI'].lower(): [p['title']]})
            return
        work = self.request(OPENALEX + '/' + identifier)
        if work and fp.norm(work.get('title') or '') == fp.norm(p['title']):
            put(self.index, p['title'], inverted(work.get('abstract_inverted_index')), work['id'])
        if fp.norm(p['title']) not in self.index and doi:
            code = 'DOI:' + doi.removeprefix('https://doi.org/')
            url = 'https://api.semanticscholar.org/graph/v1/paper/' + code
            result = self.request(url, dict(fields='title,abstract,url'))
            if result and result.get('url') and fp.norm(result.get('title') or '') == fp.norm(p['title']):
                put(self.index, p['title'], result.get('abstract'), result['url'])

    def catalog(self, papers, batch=True):
        if batch:
            self.dois(papers)
        for p in papers:
            for url in dict.fromkeys((p.get('url'), p.get('arxiv'), p.get('official'))):
                if not url or fp.norm(p['title']) in self.index:
                    continue
                if not re.match(r'https://(?:arxiv\.org/abs/|www\.usenix\.org/conference/[^/]+/presentation/|conf\.researchr\.org/details/)', url):
                    continue
                raw = self.request(url)
                if raw:
                    put(self.index, p['title'], page_abstract(raw, url), url)
            if fp.norm(p['title']) not in self.index:
                self.lookup(p)

    def report(self, papers):
        missed = [p['title'] for p in papers if fp.norm(p['title']) not in self.index]
        stats = dict(catalog_abstracts=len(papers)-len(missed), missing=missed,
                     total_abstracts=len(self.index), requests=self.calls, errors=self.errors,
                     time_limit_reached=time.monotonic() >= self.stop)
        print(json.dumps({k:v for k,v in stats.items() if k != 'missing'}), flush=True)
        (AUDIT/'abstract-sources.json').write_text(json.dumps(stats, indent=2), encoding='utf8')
        (AUDIT/'abstracts.json').write_text(json.dumps(self.index, ensure_ascii=False), encoding='utf8')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--official', type=Path)
    parser.add_argument('--matches', type=Path)
    parser.add_argument('--resume', action='store_true')
    args = parser.parse_args()
    AUDIT.mkdir(exist_ok=True)
    papers = fp.load()
    index = json.loads((AUDIT/'abstracts.json').read_bytes()) if args.resume else {}
    for p in papers:
        if p.get('abstract'):
            put(index, p['title'], p['abstract'], p['abstractSource'])
    official = []
    if args.official:
        official = json.loads(args.official.read_bytes())
        for row in official:
            put(index, row['title'], row.get('abstract'), row['link'])
    collector = Collector(index)
    # Try to fill newly accepted papers in the same run, before publication.
    prospective, _, _ = fp.merge_official(papers, official)
    collector.catalog(prospective)
    collector.report(papers)
    if args.matches:
        data = json.loads(args.matches.read_bytes())
        rows = [fp.paper(r) for r in data['hits'] + data.get('candidates', [])
                if fp.is_regular(r) and not fp.NOISE.search(r['title'])]
        rows.sort(key=priority)
        # Limit API traffic, retaining the highest priority titles every week.
        rest = rows[300:]
        offset = (date.today().toordinal() // 7 * 900) % max(len(rest), 1)
        rows = rows[:300] + (rest[offset:] + rest[:offset])[:900]
        collector.dois(rows)
        missing = [p for p in rows if fp.norm(p['title']) not in index
                   and (p.get('doi') or p['kind'] == 'preprint')]
        collector.catalog(missing[:30], batch=False)
        collector.report(papers)
        if collector.errors or time.monotonic() >= collector.stop:
            print('::warning::Some abstract lookups failed or timed out. Check abstract-sources.json')


if __name__ == '__main__':
    main()
