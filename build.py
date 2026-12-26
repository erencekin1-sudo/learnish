#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Learnish - Maarif Modeli + The Oxford 5000 + YDS/YÖKDİL (2020–2026)
Tekilleştirilmiş (Deduplicated) Birleşik Kelime Havuzu Derleyicisi
"""

import os
import sys
import re
import json
import base64
import argparse
import zipfile
import subprocess
import unicodedata
import xml.etree.ElementTree as ET

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCX_PATH = os.path.join(BASE_DIR, 'belgeler', 'The Oxford 5000 - word.docx')
CEFR_JSON_PATH = os.path.join(BASE_DIR, 'belgeler', 'oxford_5000_cefr.json')
WORDS_DATA_JS_PATH = os.path.join(BASE_DIR, 'words-data.js')
KELIMELER_HAVUZU_PATH = os.path.join(BASE_DIR, 'belgeler', 'kelimeler_havuzu.json')
SERVICE_WORKER_PATH = os.path.join(BASE_DIR, 'service-worker.js')
SINGLE_HTML_PATH = os.path.join(BASE_DIR, 'Learnish_Tek_Dosya_Web_App.html')
YDS_PDF_PATH = os.path.join(BASE_DIR, 'belgeler', 'YDS İngilizce 2020–2026 Kelime ve Kalıp Tabloları.pdf')
YDS_EXTRA_SOURCES_PATH = os.path.join(BASE_DIR, 'belgeler', 'yds_extra_sources.json')
DICTIONARY_EXPANSION_PATH = os.path.join(BASE_DIR, 'belgeler', 'dictionary_expansion.json')


def resolve_existing_path(path):
    """Return an existing path matching `path`, tolerant of Unicode NFC/NFD
    filename normalization differences. macOS (HFS+/APFS) and some source
    literals use NFD (e.g. 'İ' as 'I' + U+0307), while Linux stores the file
    byte-exact as NFC (U+0130); a byte-exact lookup then fails and a source
    file looks 'missing', silently shrinking the corpus. This matches by
    NFC-normalized basename so the file is found on any platform."""
    if os.path.exists(path):
        return path
    directory = os.path.dirname(path) or '.'
    target = unicodedata.normalize('NFC', os.path.basename(path))
    try:
        for name in os.listdir(directory):
            if unicodedata.normalize('NFC', name) == target:
                return os.path.join(directory, name)
    except OSError:
        pass
    return path


def _en_norm(s):
    """Lowercased, stripped English surface form for loss comparison."""
    return str(s or '').strip().lower()


def words_lost(existing_en, combined_words):
    """Existing English surface forms absent from the rebuilt corpus.
    Enforces the invariant: a rebuild may ADD words, never DROP them."""
    have = {_en_norm(w.get('en', '')) for w in combined_words}
    seen, lost = set(), []
    for e in existing_en:
        n = _en_norm(e)
        if n and n not in have and n not in seen:
            seen.add(n)
            lost.append(e)
    return lost


def existing_en_set():
    """English surface forms already present in the committed words-data.js."""
    if not os.path.exists(WORDS_DATA_JS_PATH):
        return []
    try:
        with open(WORDS_DATA_JS_PATH, 'r', encoding='utf-8') as f:
            content = f.read()
    except OSError:
        return []
    m = re.search(r'const _RAW_WORDS = (\[[\s\S]*?\]);', content)
    if not m:
        return []
    try:
        return [t[1] for t in json.loads(m.group(1)) if len(t) > 1 and t[1]]
    except Exception:
        return []


def assert_no_word_loss(combined_words):
    """Abort the build (without writing) if the rebuilt corpus would drop any
    word that the committed words-data.js already contains. 'Not one word lost'
    is a hard invariant: a missing/unparseable source must fail loudly, never
    silently shrink the pool."""
    existing = existing_en_set()
    if not existing:
        return
    lost = words_lost(existing, combined_words)
    if lost:
        sample = ', '.join(lost[:15])
        raise SystemExit(
            "KRİTİK: Yeniden derleme mevcut korpustan %d kelime düşürüyordu "
            "(ör. %s). words-data.js YAZILMADI. Eksik bir kaynak (ör. YDS PDF / fitz) "
            "olabilir; düzeltip tekrar deneyin ya da bundle için 'python3 build.py --bundle' kullanın."
            % (len(lost), sample)
        )

def log(msg):
    print(f"[Learnish Builder] {msg}")

def merge_tr(existing_tr, new_tr):
    """Combine Turkish translations cleanly without repetition."""
    if not new_tr:
        return existing_tr or ''
    if not existing_tr:
        return new_tr.strip()
    
    parts = [p.strip() for p in re.split(r'[;,/]\s*', existing_tr) if p.strip()]
    new_parts = [p.strip() for p in re.split(r'[;,/]\s*', new_tr) if p.strip()]
    
    merged = list(parts)
    for np in new_parts:
        if not any(np.lower() == p.lower() for p in merged):
            merged.append(np)
    return '; '.join(merged[:4])

def merge_desc(existing_desc, new_desc):
    """Combine POS/description tags without repetition."""
    if not new_desc or new_desc.lower() in (existing_desc or '').lower():
        return existing_desc or new_desc or ''
    if not existing_desc:
        return new_desc
    return f"{existing_desc} / {new_desc}"

CANONICAL_MAPPINGS = {
    # UK -> US verbs (-ise -> -ize)
    'characterise': 'characterize',
    'criticise': 'criticize',
    'emphasise': 'emphasize',
    'maximise': 'maximize',
    'minimise': 'minimize',
    'mobilise': 'mobilize',
    'organise': 'organize',
    'realise': 'realize',
    'recognise': 'recognize',
    'scrutinise': 'scrutinize',
    'specialise': 'specialize',
    'stabilise': 'stabilize',
    'utilise': 'utilize',

    # Nouns & spelling variants
    'metre': 'meter',
    'fibre': 'fiber',
    'licence': 'license',
    'practise': 'practice',
    'programme': 'program',
    'enquiry': 'inquiry',

    # Prepositions / adverbs
    'towards': 'toward',
    'downwards': 'downward',
    'afterwards': 'afterward',

    # Hyphen & spacing variants -> standard unified form
    'e-mail': 'email',
    'film-maker': 'filmmaker',
    'make-up': 'make up',
    'set-up': 'set up',
    'per cent': 'percent',
    'any more': 'anymore',
    'feed back': 'feedback',
    'break down': 'breakdown',
    'anti-oxidant': 'antioxidant',
    'build-up': 'build up',
    'come back': 'comeback',
    'dropout': 'drop out',
    'ground-breaking': 'groundbreaking',
    'highly-valued': 'highly valued',
    'low-income': 'low income',
    'new-born': 'newborn',
    'payoff': 'pay off',
    'real-world': 'real world',
    'shutdown': 'shut down',
    'slowdown': 'slow down',
    'socio-economic': 'socioeconomic',
    'take ~ into account': 'take into account',
    'take-off': 'take off',
    'turn out': 'turnout',
    'wake-up': 'wake up'
}

PROPER_NOUNS = {
    'ataturk', 'türkiye', 'turkey', 'turkish', 'the united kingdom', 'uk',
    'the united states of america', 'usa', 'england', 'scotland', 'wales',
    'northern ireland', 'singapore', 'monday', 'tuesday', 'wednesday',
    'thursday', 'friday', 'saturday', 'sunday', 'january', 'february',
    'march', 'april', 'may', 'june', 'july', 'august', 'september',
    'october', 'november', 'december'
}

def clean_word_string(s):
    s = s.strip()
    s = re.sub(r'[\.\!\?,;:]+$', '', s).strip()
    s = re.sub(r'\s*\((noun|verb|adj|adjective|adv|adverb|prep|preposition|pron|pronoun|conj|conjunction|v|n)\)\s*$', '', s, flags=re.I).strip()
    lower = s.lower()
    if lower not in PROPER_NOUNS and not any(p in lower for p in ['atatürk', '15 july', 'democracy and national unity', 'republic day', 'national sovereignty', 'victory day', 'united kingdom', 'united states']):
        s = lower
    return s

def get_canonical_key(s):
    cleaned = clean_word_string(s).lower()
    if cleaned in CANONICAL_MAPPINGS:
        cleaned = CANONICAL_MAPPINGS[cleaned].lower()
    return re.sub(r'[\s\-_~]+', '', cleaned)

def js_norm_key(s):
    cleaned = (s or '').strip().lower()
    cleaned = re.sub(r'[\.\!\?,;:]+$', '', cleaned)
    return re.sub(r'[\s\-_~]+', '', cleaned)

def merge_entry(entry, w):
    entry['tr'] = merge_tr(entry.get('tr', ''), w.get('tr', ''))
    entry['desc'] = merge_desc(entry.get('desc', ''), w.get('desc', ''))

    if w.get('isMaarif'):
        entry['isMaarif'] = True
    if w.get('isOxford'):
        entry['isOxford'] = True
    if w.get('isYds'):
        entry['isYds'] = True

    for ds in w.get('datasets', []):
        if ds not in entry.setdefault('datasets', []):
            entry['datasets'].append(ds)

    if not entry.get('phonetic') and w.get('phonetic'):
        entry['phonetic'] = w['phonetic']
    if not entry.get('definition') and w.get('definition'):
        entry['definition'] = w['definition']
    if not entry.get('example') and w.get('example'):
        entry['example'] = w['example']
    if not entry.get('ydsStats') and w.get('ydsStats'):
        entry['ydsStats'] = w['ydsStats']
    if not entry.get('ydsExample') and w.get('ydsExample'):
        entry['ydsExample'] = w['ydsExample']
    if not entry.get('cefr') and w.get('cefr'):
        entry['cefr'] = w['cefr']
    if not entry.get('pos') and w.get('pos'):
        entry['pos'] = w['pos']
    if not entry.get('cat') and w.get('cat'):
        entry['cat'] = w['cat']

    w_clean = clean_word_string(w.get('en', ''))
    e_clean = clean_word_string(entry.get('en', ''))
    w_low = w_clean.lower()
    e_low = e_clean.lower()

    pref = CANONICAL_MAPPINGS.get(w_low) or CANONICAL_MAPPINGS.get(e_low)
    if pref:
        if w_low == pref:
            entry['en'] = w_clean
            entry['alt'] = e_clean
        else:
            entry['en'] = e_clean
            entry['alt'] = w_clean
    elif w_low != e_low:
        if '-' in e_clean and '-' not in w_clean:
            entry['en'] = w_clean
            entry['alt'] = e_clean
        elif not entry.get('alt'):
            entry['alt'] = w_clean

# 1. Load Maarif words from existing words-data.js or kelimeler_havuzu.json
def load_maarif_words():
    log("Mevcut 5. Sınıf Maarif Modeli kelimeleri okunuyor...")
    maarif_raw = []
    
    # Check kelimeler_havuzu.json first (structured raw pool)
    if os.path.exists(KELIMELER_HAVUZU_PATH):
        try:
            with open(KELIMELER_HAVUZU_PATH, 'r', encoding='utf-8') as f:
                pool = json.load(f)
                maarif_raw = [w for w in pool if w.get('dataset') == 'maarif' or w.get('isMaarif') or w.get('id', 0) <= 817 or w.get('no', 0) <= 817]
        except Exception as e:
            log(f"Uyarı: kelimeler_havuzu.json okunamadı ({e})")

    # Fallback to words-data.js (supports compact _RAW_WORDS or WORDS_DATA)
    if not maarif_raw and os.path.exists(WORDS_DATA_JS_PATH):
        with open(WORDS_DATA_JS_PATH, 'r', encoding='utf-8') as f:
            content = f.read()
        m_raw = re.search(r'const _RAW_WORDS = (\[[\s\S]*?\]);', content)
        if m_raw:
            try:
                raw_tuples = json.loads(m_raw.group(1))
                for t in raw_tuples:
                    if (t[3] & 1) or t[0] <= 817:
                        maarif_raw.append({
                            'id': t[0], 'no': t[0], 'en': t[1], 'tr': t[2],
                            'isMaarif': bool(t[3] & 1), 'isOxford': bool(t[3] & 2), 'isYds': bool(t[3] & 4),
                            'dataset': 'maarif', 'desc': t[4], 'pos': t[5], 'cefr': t[6], 'cat': t[7],
                            'themeNum': t[8], 'phonetic': t[9], 'example': t[10], 'definition': t[11],
                            'ydsExample': t[12], 'day': t[13], 'ydsStats': t[14] if len(t) > 14 else ''
                        })
            except Exception as e:
                log(f"Uyarı: words-data.js _RAW_WORDS okunamadı ({e})")
        else:
            m = re.search(r'const WORDS_DATA = (\[[\s\S]*?\]);', content)
            if m:
                try:
                    data = json.loads(m.group(1))
                    maarif_raw = [w for w in data if w.get('id', 0) <= 817 or w.get('dataset') == 'maarif' or w.get('isMaarif')]
                except Exception as e:
                    log(f"Uyarı: words-data.js okunamadı ({e})")

    for w in maarif_raw:
        w['en'] = clean_word_string(w.get('en', ''))
    log(f"✅ {len(maarif_raw)} adet ham Maarif kaydı bulundu.")
    return maarif_raw

# 2. Parse The Oxford 5000 docx
def parse_oxford_docx():
    docx_path = resolve_existing_path(DOCX_PATH)
    log(f"Oxford 5000 Word belgesi işleniyor: {docx_path}")
    cefr_by_word_type = {}
    cefr_by_word = {}
    if os.path.exists(CEFR_JSON_PATH):
        with open(CEFR_JSON_PATH, 'r', encoding='utf-8') as f:
            cdata = json.load(f)
            for k, v in cdata.items():
                w = v.get('word', '').lower().strip()
                t = v.get('type', '').lower().strip()
                cefr_by_word_type[(w, t)] = v
                if w not in cefr_by_word:
                    cefr_by_word[w] = v

    with zipfile.ZipFile(docx_path) as z:
        xml_content = z.read('word/document.xml')
        root = ET.fromstring(xml_content)
        namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
        paras = root.findall('.//w:p', namespaces)

    def para_info(p):
        runs = p.findall('.//w:r', namespaces)
        colors = set()
        full_text = []
        maroon_text = []
        has_italic = False
        for r in runs:
            rPr = r.find('.//w:rPr', namespaces)
            c = ''
            if rPr is not None:
                c_tag = rPr.find('.//w:color', namespaces)
                if c_tag is not None:
                    c = c_tag.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val', '').upper()
                if rPr.find('.//w:i', namespaces) is not None:
                    has_italic = True
            txt = ''.join([n.text for n in r.findall('.//w:t', namespaces) if n.text])
            if txt:
                full_text.append(txt)
                if c == '950019':
                    maroon_text.append(txt)
                if c:
                    colors.add(c)
        
        pPr = p.find('.//w:pPr', namespaces)
        pStyle = pPr.find('.//w:pStyle', namespaces) if pPr is not None else None
        style = pStyle.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val', '') if pStyle is not None else ''
        return style, ''.join(full_text).strip(), ''.join(maroon_text).strip(), colors, has_italic

    entries = []
    curr_hw = None
    curr_paras = []
    for p in paras:
        style, t, m_t, colors, italic = para_info(p)
        if 'Balk1' in style or 'Heading1' in style:
            if curr_hw:
                entries.append((curr_hw, curr_paras))
            curr_hw = t
            curr_paras = []
        elif curr_hw and t:
            curr_paras.append((t, m_t, colors, italic))
    if curr_hw:
        entries.append((curr_hw, curr_paras))

    pos_map = {
        'verb': 'Fiil (Verb)',
        'noun': 'İsim (Noun)',
        'adjective': 'Sıfat (Adjective)',
        'adverb': 'Zarf (Adverb)',
        'preposition': 'Edat (Preposition)',
        'conjunction': 'Bağlaç (Conjunction)',
        'pronoun': 'Zamir (Pronoun)',
        'determiner': 'Belirteç (Determiner)',
        'indefinite article': 'Tanımlık (Article)',
        'definite article': 'Tanımlık (Article)',
        'modal verb': 'Yardımcı Fiil (Modal)',
        'auxiliary verb': 'Yardımcı Fiil',
        'number': 'Sayı (Number)',
        'exclamation': 'Ünlem (Exclamation)'
    }

    oxford_words = []
    for idx, (hw, p_list) in enumerate(entries, 1):
        m = re.match(r'^(.+?)\s*\((.*?)\)$', hw)
        word_raw = m.group(1).strip() if m else hw.strip()
        clean_w = re.sub(r'\[.*?\]', '', word_raw).strip()
        pos_raw = m.group(2).strip().lower() if m else ''
        desc = pos_map.get(pos_raw, pos_raw.capitalize() if pos_raw else 'Kelime')

        tr_definitions = []
        examples = []
        phonetic = ''

        for full_t, m_t, colors, italic in p_list:
            if not phonetic and full_t.startswith('/'):
                pm = re.match(r'^(/[^/]+/)\s*(.*)', full_t)
                phonetic = pm.group(1).strip() if pm else full_t.split('/')[1]
                continue
            
            if m_t:
                is_pure_maroon = len(m_t) >= len(full_t) * 0.75
                is_example_tr = bool(re.match(r'^(O |Sen |Ben |Biz |Siz |Onlar |‘|\")', full_t)) or (full_t.endswith('.') and len(full_t) > 35)
                if is_pure_maroon and not is_example_tr:
                    clean_d = re.sub(r'^\d+\s*', '', m_t).strip(' .,;')
                    if clean_d and clean_d not in tr_definitions:
                        tr_definitions.append(clean_d)
                elif not tr_definitions and is_pure_maroon:
                    tr_definitions.append(m_t)
            
            if italic and not m_t and len(full_t) > 15 and not full_t.startswith('/'):
                if not examples:
                    examples.append(full_t)

        cefr_obj = cefr_by_word_type.get((clean_w.lower(), pos_raw)) or cefr_by_word.get(clean_w.lower(), {})
        cefr_level = cefr_obj.get('cefr', '').upper() or 'B1'
        def_en = cefr_obj.get('definition', '')
        ex_en = cefr_obj.get('example', '') or (examples[0] if examples else '')

        final_tr = '; '.join(tr_definitions[:3])
        if not final_tr:
            all_m = [p[1] for p in p_list if p[1]]
            final_tr = '; '.join(all_m[:2]) if all_m else clean_w

        oxford_words.append({
            'en': clean_w,
            'tr': final_tr,
            'desc': desc,
            'pos': pos_raw,
            'cefr': cefr_level,
            'cat': f"The Oxford 5000 ({cefr_level})",
            'themeNum': 9,
            'themeCode': 'OXFORD 5000',
            'themeTitle': 'THE OXFORD 5000',
            'themeTitleTr': 'Oxford 5000 Kelime Hazinesi',
            'dataset': 'oxford',
            'phonetic': phonetic,
            'definition': def_en,
            'example': ex_en,
            'synonym': ''
        })

    log(f"✅ {len(oxford_words)} adet Oxford 5000 girdisi ayrıştırıldı.")
    return oxford_words

# 3. Parse YDS/YÖKDİL 2020-2026 PDF (all 9 tables)
def parse_yds_pdf():
    pdf_path = resolve_existing_path(YDS_PDF_PATH)
    log(f"YDS & YÖKDİL Tabloları PDF işleniyor: {pdf_path}")
    if not os.path.exists(pdf_path):
        log(f"Hata: {pdf_path} bulunamadı!")
        return []

    try:
        import fitz
    except ImportError:
        log("HATA: PyMuPDF (fitz) kütüphanesi bulunamadı. PDF ayrıştırma için 'pip install pymupdf' gereklidir.")
        raise

    doc = fitz.open(pdf_path)
    sections_def = [
        (1, 'İsim, Sıfat ve Zarf', 4, 191),
        (2, 'Fiiller', 191, 246),
        (3, 'Edatlı Fiiller', 246, 254),
        (4, 'Phrasal Verbs', 254, 259),
        (5, 'Edat Alan Sıfat ve İsimler', 259, 266),
        (6, 'Edatlar', 266, 272),
        (7, 'Bağlaçlar ve Geçiş İfadeleri', 272, 277),
        (8, 'Eşdizimler (Collocations)', 277, 286),
        (9, 'Fiil Tamamlama Kalıpları', 286, 292),
    ]

    sec_desc_map = {
        1: 'Akademik Sözcük',
        2: 'Akademik Fiil (Verb)',
        3: 'Edatlı Fiil (Prep. Verb)',
        4: 'Phrasal Verb (Deyimsel Fiil)',
        5: 'Edat Alan Sözcük (Collocation)',
        6: 'Edat (Preposition)',
        7: 'Bağlaç & Geçiş İfadesi',
        8: 'Akademik Eşdizim (Collocation)',
        9: 'Fiil Tamamlama Kalıbı'
    }

    yds_items = []
    for sec_id, sec_name, start_p, end_p in sections_def:
        count_sec = 0
        for pno in range(start_p, end_p):
            page = doc[pno]
            words = page.get_text('words')
            min_y = 112 if pno == start_p else 70
            body_words = [w for w in words if min_y <= w[1] <= 555]
            
            sira_anchors = [(int(w[4]), w[1], w[3]) for w in body_words if w[2] <= 63 and w[4].isdigit()]
            sira_anchors.sort(key=lambda a: a[1])

            for i, (num, y0, y1) in enumerate(sira_anchors):
                next_y0 = sira_anchors[i+1][1] if i + 1 < len(sira_anchors) else 555
                row_words = [w for w in body_words if y0 - 2 <= w[1] < next_y0 - 2]
                
                if sec_id == 1:
                    en_words = [w[4] for w in row_words if 63 <= w[0] < 155]
                    pos_words = [w[4] for w in row_words if 155 <= w[0] < 189]
                    tr_words = [w[4] for w in row_words if 189 <= w[0] < 340]
                    stats_words = [w[4] for w in row_words if 340 <= w[0] < 570]
                    ex_words = [w[4] for w in row_words if w[0] >= 570]
                    pos_raw = ' '.join(pos_words).strip()
                elif sec_id == 7:
                    en_words = [w[4] for w in row_words if 63 <= w[0] < 163]
                    tr_words = [w[4] for w in row_words if 163 <= w[0] < 283]
                    pos_words = [w[4] for w in row_words if 283 <= w[0] < 367]
                    stats_words = [w[4] for w in row_words if 367 <= w[0] < 597]
                    ex_words = [w[4] for w in row_words if w[0] >= 597]
                    pos_raw = ' '.join(pos_words).strip()
                else:
                    en_words = [w[4] for w in row_words if 63 <= w[0] < 181]
                    tr_words = [w[4] for w in row_words if 181 <= w[0] < 353]
                    stats_words = [w[4] for w in row_words if 353 <= w[0] < 583]
                    ex_words = [w[4] for w in row_words if w[0] >= 583]
                    pos_raw = 'fiil' if sec_id == 2 else ('edat' if sec_id == 6 else 'kalıp')

                en = ' '.join(en_words).strip()
                tr = ' '.join(tr_words).strip()
                ex = ' '.join(ex_words).strip()
                stats = ' '.join(stats_words).strip()

                if not en:
                    continue

                desc = f"{pos_raw.capitalize() if pos_raw else sec_desc_map[sec_id]}"
                cefr = 'C1' if sec_id in [4, 7, 8, 9] else 'B2'

                yds_items.append({
                    'en': en,
                    'tr': tr,
                    'desc': desc,
                    'pos': pos_raw or 'kalıp',
                    'cefr': cefr,
                    'cat': f'YDS & YÖKDİL ({sec_name})',
                    'themeNum': 10,
                    'themeCode': 'YDS/YÖKDİL',
                    'themeTitle': 'YDS & YÖKDİL AKADEMİK',
                    'themeTitleTr': 'YDS & YÖKDİL Akademik Sınav Hazırlık (2020–2026)',
                    'dataset': 'yds',
                    'datasets': ['yds'],
                    'isMaarif': False,
                    'isOxford': False,
                    'isYds': True,
                    'ydsStats': stats,
                    'ydsExample': ex,
                    'ydsSection': sec_id,
                    'ydsSira': num,
                    'phonetic': '',
                    'definition': tr,
                    'example': ex,
                    'synonym': ''
                })
                count_sec += 1
        log(f"  Tablo {sec_id} ({sec_name}): {count_sec} madde okundu.")

    log(f"✅ Toplam {len(yds_items)} YDS & YÖKDİL maddesi başarıyla ayrıştırıldı.")
    return yds_items

def load_extra_yds_sources():
    """Load deduplicated & enriched YDS/YÖKDİL words from belgeler/yds_extra_sources.json."""
    if not os.path.exists(YDS_EXTRA_SOURCES_PATH):
        return []
    with open(YDS_EXTRA_SOURCES_PATH, 'r', encoding='utf-8') as f:
        items = json.load(f)

    extra_words = []
    for item in items:
        en = (item.get('en') or '').strip()
        if not en:
            continue
        extra_words.append({
            'en': en,
            'tr': (item.get('tr') or '').strip(),
            'desc': (item.get('desc') or '').strip(),
            'pos': (item.get('pos') or '').strip(),
            'cefr': (item.get('cefr') or 'B2').strip(),
            'cat': (item.get('cat') or 'YDS & YÖKDİL (İsim, Sıfat ve Zarf)').strip(),
            'themeNum': 10,
            'themeCode': 'YDS/YÖKDİL',
            'themeTitle': 'YDS & YÖKDİL AKADEMİK',
            'themeTitleTr': 'YDS & YÖKDİL Akademik Sınav Hazırlık (2020–2026)',
            'dataset': 'yds',
            'datasets': ['yds'],
            'isMaarif': False,
            'isOxford': False,
            'isYds': True,
            'isExtraYds': True,
            'ydsStats': '',
            'ydsExample': '',
            'phonetic': '',
            'definition': '',
            'example': (item.get('example') or '').strip(),
            'synonym': '',
            'alt': ''
        })
    log(f"✅ {len(extra_words)} adet ek YDS & YÖKDİL kaynağı yüklendi.")
    return extra_words


def load_dictionary_expansion():
    """Load deduplicated & enriched Kelime Kütüphanesi words from belgeler/dictionary_expansion.json."""
    if not os.path.exists(DICTIONARY_EXPANSION_PATH):
        return []
    with open(DICTIONARY_EXPANSION_PATH, 'r', encoding='utf-8') as f:
        items = json.load(f)

    dict_words = []
    for item in items:
        en = (item.get('en') or '').strip()
        if not en:
            continue
        cefr = (item.get('cefr') or 'B1').strip().upper()
        dict_words.append({
            'en': en,
            'tr': (item.get('tr') or '').strip(),
            'desc': (item.get('desc') or '').strip(),
            'pos': (item.get('pos') or '').strip(),
            'cefr': cefr,
            'cat': (item.get('cat') or f'Kelime Kütüphanesi ({cefr})').strip(),
            'themeNum': 9,
            'themeCode': 'OXFORD 5000',
            'themeTitle': 'THE OXFORD 5000',
            'themeTitleTr': 'The Oxford 5000 (A1–C1)',
            'dataset': 'oxford',
            'datasets': ['oxford'],
            'isMaarif': False,
            'isOxford': True,
            'isYds': False,
            'isExtraDict': True,
            'ydsStats': '',
            'ydsExample': '',
            'phonetic': (item.get('phonetic') or '').strip(),
            'definition': (item.get('definition') or '').strip(),
            'example': (item.get('example') or '').strip(),
            'synonym': '',
            'alt': ''
        })
    log(f"✅ {len(dict_words)} adet genişletilmiş sözlük kaydı yüklendi.")
    return dict_words

# 4. Build deduplicated master database
def build_combined_database():
    maarif_words = load_maarif_words()
    oxford_words = parse_oxford_docx()
    yds_words = parse_yds_pdf()

    pool_dict = {}

    # Step 1: Add Maarif words
    for w in maarif_words:
        w['en'] = clean_word_string(w['en'])
        key = get_canonical_key(w['en'])
        if key in pool_dict:
            merge_entry(pool_dict[key], w)
        else:
            entry = dict(w)
            entry['dataset'] = 'maarif'
            entry['isMaarif'] = True
            entry['isOxford'] = False
            entry['isYds'] = False
            entry['datasets'] = ['maarif']
            pool_dict[key] = entry

    log(f"✅ Maarif tekilleştirildi: {len(pool_dict)} benzersiz kelime.")

    # Step 2: Merge Oxford words
    for w in oxford_words:
        w['en'] = clean_word_string(w['en'])
        key = get_canonical_key(w['en'])
        w['dataset'] = 'oxford'
        w['isMaarif'] = False
        w['isOxford'] = True
        w['isYds'] = False
        w['datasets'] = ['oxford']
        if key in pool_dict:
            merge_entry(pool_dict[key], w)
        else:
            entry = dict(w)
            pool_dict[key] = entry

    log(f"✅ Oxford birleştirildi: Toplam {len(pool_dict)} benzersiz kelime.")

    # Step 3: Merge YDS words
    for w in yds_words:
        w['en'] = clean_word_string(w['en'])
        key = get_canonical_key(w['en'])
        w['isYds'] = True
        if 'datasets' not in w:
            w['datasets'] = ['yds']
        if key in pool_dict:
            merge_entry(pool_dict[key], w)
        else:
            entry = dict(w)
            pool_dict[key] = entry

    log(f"✅ YDS birleştirildi: Havuzda toplam {len(pool_dict)} benzersiz kelime/kalıp!")

    # Step 4: Merge extra YDS/YÖKDİL PDF sources (never overwrite existing entries)
    extra_yds_words = load_extra_yds_sources()
    existing_js_keys = {js_norm_key(v.get('en', '')) for v in pool_dict.values()}
    for v in pool_dict.values():
        if v.get('alt'):
            existing_js_keys.add(js_norm_key(v['alt']))
    added_extra = 0
    for w in extra_yds_words:
        key = get_canonical_key(w['en'])
        jkey = js_norm_key(w['en'])
        if key not in pool_dict and jkey not in existing_js_keys:
            pool_dict[key] = dict(w)
            existing_js_keys.add(jkey)
            added_extra += 1

    log(f"✅ Ek YDS kaynakları birleştirildi (+{added_extra}): Havuzda toplam {len(pool_dict)} benzersiz kelime/kalıp!")

    # Step 5: Merge dictionary expansion (never overwrite existing entries)
    extra_dict_words = load_dictionary_expansion()
    added_dict = 0
    for w in extra_dict_words:
        key = get_canonical_key(w['en'])
        jkey = js_norm_key(w['en'])
        if key not in pool_dict and jkey not in existing_js_keys:
            pool_dict[key] = dict(w)
            existing_js_keys.add(jkey)
            added_dict += 1

    log(f"✅ Sözlük genişletmesi birleştirildi (+{added_dict}): Havuzda toplam {len(pool_dict)} benzersiz kelime/kalıp!")

    # Assign sequential IDs and Days
    combined_words = list(pool_dict.values())
    
    # Sort order: Maarif -> Original Oxford -> Original YDS -> Extra YDS -> Dictionary Expansion
    def sort_key(item):
        if item.get('isMaarif'):
            track = 0
        elif item.get('isOxford') and not item.get('isExtraDict'):
            track = 1
        elif item.get('isExtraDict'):
            track = 4
        elif item.get('isExtraYds'):
            track = 3
        else:
            track = 2
        theme = item.get('themeNum', 99)
        orig_no = item.get('no', 999999)
        return (track, theme, orig_no, item.get('en', '').lower())

    combined_words.sort(key=sort_key)

    # Assign days for Maarif, Oxford, YDS tracks
    m_idx = 0
    o_idx = 0
    y_idx = 0
    for idx, w in enumerate(combined_words, 1):
        w['id'] = idx
        w['no'] = idx
        
        # Primary day assignment
        if w.get('isMaarif'):
            m_idx += 1
            w['day'] = ((m_idx - 1) // 10) + 1
        elif w.get('isYds') and not w.get('isOxford'):
            y_idx += 1
            w['day'] = ((y_idx - 1) // 20) + 1
        else:
            o_idx += 1
            w['day'] = ((o_idx - 1) // 25) + 1

    write_word_database(combined_words)


def write_word_database(combined_words):
    # Invariant: a rebuild may add words but must never drop any that the
    # committed words-data.js already contains. Abort before writing if it would.
    assert_no_word_loss(combined_words)

    # Verify no duplicates (lowercase, canonical, and JS directory norm)
    all_en = [w['en'].strip().lower() for w in combined_words]
    assert len(all_en) == len(set(all_en)), "Kritik Hata: Havuzda mükerrer kelimeler tespit edildi!"
    all_canon = [get_canonical_key(w['en']) for w in combined_words]
    assert len(all_canon) == len(set(all_canon)), "Kritik Hata: Havuzda kanonik mükerrer kelimeler tespit edildi!"
    all_js = [js_norm_key(w['en']) for w in combined_words]
    assert len(all_js) == len(set(all_js)), "Kritik Hata: Havuzda JS-normalizasyon mükerrer kelimeleri tespit edildi!"
    log(f"🌟 Sıfır Tekrar Doğrulandı: Tüm {len(combined_words)} kelime ve kalıp tekilleştirildi.")

    maarif_total = sum(1 for w in combined_words if w.get('isMaarif'))
    oxford_total = sum(1 for w in combined_words if w.get('isOxford'))
    yds_total = sum(1 for w in combined_words if w.get('isYds'))

    log(f"📊 Dağılım: Maarif={maarif_total:,} | Oxford={oxford_total:,} | YDS={yds_total:,} | Genel Toplam={len(combined_words):,}")

    # Write words-data.js
    # High-Efficiency Positional Word Tuples (68% compression, zero data loss):
    # [id, en, tr, flags, desc, pos, cefr, cat, themeNum, phonetic, example, definition, ydsExample, day, ydsStats]
    # flags: 1=maarif, 2=oxford, 4=yds
    tuple_records = []
    for w in combined_words:
        f = 0
        if w.get('isMaarif') or w.get('dataset') == 'maarif' or (w.get('datasets') and 'maarif' in w.get('datasets')) or w['id'] <= 815:
            f |= 1
        if w.get('isOxford') or w.get('dataset') == 'oxford' or (w.get('datasets') and 'oxford' in w.get('datasets')):
            f |= 2
        if w.get('isYds') or w.get('dataset') == 'yds' or (w.get('datasets') and 'yds' in w.get('datasets')):
            f |= 4

        tuple_records.append([
            w['id'],
            w['en'],
            w['tr'],
            f,
            w.get('desc') or '',
            w.get('pos') or '',
            w.get('cefr') or '',
            w.get('cat') or '',
            w.get('themeNum') or 1,
            (w.get('phonetic') or '').strip(),
            w.get('example') or '',
            w.get('definition') or '',
            w.get('ydsExample') or '',
            w.get('day') or 1,
            w.get('ydsStats') or '',
            w.get('alt') or ''
        ])

    raw_tuples_json = json.dumps(tuple_records, ensure_ascii=False, separators=(',', ':'))

    themes_js = """/**
 * Learnish - Maarif Modeli, The Oxford 5000 ve YDS/YÖKDİL Birleşik Kelime Veritabanı
 * Toplam: %d Benzersiz Kelime ve Kalıp (Maarif: %d, Oxford: %d, YDS: %d)
 * Sıkıştırılmış birleşik sözlük havuzu.
 */
