"""Screen titles and abstracts and merge the results into the versioned catalog."""
import argparse
import hashlib
import json
import re
import unicodedata
from collections import Counter
from datetime import date
from pathlib import Path
from urllib.parse import quote, urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUTPUT = ROOT / 'data/papers.js'
VENUES = json.loads((HERE / 'venues.json').read_bytes())
# PACMMOD also carries PODS. Resolve numeric issues by reviewed paper key.
PACMMOD = {
    'journals/pacmmod/ZhangLWSWJ26': 'conf/sigmod',
    'journals/pacmmod/LaiZLZWFZMJX26': 'conf/sigmod',
    'journals/pacmmod/MangBHR25': 'conf/sigmod',
    'journals/pacmmod/ZhongSWZLT26': 'conf/sigmod',
}
REFERENCE = (HERE / 'reference.txt').read_text(encoding='utf8').splitlines()
CORE = ('conf/ccs', 'conf/uss', 'conf/sp', 'conf/ndss', 'conf/osdi', 'conf/sosp',
        'conf/icse', 'conf/issta', 'conf/kbse', 'conf/sigmod', 'conf/vldb',
        'journals/pacmmod', 'journals/pvldb', 'conf/icde', 'journals/corr')
PREPRINT = (None, 'arXiv', 'preprint')
ARXIV = re.compile(r'https?://(?:arxiv\.org/abs/|doi\.org/10\.48550/arxiv\.)'
                   r'(\d{4}\.\d{4,5}|[a-z.-]+/\d{7})(?:v\d+)?', re.I)
DB = re.compile(r'\b(?:r?dbmss?|databases?|sql(?:ite)?|mysql|postgresql|nosql|datalog|cypher|gremlin|'
                r'neo4j|redis|mongodb|rocksdb|query (?:engine|optimi|rewrit)|isolation (?:level|anomal|bug|check)|'
                r'snapshot isolation|serializab|graph.processing systems|key.value store|vdbfuzz|sqlancer|'
                r'time.series management system|rdf store|query execution engine|data management system)', re.I)
METHOD = re.compile(r'\b(?:fuzz(?:ing|er|ers|ed)?|bug[s]?|metamorphic|test oracles?|missed optimizations?|'
                    r'testing (?:\w+ ){0,3}(?:databases?|r?dbmss?|query rewriters?|isolation levels?)|'
                    r'(?:database(?: systems?)?|dbmss?|sql) testing|isolation (?:check\w*|anomal\w*))\b', re.I)
NOISE = re.compile(r'\b(?:sql injection|text.to.sql|database.backed|database.driven|database applications?|'
                   r'bug databases?|database of|database for|domain.isolation|performance isolation|training data|dbms course|'
                   r'database (?:manipulation|programs?|theory|access|rule)|sql bug.fix|bug.fix enhancing|'
                   r'generated sql queries|sql database queries|unlabeled databases|injection vulnerabilities|'
                   r'erratum|tutorial|demo|workshop|companion|short paper|poster|retracted)\b', re.I)
TOPICS = [
    ('Survey', r'survey|review of'), ('LLM', r'llm|language model'),
    ('Fuzzing', r'fuzz|mutation.based'), ('Transactions', r'transact|isolat|serializab|write skew'),
    ('Isolation', r'isolation|serializab'), ('Graph DB', r'graph|cypher|gremlin|neo4j|sparql'),
    ('Vector DB', 'vector database'), ('Distributed DB', 'distribut|replicat'),
    ('Performance', r'performance|regression|missed optim|degradation'),
    ('Logic Bugs', r'logic|wrong result|correctness'), ('Query Optimizer', r'optim|rewrite'),
    ('Differential Testing', 'differential'), ('Metamorphic Testing', 'metamorphic'),
    ('Test Generation', r'generat|synthesi'), ('Test Oracles', r'oracle'),
    ('Bug Reproduction', r'reproduc|reduc|simplifi|minimiz'), ('SQL', 'sql'),
]


def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD', s.casefold()) if c.isalnum())


def load():
    source = OUTPUT.read_text(encoding='utf8')
    return json.JSONDecoder().raw_decode(source.split('const papers = ', 1)[1])[0]


def series(r):
    return r['key'].rsplit('/', 1)[0]


