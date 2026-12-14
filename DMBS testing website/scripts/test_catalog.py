import io
import unittest

import fetch_papers as fp
from official import parse, SOURCES
from scan import scan


def record(key='conf/ccs/Example24', **kw):
    row = dict(key=key, title='Finding Logic Bugs in Database Engines.', year='2024',
               authors=['First Author'], pages='44-56', booktitle='CCS', links=[])
    row.update(kw)
    return row


class Tests(unittest.TestCase):
    def test_scan(self):
        xml = b"""<dblp><article key="journals/tse/Example">
        <author>Ren&eacute; A. 0001</author><title>Testing Database Engines.</title>
        <year>2024</year><ee type="oa">https://doi.org/10.123/example</ee>
        </article><inproceedings key="conf/ccs/Another">
        <title>An unrelated paper.</title></inproceedings></dblp>"""
        class Chunked(io.BytesIO):
            def read(self, n):
                return super().read(23)
        data = scan(Chunked(xml))
        self.assertEqual(sum(data['counts'].values()), 2)
        self.assertEqual(len(data['hits']), 1)
        self.assertEqual(data['hits'][0]['authors'], ['René A.'])
        self.assertEqual(fp.paper(data['hits'][0])['venue'], 'TSE')
        with self.assertRaises(ValueError):
            scan(io.BytesIO(xml[:-15]))

    def test_venue(self):
        for key in ('ccs', 'sp', 'uss', 'ndss', 'issta'):
            self.assertEqual(fp.venue(record('conf/'+key+'/a'))[0], 'A')
        self.assertIsNone(fp.venue(record('conf/icst/foo')))
        self.assertIsNone(fp.venue(record('conf/issre/foo')))
        self.assertIsNone(fp.venue(record('journals/corr/abs-123')))
        self.assertIsNone(fp.venue(record('journals/jcs/foo')))
        for source in SOURCES:
            self.assertTrue(fp.VENUES[source['series']].startswith('A '))
        self.assertEqual(fp.venue(record('journals/pacmmod/foo', number='SIGMOD1'))[1], 'SIGMOD')
        self.assertIsNone(fp.venue(record('journals/pacmmod/foo', number='PODS')))
        self.assertEqual(fp.venue(record('journals/pvldb/foo'))[1], 'VLDB')
        self.assertEqual(fp.venue(record('journals/vldb/foo'))[1], 'VLDB Journal')

    def test_exclusions(self):
        for row in [record('conf/icst/foo'), record('conf/sigmod/foo', booktitle='DBTest@SIGMOD'),
                    record(pages='11-13'), record(title='Fuzzing SQL Injection in Database Applications'),
                    record(title='A Fuzzy Database of Bugs')]:
            self.assertFalse(fp.merge([], [row], {})[0])

    def test_arxiv_and_promotion(self):
        pre = record('journals/corr/abs-2401-12345', links=['https://doi.org/10.48550/arXiv.2401.12345'])
        papers = fp.merge([], [pre], {})[0]
        fp.validate(papers)
        url = 'https://arxiv.org/abs/2401.12345'
        self.assertEqual(papers[0]['url'], url)
        self.assertEqual(fp.venue(pre), (None, 'arXiv', 'preprint'))
        with self.assertRaises(ValueError):
            fp.validate([dict(papers[0], ccf='A')])
        page = 'https://example.org/papers'
        accepted = fp.merge_official(papers, [dict(pre, series='conf/ccs', page=page, link=page)])[0]
        self.assertTrue(accepted[0]['accepted'])
        self.assertEqual(accepted[0]['arxiv'], url)
        for initial in ([], papers, accepted):
            merged = fp.merge(initial, [pre, record()], {})[0]
            fp.validate(merged)
            self.assertEqual(len(merged), 1)
            self.assertEqual(merged[0]['venue'], 'CCS')
            self.assertEqual(merged[0]['arxiv'], url)
            self.assertEqual(fp.merge(merged, [record(), pre], {})[0], merged)
        self.assertFalse(fp.merge([], [record('conf/icst/Other24'), pre], {})[0])

    def test_official_then_dblp(self):
        page = 'https://example.org/accepted'
        row = dict(title='Finding Logic Bugs in Database Engines', year=2024,
                   authors=['First Author'], series='conf/ccs', page=page, link=page)
        accepted, _, added = fp.merge_official([], [
            row, dict(row, title='Testing Database Engines With Synthetic Queries'),
            dict(row, title='Testing Database Engines via Feedback', series='conf/issre')])
        self.assertEqual(len(added), 2)
        fp.validate(accepted)
        self.assertTrue(accepted[0]['accepted'])
        self.assertEqual(fp.merge_official(accepted, [row])[0], accepted)
        publication = record(links=['https://doi.org/10.1234/xyz'])
        merged, _, added = fp.merge(accepted, [publication], {})
        article = next(p for p in merged if p['id'] == accepted[0]['id'])
        self.assertNotIn('accepted', article)
        self.assertEqual(article['official'], accepted[0]['official'])
        self.assertEqual(article['doi'], publication['links'][0])
        self.assertEqual(len(added), 1)
        self.assertEqual(fp.merge(merged, [publication], {})[0], merged)
        with self.assertRaises(ValueError):
            fp.validate(merged + merged)
        for rank in ['B', None]:
            with self.assertRaises(ValueError):
                fp.validate([dict(article, ccf=rank)])

    def test_track_and_markup(self):
        page = 'https://example.org/accepted'
        row = b"""<tr><td><a data-event-modal="a">Detecting DBMS Bugs</a>
        <div class="prog-track">Research Track</div>
        <div class="performers"><a>Author</a></div></td></tr>"""
        demo = row.replace(b'Research Track', b'Tool Demonstrations').replace(b'Detecting', b'Testing')
        body = b'<div id="event-overview"><table>' + row + demo + b'</table></div>'
        records = parse(dict(parser='researchr', series='conf/icse'), 2026, page, body)
        self.assertEqual([r['title'] for r in records], ['Detecting DBMS Bugs'])
        with self.assertRaises(ValueError):
            parse(dict(parser='researchr', series='conf/icse'), 2026, page, b'<p>No list yet</p>')

    def test_sigmod(self):
        rows = parse(dict(parser='sigmod', series='conf/sigmod'), 2027, 'https://example.org/',
                     b'<ul><li><b>Detecting DBMS Bugs</b>Alice (U); Bob (U)</li>'
                     b'<li><b>Database Testing</b><br>Alice (U)</li></ul>')
        self.assertEqual([r['authors'] for r in rows], [['Alice','Bob'], ['Alice']])
        p = fp.merge_official([], rows)[0]
        updated = fp.merge(p, [record('journals/pacmmod/abc', title=rows[0]['title'], number='3')], {})[0]
        self.assertEqual(sum(bool(q.get('accepted')) for q in updated), 1)


if __name__ == '__main__':
    unittest.main()
