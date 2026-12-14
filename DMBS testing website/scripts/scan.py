"""Stream DBLP's XML dump. Retain broad title matches even outside the venue list."""
import gzip
import html
import json
import re
import sys
from collections import Counter
from pathlib import Path

# A second, wider lane keeps records with just one specific signal. Only papers
# with supporting abstract evidence from this lane reach the merge step.
SERIES = {s.encode() for s in json.loads(Path(__file__).with_name('venues.json').read_bytes())}
SERIES.update({b'journals/corr', b'journals/pvldb', b'journals/pacmmod',
               b'journals/pacmse', b'journals/pacmpl'})
SIGNAL = re.compile(rb'\b(?:r?dbmss?|database engines?|database systems?|mysql|postgresql|sqlite|'
                    rb'query optimizers?|transaction isolation|serializability|isolation levels?|'
                    rb'metamorphic testing|differential testing|logic(?:al)? bugs?|test oracles?|fuzzing)\b')

HEADER = re.compile(rb'<(article|inproceedings) [^>]*?key="([^"]+)"[^>]*>')
TARGET = re.compile(
    rb'databas|data base|dbms|rdbms|sql|datalog|sparql|cypher|gremlin|graph quer|'
    rb'neo4j|redis\b|rocksdb|mongo|clickhouse|tidb|query (?:plan|rewrit|optim|engine|process)|'
    rb'isolation (?:level|anomal|check|bug|guarantee)|serializab|transaction|key.value store|'
    rb'graph.processing|snapshot isolation|data loss bugs|optimizer testing|'
    rb'jepsen|isovista|sqlogictest|hermitage|vdbfuzz|dbstorm|dbfuzz|dbtest|squirrel:|'
    rb'write skew|distributed (?:store|storage)|consistency check|data management system|'
    rb'time.series management system|isolation|query execution engine|rdf store|cypher|'
    rb'in.memory data store|serialisab|transactional history|consistency model|'
    rb'transactional key|isolation guarantee|nosql|olap engine|rdf engine|sqlancer|'
    rb'storage engine|database engine|query evaluation|spanner|consistency of distributed')
TEST = re.compile(
    rb'\btest|testing|bug|fuzz|fault|correctness|conformance|regression|crash|'
    rb'verif|checking|checker|anomal|violation|debug|validat|oracle|'
    rb'missed optim|misoptim|vulnerabilit|failure|reproduc|metamorphic|'
    rb'finding errors|wrong result|workload generat|query generat|generating quer|'
    rb'query simplif|differential|isovista|jepsen|vdbfuzz|sqlancer|dbstorm|sqlogic|'
    rb'performance issues|planner stalls|test suite|counterexample|check |violate|^checking|'
    rb'runtime errors|erroneous|correct result|inconsisten|random quer|logic error|'
    rb'equivalence check|anomaly detect|predicate coverage|testing|failure atomicity')
FIELDS = re.compile(r'<(title|author|year|pages|booktitle|journal|number|ee|crossref|url)(?: [^>]*)?>(.*?)</\1>',re.S)


def parse(raw, key):
    fields = {'key': key, 'authors': [], 'links': []}
    for field, value in FIELDS.findall(raw.decode('latin1')):
        value = html.unescape(re.sub('<[^>]+>', '', value)).strip()
        if field == 'author':
            fields['authors'].append(re.sub(r' \d{4}$', '', value))
        elif field == 'ee':
            fields['links'].append(value)
        else:
            fields[field] = value
    return fields


def scan(stream):
    counts, hits, candidates = Counter(), [], []
    tail = b''
    while True:
        block = stream.read(4 * 1024 * 1024)
        data = tail + block
        # Split only between complete records, including at a gzip chunk boundary.
        stop = max(data.rfind(b'</article>'), data.rfind(b'</inproceedings>')) if block else len(data)
        if stop < 0:
            last = max(data.rfind(b'<article '), data.rfind(b'<inproceedings '))
            tail = data[last:] if last >= 0 else data[-32:]
            continue
        for match in HEADER.finditer(data, 0, stop):
            start = match.end()
            end = data.index(b'</'+match[1]+b'>', start)
            left = data.find(b'<title>', start, end)
            if left == -1:
                continue
            right = data.find(b'</title>', left)
            key = match[2]
            series = key.rsplit(b'/', 1)[0]
            counts[series] += 1
            title = data[left+7:right].lower()
            if TARGET.search(title) and TEST.search(title):
                result = hits
            elif series in SERIES and SIGNAL.search(title):
                result = candidates
            else:
                continue
            result.append(parse(data[match.start():end], key.decode('latin1')))
        if not block:
            if not data.rstrip().endswith(b'</dblp>'):
                raise ValueError('missing DBLP closing tag')
            break
        tail = data[stop:]
    return {'counts': {k.decode('latin1'): v for k, v in counts.items()}, 'hits': hits,
            'candidates': candidates}


if __name__ == '__main__':
    with gzip.open(sys.argv[1]) as stream:
        result = scan(stream)
    print(sum(result['counts'].values()), 'records scanned,', len(result['hits']), 'broad matches')
    Path(sys.argv[2]).write_text(json.dumps(result, ensure_ascii=False), encoding='utf8')