def venue(r):
    key = PACMMOD.get(r['key'], series(r))
    if key == 'journals/corr' and arxiv_url(r):
        return PREPRINT
    if key == 'journals/pvldb':
        key = 'conf/vldb'
    if key in ('journals/pacmmod', 'journals/pacmpl', 'journals/pacmse'):
        issue = r.get('number', '').upper()
        for name in ('SIGMOD', 'PODS', 'OOPSLA', 'PLDI', 'ICFP', 'POPL', 'ISSTA', 'FSE'):
            if name in issue:
                key = 'conf/' + ('sigsoft' if name == 'FSE' else name.lower())
                break
    if key not in VENUES or not VENUES[key].startswith('A '):
        return None
    rank, name = VENUES[key].split(' ', 1)
    return rank, name, 'conference' if key.startswith('conf/') else 'journal'


ENGINE = (r'(?:r?dbmss?|database(?: management)? (?:systems?|engines?|servers?)|'
          r'query optimizers?|postgresql|mysql|sqlite|tidb|mongodb|graph databases?)')
EVIDENCE = re.compile(
    rf'\b(?:testing|fuzzing|test|fuzz) (?:[\w-]+ ){{0,4}}{ENGINE}\b|'
    rf'\b{ENGINE} (?:testing|fuzzing|test oracles?)\b|'
    rf'\b(?:bugs?|wrong results?|crashes|isolation anomalies) (?:in|of|across) (?:[\w-]+ ){{0,5}}{ENGINE}\b', re.I)
OTHER_TARGET = re.compile(r'\b(?:text.to.sql|sql injection|database.backed applications?|'
                          r'database applications?|sql debugger|bugs? in (?:user.written )?sql queries)\b', re.I)


def abstract_signal(r):
    """Separate direct evidence from weaker co-occurrence used only for review."""
    text = r.get('abstract', '')
    if not text or NOISE.search(r['title']):
        return ''
    if OTHER_TARGET.search(text):
        return 'review' if METHOD.search(r['title']) or EVIDENCE.search(text) else ''
    for sentence in re.split(r'(?<=[.!?])\s+', text):
        if EVIDENCE.search(sentence) and re.search(
                r'\b(?:we|our|this (?:paper|work)|detected|found|uncovered|previously unknown)\b',
                sentence, re.I):
            return 'direct'
    combined = r['title'] + ' ' + text
    if EVIDENCE.search(text) or (DB.search(combined) and METHOD.search(combined)):
        return 'review'
    return ''


def strong(r):
    if NOISE.search(r['title']) or OTHER_TARGET.search(r.get('abstract', '')):
        return False
    return bool((DB.search(r['title']) and METHOD.search(r['title'])) or abstract_signal(r) == 'direct')


def attach(rows, index):
    for row in rows:
        entry = index.get(norm(row['title']))
        if entry:
            row.update(abstract=entry['abstract'], abstractSource=entry['abstractSource'])
        elif row.get('abstract') and row.get('link'):
            row['abstractSource'] = row['link']


def arxiv_url(r):
    for link in r['links']:
        match = ARXIV.fullmatch(link)
        if match:
            return 'https://arxiv.org/abs/' + match[1]


def is_regular(r):
    if not venue(r):
        return False
    _, name, kind = venue(r)
    if kind in ('journal', 'preprint'):
        return True
    if series(r).startswith('conf/'):
        book = re.sub(r' \(\d+\)$', '', r.get('booktitle', ''))
        if name == 'S&P' and book in {'SP', 'IEEE Symposium on Security and Privacy'}:
            book = name
        if (name, book) in {('USENIX Security', 'USENIX Security Symposium'), ('FSE', 'ESEC/SIGSOFT FSE')}:
            book = name
        if book not in {name, 'IEEE ' + name, 'ACM ' + name, 'ACM ' + name + ' Conference', name + ' Conference'}:
            return False
    pages = re.fullmatch(r'(?:\d+:)?(\d+)-(?:\d+:)?(\d+)', r.get('pages', ''))
    return bool(pages and int(pages[2]) - int(pages[1]) >= 7)