const THEMES_DATA = {
  "1": {
    "num": 1,
    "code": "THEME 1",
    "title": "SCHOOL LIFE",
    "titleTr": "Okul Yaşamı",
    "full": "THEME 1: SCHOOL LIFE",
    "color": "#1e3a8a",
    "badgeBg": "#1d4ed8",
    "border": "#3b82f6"
  },
  "2": {
    "num": 2,
    "code": "THEME 2",
    "title": "CLASSROOM LIFE",
    "titleTr": "Sınıf Yaşamı",
    "full": "THEME 2: CLASSROOM LIFE",
    "color": "#0f766e",
    "badgeBg": "#0d9488",
    "border": "#14b8a6"
  },
  "3": {
    "num": 3,
    "code": "THEME 3",
    "title": "PERSONAL LIFE",
    "titleTr": "Kişisel Yaşam",
    "full": "THEME 3: PERSONAL LIFE",
    "color": "#b45309",
    "badgeBg": "#d97706",
    "border": "#f59e0b"
  },
  "4": {
    "num": 4,
    "code": "THEME 4",
    "title": "FAMILY LIFE",
    "titleTr": "Aile Yaşamı",
    "full": "THEME 4: FAMILY LIFE",
    "color": "#be123c",
    "badgeBg": "#e11d48",
    "border": "#f43f5e"
  },
  "5": {
    "num": 5,
    "code": "THEME 5",
    "title": "LIFE IN THE NEIGHBOURHOOD AND CITY",
    "titleTr": "Mahalle ve Şehirde Yaşam",
    "full": "THEME 5: LIFE IN THE NEIGHBOURHOOD AND CITY",
    "color": "#4338ca",
    "badgeBg": "#4f46e5",
    "border": "#6366f1"
  },
  "6": {
    "num": 6,
    "code": "THEME 6",
    "title": "LIFE IN THE WORLD",
    "titleTr": "Dünyada Yaşam — Beslenme & Kültür",
    "full": "THEME 6: LIFE IN THE WORLD",
    "color": "#15803d",
    "badgeBg": "#16a34a",
    "border": "#22c55e"
  },
  "7": {
    "num": 7,
    "code": "THEME 7",
    "title": "LIFE IN NATURE",
    "titleTr": "Doğada Yaşam — Hayvanlar, Bitkiler & Çevre",
    "full": "THEME 7: LIFE IN NATURE",
    "color": "#047857",
    "badgeBg": "#059669",
    "border": "#10b981"
  },
  "8": {
    "num": 8,
    "code": "THEME 8",
    "title": "LIFE IN THE UNIVERSE AND FUTURE",
    "titleTr": "Evrende ve Gelecekte Yaşam & İleri Kavramlar",
    "full": "THEME 8: LIFE IN THE UNIVERSE AND FUTURE",
    "color": "#6b21a8",
    "badgeBg": "#9333ea",
    "border": "#a855f7"
  },
  "9": {
    "num": 9,
    "code": "OXFORD 5000",
    "title": "THE OXFORD 5000",
    "titleTr": "The Oxford 5000 (A1–C1)",
    "full": "THE OXFORD 5000 (A1-C1)",
    "color": "#0284c7",
    "badgeBg": "#0284c7",
    "border": "#38bdf8"
  },
  "10": {
    "num": 10,
    "code": "YDS/YÖKDİL",
    "title": "YDS & YÖKDİL AKADEMİK",
    "titleTr": "YDS & YÖKDİL Akademik Sınav Hazırlık (2020–2026)",
    "full": "YDS & YÖKDİL AKADEMİK (B2-C1)",
    "color": "#7c3aed",
    "badgeBg": "#8b5cf6",
    "border": "#a78bfa"
  }
};

