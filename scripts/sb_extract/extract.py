"""Hız 5. sınıf soru bankası PDF'inden soru kayıtları + WebP kırpmalar üretir.

CLI: python3 scripts/sb_extract/extract.py <pdf> hiz5
"""
import io, json, os, re, subprocess, sys, tempfile
from collections import Counter

import fitz
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from answer_key import parse_answer_key, theme_of

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
THEMES = ['School Life', 'Classroom Life', 'Personal Life', 'Family Life',
          'Life in the Neighbourhood & City', 'Life in the World', 'Life in Nature',
          'Life in the Universe & Future']
LETTERS = 'ABCD'
COLS = [(46, 317), (336, 612)]   # page columns in pt ("HIZ YAYINLARI" logo at x 319-332)
TABS = [(30, 712, 50, 760), (604, 712, 622, 760)]  # vertical "THEME n" tabs (text only)
SHARED_RE = re.compile(r'answer questions (\d+) and (\d+)', re.I)
COL_BOTTOM = 758                 # footer "5. Sınıf" starts at y≈763
ZOOM = 3.2                       # ~900 px for a full column width
WEBP_Q = 60

# Kaynakta şıkları bozuk bilinen sorular: yeniden çıkarmada da needsReview=True kalır (motor bunları sunmaz).
# hiz5-t7-q9: iki özdeş "Club" metin şıkkı, doğru cevap tek resimli şık; hiz5-t11-q10: doğru cevap tek resimli
# şık olduğu için kendini ele veriyor.
KNOWN_BAD = {'hiz5-t7-q9', 'hiz5-t11-q10'}

FIXED_RES = [
    re.compile(r'\b(?:I{1,3}|IV)\s*(?:and|&|,|-|–)\s*(?:I{1,3}|IV)\b'),
    re.compile(r'\b(?:I{1,3}|IV)\.[a-d]\b'),  # matching: "I.a – II.d – .."
    re.compile(r'^\s*(?:Only\s+)?(?:I{1,3}|IV)\s*$'),
    re.compile(r'\b(?:both [A-D] and [A-D]|(?:all|none) of (?:them|the above))\b', re.I),
    re.compile(r'^[\d\s,\-–and]+$'),  # numeral-only options such as "2-1-3-4"
]


def is_fixed_order(texts):
    return any(t and any(r.search(t) for r in FIXED_RES) for t in texts)


def clean(words):
    s = ' '.join(w[4] for w in words)
    return re.sub(r'(?:- ){2,}-', '----', s).strip() or None


def _visual(page, words, rect):
    """True if rect holds non-text ink (picture, table tint, bubble): text boxes are blanked first."""
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), clip=rect, colorspace=fitz.csGRAY)
    img = Image.frombytes('L', (pix.width, pix.height), pix.samples)
    for w in words:
        r = (fitz.Rect(w[:4]) & rect)
        if not r.is_empty:
            img.paste(255, tuple(int(v) for v in ((r.x0 - rect.x0) * 2, (r.y0 - rect.y0) * 2,
                                                  (r.x1 - rect.x0) * 2 + 1, (r.y1 - rect.y0) * 2 + 1)))
    ink = sum(img.histogram()[:235])
    return ink > 0.01 * img.width * img.height


def _render(page, rect):
    pix = page.get_pixmap(matrix=fitz.Matrix(ZOOM, ZOOM), clip=rect)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    bbox = Image.eval(img.convert('L'), lambda v: 255 if v < 245 else 0).getbbox()
    if bbox:  # trim white margins, keep a small pad
        pad = 8
        img = img.crop((max(bbox[0] - pad, 0), max(bbox[1] - pad, 0),
                        min(bbox[2] + pad, img.width), min(bbox[3] + pad, img.height)))
    return img


def _save(page, rects, path):
    """Render one rect, or several stacked top-to-bottom, to a WebP (long edge <= 900 px)."""
    parts = [_render(page, r) for r in (rects if isinstance(rects, list) else [rects])]
    img = Image.new('RGB', (max(p.width for p in parts), sum(p.height for p in parts)), 'white')
    y = 0
    for part in parts:
        img.paste(part, (0, y))
        y += part.height
    img.thumbnail((900, 900))
    img.save(path, 'WEBP', quality=WEBP_Q, method=6)
    return os.path.relpath(path, ROOT)


def _ocr(page, rect):
    pix = page.get_pixmap(matrix=fitz.Matrix(4, 4), clip=rect)
    with tempfile.NamedTemporaryFile(suffix='.png') as f:
        pix.save(f.name)
        out = subprocess.run(['tesseract', f.name, '-', '-l', 'eng'],
                             capture_output=True, text=True)
    return re.sub(r'\s+', ' ', out.stdout).strip() or None


