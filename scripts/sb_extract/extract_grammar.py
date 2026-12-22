"""Dilbilgisi kaynaklarından (Grammar Club 5 TG, Viva Everyday English Grammar 5) seçmeli soru üretir.

Yalnız açık 2-4 seçenekli maddeler: Viva'da "(a/b)" parantezli seçimler (anahtar yok -> needsReview),
Grammar Club'da "Write X or Y." türü alıştırmalar (sayfa içi doldurulmuş cevap) ve Test 1-2'nin
aynı türdeki bölümleri (cevap: "Test answer keys"). Serbest yazma alıştırmaları atlanır.

CLI: python3 scripts/sb_extract/extract_grammar.py <grammar-club.pdf> <viva.pdf>
"""
import json, os, re, subprocess, sys
from collections import Counter

import fitz

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract import ROOT

GAP = '\x00'
BLANK = '____'
CHOICE_RE = re.compile(r'\(([^()]*/[^()]*)\)')
ITEM_RE = re.compile(r'^(\s*)(\d{1,2})\.(\s+)(.*)$')
SECTION_RE = re.compile(r'^\s*[A-Z]\s{1,6}[A-Z][a-z]')
# Viva: book page = pdf page - 6; chapter start pages from the book's contents page.
VIVA_CHAPTERS = [(1, 'Nouns'), (8, 'Singular and Plural Nouns'), (13, 'Nouns and Gender'),
                 (15, 'Pronouns'), (20, 'Verbs'), (23, 'Adjectives and Comparison'),
                 (31, 'Mixed review')]
GC_UNITS = ['Which one?', 'Someone, anyone, everyone, and no one', 'Infinitives of purpose', 'Will',
            'Tag questions', 'Might', 'Gerunds', 'Past continuous', 'Present perfect', 'Passives']
# shortcut: test section -> unit read off the test pages by hand; re-check if other sections start yielding items.
GC_TEST_UNIT = {(1, 'A'): 1, (1, 'C'): 2, (1, 'E'): 4, (2, 'F'): 9}
LL = ['’ll', 'won’t']


def norm(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())


def tidy(s):
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'\b([a-z]{2,}) ([b-hj-z])\b', r'\1\2', s)  # PDF splits: "gree n", "th e"
    s = re.sub(r'([‘(]) ', r'\1', s)
    return re.sub(r'\s+([.,?!;:’])', r'\1', s)


def _options(raw):
    opts = [o.strip() for o in raw.split('/')]
    ok = 2 <= len(opts) <= 4 and all(o and len(o.split()) <= 4 for o in opts)
    return opts if ok else None


def viva_items(lines):
    """Layout-text lines -> [(stem, options)] for items with exactly one "(a/b)" choice."""
    out, i = [], 0
    while i < len(lines):
        m = ITEM_RE.match(lines[i])
        i += 1
        if not m:
            continue
        col = len(m.group(1)) + len(m.group(2)) + 2
        text = (GAP + ' ' if len(m.group(3)) > 3 else '') + m.group(4)
        while i < len(lines) and lines[i].strip() and not ITEM_RE.match(lines[i]) \
                and not SECTION_RE.match(lines[i]):
            ind = len(lines[i]) - len(lines[i].lstrip())
            if ind < col - 2:
                break
            text += ' ' + (GAP + ' ' if ind > col + 3 else '') + lines[i].strip()
            i += 1
        text = re.sub(r'\S\s{3,}(?=\S)', lambda g: g.group(0)[0] + ' ' + GAP + ' ', text)
        groups = CHOICE_RE.findall(text)
        if len(groups) != 1 or not _options(groups[0]):
            continue
        gaps = text.count(GAP)
        ch = CHOICE_RE.search(text)
        if gaps == 1 and re.search(GAP + r'\s*$', text[:ch.start()]):
            stem = text[:ch.start()].replace(GAP, BLANK) + text[ch.end():]
        elif gaps == 1 and re.fullmatch(r'[\s.,?!’\'"]*', text[ch.end():]):
            stem = text[:ch.start()].replace(GAP, BLANK) + text[ch.end():]
        elif gaps == 0:
            stem = text[:ch.start()] + BLANK + text[ch.end():]
        else:
            continue
        out.append((tidy(stem), _options(groups[0])))
    return out