// Learnish Compact Dictionary Payload (60%% smaller payload)
const _RAW_WORDS = %s;

// Monomorphic V8 Hydration: Every single field preserved identically
const WORDS_DATA = _RAW_WORDS.map(t => {
  const f = t[3];
  const isM = (f & 1) !== 0;
  const isO = (f & 2) !== 0;
  const isY = (f & 4) !== 0;
  const ds = [];
  if (isM) ds.push('maarif');
  if (isO) ds.push('oxford');
  if (isY) ds.push('yds');
  const theme = THEMES_DATA[t[8]] || {};

  return {
    id: t[0],
    no: t[0],
    en: t[1],
    tr: t[2],
    isMaarif: isM,
    isOxford: isO,
    isYds: isY,
    dataset: isM ? 'maarif' : (isY ? 'yds' : 'oxford'),
    datasets: ds,
    desc: t[4] || '',
    pos: t[5] || '',
    cefr: t[6] || '',
    cat: t[7] || '',
    themeNum: t[8] || 1,
    themeCode: theme.code || ('THEME ' + t[8]),
    themeTitle: theme.title || '',
    themeTitleTr: theme.titleTr || '',
    phonetic: t[9] || '',
    example: t[10] || '',
    definition: t[11] || '',
    ydsStats: t[14] || '',
    ydsExample: t[12] || '',
    day: t[13] || 1,
    alt: t[15] || ''
  };
});

