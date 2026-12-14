"""Read public research-track lists. No API keys, browser sessions or login required."""
import argparse
import json
import re
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path
from urllib.parse import urljoin, urlsplit

from lxml import html

HERE = Path(__file__).resolve().parent
SOURCES = json.loads((HERE / 'conferences.json').read_bytes())


def clean(value):
    return ' '.join(value.split()).strip(' *')


def names(value, delimiter=','):
    # Strip affiliations, including nested parentheses, before splitting names.
    for _ in range(3):
        value = re.sub(r'\([^()]*\)', '', value)
    return [clean(s) for s in value.split(delimiter) if clean(s)]


def extract(parser, raw, url):
    doc = html.fromstring(raw.decode('utf-8-sig'))
    if parser == 'pvldb':
        data = json.loads(doc.xpath('//script[@id="__NEXT_DATA__"]')[0].text)
        props = data['props']['pageProps']
        abstracts = {clean(p['Paper Title']).rstrip('.'): p.get('Abstract') or ''
                     for p in props.get('volumeSummaries', []) if p.get('Paper Title')}
        for items in props['groupedIssues'].values():
            for p in items:
                if p.get('end_page', 0) - p.get('start_page', 0) >= 7 and p.get('authors'):
                    yield p['title'], names(p['authors']), p['pdf'], abstracts.get(clean(p['title']).rstrip('.'))
    elif parser == 'researchr':
        for row in doc.xpath('//*[@id="event-overview"]//tr'):
            track = row.xpath('.//div[@class="prog-track"]/text()')
            if not track or clean(track[0]).lower() not in (
                    'research papers', 'research track', 'oopsla', 'pldi research papers', 'popl'):
                continue
            for a in row.xpath('.//a[@data-event-modal]'):
                yield a.text or '', row.xpath('.//div[@class="performers"]/a/text()'), url
    elif parser == 'sigmod':
        for title in doc.xpath('//li/b'):
            rest = ' '.join(title.xpath('following-sibling::text()'))
            yield title.text_content(), names(rest, ';'), url
    elif parser == 'icde':
        for row in doc.xpath('//li[@class="paper-item"]'):
            yield row.xpath('string(.//div[@class="title"])'), row.xpath('.//span[@class="author-name"]/text()'), url
    elif parser == 'eurosys':
        for row in doc.xpath('//tr[count(td)=2]'):
            for a in row.xpath('./td[1]/a[starts-with(@href,"https://dl.acm.org/doi/")]'):
                yield a.text_content(), names(row[1].text_content()), url
    elif parser == 'ccs':
        for row in doc.xpath('//table[@class="accepted-papers-table"]//tr[count(td)=2]'):
            yield row[0].text_content(), names(';'.join(row[1].itertext()), ';'), url
    elif parser == 'ndss':
        for row in doc.xpath('//div[@data-pid]'):
            for a in row.xpath('.//h2/a[contains(@href,"/ndss-paper/")]'):
                yield a.text_content(), names(row.xpath('string(.//p)')), urljoin(url, a.get('href'))
    elif parser == 'sp':
        authors = {d.get('id'): d for d in doc.xpath('//div[contains(@class,"authorlist")]')}
        for a in doc.xpath('//b/a[@data-toggle="collapse"]'):
            d = authors.get(a.get('href', '')[1:])
            if d is not None:
                text = (d.text or '') + ''.join(e.tail or '' for e in d.xpath('./sup[not(preceding-sibling::br)]'))
                yield a.text_content(), names(text), url
    elif parser == 'sosp':
        for row in doc.xpath('//ul[@class="paperlist"]/li[b and em]'):
            yield row.xpath('string(b)'), names(row.xpath('string(em)')), url
    elif parser == 'asplos':
        for row in doc.xpath('//div[@class="paper"]'):
            yield row.xpath('string(./div[@class="paper-title"])'), names(row.xpath('string(./div[@class="paper-authors"])')), url
    elif parser == 'usenix':
        for row in doc.xpath('//article[contains(@class,"node-paper")]'):
            for a in row.xpath('./h2/a[contains(@href,"/presentation/")]'):
                parts = row.xpath('.//div[contains(@class,"field-name-field-paper-people-text")]//p[1]/text()')
                text = re.sub(r',?\s+and\s+', ', ', ' '.join(parts)).replace(';', ',')
                abstract = row.xpath('string(.//div[contains(@class,"field-name-field-paper-description-long")])')
                yield a.text_content(), names(text), urljoin(url, a.get('href')), abstract
    else:
        raise ValueError('Unknown parser')


def parse(source, year, url, raw):
    records = {}
    for title, authors, link, *abstract in extract(source['parser'], raw, url):
        title = clean(title).rstrip('.')
        if len(title) < 8 or not authors:
            continue
        if urlsplit(link).hostname != urlsplit(url).hostname or not link.startswith('https://'):
            link = url
        records[title] = dict(series=source['series'], year=year, title=title, page=url,
                              authors=[clean(a) for a in authors if clean(a)], link=link)
        if abstract and abstract[0]:
            records[title]['abstract'] = clean(abstract[0])
    if not records:
        raise ValueError('No paper rows found')
    return list(records.values())


def download(url, year):
    request = urllib.request.Request(url, headers={'User-Agent': 'DBMS-Testing-Paper-Summary/1.0 (academic bibliography)'})
    with urllib.request.urlopen(request, timeout=35) as f:
        actual = urlsplit(f.url)
        # Some sites redirect non-existent editions to an unrelated older program.
        if actual.hostname != urlsplit(url).hostname or actual.scheme != 'https':
            raise ValueError('Unexpected redirect to ' + f.url)
        if any(int(y) != year for y in re.findall(r'20\d\d', actual.netloc + actual.path)):
            raise ValueError('Wrong conference edition ' + f.url)
        return f.read(12_000_000)


def collect(output, cache=None):
    records, report = [], []
    today = date.today()
    for year in range(max(2026, today.year-1), today.year+2):
        for source in SOURCES:
            template = source.get('next', source['url']) if year >= 2027 else source['url']
            url = template.format(year=year, yy=year%100, volume=year-2007)
            status = dict(series=source['series'], year=year, url=url, count=0)
            try:
                if cache:
                    path = cache / f"{source['series'].split('/')[1]}-{year}.html"
                    raw = path.read_bytes()
                else:
                    raw = download(url, year)
                rows = parse(source, year, url, raw)
                records.extend(rows)
                status.update(count=len(rows), status='ok')
            except (ValueError, OSError, IndexError, KeyError, TypeError, html.etree.ParserError) as e:
                status.update(status='check' if year <= today.year else 'pending', reason=str(e))
                if year <= today.year:
                    print(f'::warning::Check official source {url} ({e})')
            report.append(status)
            if not cache:
                time.sleep(0.6)
    output.mkdir(exist_ok=True, parents=True)
    (output/'sources.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf8')
    (output/'official.json').write_text(json.dumps(records, ensure_ascii=False), encoding='utf8')
    success = sum(bool(r['count']) for r in report)
    print(f'{success}/{len(report)} conference editions with results, {len(records)} papers.')
    if not success:
        raise RuntimeError('No usable official sources')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--audit', type=Path, default=HERE.parents[1]/'audit')
    parser.add_argument('--cache', type=Path, help='Read local fixtures instead of downloading')
    args = parser.parse_args()
    collect(args.audit, args.cache)
