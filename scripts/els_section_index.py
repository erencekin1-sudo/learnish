#!/usr/bin/env python3
"""ELS English Grammar PDF'inden bölüm dizini çıkarır.

Kitap 717 sayfa; gramer içeriği yazılırken her konu için yalnız ilgili bölümün
sayfaları okunacak. Bu betik "hangi bölüm hangi sayfada" sorusunu bir kere
yanıtlayıp belgeler/els_section_index.json'a yazar.

Kullanım: python3 scripts/els_section_index.py
"""

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "belgeler" / "els_english_grammer.pdf"
OUT = ROOT / "belgeler" / "els_section_index.json"

# Önsöz 1-3, içindekiler 4-5. Kitabın gövdesi fiziksel 6. sayfada başlıyor
# (basılı sayfa 7); içindekilerdeki "1-1 THE VERB BE ..... 7" satırları bölüm
# başlığı değil, dizin satırı — o yüzden 6'dan önceki sayfalar atlanır.
FIRST_CONTENT_PAGE = 6

# Satır başında "1-1   THE VERB "BE"" biçimindeki bölüm başlıkları. OCR bazen
# tireyi boşlukla ayırıyor ("11 -4") ve iki başlığı tek satırda birleştiriyor
# ("11-1 PREPOSITIONS ... 11-2"), o yüzden satır içindeki her kod ayrı taranır.
CODE = re.compile(r'(\d{1,2})\s?-\s?(\d{1,3})[ \t]+')
LINE_STARTS_WITH_CODE = re.compile(r'^[ \t]{0,24}\d{1,2}\s?-\s?\d{1,3}[ \t]')


def pdf_pages(pdf: Path) -> list[str]:
    """PDF'i sayfa sayfa düz metne çevirir (form feed ile ayrılmış)."""
    out = subprocess.run(
        ["pdftotext", "-layout", str(pdf), "-"],
        capture_output=True, check=True,
    )
    return out.stdout.decode("utf-8", errors="replace").split("\f")


def clean_title(raw: str) -> str:
    """Satır sonundaki nokta dizisini ve sayfa numarasını atar."""
    t = re.sub(r'[\s.]*\.{2,}[\s.]*\d*\s*$', '', raw)
    return re.sub(r'\s+', ' ', t).strip()


def build_index(pages: list[str]) -> list[dict]:
    seen: dict[str, dict] = {}
    for page_no, text in enumerate(pages, start=1):
        if page_no < FIRST_CONTENT_PAGE:
            continue
        for line in text.split("\n"):
            line = line.rstrip()
            if not LINE_STARTS_WITH_CODE.match(line) or len(line) > 90:
                continue
            marks = list(CODE.finditer(line))
            for i, m in enumerate(marks):
                code = f"{int(m.group(1))}-{int(m.group(2))}"
                end = marks[i + 1].start() if i + 1 < len(marks) else len(line)
                title = clean_title(line[m.end():end])
                if code in seen or len(title) < 4 or not title[0].isupper():
                    continue
                seen[code] = {"code": code, "title": title, "page": page_no}

    def sort_key(entry: dict) -> tuple[int, int]:
        unit, sec = entry["code"].split("-")
        return int(unit), int(sec)

    return sorted(seen.values(), key=sort_key)


def self_check(index: list[dict], page_count: int) -> None:
    assert len(index) >= 200, f"beklenen en az 200 bölüm, bulunan {len(index)}"
    codes = {e["code"] for e in index}
    for code in ("1-1", "2-8", "9-7", "11-4"):
        assert code in codes, f"{code} dizinde yok"
    for e in index:
        assert FIRST_CONTENT_PAGE <= e["page"] <= page_count, f"{e['code']} sayfa {e['page']}"
        assert e["title"], f"{e['code']} başlıksız"


def main() -> int:
    if not PDF.exists():
        print(f"PDF yok: {PDF}", file=sys.stderr)
        return 1
    pages = pdf_pages(PDF)
    index = build_index(pages)
    self_check(index, len(pages))
    OUT.write_text(json.dumps(index, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(index)} bölüm, {len(pages)} sayfa -> {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