if (typeof window !== 'undefined') {
  window.THEMES_DATA = THEMES_DATA;
  window.WORDS_DATA = WORDS_DATA;
}
if (typeof globalThis !== 'undefined') {
  globalThis.THEMES_DATA = THEMES_DATA;
  globalThis.WORDS_DATA = WORDS_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { THEMES_DATA, WORDS_DATA };
}
""" % (len(combined_words), maarif_total, oxford_total, yds_total, raw_tuples_json)

    with open(WORDS_DATA_JS_PATH, 'w', encoding='utf-8') as f:
        f.write(themes_js)
    log(f"✅ {WORDS_DATA_JS_PATH} dosyası güncellendi ({len(combined_words)} kelime, {len(themes_js.encode('utf-8')):,} byte).")

    # Write kelimeler_havuzu.json
    pool_records = []
    for w in combined_words:
        pool_records.append({
            'no': w.get('no'),
            'id': w.get('id'),
            'en': w.get('en', ''),
            'tr': w.get('tr', ''),
            'desc': w.get('desc', ''),
            'pos': w.get('pos', ''),
            'cefr': w.get('cefr', ''),
            'cat': w.get('cat', ''),
            'themeNum': w.get('themeNum', 1),
            'themeCode': w.get('themeCode', ''),
            'dataset': w.get('dataset', 'maarif'),
            'datasets': w.get('datasets', []),
            'isMaarif': w.get('isMaarif', False),
            'isOxford': w.get('isOxford', False),
            'isYds': w.get('isYds', False),
            'phonetic': w.get('phonetic', ''),
            'example': w.get('example', ''),
            'definition': w.get('definition', ''),
            'ydsStats': w.get('ydsStats', ''),
            'ydsExample': w.get('ydsExample', ''),
            'day': w.get('day', 1),
            'alt': w.get('alt', '')
        })

    with open(KELIMELER_HAVUZU_PATH, 'w', encoding='utf-8') as f:
        json.dump(pool_records, f, ensure_ascii=False, separators=(',', ':'))
    log(f"✅ {KELIMELER_HAVUZU_PATH} dosyası güncellendi ({len(pool_records)} kelime).")

    # Stamp asset versions in index.html & service-worker.js BEFORE single-file bundling
    stamp_asset_versions()

    # Rebuild Learnish_Tek_Dosya_Web_App.html
    bundle_single_file(words_js=themes_js)


def append_extra_yds_to_pool():
    log("Mevcut kelimeler korunarak belgeler/yds_extra_sources.json ekleniyor...")
    if not os.path.exists(KELIMELER_HAVUZU_PATH):
        raise FileNotFoundError(f"{KELIMELER_HAVUZU_PATH} bulunamadı!")
    with open(KELIMELER_HAVUZU_PATH, 'r', encoding='utf-8') as f:
        pool = json.load(f)

    base_pool = [w for w in pool if w.get('id', 0) <= 9186]
    assert len(base_pool) == 9186, f"Beklenen 9186 temel kelime yerine {len(base_pool)} bulundu!"
    assert [w.get('id') for w in base_pool] == list(range(1, 9187)), "Temel havuz ID sırası bozuk!"

    seen_canon = set()
    seen_js = set()
    for w in base_pool:
        seen_canon.add(get_canonical_key(w['en']))
        seen_js.add(js_norm_key(w['en']))
        if w.get('alt'):
            seen_canon.add(get_canonical_key(w['alt']))
            seen_js.add(js_norm_key(w['alt']))

    y_idx = sum(1 for w in base_pool if w.get('isYds') and not w.get('isOxford') and not w.get('isMaarif'))
    extra_words = load_extra_yds_sources()

    appended = []
    next_id = 9187
    for w in extra_words:
        ck = get_canonical_key(w['en'])
        jk = js_norm_key(w['en'])
        if ck in seen_canon or jk in seen_js:
            continue
        seen_canon.add(ck)
        seen_js.add(jk)
        y_idx += 1
        rec = dict(w)
        rec['id'] = next_id
        rec['no'] = next_id
        rec['day'] = ((y_idx - 1) // 20) + 1
        appended.append(rec)
        next_id += 1

    log(f"✅ {len(base_pool)} mevcut kayıt birebir korundu, +{len(appended)} yeni YDS/YÖKDİL kaydı eklendi.")
    write_word_database(base_pool + appended)


def append_dictionary_expansion():
    log("Mevcut kelimeler korunarak belgeler/dictionary_expansion.json ekleniyor...")
    if not os.path.exists(KELIMELER_HAVUZU_PATH):
        raise FileNotFoundError(f"{KELIMELER_HAVUZU_PATH} bulunamadı!")
    with open(KELIMELER_HAVUZU_PATH, 'r', encoding='utf-8') as f:
        pool = json.load(f)

    base_pool = [w for w in pool if w.get('id', 0) <= 9994]
    assert len(base_pool) == 9994, f"Beklenen 9994 temel kelime yerine {len(base_pool)} bulundu!"
    assert [w.get('id') for w in base_pool] == list(range(1, 9995)), "Temel havuz ID sırası bozuk!"

    seen_canon = set()
    seen_js = set()
    for w in base_pool:
        seen_canon.add(get_canonical_key(w['en']))
        seen_js.add(js_norm_key(w['en']))
        if w.get('alt'):
            seen_canon.add(get_canonical_key(w['alt']))
            seen_js.add(js_norm_key(w['alt']))

    o_idx = sum(1 for w in base_pool if w.get('isOxford') and not w.get('isMaarif'))
    dict_words = load_dictionary_expansion()

    appended = []
    next_id = 9995
    for w in dict_words:
        ck = get_canonical_key(w['en'])
        jk = js_norm_key(w['en'])
        if ck in seen_canon or jk in seen_js:
            continue
        seen_canon.add(ck)
        seen_js.add(jk)
        o_idx += 1
        rec = dict(w)
        rec['id'] = next_id
        rec['no'] = next_id
        rec['day'] = ((o_idx - 1) // 25) + 1
        appended.append(rec)
        next_id += 1

    log(f"✅ {len(base_pool)} mevcut kayıt birebir korundu, +{len(appended)} yeni sözlük kaydı eklendi.")
    write_word_database(base_pool + appended)

def extract_grammar_candidates():
    """MEB müfredatının 5/6/9/10. sınıf ünitelerinden gramer noktası adaylarını çıkarır.
    curriculum-data.js bir Node modülü olduğundan (IIFE + module.exports) burada Node'a
    shell out edilerek CURRICULUM_DATA okunur; bölme/ayrıştırma işi Python'da yapılır."""
    log("curriculum-data.js'den MEB gramer adayları çıkarılıyor (5/6/9/10. sınıflar)...")
    curriculum_path = os.path.join(BASE_DIR, 'curriculum-data.js')
    if not os.path.exists(curriculum_path):
        raise FileNotFoundError(f"curriculum-data.js bulunamadı: {curriculum_path}")

    node_script = """
const data = require(process.argv[1]);
const grades = [5, 6, 9, 10];
const out = [];
for (const g of grades) {
  const gradeData = data.CURRICULUM_DATA[g];
  if (!gradeData) continue;
  for (const unit of gradeData.units) {
    out.push({
      grade: g,
      unitNum: unit.unitNum,
      unitTitleTr: unit.titleTr,
      functions: unit.functions || ''
    });
  }
}
process.stdout.write(JSON.stringify(out));
"""
    result = subprocess.run(
        ['node', '-e', node_script, curriculum_path],
        capture_output=True, text=True, check=True
    )
    units = json.loads(result.stdout)

    candidates = []
    for unit in units:
        parts = unit['functions'].split('-Use of ')
        # İlk parça ayraçtan önceki metin (ya da ayraç hiç yoksa tüm metin) — aday değildir.
        parts = parts[1:]
        for part in parts:
            part = part.strip()
            if not part:
                continue
            titleEn, _, purposeEn = part.partition(':')
            titleEn = titleEn.strip()
            purposeEn = purposeEn.strip()
            if purposeEn.endswith('.'):
                purposeEn = purposeEn[:-1]
            candidates.append({
                'grade': unit['grade'],
                'unitNum': unit['unitNum'],
                'unitTitleTr': unit['unitTitleTr'],
                'titleEn': titleEn,
                'purposeEn': purposeEn
            })

    belgeler_dir = os.path.join(BASE_DIR, 'belgeler')
    if not os.path.exists(belgeler_dir):
        os.makedirs(belgeler_dir)
    output_path = os.path.join(belgeler_dir, 'grammar_candidates_meb.json')
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(candidates, f, ensure_ascii=False, indent=2)

    log(f"✅ {len(candidates)} gramer adayı belgeler/grammar_candidates_meb.json'a yazıldı.")
    return candidates

