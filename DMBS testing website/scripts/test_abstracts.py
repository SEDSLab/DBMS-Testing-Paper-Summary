import io
import unittest

import abstracts
import fetch_papers as fp
from scan import scan
from test_catalog import record


class AbstractTests(unittest.TestCase):
    text = ('We present a framework for testing relational database management systems. '
            'Our approach found previously unknown bugs in SQLite and PostgreSQL.')
    url = 'https://example.org/author'

    def test_single_signal_recall(self):
        xml = b"""<dblp><inproceedings key="conf/ccs/p">
        <title>Metamorphic Testing With Novel Transformations</title>
        <author>A</author><year>2024</year><booktitle>CCS</booktitle>
        <pages>20-35</pages></inproceedings></dblp>"""
        result = scan(io.BytesIO(xml))
        self.assertEqual(result['hits'], [])
        rows = result['candidates']
        self.assertEqual(len(rows), 1)
        self.assertFalse(fp.strong(rows[0]))
        index = {}
        abstracts.put(index, rows[0]['title'], self.text, self.url)
        fp.attach(rows, index)
        self.assertEqual(fp.abstract_signal(rows[0]), 'direct')
        papers, _, _ = fp.merge([], rows, {})
        fp.attach(papers, index)
        self.assertEqual(papers[0]['abstract'], self.text)
        fp.validate(papers)
        self.assertFalse(fp.merge([], [dict(rows[0], key='conf/icst/p')], {})[0])
        self.assertFalse(fp.merge([], [dict(rows[0], pages='1-3')], {})[0])

    def test_official_title_without_keywords(self):
        page = self.url
        row = dict(title='A Fresh Perspective', series='conf/ccs', authors=['A'],
                   page=page, link=page, year=2025)
        self.assertFalse(fp.merge_official([], [row])[0])
        self.assertTrue(fp.merge_official([], [dict(row, abstract=self.text)])[0])

    def test_review_and_fallback(self):
        self.assertTrue(fp.strong(record()))
        self.assertFalse(fp.strong(record(abstract='We study SQL injection in database applications.')))
        row = record(title='A New Approach', abstract='Prior work on DBMS testing is relevant.')
        self.assertEqual(fp.abstract_signal(row), 'review')
        self.assertFalse(fp.merge([], [row], {})[0])
        self.assertTrue(fp.merge([], [row], {row['key']: 'include'})[0])
        pre = fp.paper(record())
        with self.assertRaises(ValueError):
            fp.validate([dict(pre, abstract=self.text, abstractSource='javascript:1')])

    def test_metadata_sources(self):
        self.assertEqual(abstracts.inverted({'DBMS':[0,2], 'testing':[1]}), 'DBMS testing DBMS')
        self.assertFalse(abstracts.inverted({'missing':[2]}))
        title = 'A Novel Study of Engines'
        item = {'DOI':'10.1000/TEST', 'title':[title], 'abstract':'<jats:p>'+self.text+'</jats:p>'}
        index = {}
        abstracts.crossref(index, [item], {'10.1000/test':['Mismatched Title']})
        self.assertFalse(index)
        abstracts.crossref(index, [item], {'10.1000/test':[title]})
        self.assertEqual(index[fp.norm(title)]['abstract'], self.text)
        self.assertFalse(abstracts.clean(self.text + '...'))
        raw = ('<blockquote class="abstract"><span>Abstract:</span>'+self.text+'</blockquote>').encode()
        self.assertEqual(abstracts.page_abstract(raw, 'https://arxiv.org/abs/2401.12345'), self.text)