def _markers(page):
    """Magenta 10pt strokes the publisher drew behind the correct option label."""
    out = []
    for d in page.get_drawings():
        c = d.get('color')
        if c and c[0] > 0.8 and c[1] < 0.2 and c[2] > 0.3 and (d.get('width') or 0) > 8:
            w = d['width'] / 2  # rect is the zero-height path; widen to the painted stroke
            out.append(d['rect'] + (-w, -w, w, w))
    return out


def _test_pages(doc):
    pages = {}
    for i, page in enumerate(doc):
        head = [w[4] for w in page.get_text('words') if w[1] < 60]
        for a, b, c in zip(head, head[1:], head[2:]):
            if a == 'TEST' and b == '-' and c.strip().isdigit():
                pages.setdefault(int(c), []).append(i)
    return pages


def _question(page, words, marks, col, num, y_end, test, no, key, source_id, out_dir, shared=None):
    """shared: (rect, words) of a context block such as 'answer questions 9 and 10'."""
    x0, x1 = col
    box = fitz.Rect(x0, num[1] - 3, x1, y_end)
    inbox = [w for w in words if box.contains(fitz.Point(w[0] + 1, w[1] + 1)) and w is not num]
    labs = {}
    for w in sorted(inbox, key=lambda w: (w[1], w[0])):  # last occurrence wins (stems may hold "A)" lists)
        if w[4] in ('A)', 'B)', 'C)', 'D)'):
            labs[w[4][0]] = w
    base = f't{test}-q{no}'
    rid = f'{source_id}-t{test}-q{no}'
    review = []
    rec = {'id': rid, 'source': source_id, 'theme': theme_of(test), 'test': test, 'no': no,
           'answer': LETTERS.index(key)}

    if len(labs) != 4:  # fallback: whole box as picture, letters only, OCR text
        crop = fitz.Rect(num[2] + 2, box.y0, x1, box.y1)
        rec.update(stem=_ocr(page, crop), stemImage=_save(page, crop, os.path.join(out_dir, base + '-stem.webp')),
                   options=[{'text': l, 'image': None} for l in LETTERS], fixedOrder=True, needsReview=True)
        return rec, ['labels!=4']

    top = min(l[1] for l in labs.values())
    stem_rect = fitz.Rect(num[2] + 2, box.y0, x1, top - 2)
    stem_words = [w for w in inbox if w[1] < top - 2]
    rec['stem'] = clean((shared[1] if shared else []) + stem_words)
    rec['stemImage'] = None
    own = [stem_rect] if _visual(page, stem_words, stem_rect) else []
    if shared or own:
        rec['stemImage'] = _save(page, ([shared[0]] if shared else []) + own,
                                 os.path.join(out_dir, base + '-stem.webp'))

    opts = []
    for l in LETTERS:
        lab = labs[l]
        right = min([o[0] for o in labs.values() if abs(o[1] - lab[1]) < 4 and o[0] > lab[0]] + [x1])
        below = min([o[1] for o in labs.values() if o[1] > lab[1] + 4] + [box.y1])
        reg = fitz.Rect(lab[2] + 1, lab[1] - 2, right - 2, below - 2)
        txt = clean([w for w in inbox if reg.contains(fitz.Point(w[0] + 1, w[1] + 1))])
        if txt:
            opts.append({'text': txt, 'image': None})
        else:  # picture option; the label (and its answer marker) stays outside the crop
            opts.append({'text': None, 'image': _save(page, reg, os.path.join(out_dir, f'{base}-{l}.webp'))})
            if not _visual(page, [], reg):
                review.append(f'{l}:blank')
    rec['options'] = opts
    if not rec['stem'] and not rec['stemImage']:
        review.append('stem:empty')

    hit = [l for l in LETTERS if any(m.intersects(fitz.Rect(labs[l][:4])) for m in marks)]
    if hit != [key]:
        review.append(f'marker:{"".join(hit) or "-"}!=key:{key}')
    rec['fixedOrder'] = is_fixed_order([o['text'] for o in opts])
    rec['needsReview'] = bool(review) or rid in KNOWN_BAD
    return rec, review