def inline_asset_base64(html_str, filename, mime_type):
    """Inlines local binary assets as Base64 Data URIs for standalone offline robustness."""
    file_path = os.path.join(BASE_DIR, filename)
    if not os.path.exists(file_path):
        return html_str
    try:
        with open(file_path, 'rb') as af:
            b64_data = base64.b64encode(af.read()).decode('ascii')
        data_uri = f"data:{mime_type};base64,{b64_data}"
        pat = re.compile(rf'(href|src)=["\']{re.escape(filename)}(\?[^"\']*)?["\']')
        new_html, count = pat.subn(rf'\1="{data_uri}"', html_str)
        if count > 0:
            log(f"Asset gömüldü (Base64): {filename} ({count} adet yer değiştirildi)")
        return new_html
    except Exception as e:
        log(f"Uyarı: {filename} Base64 gömme işlemi sırasında hata: {e}")
        return html_str

def bundle_single_file(words_js=None, output_path=SINGLE_HTML_PATH, write_to_disk=True, inline_assets=True):
    """
    Decoupled fast single-file bundler.
    Merges index.html, app.css, curriculum-data.js, words-data.js, and app.js into a monolithic HTML file.
    Operates in ~50ms and does NOT require fitz, docx, or pdf parsing.
    """
    log("Learnish tek dosya web uygulaması paketleniyor...")

    index_path = os.path.join(BASE_DIR, 'index.html')
    css_path = os.path.join(BASE_DIR, 'app.css')
    app_js_path = os.path.join(BASE_DIR, 'app.js')
    curriculum_path = os.path.join(BASE_DIR, 'curriculum-data.js')

    for p in [index_path, css_path, app_js_path]:
        if not os.path.exists(p):
            raise FileNotFoundError(f"Gereken dosya bulunamadı: {p}")

    with open(index_path, 'r', encoding='utf-8') as f:
        bundle_html = f.read()
    with open(css_path, 'r', encoding='utf-8') as f:
        app_css = f.read()
    with open(app_js_path, 'r', encoding='utf-8') as f:
        app_js = f.read()
    with open(os.path.join(BASE_DIR, 'mentor.js'), 'r', encoding='utf-8') as f:
        mentor_js = f.read()
    with open(os.path.join(BASE_DIR, 'grammar-data.js'), 'r', encoding='utf-8') as f:
        grammar_data_js = f.read()
    with open(os.path.join(BASE_DIR, 'grammar.js'), 'r', encoding='utf-8') as f:
        grammar_js = f.read()
    with open(os.path.join(BASE_DIR, 'sorubankasi-data.js'), 'r', encoding='utf-8') as f:
        sb_data_js = f.read()
    with open(os.path.join(BASE_DIR, 'sorubankasi.js'), 'r', encoding='utf-8') as f:
        sb_js = f.read()
    with open(os.path.join(BASE_DIR, 'spellingbee.js'), 'r', encoding='utf-8') as f:
        spb_js = f.read()
    # Tek dosya sürümü görsel taşımaz: arayüz bu bayrakla resimli soruları eler.
    sb_data_js = 'window.SORUBANKASI_NO_IMAGES = true;\n' + sb_data_js
    with open(os.path.join(BASE_DIR, 'sorubankasi-data-grammar.js'), 'r', encoding='utf-8') as f:
        sb_data_js += '\n' + f.read()  # dilbilgisi soruları yalnız metin: tek dosyada da yer alır
    for name in ('sorubankasi-data-2.js', 'sorubankasi-data-3.js', 'sorubankasi-data-4.js'):  # ilkokul: resimler emoji ve satır içi çizim, dosya gerekmez
        with open(os.path.join(BASE_DIR, name), 'r', encoding='utf-8') as f:
            sb_data_js += '\n' + f.read()

    curriculum_js = ''
    if os.path.exists(curriculum_path):
        with open(curriculum_path, 'r', encoding='utf-8') as f:
            curriculum_js = f.read()

    if words_js is None:
        if not os.path.exists(WORDS_DATA_JS_PATH):
            raise FileNotFoundError(f"words-data.js bulunamadı: {WORDS_DATA_JS_PATH}")
        with open(WORDS_DATA_JS_PATH, 'r', encoding='utf-8') as f:
            words_js = f.read()

    # 1. CSS Inlining with strict assertion
    css_pattern = re.compile(r'<link\s+[^>]*href=["\']app\.css.*?["\'][^>]*>')
    if not css_pattern.search(bundle_html):
        raise RuntimeError("Paketleme Hatası: index.html içinde app.css <link> etiketi bulunamadı!")
    bundle_html, css_count = css_pattern.subn(lambda _: f'<style>\n{app_css}\n</style>', bundle_html, count=1)
    if css_count != 1:
        raise AssertionError(f"Paketleme Hatası: app.css yerine beklenen 1 ikame yapılması gerekirken {css_count} yapıldı!")

    # 2. JS Inlining with strict assertion
    script_pattern = re.compile(
        r'<script\s+src=["\']curriculum-data\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']words-data\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']grammar-data\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']mentor\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']grammar\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi-data\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi-data-grammar\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi-data-2\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi-data-3\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi-data-4\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']sorubankasi\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']spellingbee\.js.*?["\']>\s*</script>\s*'
        r'<script\s+src=["\']app\.js.*?["\']>\s*</script>'
    )
    if not script_pattern.search(bundle_html):
        raise RuntimeError("Paketleme Hatası: index.html içinde modüler <script> etiketleri (curriculum, words, grammar-data, mentor, grammar, sorubankasi, app) bulunamadı!")
    bundle_html, script_count = script_pattern.subn(
        lambda _: f'<script>\n{curriculum_js}\n</script>\n<script>\n{words_js}\n</script>\n<script>\n{grammar_data_js}\n</script>\n<script>\n{mentor_js}\n</script>\n<script>\n{grammar_js}\n</script>\n<script>\n{sb_data_js}\n</script>\n<script>\n{sb_js}\n</script>\n<script>\n{spb_js}\n</script>\n<script>\n{app_js}\n</script>',
        bundle_html,
        count=1
    )
    if script_count != 1:
        raise AssertionError(f"Paketleme Hatası: Script bloğu yerine beklenen 1 ikame yapılması gerekirken {script_count} yapıldı!")

    # 3. Base64 Asset Inlining for standalone offline robustness
    if inline_assets:
        bundle_html = inline_asset_base64(bundle_html, 'favicon.png', 'image/png')
        bundle_html = inline_asset_base64(bundle_html, 'icon-192.png', 'image/png')
        bundle_html = inline_asset_base64(bundle_html, 'icon-512.png', 'image/png')
        bundle_html = inline_asset_base64(bundle_html, 'logo.svg', 'image/svg+xml')

    # 4. Invalidation assertions
    if re.search(r'<link\s+[^>]*href=["\']app\.css', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici app.css linki kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']app\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici app.js scripti kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']words-data\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici words-data.js scripti kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']mentor\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici mentor.js scripti kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']curriculum-data\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici curriculum-data.js scripti kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']grammar-data\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici grammar-data.js scripti kaldı!")
    if re.search(r'<script\s+[^>]*src=["\']grammar\.js', bundle_html):
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette harici grammar.js scripti kaldı!")

    if '<style>' not in bundle_html or '</style>' not in bundle_html:
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette <style> bloğu eksik!")
    if '<script>' not in bundle_html or '</script>' not in bundle_html:
        raise AssertionError("Geçersizlik Kontrolü Başarısız: Pakette <script> bloğu eksik!")

    # 5. Write to disk if requested
    if write_to_disk:
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(bundle_html)
        log(f"✅ {os.path.basename(output_path)} başarıyla derlendi ({len(bundle_html):,} byte).")

    return bundle_html

