import glob, os, subprocess, sys, unittest
sys.path.insert(0, os.path.dirname(__file__))
from answer_key import parse_answer_key, theme_of

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
PDFS = glob.glob(os.path.join(ROOT, 'belgeler', 'ilide.info-5-snf*.pdf'))


class AnswerKeyTest(unittest.TestCase):
    def test_single_line(self):
        t = "TEST 9    1.D   2.C   3.A   4.B   5.A   6.A   7.D     8.B   9.C   10.A"
        self.assertEqual(parse_answer_key(t)[9], list("DCABAADBCA"))

    def test_theme_of(self):
        self.assertEqual([theme_of(n) for n in (1, 10, 11, 80)], [1, 1, 2, 8])
        for bad in (0, 81):
            with self.assertRaises(ValueError):
                theme_of(bad)

    def test_incomplete_row_raises(self):
        with self.assertRaises(ValueError):
            parse_answer_key("TEST 1  1.A 2.B 3.C")

    @unittest.skipUnless(PDFS, 'PDF missing')
    def test_real_pdf(self):
        text = ''.join(subprocess.run(
            ['pdftotext', '-layout', '-f', str(p), '-l', str(p), PDFS[0], '-'],
            capture_output=True, text=True, check=True).stdout for p in (176, 177))
        keys = parse_answer_key(text)
        self.assertEqual(sorted(keys), list(range(1, 81)))
        self.assertTrue(all(len(v) == 10 and set(v) <= set('ABCD') for v in keys.values()))
        self.assertEqual(keys[80], list("CABDAADDCC"))


if __name__ == '__main__':
    unittest.main()
