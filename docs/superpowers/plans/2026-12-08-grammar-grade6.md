# 6. Sınıf Gramer Modülü — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 6. sınıfın 30 gramer yapısını, 5. sınıftaki ders ekranı ve veri sözleşmesiyle, ölçülen bir zorluk basamağına oturtarak modüle eklemek.

**Architecture:** `GRAMMAR_POINTS`'e 601–630, `GRAMMAR_ITEMS`'a 60101–63005 eklenir; kod ve görünüm değişmez (sınıf seçici ve `grammarCurrentGrade()` zaten hazır, ilk kez gerçek veriyle çalışacak). Zorluk basamağı `scripts/grammar_vocab_report.js`'in genişletilmiş hâliyle ölçülür: ortalama cümle uzunluğu, bağlaçlı cümle oranı, cümle başına edat. Önce ölçüm aracı ve ELS eşlemesi, sonra ünite ünite içerik.

**Tech Stack:** Düz tarayıcı JS (ES2017, derleyici yok), `node:test` (`tests/grammar_unit_test.js`), ev yapımı e2e koşucusu (`tests/e2e_test_runner.js`), `build.py --bundle/--check`, `pdftotext`.

**Spec:** `docs/superpowers/specs/2026-12-08-grammar-grade6-design.md`

## Global Constraints