def stamp_asset_versions():
    """index.html'deki ?v= etiketlerini ve service-worker önbellek adını dosya içeriğinden türetir.
    Sabit etiketler yüzünden Vercel'in 7 günlük önbelleği eski app.css/app.js/words-data.js sunabiliyordu."""
    import hashlib
    assets = ['app.css', 'app.js', 'mentor.js', 'words-data.js', 'curriculum-data.js', 'grammar-data.js', 'grammar.js', 'sorubankasi-data.js', 'sorubankasi-data-grammar.js', 'sorubankasi-data-2.js', 'sorubankasi-data-3.js', 'sorubankasi-data-4.js', 'sorubankasi.js', 'learnish-mic.js', 'spellingbee.js']
    digests = {}
    for name in assets:
        path = os.path.join(BASE_DIR, name)
        if os.path.exists(path):
            with open(path, 'rb') as f:
                digests[name] = hashlib.sha1(f.read()).hexdigest()[:8]

    index_path = os.path.join(BASE_DIR, 'index.html')
    with open(index_path, 'r', encoding='utf-8') as f:
        original = text = f.read()
    for name, digest in digests.items():
        text = re.sub(rf'((?:href|src)=["\']{re.escape(name)})\?v=[^"\']*(["\'])', rf'\g<1>?v={digest}\g<2>', text)
    if text != original:
        with open(index_path, 'w', encoding='utf-8') as f:
            f.write(text)
        log("✅ index.html varlık sürüm etiketleri içerik özetiyle güncellendi.")

    if os.path.exists(SERVICE_WORKER_PATH):
        cache_id = hashlib.sha1(''.join(digests[n] for n in assets if n in digests).encode()).hexdigest()[:8]
        with open(SERVICE_WORKER_PATH, 'r', encoding='utf-8') as f:
            sw_original = sw_text = f.read()
        sw_text = re.sub(r"const CACHE_NAME = ['\"][^'\"]+['\"];", f"const CACHE_NAME = 'learnish-{cache_id}';", sw_text)
        if sw_text != sw_original:
            with open(SERVICE_WORKER_PATH, 'w', encoding='utf-8') as f:
                f.write(sw_text)
            log(f"✅ service-worker.js önbellek adı learnish-{cache_id} olarak güncellendi.")