def extract_source(pdf_path, source_id, out_dir, tests=None, notes=None):
    """Return question records; crops go to out_dir. notes (dict) collects needsReview reasons."""
    os.makedirs(out_dir, exist_ok=True)
    doc = fitz.open(pdf_path)
    keys = parse_answer_key(doc[-2].get_text() + doc[-1].get_text())
    pages = _test_pages(doc)
    recs = []
    for test in sorted(tests or pages):
        found = []
        for pi in pages[test]:
            page = doc[pi]
            marks = _markers(page)
            # in-memory only: hide the answer markers (line art) and the THEME tabs (text)
            for m in marks:
                page.add_redact_annot(m + (-1, -1, 1, 1), fill=False, cross_out=False)
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE,
                                  graphics=fitz.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED,
                                  text=fitz.PDF_REDACT_TEXT_NONE)
            for t in TABS:
                page.add_redact_annot(fitz.Rect(t), fill=False, cross_out=False)
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE,
                                  graphics=fitz.PDF_REDACT_LINE_ART_NONE)
            words = page.get_text('words')
            nums = [w for w in words if re.fullmatch(r'\d{1,2}\.', w[4]) and w[1] < 750
                    and any(abs(w[0] - c[0] - 6) <= 3 for c in COLS)]
            for col in COLS:
                cn = sorted((w for w in nums if col[0] <= w[0] < col[1]), key=lambda w: w[1])
                shared = {}  # question no -> (rect, words) of a block above it
                for b in page.get_text('blocks'):
                    m = SHARED_RE.search(b[4])
                    nxt = [w[1] for w in cn if w[1] > b[1]]
                    if m and col[0] <= b[0] < col[1] and nxt:
                        r = fitz.Rect(col[0], b[1] - 3, col[1], nxt[0] - 3)
                        sw = [w for w in words if r.contains(fitz.Point(w[0] + 1, w[1] + 1))]
                        for n in range(int(m.group(1)), int(m.group(2)) + 1):
                            shared[n] = (r, sw)
                for k, num in enumerate(cn):
                    y_end = cn[k + 1][1] - 3 if k + 1 < len(cn) else COL_BOTTOM
                    y_end = min([y_end] + [r.y0 for r, _ in shared.values() if r.y0 > num[1]])
                    no = int(num[4][:-1])
                    rec, why = _question(page, words, marks, col, num, y_end, test, no,
                                         keys[test][no - 1], source_id, out_dir, shared.get(no))
                    if notes is not None and why:
                        notes[rec['id']] = why
                    found.append(rec)
        found.sort(key=lambda r: r['no'])
        if [r['no'] for r in found] != list(range(1, 11)):
            raise ValueError(f'TEST {test}: question numbers {[r["no"] for r in found]}')
        recs += found
    return recs


def write_data_js(records, path):
    count = Counter(r['theme'] for r in records)
    data = {'questions': records,
            'themes': [{'id': i, 'nameEn': n, 'count': count[i]} for i, n in enumerate(THEMES, 1)]}
    with open(path, 'w', encoding='utf-8') as f:
        f.write('window.SORUBANKASI_DATA = ' + json.dumps(data, ensure_ascii=False) + ';\n')


def main(pdf, source_id):
    out_dir = os.path.join(ROOT, 'assets', 'sb', source_id)
    notes = {}
    recs = extract_source(pdf, source_id, out_dir, notes=notes)
    write_data_js(recs, os.path.join(ROOT, 'belgeler', 'hiz5_sorular.js'))
    themes = Counter(r['theme'] for r in recs)
    du = subprocess.run(['du', '-sh', os.path.join(ROOT, 'assets', 'sb')],
                        capture_output=True, text=True).stdout.split()[0]
    lines = ['# sb extract report', '',
             f'- total: {len(recs)}',
             f'- text stem: {sum(1 for r in recs if r["stem"])}',
             f'- stemImage: {sum(1 for r in recs if r["stemImage"])}',
             f'- image options (records): {sum(1 for r in recs if any(o["image"] for o in r["options"]))}',
             f'- fixedOrder: {sum(1 for r in recs if r["fixedOrder"])}',
             f'- needsReview: {sum(1 for r in recs if r["needsReview"])}',
             f'- per theme: {dict(sorted(themes.items()))}',
             f'- du -sh assets/sb: {du}', '', '## needsReview', '']
    lines += [f'- {k}: {", ".join(v)}' for k, v in notes.items()]
    report = os.path.join(ROOT, 'docs', 'superpowers', 'plans', 'sb-extract-report.md')
    os.makedirs(os.path.dirname(report), exist_ok=True)
    with open(report, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    print('\n'.join(lines[:10]))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('usage: extract.py <pdf> <source_id>')
    main(sys.argv[1], sys.argv[2])