def _viva(pdf_path, source_id):
    txt = subprocess.run(['pdftotext', '-layout', pdf_path, '-'], capture_output=True, text=True,
                         check=True).stdout
    recs = []
    for pno, page in enumerate(txt.split('\f'), 1):
        book = pno - 6
        if book < 1:
            continue
        topic = [t for p, t in VIVA_CHAPTERS if p <= book][-1]
        for k, (stem, opts) in enumerate(viva_items(page.split('\n')), 1):
            recs.append(_rec(f'{source_id}-p{book}-{k}', source_id, topic, None, k, stem, opts, 0,
                             True, page=book))
    return recs


def _rec(id_, source, topic, test, no, stem, opts, answer, review, **extra):
    r = {'id': id_, 'source': source, 'theme': None, 'topic': topic, 'test': test, 'no': no,
         'stem': stem, 'stemImage': None, 'options': [{'text': o, 'image': None} for o in opts],
         'answer': answer, 'fixedOrder': False, 'needsReview': review}
    r.update(extra)
    return r


def _instruction_options(text):
    if re.search(r'Add ’ll to the pronouns or write won’t\.$', text):
        return LL
    m = re.search(r'(?:Write|Circle|Complete the sentences with)\s+(.+?)\.?$', text)
    if not m or re.search(r'sentence|answer|question|passive', m.group(1)):
        return None
    opts = [o.strip() for o in re.split(r',\s*(?:or\s+)?|\s+or\s+', m.group(1))]
    return opts if 2 <= len(opts) <= 4 and all(0 < len(o.split()) <= 2 for o in opts) else None


def _page_lines(page):
    """-> (lines [(y, x, size, text)], answers [(y, text)]) ; answers are the handwriting font."""
    lines, answers = [], []
    for b in page.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            spans = [s for s in l['spans'] if s['text'].strip()]
            hand = [s for s in spans if 'SassPrim' in s['font']]
            for s in hand:
                answers.append((s['bbox'][1], s['text'].strip()))
            rest = [s for s in spans if s not in hand]
            if rest:
                lines.append([rest[0]['bbox'][1], rest[0]['bbox'][0], rest[0]['size'],
                              ''.join(s['text'] for s in rest)])
    lines.sort(key=lambda l: (round(l[0]), l[1]))
    merged = []
    for l in lines:  # same baseline -> one line (e.g. "A: ... B: ...")
        if merged and abs(merged[-1][0] - l[0]) < 2:
            merged[-1][3] += ' ' + l[3]
        else:
            merged.append(l)
    return merged, answers


def _gc_sections(lines):
    """-> [(letter, options, [(no, text, y, next_y)])] for "Write X or Y." style sections."""
    out, i = [], 0
    while i < len(lines):
        m = re.match(r'^([A-H])\.\s+(.*)', lines[i][3])
        if not m or lines[i][2] < 14:
            i += 1
            continue
        letter, instr, i = m.group(1), m.group(2), i + 1
        while i < len(lines) and lines[i][2] >= 14 and not re.match(r'^([A-H]\.|\d{1,2}\.)\s', lines[i][3]):
            instr += ' ' + lines[i][3]
            i += 1
        items = []
        while i < len(lines) and not (lines[i][2] >= 14 and re.match(r'^[A-H]\.\s', lines[i][3])):
            im = re.match(r'^(\d{1,2})\.\s*(.*)', lines[i][3])
            if im and 11.5 <= lines[i][2] < 14:
                y, size, text, prev = lines[i][0], lines[i][2], im.group(2), lines[i][0]
                i += 1
                while i < len(lines) and abs(lines[i][2] - size) < 0.6 and lines[i][0] - prev < 25 \
                        and not re.match(r'^(\d{1,2}|[A-H])\.\s', lines[i][3]):
                    text += ' ' + lines[i][3]
                    prev = lines[i][0]
                    i += 1
                items.append([int(im.group(1)), text, y, prev + 25])
            else:
                i += 1
        end = lines[i][0] if i < len(lines) else 1e9
        for k, it in enumerate(items):
            it[3] = min(it[3], items[k + 1][2] if k + 1 < len(items) else end)
        opts = _instruction_options(re.sub(r'\s+', ' ', instr).strip())
        if opts:
            out.append((letter, opts, items))
    return out


def _stem(text):
    if len(re.findall(r'_{3,}', text)) != 1:
        return None
    return tidy(re.sub(r'\s*_{3,}\s*', ' ' + BLANK + ' ', text))


