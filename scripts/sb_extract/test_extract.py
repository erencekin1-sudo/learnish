import glob, json, os, sys, tempfile, unittest
sys.path.insert(0, os.path.dirname(__file__))
from extract import extract_source, write_data_js, is_fixed_order, ROOT, KNOWN_BAD

PDFS = glob.glob(os.path.join(ROOT, 'belgeler', 'ilide.info-5-snf*.pdf'))
HIZ5 = os.path.join(ROOT, 'belgeler', 'hiz5_sorular.js')


class FixedOrderTest(unittest.TestCase):
    def test_patterns(self):
        self.assertTrue(is_fixed_order(['I and II', 'II and III', 'Only I', 'All of them']))
        self.assertTrue(is_fixed_order(['Both A and B', 'x', 'y', 'z']))
        self.assertTrue(is_fixed_order(['2-1-3-4', '1-2-3-4', '3-1-2-4', '4-3-2-1']))
        self.assertFalse(is_fixed_order(['talk', 'throw', 'listen', 'watch']))
        self.assertFalse(is_fixed_order(['I like it', 'I am fine', None, 'go']))


class WriteDataJsTest(unittest.TestCase):
    def test_shape(self):
        recs = [{'id': 'hiz5-t1-q1', 'theme': 1}, {'id': 'hiz5-t11-q1', 'theme': 2}]
        with tempfile.TemporaryDirectory() as tmp:
            path = os.path.join(tmp, 'd.js')
            write_data_js(recs, path)
            with open(path, encoding='utf-8') as f:
                src = f.read()
        prefix = 'window.SORUBANKASI_DATA = '
        self.assertTrue(src.startswith(prefix))
        data = json.loads(src[len(prefix):].rstrip().rstrip(';'))
        self.assertEqual(data['questions'], recs)
        self.assertEqual([t['id'] for t in data['themes']], list(range(1, 9)))
        self.assertEqual(data['themes'][0], {'id': 1, 'nameEn': 'School Life', 'count': 1})
        self.assertEqual(data['themes'][7]['count'], 0)


@unittest.skipUnless(PDFS, 'PDF missing')
class ExtractRealPdfTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.recs = extract_source(PDFS[0], 'hiz5', cls.tmp.name, tests=[1, 2, 43])

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def rec(self, test, no):
        return next(r for r in self.recs if r['test'] == test and r['no'] == no)

    def test_count_and_fields(self):
        self.assertEqual(len(self.recs), 30)
        keys = {'id', 'source', 'theme', 'test', 'no', 'stem', 'stemImage', 'options',
                'answer', 'fixedOrder', 'needsReview'}
        for r in self.recs:
            self.assertEqual(set(r), keys)
            self.assertIn(r['answer'], range(4))
            self.assertEqual(len(r['options']), 4)
            self.assertEqual(r['id'], f"hiz5-t{r['test']}-q{r['no']}")

    def test_test1_q2(self):
        r = self.rec(1, 2)
        self.assertEqual([o['text'] for o in r['options']], ['talk', 'throw', 'listen', 'watch'])
        self.assertEqual(r['answer'], 1)  # key: 1-2 = B
        self.assertEqual(r['theme'], 1)
        self.assertFalse(r['needsReview'])

    def test_picture_options(self):
        r = self.rec(1, 1)  # four pictures, key D
        self.assertTrue(all(o['image'] and o['text'] is None for o in r['options']))
        self.assertEqual(r['answer'], 3)

    def test_shared_context(self):
        # page 98: "Look at the picture and answer questions 9 and 10." sits under q8
        self.assertEqual(self.rec(43, 8)['options'][3]['text'], 'Matt’s neighbourhood is quiet.')
        for no in (9, 10):
            r = self.rec(43, no)
            self.assertTrue(r['stemImage'])
            self.assertTrue(r['stem'].startswith('Look at the picture and answer questions 9 and 10.'))

    def test_theme_tab_not_in_text(self):
        self.assertEqual(self.rec(1, 10)['options'][3]['text'], 'has long hair')
        self.assertNotIn('THEME', json.dumps(self.recs))

    def test_files_exist(self):
        paths = [r['stemImage'] for r in self.recs if r['stemImage']]
        paths += [o['image'] for r in self.recs for o in r['options'] if o['image']]
        self.assertTrue(paths)
        for p in paths:
            self.assertTrue(os.path.exists(os.path.join(ROOT, p)), p)


@unittest.skipUnless(PDFS and os.environ.get('SB_FULL') == '1', 'set SB_FULL=1 for full run')
class ExtractFullTest(unittest.TestCase):
    def test_800(self):
        with tempfile.TemporaryDirectory() as tmp:
            recs = extract_source(PDFS[0], 'hiz5', tmp)
        self.assertEqual(len(recs), 800)
        self.assertEqual(len({r['id'] for r in recs}), 800)


@unittest.skipUnless(os.path.exists(HIZ5), 'hiz5_sorular.js yalnızca yerelde')
class KnownBadTest(unittest.TestCase):
    def test_shipped_data_flags_known_bad(self):
        txt = open(HIZ5, encoding='utf-8').read()
        qs = json.loads(txt[txt.index('{'):txt.rindex('}') + 1])['questions']
        self.assertLessEqual(KNOWN_BAD, {q['id'] for q in qs if q['needsReview']})


if __name__ == '__main__':
    unittest.main()
