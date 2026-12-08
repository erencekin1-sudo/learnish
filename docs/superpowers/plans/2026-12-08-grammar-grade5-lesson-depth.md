# 5. Sınıf Gramer Anlatımını Derinleştirme — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 5. sınıfın 31 gramer yapısının ders ekranını tek paragraftan bölümlü bir derse (ne işe yarar · kalıp tablosu · kullanım · 6 örnek · dikkat) çıkarmak.

**Architecture:** `GRAMMAR_POINTS` kayıtlarına üç opsiyonel alan eklenir (`formTable`, `usageTr`, `pitfallTr`); `renderGrammarLessonHtml` bu alanlar varsa yeni blokları basar, yoksa bugünkü çıktıyı verir. İçerik ELS gramer kitabının ilgili bölümünden doğrulanıp 5. sınıf Türkçesiyle yeniden yazılır, örnekler ünitenin MEB kelime havuzundan kurulur. Önce görünüm iskeleti ve testler, sonra ünite ünite içerik.

**Tech Stack:** Düz tarayıcı JS (ES2017, derleyici yok), `app.css` (`--dp-*` token'ları), `node:test` (`tests/grammar_unit_test.js`), ev yapımı e2e koşucusu (`tests/e2e_test_runner.js`), `build.py --bundle/--check`, `pdftotext`.

**Spec:** `docs/superpowers/specs/2026-12-08-grammar-grade5-lesson-depth-design.md`

## Global Constraints

- Dal: `claude/grammar-grade5-content`. Tasarım belgesi commit'i: `38efe3d`.
- Üç alan da **opsiyonel**: verisi olmayan blok basılmaz, 6–12. sınıf kayıtları bugünkü haliyle çalışır.
- Yeni üç alan (`formTable` hücreleri, `usageTr`, `pitfallTr`) `escapeHtml`'den geçer. `explanationTr` ve `examples` bugünkü escape'siz davranışını korur; içerik ham `<` `>` içermez.
- İçerik dili: 5. sınıf Türkçesi. Kısa cümle, dilbilim jargonu yok.
- ELS kitabının metni **kopyalanmaz**; kural doğrulanır, anlatım yeniden yazılır.
- İngilizce örnekler serbest havuz: temel işlev sözcükleri + `CURRICULUM_DATA['5'].units[n].targetVocab` + 5. sınıfın diğer ünitelerinin `targetVocab`'ı. Dışına cümle başına en çok bir kelime, o da şeffaf/özel ad.
- Her yapıda: `explanationTr` 1–2 cümle, `formTable.rows` ≥ 2, `usageTr` 2–4 madde, `examples` tam 6, `pitfallTr` dolu.
- `GRAMMAR_ITEMS` soruları aynen kalır; yalnız yeni anlatımla veya cevap anahtarıyla çelişen soru düzeltilir.
- `--dp-*` token'ları dışında renk/radius/yazı tipi tanımlanmaz. `!important` yalnız mevcut `prefers-reduced-motion` bloğunda.
- Testler: `node tests/e2e_test_runner.js`, `node --test tests/grammar_unit_test.js`. Paket: `python3 build.py --bundle`, kontrol: `python3 build.py --check`.
- Commit mesajları Türkçe, sonunda `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

## Review Focus

Spec'in ima ettiği ama hiçbir görevin kendiliğinden sınamadığı girdiler. Her biri sahibi olan göreve test olarak eklendi:

1. `formTable.rows` satırlarının sütun sayısı `head` ile uyuşmazsa tablo kayar → Görev 2 ve Görev 7 veri testi.
2. Alanları olmayan yapı (6–12. sınıf, ileride) yeni blokları basmamalı, hata vermemeli → Görev 2.
3. İçerikte `&`, `<`, `'`, `"` geçerse yeni alanlar escape edilmeli → Görev 2 (mevcut `test_grammar_lesson_and_practice_escape_data_text` genişletilir).
4. `usageTr: []` veya `formTable: { head: [...], rows: [] }` gibi boş ama var olan alan → blok basılmaz, çökme yok → Görev 2.
5. `examples` 3 → 6 çıkınca mevcut 2–3 sınırlı unit testler ve `gv-example` sayısını okuyan e2e testi kırılır → Görev 2'de birlikte güncellenir.

---

### Task 1: ELS bölüm dizini ve konu eşlemesi

Kitabın hangi bölümünün hangi sayfada olduğunu bir kere çıkarır; sonraki görevler 717 sayfayı değil yalnız kendi bölümlerini okur.

**Files:**
- Create: `scripts/els_section_index.py`
- Create: `belgeler/els_section_index.json`
- Create: `docs/superpowers/plans/2026-12-08-els-point-map.md`

**Interfaces:**
- Produces: `belgeler/els_section_index.json` — `[{ "code": "1-1", "title": "THE VERB \"BE\"", "page": 7 }, ...]` (page = PDF'in 1'den başlayan fiziksel sayfa numarası, kitabın basılı numarası değil).
- Produces: `docs/superpowers/plans/2026-12-08-els-point-map.md` — 31 satırlık tablo: `pointId | titleTr | ELS bölüm kodları | PDF sayfaları`.

- [ ] **Step 1: `scripts/els_section_index.py` yaz**

`pdftotext -layout` çıktısını sayfa sayfa (form feed) tarar, satır başındaki `^\s*(\d{1,2})-(\d{1,3})\s+([A-ZÇĞİÖŞÜ"'].{3,60})$` kalıbını bölüm başlığı sayar, aynı kodun ilk göründüğü sayfayı alır (içindekiler sayfaları atlanır: ilk 6 sayfa), `belgeler/els_section_index.json` yazar. Sonunda kendi kendini sınar: `assert` ile en az 200 bölüm bulunduğu, `1-1`, `2-8`, `9-7`, `11-4` kodlarının dizinde olduğu ve her `page` değerinin 7–717 arasında olduğu.

- [ ] **Step 2: Betiği çalıştır, kendi kendini sınaması geçsin**

Run: `python3 scripts/els_section_index.py`
Expected: `assert` hatası yok; `belgeler/els_section_index.json` oluşur, bölüm sayısı ekrana basılır.

- [ ] **Step 3: 31 yapı için eşleme tablosunu yaz**

`grammar-data.js`'deki 31 kaydın `titleEn` alanını dizindeki bölüm başlıklarıyla eşleştirip `docs/superpowers/plans/2026-12-08-els-point-map.md` tablosunu yaz. Bir yapı birden çok bölüme bakabilir (ör. `526 → 9-2, 9-3, 9-4`). Karşılığı olmayan yapı varsa satırda `yok` yazıp hangi bölümün en yakın olduğunu not et.

- [ ] **Step 4: Eşlemeyi noktadan doğrula**

Tablodan üç yapı seç (`503`, `520`, `531`), `pdftotext -f <page> -l <page+1> -layout` ile o sayfaları aç, başlığın gerçekten o bölüm olduğunu gör.

- [ ] **Step 5: Commit**

```bash
git add scripts/els_section_index.py belgeler/els_section_index.json
git add -f docs/superpowers/plans/2026-12-08-els-point-map.md
git commit -m "feat: ELS bölüm dizini ve 5. sınıf konu eşlemesi"
```

---

### Task 2: Ders ekranı iskeleti (üç alan + beş bölüm)

Tek referans kayıt (`503`) üzerinden veri sözleşmesi, görünüm ve testler. İçerik bu görevde yazılmaz.

**Files:**
- Modify: `grammar-data.js` (yalnız `id: 503` kaydı)
- Modify: `app.js:9366-9391` (`renderGrammarLessonHtml`)
- Modify: `app.css:8125` civarı (`.gv-lesson-explanation`'dan sonra)
- Test: `tests/e2e_test_runner.js`, `tests/grammar_unit_test.js`

**Interfaces:**
- Consumes: yok.
- Produces: veri sözleşmesi — `point.formTable = { head: string[], rows: string[][] }`, `point.usageTr = [{ use: string, example: string }]`, `point.pitfallTr = string`. Üçü de opsiyonel.
- Produces: CSS sınıfları — `.gv-section-title`, `.gv-form-wrap`, `.gv-form-table`, `.gv-usage-list`, `.gv-usage-item`, `.gv-pitfall`.

- [ ] **Step 1: e2e testlerini yaz (5 test)**

`tests/e2e_test_runner.js`, Gramer bölümünün sonuna. Mock DOM iç içe işaretlemeyi çözemediği için hepsi HTML dizgisi üzerinde doğrular (mevcut `grammarHtml(env)` yardımcısı):

```js
registerTest(2, 'Gramer', 'test_grammar_lesson_renders_rich_sections', () => {
  // formTable/usageTr/pitfallTr alanları olan bir yapıda beş bölüm de basılmalı
  // beklenen: gv-form-table, gv-usage-list, gv-pitfall, gv-example, gv-section-title (3 adet)
});
registerTest(2, 'Gramer', 'test_grammar_lesson_omits_absent_sections', () => {
  // alanları silinmiş bir yapıda gv-form-table / gv-usage-list / gv-pitfall basılmamalı,
  // açıklama ve örnekler yine basılmalı
});
registerTest(2, 'Gramer', 'test_grammar_lesson_omits_empty_sections', () => {
  // usageTr: [] ve formTable: { head: ['a'], rows: [] } → blok basılmaz, çökme olmaz
});
registerTest(2, 'Gramer', 'test_grammar_form_table_has_header_scope', () => {
  // formTable head hücreleri <th scope="col"> olmalı, satır sayısı rows.length kadar <tr>
});
```

Ayrıca mevcut `test_grammar_lesson_and_practice_escape_data_text` testini genişlet: `formTable.rows`, `usageTr[].use/example` ve `pitfallTr` alanlarına `<img src=x onerror=1>` ve `&` koyup çıktıda `&lt;` / `&amp;` görüldüğünü doğrula.

- [ ] **Step 2: Testleri koştur, kırmızı olduklarını gör**

Run: `node tests/e2e_test_runner.js --filter=rich_sections` ve `--filter=escape_data_text`
Expected: FAIL — yeni bölümler basılmıyor.

- [ ] **Step 3: `renderGrammarLessonHtml`'i genişlet**

`app.js:9366`. Açıklama paragrafından sonra, örneklerden önce şu sırayla, her biri yalnız verisi doluysa:
`formTable` → `h3.gv-section-title` "Kalıp" + `.gv-form-wrap > table.gv-form-table` (`head` → `<th scope="col">`, `rows` → `<tr><td>`), `usageTr` → "Kullanım" + `ul.gv-usage-list` (madde içinde `.gv-usage-use` ve `.gv-usage-example`), örnekler → "Örnekler" başlığı mevcut listenin üstüne, `pitfallTr` → `.gv-pitfall` kutusu (`renderIcon('alert', 16)` + "Dikkat" başlığı + metin). Yeni alanların bütün metinleri `escapeHtml`'den geçer.

- [ ] **Step 4: CSS'i yaz**

`app.css`, `.gv-lesson-explanation` kuralından sonra. Bölüm başlığı küçük punto + harf aralığı + `--dp-color-ink-muted`; tablo `border-collapse: collapse`, hücre kenarlıkları sage/30, `th` hafif dolgulu arka plan, 375px'te 13–14px punto ve dar dolguyla taşmadan sığmalı, kapsayıcıda yedek `overflow-x: auto`; kullanım listesi iki sütunlu grid (mobilde tek sütun); `.gv-pitfall` 16px radius, ikonlu, kırmızı yalnız ikon/kenarlıkta — gövde metni `--dp-color-ink`. Koyu temada `[data-theme="dark"]` karşılıkları.

- [ ] **Step 5: `503` kaydını referans veriyle doldur**

`grammar-data.js`, `id: 503`. Spec'in "Veri sözleşmesi" bölümündeki örneğin birebir kendisi (explanationTr kısaltılır, formTable 5 satır, usageTr 3 madde, examples 6'ya çıkar, pitfallTr eklenir).

- [ ] **Step 6: Mevcut testleri yeni örnek sayısına uyarla**

`tests/grammar_unit_test.js:104` ve `:130`: `examples.length >= 2 && <= 3` → `>= 2 && <= 6`. (Tam 6 şartı Görev 7'de, tüm kayıtlar dolduktan sonra sıkılaştırılır.)

- [ ] **Step 7: Yeni bir unit test ekle — referans kaydın sözleşmesi**

`tests/grammar_unit_test.js`: `503` kaydında `formTable.rows.length >= 2`, her satırın uzunluğu `head.length`'e eşit, `usageTr` 2–4 madde ve her maddede `use`/`example` dolu, `examples.length === 6`, `pitfallTr` dolu.

- [ ] **Step 8: Bütün testleri koştur**

Run: `node tests/e2e_test_runner.js` ve `node --test tests/grammar_unit_test.js`
Expected: hepsi PASS (e2e sayısı 250 → 254).

- [ ] **Step 9: Gözle gör**

`.claude/launch.json`'daki sunucuyu başlat, gramer → 503 dersini 375px ve 1280px'te, açık ve koyu temada aç. Tablonun taşmadığını, "Dikkat" kutusunun renk olmadan da anlaşıldığını doğrula.

- [ ] **Step 10: Commit**

```bash
git add app.js app.css grammar-data.js tests/e2e_test_runner.js tests/grammar_unit_test.js
git commit -m "feat: gramer dersine kalıp tablosu, kullanım ve dikkat bölümleri"
```

---

### Task 3: Kelime havuzu yardımcı betiği

İçerik yazarken örneklerin ünite kelime havuzundan çıkıp çıkmadığını gösterir. Rapor üretir, test değil.

**Files:**
- Create: `scripts/grammar_vocab_report.js`

**Interfaces:**
- Produces: `node scripts/grammar_vocab_report.js [unitNum]` → her yapı için havuz dışı kelimeleri listeler: `503  U1  off-pool: tired`.

- [ ] **Step 1: Betiği yaz**

`grammar-data.js` ve `curriculum-data.js`'i `require` eder. Serbest havuz: işlev sözcükleri listesi (betiğin içinde sabit; artikel, zamir, yardımcı fiil, edat, bağlaç, sayılar, `be/do/have/can/must/go/like` gibi temel fiiller) + o ünitenin `targetVocab`'ı + 5. sınıfın bütün ünitelerinin `targetVocab`'ı. `examples[].en`, `formTable.rows` ve `usageTr[].example` içindeki İngilizce cümleleri küçük harfe indirip noktalamadan arındırır, havuz dışı kelimeleri basar. Büyük harfle başlayan kelimeler (özel ad) atlanır. Çıkış kodu her zaman 0.

- [ ] **Step 2: Çalıştır, `503` üzerinde makul çıktı verdiğini gör**

Run: `node scripts/grammar_vocab_report.js 1`
Expected: çalışır, havuz dışı kelime listesi basar (boş olabilir).

- [ ] **Step 3: Commit**

```bash
git add scripts/grammar_vocab_report.js
git commit -m "chore: gramer örnekleri için kelime havuzu raporu"
```

---

### Task 4: Ünite 1 içeriği (501–507, 7 yapı) — ton onayı duracağı yer

**Files:**
- Modify: `grammar-data.js` (`id: 501, 502, 504, 505, 506, 507`; `503` Görev 2'de yazıldı)

**Interfaces:**
- Consumes: Görev 1'in eşleme tablosu, Görev 2'nin veri sözleşmesi, Görev 3'ün raporu.

- [ ] **Step 1: ELS bölümlerini oku**

Eşleme tablosundaki sayfaları `pdftotext -f <p> -l <p+2> -layout` ile aç; her yapının kuralını, olumsuz/soru biçimini ve kitabın işaret ettiği sık hatayı not et. OCR bozulmalarını (`MUSTNT`, `PASTTENSE`) düzelt.

- [ ] **Step 2: Altı kaydı yaz**

Her kayıt için `explanationTr` (1–2 cümle), `formTable`, `usageTr` (2–4), `examples` (6), `pitfallTr`. Örnekler ünite 1 havuzundan (`department, gate, noise, uniform, lab, sports field, secretary, coach, assistant, shouting` …).

- [ ] **Step 3: Kelime havuzu raporunu koştur**

Run: `node scripts/grammar_vocab_report.js 1`
Expected: havuz dışı kelime cümle başına en çok bir tane; fazlası varsa cümleyi düzelt.

- [ ] **Step 4: Alıştırma sorularıyla çelişki kontrolü**

Ünite 1'in 35 sorusunu (`GRAMMAR_ITEMS`, `grammarPointId` 501–507) yeni anlatımla karşılaştır. Çelişen soru varsa düzelt, yoksa dokunma.

- [ ] **Step 5: Unit testi ünite 1'e genişlet**

`tests/grammar_unit_test.js`: Görev 2'de `503` için yazılan sözleşme testini ünite 1'in yedi kaydını kapsayacak şekilde genişlet.

- [ ] **Step 6: Testleri koştur**

Run: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`
Expected: hepsi PASS.

- [ ] **Step 7: Commit**

```bash
git add grammar-data.js tests/grammar_unit_test.js
git commit -m "feat: 5. sınıf ünite 1 gramer anlatımları derinleştirildi"
```

- [ ] **Step 8: DUR — öğretmene göster**

Ünite 1'in yedi dersini tarayıcıda göster. Dilin tonu, uzunluk, tablo biçimi ve "dikkat" notlarının isabeti burada onaylanır. Onay gelmeden ünite 2'ye geçilmez.

---

### Task 5: Ünite 2 ve 3 içeriği (508–516, 9 yapı)

**Files:**
- Modify: `grammar-data.js` (`508`–`516`)

- [ ] **Step 1: ELS bölümlerini oku** (eşleme tablosundaki sayfalar; simple present, there is/are, nesne zamirleri, soru ekleri, sıklık zarfları, iyelik sıfatları)
- [ ] **Step 2: Dokuz kaydı yaz** — ünite 2 havuzu (sınıf yaşamı) ve ünite 3 havuzu (vücut, sağlık, rutinler)
- [ ] **Step 3: `node scripts/grammar_vocab_report.js 2 && node scripts/grammar_vocab_report.js 3`**
- [ ] **Step 4: 508–516 sorularıyla çelişki kontrolü**
- [ ] **Step 5: Unit testi ünite 2–3'e genişlet**
- [ ] **Step 6: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`** — Expected: PASS
- [ ] **Step 7: Commit** — `feat: 5. sınıf ünite 2-3 gramer anlatımları derinleştirildi`

---

### Task 6: Ünite 4–7 içeriği (517–530, 14 yapı)

**Files:**
- Modify: `grammar-data.js` (`517`–`530`)

- [ ] **Step 1: ELS bölümlerini oku** (present progressive, progressive/simple ayrımı, comparative & superlative, iyelik takısı, can, have got, sayılabilen/sayılamayan, must)
- [ ] **Step 2: On dört kaydı yaz** — ünite 4 (aile, görevler), 5 (mahalle, şehir), 6 (yemek, kültür), 7 (vahşi hayvanlar) havuzlarından
- [ ] **Step 3: Kelime havuzu raporunu dört ünite için koştur**
- [ ] **Step 4: 517–530 sorularıyla çelişki kontrolü**
- [ ] **Step 5: Unit testi ünite 4–7'ye genişlet**
- [ ] **Step 6: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`** — Expected: PASS
- [ ] **Step 7: Commit** — `feat: 5. sınıf ünite 4-7 gramer anlatımları derinleştirildi`

İki alt yapı özel dikkat ister: `518` (şimdiki zaman mı geniş zaman mı) ve `530` (comparative + superlative) tek tabloda iki kalıbı karşılaştırır — `formTable.head` üç sütunlu kullanılır.

---

### Task 7: Ünite 8, sıkı veri testi ve paket

**Files:**
- Modify: `grammar-data.js` (`531`)
- Modify: `tests/grammar_unit_test.js`
- Modify: `Learnish_Tek_Dosya_Web_App.html`, `index.html`, `service-worker.js` (build çıktısı)

- [ ] **Step 1: `531` kaydını yaz** (be going to; ünite 8 havuzu: gezegenler, tatil, iklim)

- [ ] **Step 2: Sıkı veri testini yaz**

`tests/grammar_unit_test.js`: 5. sınıfın **31 kaydının tamamı** için `formTable.head.length >= 2`, her `rows` satırı `head.length` uzunluğunda, `usageTr` 2–4 madde, `examples.length === 6`, `explanationTr` ve `pitfallTr` dolu. Görev 2'de gevşetilen 2–6 aralığı burada `=== 6` olur.

- [ ] **Step 3: Testi koştur, kırmızıysa eksik kaydı tamamla**

Run: `node --test tests/grammar_unit_test.js`
Expected: PASS (kırmızıysa hangi `id`'nin eksik olduğunu test söyler).

- [ ] **Step 4: Tüm takımı koştur**

Run: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js && node --test tests/mentor_unit_test.js`
Expected: hepsi PASS.

- [ ] **Step 5: Paketle ve senkronu doğrula**

Run: `python3 build.py --bundle && python3 build.py --check`
Expected: `--check` exit 0.

- [ ] **Step 6: Gözle son kontrol**

375 / 800 / 1280px, açık ve koyu temada her üniteden bir ders; kalıp tablosunun taşmadığı, 200% yazı boyutunda okunabilirliği, `prefers-reduced-motion` ile animasyonsuz çalıştığı.

- [ ] **Step 7: Commit**

```bash
git add grammar-data.js tests/grammar_unit_test.js Learnish_Tek_Dosya_Web_App.html index.html service-worker.js
git commit -m "feat: 5. sınıf ünite 8 ve tüm kayıtlar için sıkı veri testi"
```

- [ ] **Step 8: Öğretmenin toplu okuması**

31 dersin tamamı gözden geçirilir. Teknik testler alan doluluğunu doğruladı; pedagojik doğruluk bu okumada.