- Dal: `claude/grammar-grade6`. Tasarım belgesi commit'i: `3fa4aaf`.
- id şeması: `GRAMMAR_POINTS` 601–630, `GRAMMAR_ITEMS` `<pointId>01`–`<pointId>05`.
- Veri sözleşmesi 5. sınıftakiyle **birebir aynı**: `explanationTr` (1–2 cümle), `formTable {head, rows}` (≥2 sütun, satır uzunluğu `head` ile eşit), `usageTr` 2–4 madde, `examples` tam 6, `pitfallTr` dolu. Yeni alan yok.
- Kod değişmez: `app.js`, `app.css`, `grammar.js` bu planda düzenlenmez (yalnız test ve veri).
- Zorluk hedefi: ortalama 8–14 kelime, her derste en az bir bağlaçlı cümle, cümle başına ortalama ≥ 1,2 edat. **Testi kırmaz, rapor gösterir.**
- Anlatım işlevsel: `explanationTr` "ne zaman hangisi seçilir"i söyler, yalnız "nasıl kurulur"u değil.
- Ünite 5-8 örnekleri yakın çevreden çıkıp kültür, doğa ve çevre sorunlarına taşınır (ünite 1-4 teması MEB'de okul, sınıf, kişisel ve aile yaşamı).
- Serbest kelime havuzu: o ünitenin `targetVocab`'ı + 6. sınıfın tüm üniteleri + 5. sınıfın tamamı + işlev sözcükleri. Cümle başına en çok bir havuz dışı kelime; rapor uyarır, test kırılmaz.
- A2 sınırı: perfect tense, edilgen çatı, sıfat cümleciği kullanılmaz.
- ELS kitabının metni kopyalanmaz; kural doğrulanır, anlatım 6. sınıf Türkçesiyle yazılır.
- İçerikte ham `<` `>` yok (`explanationTr` ve `examples` escape'siz basılıyor).
- Testler: `node tests/e2e_test_runner.js`, `node --test tests/grammar_unit_test.js`. Paket: `python3 build.py --bundle`, kontrol: `python3 build.py --check`.
- Commit mesajları Türkçe, sonunda `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`.

## Review Focus

Spec'in ima ettiği ama kendiliğinden sınanmayan durumlar; her biri sahibi olan göreve test olarak eklendi:

1. İki sınıf varken sınıf seçici basılmalı ve tıklanınca liste o sınıfın ünitelerine geçmeli (bugüne dek hiç çizilmedi) → Görev 3.
2. `STATE.selectedGrade === 6` iken gramer ekranı 6. sınıfla açılmalı; 5 iken 5 ile → Görev 3.
3. 6. sınıf bir yapıyı pekiştirmek 5. sınıf ilerlemesini bozmamalı (ikisi aynı `mk_grammar_progress` deposunu paylaşıyor) → Görev 3.
4. Bir 6. sınıf yapısının alıştırma oturumu yalnız o yapının sorularını çekmeli (5. sınıf soruları karışmamalı) → Görev 3.
5. id çakışması: 601–630 ve 60101–63005 mevcut 5. sınıf id'leriyle çakışmamalı, hepsi tekil olmalı → Görev 7.

---

### Task 1: Seviye raporu

Zorluk basamağını ölçen araç. İçerik yazılmadan önce gelir, çünkü yazarken bu betiğe bakılacak.

**Files:**
- Modify: `scripts/grammar_vocab_report.js`

**Interfaces:**
- Produces: `node scripts/grammar_vocab_report.js [--grade N] [unitNum ...]` → önce sınıf özeti (`5. sınıf: 31 ders · ort. X kelime · bağlaçlı %Y · cümle başına Z edat`), sonra bağlaçsız derslerin listesi, sonra havuz dışı kelime satırları.
- Produces: `FUNCTION_WORDS` düzensiz geçmiş biçimleri ve `going to` ile genişler.

- [ ] **Step 1: Ölçüm kuralını yaz**

Sayılan metin: `examples[].en` ve `usageTr[].example`. Sayılmayan: `formTable` hücreleri ve alıştırma soruları. Bağlaç listesi: `and, but, because, so, when, while, if, before, after, although`. Edat sayımında mastar `to` (hemen ardından yalın fiil gelen `to`) sayılmaz. Sayılar sınıf başına ortalama; ayrıca ders başına döküm basılır.

- [ ] **Step 2: `FUNCTION_WORDS`'e düzensiz geçmiş biçimlerini ekle**

`was were went saw took made had got came said did ate drank wrote read ran found gave knew left met put sat told thought brought bought began` ve `going`.

- [ ] **Step 3: Betiğin kendi kendini sınamasını genişlet**

Mevcut `selfTest()` içine: `I brush my teeth every morning, but today I am brushing them after breakfast.` cümlesi için ölçülen uzunluk 14, bağlaç var (`but`), edat sayısı 1 (`after`; `to` yok). `She is from Türkiye.` için uzunluk 4, bağlaç yok, edat 1 (`from`). Yanlışsa `throw`.

- [ ] **Step 4: Betiği çalıştır, 5. sınıf taban çizgisini gör**

Run: `node scripts/grammar_vocab_report.js --grade 5`
Expected: `selfTest` geçer; 31 ders için özet satırı basılır. Bu sayılar taban çizgisidir — plana not düşülmez, Görev 3'te karşılaştırma için kullanılır.

- [ ] **Step 5: Commit**

```bash
git add scripts/grammar_vocab_report.js
git commit -m "feat: kelime raporu seviye ölçülerini de basıyor"
```

---

### Task 2: ELS eşleme tablosu (6. sınıf)

**Files:**
- Create: `docs/superpowers/plans/2026-12-08-els-point-map-grade6.md`

**Interfaces:**
- Consumes: `belgeler/els_section_index.json` — 5. sınıf turunda üretildi, 214 bölüm, hazır.
- Produces: 30 satırlık tablo: `pointId | titleTr | ELS bölüm kodları | PDF sayfaları`.

- [ ] **Step 1: 30 yapıyı id'leriyle listele**

U1: 601 geniş zaman · 602 sıklık zarfları · 603 nesne zamirleri.
U2: 604 şimdiki zaman · 605 şimdiki/geniş ayrımı · 606 soru ekleri (şimdiki ve geniş) · 607 iyelik sıfatları · 608 zarf sırası · 609 how often.
U3: 610 have/has got · 611 whose · 612 karşılaştırma ve en üstünlük.
U4: 613 gelecek için şimdiki zaman · 614 gelecek için geniş zaman · 615 when/while · 616 which · 617 dönüşlü zamirler.
U5: 618 geçmiş zaman (was/were) · 619 why ve when soruları · 620 gerund ve mastar · 621 geçmiş zaman soru ekleri (to be) · 622 edatlar.
U6: 623 geçmiş zamanın kullanımı · 624 soru ekleri (düzenli fiiller).
U7: 625 geçmiş zaman (düzenli ve düzensiz) · 626 soru ekleri (düzensiz fiiller) · 627 must ve have to.
U8: 628 be going to · 629 will (tahmin) · 630 gelecek zaman soru ekleri.

- [ ] **Step 2: Her yapıyı ELS bölümüne bağla**

Dizinden eşle. Bilinen çıpalar: geçmiş zaman 1-9/1-10, gerund ve mastar 6-1…6-13, edatlar 11-1…11-4, must ve have to 2-6/2-7, will ve going to 1-26/1-27, soru ekleri 5-23, dönüşlü zamirler 9-18, karşılaştırma 7-15/7-17, sıklık zarfları 1-5/7-8, zarf sırası 7-8, have got 1-8. `whose`, `which`, `how often` için **"kaynak yok"** yazılır (8-5 ve 8-17 sıfat cümleciği konusudur, A2 üstü).

- [ ] **Step 3: Üç satırı noktadan doğrula**

`618`, `620`, `627` için `pdftotext -f <sayfa> -l <sayfa> -layout belgeler/els_english_grammer.pdf -` ile başlığın o bölüm olduğunu gör.

- [ ] **Step 4: Commit**

```bash
git add -f docs/superpowers/plans/2026-12-08-els-point-map-grade6.md
git commit -m "docs: 6. sınıf konu-ELS bölüm eşlemesi"
```

---

### Task 3: Ünite 1–2 (601–609) ve çoklu sınıf davranışı

Dokuz yapı, 45 soru ve 6. sınıfın modüle ilk girişi. Sınıf seçici bu görevle görünür hâle geliyor, Review Focus'un dört maddesi burada sınanıyor.

**Files:**
- Modify: `grammar-data.js` (601–609 ve 60101–60905)
- Test: `tests/grammar_unit_test.js`, `tests/e2e_test_runner.js`

**Interfaces:**
- Consumes: Görev 1'in raporu, Görev 2'nin eşleme tablosu.
- Produces: `GRAMMAR_POINTS`'te ilk 6. sınıf kayıtları → sonraki görevler aynı kalıbı sürdürür.

- [ ] **Step 1: Çoklu sınıf e2e testlerini yaz (4 test)**

`tests/e2e_test_runner.js`, Gramer bölümünün sonuna. Hepsi HTML dizgisi üzerinde:

```js
registerTest(2, 'Gramer', 'test_grammar_grade_switcher_visible_with_two_grades', () => {
  // iki sınıf varken gv-grade-switcher basılmalı, iki gv-grade-btn olmalı, biri active
});
registerTest(2, 'Gramer', 'test_grammar_switch_grade_changes_unit_list', () => {
  // switchGrammarGrade(6) sonrası liste 6. sınıf ünite başlıklarını göstermeli,
  // 5. sınıf yapı kartları kaybolmalı
});
registerTest(2, 'Gramer', 'test_grammar_opens_selected_grade', () => {
  // STATE.selectedGrade = 6 iken gramer ekranı 6. sınıfla açılmalı (grammarCurrentGrade)
});
registerTest(3, 'Gramer', 'test_grammar_grade6_progress_does_not_touch_grade5', () => {
  // 601 pekiştirildiğinde 501'in ilerlemesi değişmemeli; iki sınıf aynı depoyu paylaşıyor
});
```

- [ ] **Step 2: Testleri koştur, kırmızı olduklarını gör**

Run: `node tests/e2e_test_runner.js --filter=grade_switcher` ve `--filter=grade6`
Expected: FAIL — 6. sınıf verisi yok, tek sınıf var.

- [ ] **Step 3: ELS bölümlerini oku**

Eşleme tablosundaki sayfalar: geniş zaman, sıklık zarfları, zarf sırası, şimdiki zaman, iki zamanın ayrımı, soru ekleri, iyelik sıfatları.

- [ ] **Step 4: 601–609 kayıtlarını yaz**

Her kayıt veri sözleşmesine uyar. Örnekler ünite 1 (okul rolleri, sorumluluklar, milli günler) ve ünite 2 (günlük rutinler, sınıf etkinlikleri, 100–500 sayıları, sıra sayıları) havuzundan; 5. sınıf kelimeleri serbest. Zorluk hedefi uygulanır: her derste en az bir bağlaçlı cümle.

- [ ] **Step 5: 45 soruyu yaz (60101–60905)**

Yapı başına 5 soru, 5. sınıftaki dağılım: 3 boşluk doldurma, 1 "Türkçesi hangisidir", 1 kavram sorusu. Her soruda tek doğru şık, en az 3 şık, şıklar tekrarsız.

- [ ] **Step 6: Seviye raporunu koştur**

Run: `node scripts/grammar_vocab_report.js --grade 6`
Expected: ortalama 8–12 kelime, bağlaçsız ders listesi boş, cümle başına ≥ 1,2 edat. Tutmuyorsa cümleler düzeltilir.

- [ ] **Step 7: Veri sözleşmesi testini 601–609'a genişlet**

`tests/grammar_unit_test.js`: `RICH_POINT_IDS` yanına 6. sınıf listesi; her yapının 5 sorusu, tek doğru şık, tekrarsız şıklar.

- [ ] **Step 8: Tüm testleri koştur**

Run: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`
Expected: hepsi PASS; 5. sınıf testleri bozulmaz.

- [ ] **Step 9: Tarayıcıda sınıf seçiciye bak**

Sunucuyu başlat, gramer ekranını 375 ve 1280px'te, açık ve koyu temada aç. Seçicinin iki düğmesi, aktif durumu ve 44px dokunma hedefi doğrulanır.

- [ ] **Step 10: Commit**

```bash
git add grammar-data.js tests/e2e_test_runner.js tests/grammar_unit_test.js
git commit -m "feat: 6. sınıf ünite 1-2 gramer içeriği ve sınıf seçici"
```

- [ ] **Step 11: DUR — öğretmene göster**

Dokuz dersi tarayıcıda göster. Ton, uzunluk ve 5. sınıftan farkın yeterliliği burada onaylanır. Onay gelmeden Görev 4'e geçilmez.

---

### Task 4: Ünite 3–4 (610–617, 8 yapı)

**Files:**
- Modify: `grammar-data.js` (610–617 ve soruları)

- [ ] **Step 1: ELS bölümlerini oku** (have got 1-8, karşılaştırma 7-15/7-17, dönüşlü zamirler 9-18, when/while 10-4; `whose`, `which` kaynaksız)
- [ ] **Step 2: Sekiz kaydı yaz** — ünite 3 (karakter, görünüş) ve ünite 4 (meslekler, ev tipleri) havuzundan
- [ ] **Step 3: `node scripts/grammar_vocab_report.js --grade 6`** — hedef aralık tutmalı
- [ ] **Step 4: 40 soruyu yaz (61001–61705)**
- [ ] **Step 5: Veri testini 610–617'ye genişlet**
- [ ] **Step 6: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`** — Expected: PASS
- [ ] **Step 7: Commit** — `feat: 6. sınıf ünite 3-4 gramer içeriği`

---

### Task 5: Ünite 5 (618–622, 5 yapı)

Geçmiş zamanın ilk girişi ve en uzun tablo (edatlar).

**Files:**
- Modify: `grammar-data.js` (618–622 ve soruları)

- [ ] **Step 1: ELS bölümlerini oku** (1-9/1-10 geçmiş zaman, 6-1…6-13 gerund ve mastar, 11-1…11-4 edatlar, 5-23 soru ekleri)
- [ ] **Step 2: Beş kaydı yaz** — ünite 5 (mahalle, festival) havuzundan. `622` edatlar: yer, zaman ve kalıp edatları üç ayrı `usageTr` maddesi; tablo yer/zaman/kalıp olarak üç satır, hepsini listelemek yerine örneklemek
- [ ] **Step 3: `node scripts/grammar_vocab_report.js --grade 6`** — edatlar dersi ortalamayı yukarı çeker; ders başına dökümde aykırılık kabul edilir
- [ ] **Step 4: 25 soruyu yaz (61801–62205)**
- [ ] **Step 5: Veri testini 618–622'ye genişlet**
- [ ] **Step 6: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`** — Expected: PASS
- [ ] **Step 7: Commit** — `feat: 6. sınıf ünite 5 gramer içeriği`

---

### Task 6: Ünite 6–7 (623–627, 5 yapı)

**Files:**
- Modify: `grammar-data.js` (623–627 ve soruları)

- [ ] **Step 1: ELS bölümlerini oku** (1-10 geçmiş zamanın kullanımı, 5-23 soru ekleri, 2-6/2-7 must ve have to)
- [ ] **Step 2: Beş kaydı yaz** — `623` kullanım ve zaman ifadeleri (yesterday, last night, two days ago, in 2019), `625` düzenli ve düzensiz fiil biçimleri, `624`/`626` iki fiil türünde soru ekleri, `627` must ile have to farkı. Ünite 6 (kültür, ülkeler) ve ünite 7 (çevre sorunları) havuzundan
- [ ] **Step 3: `node scripts/grammar_vocab_report.js --grade 6`**
- [ ] **Step 4: 25 soruyu yaz (62301–62705)**
- [ ] **Step 5: Veri testini 623–627'ye genişlet**
- [ ] **Step 6: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js`** — Expected: PASS
- [ ] **Step 7: Commit** — `feat: 6. sınıf ünite 6-7 gramer içeriği`

---

### Task 7: Ünite 8, sıkı veri testi ve paket

**Files:**
- Modify: `grammar-data.js` (628–630 ve soruları)
- Modify: `tests/grammar_unit_test.js`
- Modify: `Learnish_Tek_Dosya_Web_App.html`, `index.html`, `service-worker.js` (build çıktısı)

- [ ] **Step 1: 628–630 kayıtlarını ve 15 soruyu yaz** — ünite 8 (gezegenler, gelecek) havuzundan
- [ ] **Step 2: Sıkı veri testini yaz**

`tests/grammar_unit_test.js`: 6. sınıfta tam 30 yapı; 601–630'un hepsi veri sözleşmesine uyar; her yapının 5 sorusu var; `GRAMMAR_POINTS` ve `GRAMMAR_ITEMS` id'leri **sınıflar arası** tekil (Review Focus 5); her item geçerli bir `grammarPointId`'ye bağlı.

- [ ] **Step 3: Testi koştur, eksik kaydı tamamla**

Run: `node --test tests/grammar_unit_test.js`
Expected: PASS (kırmızıysa test hangi id'nin eksik olduğunu söyler).

- [ ] **Step 4: Tüm takımı koştur**

Run: `node tests/e2e_test_runner.js && node --test tests/grammar_unit_test.js && node --test tests/mentor_unit_test.js`
Expected: hepsi PASS.

- [ ] **Step 5: Seviye raporunun son hâli**

Run: `node scripts/grammar_vocab_report.js`
Expected: 5. ve 6. sınıf özetleri yan yana; 6. sınıf ortalaması 5. sınıfınkinin üstünde ve hedef aralıkta.

- [ ] **Step 6: Paketle ve senkronu doğrula**

Run: `python3 build.py --bundle && python3 build.py --check`
Expected: `--check` exit 0.

- [ ] **Step 7: Gözle son kontrol**

375 / 800 / 1280px, açık ve koyu temada: sınıf seçici, her üniteden bir 6. sınıf dersi, bir alıştırma oturumu.

- [ ] **Step 8: Commit**

```bash
git add grammar-data.js tests/grammar_unit_test.js Learnish_Tek_Dosya_Web_App.html index.html service-worker.js
git commit -m "feat: 6. sınıf ünite 8 ve 30 kayıt için sıkı veri testi"
```

- [ ] **Step 9: Öğretmenin toplu okuması**

30 dersin tamamı gözden geçirilir. Testler alan doluluğunu, rapor ölçüleri doğruladı; pedagojik isabet bu okumada.