def _key_answer(stem, opts, key):
    k = norm(key)
    exact = [i for i, o in enumerate(opts) if norm(o) == k]
    if len(exact) == 1:
        return exact[0]
    if opts == LL:  # key is "You’ll" or "won’t"
        return 1 if k.endswith('wont') else 0 if k.endswith('ll') else None
    hit = [i for i, o in enumerate(opts) if k and k in norm(stem.replace(BLANK, o))]
    return hit[0] if len(hit) == 1 else None


def _gc_keys(doc):
    """"Test answer keys" page -> {(test, letter): {no: text}}."""
    keys = {}
    for page in doc:
        t = page.get_text()
        if not re.search(r'Test \d, pages \d+ and \d+', t):
            continue
        chunks = re.split(r'Test (\d), pages \d+ and \d+', t)
        for test, body in zip(chunks[1::2], chunks[2::2]):
            for letter, sec in re.findall(r'(?m)^([A-G])\s*\n(.*?)(?=^[A-G]\s*\n|\Z)', body, re.S):
                sec = re.sub(r'\(\d+ points\)', '', re.sub(r'\s+', ' ', sec))
                keys[(int(test), letter)] = {int(n): v.strip() for n, v in
                                             re.findall(r'(\d+)\. (.*?)(?= \d+\. |$)', sec)}
    return keys


def _gc(pdf_path, source_id):
    doc = fitz.open(pdf_path)
    keys = _gc_keys(doc)
    recs = []
    for pno, page in enumerate(doc, 1):
        lines, answers = _page_lines(page)
        head = ' '.join(l[3] for l in lines if l[0] < 70)
        tm = re.match(r'\s*Test (\d)\b', head)
        um = re.match(r'\s*(\d{1,2})\s+\S', head)
        for letter, opts, items in _gc_sections(lines):
            for no, text, y, ny in items:
                stem = _stem(text)
                if not stem:
                    continue
                if tm:
                    test = int(tm.group(1))
                    key = keys.get((test, letter), {}).get(no)
                    ans = _key_answer(stem, opts, key) if key else None
                    unit = GC_TEST_UNIT.get((test, letter))
                    id_ = f'{source_id}-t{test}-{letter}{no}'
                else:
                    test, unit = None, int(um.group(1)) if um else None
                    hand = ' '.join(a for ay, a in sorted(answers) if y - 10 <= ay < ny - 10)
                    ans = _key_answer(stem, opts, hand) if hand else None
                    if ans is not None and hand[:1].isupper():
                        opts = [o[:1].upper() + o[1:] for o in opts]
                    id_ = f'{source_id}-p{pno}-{letter}{no}'
                if stem.startswith(BLANK):
                    opts = [o[:1].upper() + o[1:] for o in opts]
                if ans is None or unit is None:
                    continue
                recs.append(_rec(id_, source_id, GC_UNITS[unit - 1], test, no, stem, opts, ans,
                                 False, unit=unit, page=pno))
    return recs


def extract_grammar(pdf_path, source_id):
    return _gc(pdf_path, source_id) if source_id.startswith('gc') else _viva(pdf_path, source_id)


def write_outputs(recs, data_path, pending_path):
    """Doğrulanmış kayıtlar uygulamaya; needsReview olanlar öğretmen onayı için ayrı JSON'a.
    Cevabı doğrulanmamış soru uygulama verisine ASLA girmez (çocuk tahmine göre puanlanmasın)."""
    ok = [r for r in recs if not r['needsReview']]
    pending = [r for r in recs if r['needsReview']]
    with open(data_path, 'w', encoding='utf-8') as f:
        f.write('window.SORUBANKASI_DATA_GRAMMAR = ' + json.dumps({'questions': ok}, ensure_ascii=False) + ';\n')
    with open(pending_path, 'w', encoding='utf-8') as f:
        json.dump(pending, f, ensure_ascii=False, indent=1)
        f.write('\n')
    return ok, pending


def main(gc_pdf, viva_pdf):
    recs = extract_grammar(gc_pdf, 'gc5') + extract_grammar(viva_pdf, 'viva5')
    ok, pending = write_outputs(recs, os.path.join(ROOT, 'belgeler', 'gc5_dilbilgisi_sorulari.js'),
                                os.path.join(ROOT, 'belgeler', 'viva5_onay_bekleyen.json'))
    print('shipped', len(ok), dict(Counter(r['topic'] for r in ok)))
    print('onay bekleyen (belgeler/viva5_onay_bekleyen.json)', len(pending))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('usage: extract_grammar.py <grammar-club.pdf> <viva.pdf>')
    main(sys.argv[1], sys.argv[2])
