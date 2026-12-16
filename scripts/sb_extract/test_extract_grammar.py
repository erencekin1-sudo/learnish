import glob, os, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from extract import ROOT
import json, tempfile
from extract_grammar import extract_grammar, viva_items, write_outputs

VIVA = glob.glob(os.path.join(ROOT, 'belgeler', 'englisg-grammar-book-for-class-5*.pdf'))
GC = glob.glob(os.path.join(ROOT, 'belgeler', 'class-5-english-grammar-book*.pdf'))
KEYS = {'id', 'source', 'theme', 'topic', 'test', 'no', 'stem', 'stemImage', 'options',
        'answer', 'fixedOrder', 'needsReview'}


class VivaItemsTest(unittest.TestCase):
    """Text-level rules, no PDF needed."""
    def test_trailing_choice_fills_gap(self):
        r = viva_items(['D Choose the correct noun to complete each sentence.',
                        '    1. A bale of                fell off the cart. (cotton/boxes)'])
        self.assertEqual(r, [('A bale of ____ fell off the cart.', ['cotton', 'boxes'])])

    def test_inline_choice_and_wrapped_line(self):
        r = viva_items(['  1. My teacher gave me a good piece of (advice/patience).',
                        '  5. Subhas Chandra Bose showed great (patriotism/dishonesty) and fought for',
                        '     his country.'])
        self.assertEqual(r, [('My teacher gave me a good piece of ____.', ['advice', 'patience']),
                             ('Subhas Chandra Bose showed great ____ and fought for his country.',
                              ['patriotism', 'dishonesty'])])

    def test_gap_before_choice_and_skips(self):
        r = viva_items(['  5. There is                  (several/little) rice in the sack.',
                        '  1. The     (engineer/clown) was performing at the',
                        '            (hospital/circus).',
                        '  3. A pride of spectators gathered around the winner.'])
        self.assertEqual(r, [('There is ____ rice in the sack.', ['several', 'little'])])


class WriteOutputsTest(unittest.TestCase):
    def test_unverified_never_in_shipped_data(self):
        recs = [{'id': 'gc5-p1-A1', 'source': 'gc5', 'needsReview': False, 'topic': 'Will'},
                {'id': 'viva5-p3-1', 'source': 'viva5', 'needsReview': True, 'topic': 'Nouns'}]
        with tempfile.TemporaryDirectory() as d:
            data, pend = os.path.join(d, 'data.js'), os.path.join(d, 'pending.json')
            write_outputs(recs, data, pend)
            shipped = open(data, encoding='utf-8').read()
            self.assertIn('gc5-p1-A1', shipped)
            self.assertNotIn('viva5', shipped)
            self.assertEqual([r['id'] for r in json.load(open(pend, encoding='utf-8'))], ['viva5-p3-1'])


@unittest.skipUnless(VIVA and GC, 'source PDFs missing')
class ExtractGrammarTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.viva = extract_grammar(VIVA[0], 'viva5')
        cls.gc = extract_grammar(GC[0], 'gc5')

    def test_viva_bale_of_cotton(self):
        q = next(q for q in self.viva if q['stem'].startswith('A bale of'))
        self.assertEqual(q['stem'], 'A bale of ____ fell off the cart.')
        self.assertEqual([o['text'] for o in q['options']], ['cotton', 'boxes'])
        self.assertTrue(q['needsReview'])
        self.assertIsNone(q['theme'])
        self.assertEqual(q['topic'], 'Nouns')

    def test_gc_answer_from_source(self):
        ok = [q for q in self.gc if not q['needsReview']]
        self.assertGreater(len(ok), 0)
        q = next(q for q in self.gc if q['stem'].startswith('I’m going to tell you a secret'))
        self.assertEqual(q['options'][q['answer']]['text'], 'anyone')
        t = next(q for q in self.gc if q['id'] == 'gc5-t1-C3')  # key: "... but someone broke ..."
        self.assertEqual(t['options'][t['answer']]['text'], 'someone')
        self.assertEqual(t['test'], 1)

    def test_shape(self):
        for q in self.viva + self.gc:
            self.assertLessEqual(KEYS, set(q))
            self.assertTrue(2 <= len(q['options']) <= 4, q['id'])
            self.assertTrue(0 <= q['answer'] < len(q['options']), q['id'])
            self.assertEqual(q['stem'].count('____'), 1, q['id'])
            self.assertIsNone(q['stemImage'])
        self.assertTrue(all(q['needsReview'] for q in self.viva))
        ids = [q['id'] for q in self.viva + self.gc]
        self.assertEqual(len(ids), len(set(ids)))


if __name__ == '__main__':
    unittest.main()