def paper(r, resolved=None):
    rank, name, kind = resolved or venue(r)
    title = r['title'].rstrip('.')
    source = 'https://dblp.org/rec/' + quote(r['key'])
    doi = next((link for link in r['links'] if link.startswith('https://doi.org/')), None)
    url = doi or next((link for link in r['links'] if link.startswith('https://')), source)
    if kind == 'preprint':
        url = arxiv_url(r)
    return dict(id='D' + hashlib.sha256(r['key'].encode()).hexdigest()[:18], title=title,
                authors=r['authors'], year=int(r['year']), venue=name, ccf=rank, kind=kind,
                topics=[tag for tag, pat in TOPICS if re.search(pat, title, re.I)][:3] or ['DBMS Testing'],
                doi=doi, url=url, source=source)


def identities(p):
    ids = {'title:' + norm(p['title'])}
    # Many newly accepted papers share one conference list URL.
    if not p.get('accepted'):
        ids.update([p['url'].lower(), p['source'].lower()])
    if p['doi']:
        ids.add(p['doi'].lower())
    if p.get('arxiv'):
        ids.add(p['arxiv'].lower())
    return ids


def validate(papers):
    seen, ids = set(), set()
    permitted = {(entry[0], entry[2:], 'conference' if key.startswith('conf/') else 'journal')
                 for key, entry in VENUES.items() if entry.startswith('A ')}
    permitted.add(PREPRINT)
    for p in papers:
        if 'abstract' in p or 'abstractSource' in p:
            source = urlsplit(p.get('abstractSource', ''))
            if (not isinstance(p.get('abstract'), str) or not p['abstract'].strip()
                    or source.scheme != 'https' or not source.hostname):
                raise ValueError('Invalid abstract or source')
        if (p['ccf'], p['venue'], p['kind']) not in permitted:
            raise ValueError(f"Invalid venue or rank: {p['title']}")
        preprint = p['url'] if p['kind'] == 'preprint' else p.get('arxiv')
        if preprint is not None and not (preprint.startswith('https://arxiv.org/abs/') and ARXIV.fullmatch(preprint)):
            raise ValueError('Invalid arXiv URL')
        if p.get('official') and not p['official'].startswith('https://'):
            raise ValueError('Unsafe official link')
        if not re.fullmatch(r'[a-zA-Z0-9_-]+', p['id']) or p['id'] in ids or identities(p) & seen:
            raise ValueError(f"Invalid ID or duplicate: {p['title']}")
        if not (p['title'] and p['authors'] and p['topics'] and 1900 <= p['year'] <= date.today().year+1
                and p['url'].startswith('https://') and p['source'].startswith('https://')):
            raise ValueError(f"Incomplete metadata: {p['title']}")
        ids.add(p['id'])
        seen.update(identities(p))


def missing(records):
    titles = {norm(r['title']) for r in records}
    return [t for t in REFERENCE if norm(t) not in titles]


def excluded(title):
    # Non-research tracks and non-DBMS targets confirmed in conference programs.
    return norm(title).startswith(('sqlynxtowards', 'fuzz4dbapractice', 'tdiffdetectingbugsindataframe'))


def merge_official(current, rows):
    catalog = {norm(p['title']): p.copy() for p in current}
    review, added = [], []
    for row in rows:
        venue_key, title = row['series'], row['title']
        entry = VENUES.get(venue_key, '')
        if not (venue_key.startswith('conf/') and entry.startswith('A ')) or excluded(title):
            continue
        venue_name, key = entry[2:], norm(title)
        link = row['link']
        if link == row['page']:
            link += '#:~:text=' + quote(title, safe='')
        previous = catalog.get(key)
        if previous and previous['kind'] != 'preprint':
            if previous['venue'] == venue_name:
                previous['official'] = link
                if previous['source'].startswith('https://conf.researchr.org/') and not previous['doi']:
                    previous['accepted'] = True
                    previous['official'] = previous['source']
            else:
                review.append(('venue conflict', row['page'], title))
            continue
        if not previous and not DB.search(title) and not abstract_signal(row):
            continue
        access = re.search(r'(?:privilege escalation|access control) vulnerabilities in dbmss?', title, re.I)
        if not row['authors'] or NOISE.search(title) or not (previous or strong(row) or access):
            review.append(('check relevance', row['page'], title))
            continue
        tags = [t for t, pattern in TOPICS if re.search(pattern, title, re.I)]
        catalog[key] = dict(id='C' + hashlib.sha256(key.encode()).hexdigest()[:18],
                            title=title, authors=row['authors'], year=row['year'], venue=venue_name,
                            ccf='A', kind='conference', topics=['Access Control','Security'] if access else tags[:3] or ['DBMS Testing'],
                            doi=None, url=link, source=row['page'], official=link, accepted=True)
        if previous:
            catalog[key].update(id=previous['id'], topics=previous['topics'], arxiv=previous['url'])
        added.append(title)
    return list(catalog.values()), review, added