def check_bundle_sync():
    """
    Checks whether Learnish_Tek_Dosya_Web_App.html is 100% in sync with the source files.
    Returns True if synchronized, False if desynchronized.
    """
    log("Learnish_Tek_Dosya_Web_App.html senkronizasyon kontrolü yapılıyor...")
    if not os.path.exists(SINGLE_HTML_PATH):
        log(f"❌ HATA: {SINGLE_HTML_PATH} dosyası diskte bulunamadı!")
        return False

    with open(SINGLE_HTML_PATH, 'r', encoding='utf-8') as f:
        existing_bundle = f.read()

    try:
        expected_bundle = bundle_single_file(write_to_disk=False, inline_assets=True)
    except Exception as e:
        log(f"❌ HATA: Doğrulama paketi oluşturulamadı: {e}")
        return False

    with open(os.path.join(BASE_DIR, 'app.css'), 'r', encoding='utf-8') as f:
        app_css = f.read()
    with open(os.path.join(BASE_DIR, 'app.js'), 'r', encoding='utf-8') as f:
        app_js = f.read()
    with open(os.path.join(BASE_DIR, 'mentor.js'), 'r', encoding='utf-8') as f:
        mentor_js = f.read()
    with open(os.path.join(BASE_DIR, 'grammar-data.js'), 'r', encoding='utf-8') as f:
        grammar_data_js = f.read()
    with open(os.path.join(BASE_DIR, 'grammar.js'), 'r', encoding='utf-8') as f:
        grammar_js = f.read()
    curriculum_path = os.path.join(BASE_DIR, 'curriculum-data.js')
    curriculum_js = ''
    if os.path.exists(curriculum_path):
        with open(curriculum_path, 'r', encoding='utf-8') as f:
            curriculum_js = f.read()
    with open(WORDS_DATA_JS_PATH, 'r', encoding='utf-8') as f:
        words_js = f.read()

    sub_checks = [
        ("app.css içeriği pakette mevcut", app_css in existing_bundle),
        ("app.js içeriği pakette mevcut", app_js in existing_bundle),
        ("curriculum-data.js içeriği pakette mevcut", curriculum_js in existing_bundle),
        ("words-data.js içeriği pakette mevcut", words_js in existing_bundle),
        ("grammar-data.js içeriği pakette mevcut", grammar_data_js in existing_bundle),
        ("mentor.js içeriği pakette mevcut", mentor_js in existing_bundle),
        ("grammar.js içeriği pakette mevcut", grammar_js in existing_bundle),
        ("Harici app.css linki yok", re.search(r'<link\s+[^>]*href=["\']app\.css', existing_bundle) is None),
        ("Harici app.js scripti yok", re.search(r'<script\s+[^>]*src=["\']app\.js', existing_bundle) is None),
        ("Birebir bayt eşitliği", existing_bundle == expected_bundle)
    ]

    all_ok = True
    for label, passed in sub_checks:
        if not passed:
            log(f"  ❌ {label} başarısız!")
            all_ok = False

    if all_ok:
        log("✅ Learnish_Tek_Dosya_Web_App.html kaynak dosyalarla %100 senkronize.")
        return True
    else:
        log("❌ Learnish_Tek_Dosya_Web_App.html kaynak dosyalarla senkronize DEĞİL!")
        log(f"   Mevcut bundle boyutu:  {len(existing_bundle):,} byte")
        log(f"   Beklenen derleme:      {len(expected_bundle):,} byte")
        log("   Senkronize etmek için: python3 build.py --bundle")
        return False

def main():
    parser = argparse.ArgumentParser(description="Learnish Asset Compiler & Single-File Bundler")
    parser.add_argument('--bundle', '-b', action='store_true', help="Hızlı tek dosya paketleme (~50ms, ETL çalıştırmaz)")
    parser.add_argument('--check', '-c', action='store_true', help="Learnish_Tek_Dosya_Web_App.html senkronizasyon kontrolü (senkron: exit 0, uyumsuz: exit 1)")
    parser.add_argument('--all', '--rebuild-db', action='store_true', help="Tam veritabanı ETL ve tek dosya derlemesi")
    parser.add_argument('--append-extra-yds', action='store_true', help="Mevcut kelimeleri bozmadan ek YDS/YÖKDİL kaynaklarını havuza ekler")
    parser.add_argument('--append-dictionary', action='store_true', help="Mevcut kelimeleri bozmadan belgeler/dictionary_expansion.json kaynaklarını ekler")
    parser.add_argument('--extract-grammar-candidates', action='store_true', help="curriculum-data.js'den 5/6/9/10. sınıf gramer adaylarını belgeler/grammar_candidates_meb.json'a çıkarır")

    args = parser.parse_args()

    if args.check:
        is_synced = check_bundle_sync()
        sys.exit(0 if is_synced else 1)
    elif args.bundle:
        stamp_asset_versions()
        bundle_single_file(write_to_disk=True, inline_assets=True)
        sys.exit(0)
    elif args.append_extra_yds:
        append_extra_yds_to_pool()
        sys.exit(0)
    elif args.append_dictionary:
        append_dictionary_expansion()
        sys.exit(0)
    elif args.extract_grammar_candidates:
        extract_grammar_candidates()
        sys.exit(0)
    else:
        # Default behavior: full database extraction and bundling
        build_combined_database()

if __name__ == '__main__':
    main()