def merge(current, hits, decisions):
    by_id = {p['id']: p for p in current}
    index = {s: p for p in current for s in identities(p)}
    review, added = [], []
    blocked = {norm(r['title']) for r in hits if series(r).startswith('conf/') and not is_regular(r)}
    for r in sorted(hits, key=lambda r: (series(r) == 'journals/corr', r['key'])):
        key, title = r['key'], r['title']
        decision = decisions.get(key)
        if decision == 'exclude' or excluded(title):
            continue
        resolved = venue(r)
        prior = index.get('title:' + norm(title))
        # A numeric PACMMOD issue alone cannot distinguish SIGMOD from PODS.
        if (not resolved and series(r) == 'journals/pacmmod' and prior and prior.get('official')
                and r.get('number','').isdigit() and prior['venue'] == 'SIGMOD'):
            resolved = ('A', prior['venue'], 'conference')
        if not resolved:
            if strong(r) and series(r) in {'journals/pacmmod','journals/pacmpl','journals/pacmse'}:
                review.append(('check issue', key, title))
            continue
        if not DB.search(title) and decision != 'include' and not prior and not abstract_signal(r):
            if re.search('isolation|transaction|key.value|graph processing|storage engine|sql', title, re.I) and METHOD.search(title):
                review.append(('check relevance', key, title))
            continue
        p = paper(r, resolved)
        if p['year'] > date.today().year:
            review.append(('future issue', key, title))
            continue
        matches = {index[s]['id'] for s in identities(p) if s in index}
        if len(matches) > 1:
            raise ValueError('Conflicting identifiers: ' + title)
        prev = by_id[next(iter(matches))] if matches else None
        if p['kind'] == 'preprint':
            if prev:
                if prev['kind'] != 'preprint' and not prev.get('arxiv'):
                    by_id[prev['id']] = dict(prev, arxiv=p['url'])
                    index[p['url'].lower()] = by_id[prev['id']]
                continue
            if norm(title) in blocked:
                review.append(('verify conference version', key, title))
                continue
        elif prev:
            if prev['kind'] != 'preprint' and (not prev.get('accepted') or prev['venue'] != p['venue']):
                continue
            if series(r).startswith('conf/') and not is_regular(r) and not (
                    not r.get('pages') and r.get('booktitle') in {p['venue'], 'USENIX Security Symposium'}):
                review.append(('verify track', key, title))
                continue
            p.update(id=prev['id'], topics=prev['topics'])
            if prev.get('abstract'):
                p.update(abstract=prev['abstract'], abstractSource=prev['abstractSource'])
            if prev.get('official'):
                p['official'] = prev['official']
            if prev['kind'] == 'preprint' or prev.get('arxiv'):
                p['arxiv'] = prev.get('arxiv', prev['url'])
        if not prev and decision != 'include' and not (strong(r) and is_regular(r)):
            review.append(('verify track' if strong(r) else 'check relevance', key, title))
            continue
        by_id[p['id']] = p
        for s in identities(p):
            index[s] = p
        added.append(p['title'])
    return sorted(by_id.values(), key=lambda p: (-p['year'], p['title'].casefold())), review, added


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('matches', nargs='?', type=Path, help='output of scan.py; omit for offline validation')
    parser.add_argument('--official', type=Path, help='conference records from official.py')
    parser.add_argument('--abstracts', type=Path, help='abstracts from abstracts.py')
    parser.add_argument('--audit', type=Path, default=ROOT.parent / 'audit')
    args = parser.parse_args()
    current = load()
    validate(current)
    if not args.matches and not args.official and not args.abstracts:
        print(f'{len(current)} papers, {len(REFERENCE)-len(missing(current))}/{len(REFERENCE)} reference titles')
        if missing(current):
            raise ValueError(missing(current))
        return
    official = json.loads(args.official.read_bytes()) if args.official else []
    index = json.loads(args.abstracts.read_bytes()) if args.abstracts else {}
    for p in current:
        if p.get('abstract'):
            index.setdefault(norm(p['title']), p)
    for row in official:
        if args.abstracts:
            # Use the cleaned, attributed abstract selected by abstracts.py.
            row.pop('abstract', None)
        elif row.get('abstract'):
            index.setdefault(norm(row['title']), dict(abstract=row['abstract'], abstractSource=row['link']))
    attach(official, index)
    current, leads, accepted = merge_official(current, official)
    result = json.loads(args.matches.read_bytes()) if args.matches else {'counts': {}, 'hits': []}
    counts, hits = result['counts'], result['hits']
    scanned = sum(counts.values())
    if args.matches and (scanned < 7_000_000 or len(hits) < 500 or any(counts.get(key, 0) < 100 for key in CORE)):
        raise ValueError('Incomplete DBLP scan. Check dump and series keys.')
    decisions = json.loads((HERE / 'decisions.json').read_bytes())
    extra = result.get('candidates', [])
    attach(hits, index)
    attach(extra, index)
    rescued = [r for r in extra if abstract_signal(r) or decisions.get(r['key']) == 'include']
    papers, review, added = merge(current, hits + rescued, decisions)
    attach(papers, index)
    validate(papers)
    report = dict(date=date.today().isoformat(), scanned=scanned, broad_matches=len(hits), reference_size=len(REFERENCE),
                  official_rows=len(official), official_new=accepted,
                  official_matches=sum(bool(p.get('official')) for p in papers),
                  missing_from_dblp=missing(hits) if args.matches else None,
                  missing_from_search=missing(hits + rescued + official), missing_from_catalog=missing(papers),
                  abstracts_in_catalog=sum(bool(p.get('abstract')) for p in papers),
                  official_with_abstract=sum(bool(r.get('abstract')) for r in official),
                  dblp_with_abstract=sum(bool(r.get('abstract')) for r in hits + extra),
                  single_signal_candidates=len(extra), abstract_candidates=len(rescued),
                  unmatched_series=sorted(set(VENUES) - set(counts)) if args.matches else None,
                  by_rank=dict(Counter(p['ccf'] or 'arXiv' for p in papers)),
                  by_kind=dict(Counter(p['kind'] for p in papers)),
                  core_records={k: counts[k] for k in CORE if k in counts}, total=len(papers),
                  by_venue=dict(Counter(p['venue'] for p in papers)), added_or_promoted=added,
                  review=dict(Counter(row[0] for row in review)))
    args.audit.mkdir(exist_ok=True, parents=True)
    summary = json.dumps(report, indent=2, ensure_ascii=False)
    print(summary)
    (args.audit / 'report.json').write_text(summary + '\n', encoding='utf8')
    (args.audit / 'abstract-review.tsv').write_text('signal\tsource\ttitle\tabstract\n' + ''.join(
        f"{abstract_signal(r)}\t{r['abstractSource']}\t{r['title']}\t{' '.join(r['abstract'].split())}\n"
        for r in official + hits + rescued if r.get('abstract') and abstract_signal(r)
        and (not r.get('key') or venue(r))), encoding='utf8')
    (args.audit / 'review.tsv').write_text('reason\tDBLP\ttitle\n' + ''.join(
        f'{reason}\thttps://dblp.org/rec/{key}\t{title}\n' for reason, key, title in sorted(review)), encoding='utf8')
    (args.audit / 'official-review.tsv').write_text('reason\tURL\ttitle\n' + ''.join(
        f'{reason}\t{url}\t{title}\n' for reason, url, title in sorted(leads)), encoding='utf8')
    if missing(papers) or (args.matches and len(missing(hits)) > 1) or len(added)+len(accepted) > 50:
        raise ValueError('Check coverage regression or unusual batch before publishing')
    payload = json.dumps(papers, indent=2, ensure_ascii=False)
    temporary = OUTPUT.with_suffix('.tmp')
    temporary.write_text(f'const papers = {payload};\nconst scannedOn = "{date.today().isoformat()}";\n',
                         encoding='utf8', newline='\n')
    temporary.replace(OUTPUT)


if __name__ == '__main__':
    main()
