# Gramer Bölümü Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Learnish'e, 8. bir nav sekmesi açmadan, Maarif ve YDS/YÖKDİL için ayrı davranan bir Gramer bölümü eklemek; bu planda Maarif 5. sınıfın tüm gramer yapıları (31 kayıt) gerçek içerikle doldurulur, YDS motoru hazır ama içeriksiz kalır.

**Architecture:** Mentor 2.0'ın kurduğu desenin aynısı: DOM'suz bir mantık dosyası (`grammar.js`, UMD, `mentor.js` ile aynı fabrika kalıbı), ayrı bir statik veri dosyası (`grammar-data.js`, `words-data.js`/`curriculum-data.js` ile aynı global+`module.exports` kalıbı), app.js'te ince bir görünüm katmanı ve `Buddy.brain()` ile aynı gecikmeli-kurulum deseniyle bağlanan bir `grammarEngine()`. Ekran Ana Sayfa'nın hızlı erişim ızgarasından açılır, nav çubuğuna dokunmaz.

**Tech Stack:** Bağımlılıksız tarayıcı JS (ES2017). Birim testleri Node 22 `node:test` (mentor.js'in testiyle aynı stil). Entegrasyon testleri mevcut `tests/e2e_test_runner.js`'e eklenir. Paketleme `build.py` ile.

**Spec:** `docs/superpowers/specs/2026-12-05-grammar-section-design.md` (özellikle §9/§11'deki kararlar bağlayıcı).

## Global Constraints

- Ağ isteği yok; `file://` ve tek dosya sürümü çalışmaya devam eder.
- Gramer pratik sonuçları `mk_mistakes`/`mk_srs`'e **asla** yazılmaz; kendi `mk_grammar_progress` anahtarında tutulur (id çakışması riskine karşı, spec §5).
- Gramer ekranının sınıf seçici **asla** `switchGrade()`'i çağırmaz, `STATE.selectedGrade`/`STATE.activeModule`/`STATE.currentDay`'i değiştirmez (spec §11.1).
- Ustalık kuralı: `consecutiveCorrect` doğru cevapta artar, yanlışta sıfırlanır, oturumlar arası (hatta ayrı `createEngine` çağırımları arası) kalıcıdır. `consecutiveCorrect >= 3` olunca `mastered = true`; bir kez `true` olduktan sonra sonraki yanlış cevaplarla **geri dönmez** (spec §11.2 + bu planın açıkladığı tek-yönlü kural).
- Nav çubuğuna yeni sekme eklenmez; ekrana yalnızca Ana Sayfa'nın hızlı erişim ızgarasından (`window.APP.switchView('grammar')`) girilir; `#view-grammar`'ın karşılığı olan bir `.nav-btn` yoktur (spec §9).
- `oxford` ve `all` modülleri, Gramer ekranında YDS'nin "içerik hazırlanıyor" boş durumunu paylaşır (spec §11.3).
- Bu plan **yalnızca** Maarif 5. sınıf için gerçek içerik yazar (31 kayıt). 6./9./10. sınıf ve YDS/YÖKDİL motoru/boru hattı hazır ama içeriksiz kalır (spec §3).
- `mk_grammar_progress`, `exportProgress`/`handleImportFile`/`resetProgress`'e `mk_mentor_log`/`mk_mentor_flags` ile aynı desende eklenir (`app.js:1832-1833`, `:1881`, `:1911`).
- `grammar.js`: DOM'suz, UMD (`window.GRAMMAR` / `module.exports`), `mentor.js`'in fabrika kalıbının (dosya başı) aynısı.
- `grammar-data.js`: düz veri dosyası, `words-data.js`/`curriculum-data.js`'in `window` + `globalThis` + `module.exports` kuyruk kalıbının aynısı.
- `build.py`/`service-worker.js`/`index.html`, `grammar-data.js` ve `grammar.js`'i tek-dosya pakete ve PWA önbellek listesine eklemeli; `python3 build.py --check` exit 0 dönmeli.
- Mevcut e2e testleri (şimdiki haliyle hepsi) geçmeye devam eder.

## Review Focus

1. **Bir alıştırma sorusunun şıklarında normalize edilince aynı metni taşıyan iki seçenek** olması — öğrenci her şıkkın farklı olmasını bekler. Test: Task 4/5 içerik testlerinde her soru için şık metinleri küçük harfe çevrilip tekilleştirilir, sayı değişmemeli.
2. **Gramer ekranı açıkken arka planda yarım kalmış bir quiz/flashcard oturumu** (`STATE.quizState.active === true`) olması — Gramer'in o oturuma dokunmaması, bozmaması beklenir. Test: Task 6.
3. **Ustalaşmış bir yapıya tekrar girip yanlış cevap vermek** — "pekişti" rozeti kaybolmamalı (tek yönlü başarı). Test: Task 2 ve Task 6.
4. **Gramer listesi açıkken aktif modülün değişmesi** (ör. maarif'ten yds'ye) — ekran eski maarif içeriğini göstermeyi sürdürmemeli, yds/boş duruma geçmeli. Test: Task 6.
5. **`mk_grammar_progress` içinde artık `GRAMMAR_POINTS`'te olmayan bir id** (içerik değişince eskiyen kayıt) — `getProgress`/`listUnits` çökmemeli. Test: Task 1/2.

---

## Dosya yapısı

| Dosya | Sorumluluk |
|---|---|
| `grammar.js` (yeni) | DOM'suz motor: nokta listeleme/gruplama, pratik oturumu kurma, ustalık/ilerleme kaydı |
| `grammar-data.js` (yeni) | Statik veri: `GRAMMAR_POINTS` (5. sınıf, 31 kayıt), `GRAMMAR_ITEMS` (her nokta için 3–5 alıştırma sorusu) |
| `tests/grammar_unit_test.js` (yeni) | `grammar.js` birim testleri (`tests/mentor_unit_test.js` ile aynı stil) |
| `app.js` | Ana sayfa kutucuğu, `#view-grammar` render zinciri, `grammarEngine()` bağlama, dışa/içe aktarma ve sıfırlama anahtarları |
| `app.css` | Yeni `.gv-*` sınıfları (liste, ders kartı, pratik kartı) |
| `index.html` | `grammar-data.js`/`grammar.js` `<script>` etiketleri, `#view-grammar` bölümü |
| `build.py` | Paketleme regex'i, senkron kontrolleri, sürüm etiketleri + yeni `extract_grammar_candidates()` |
| `service-worker.js` | `ASSETS_TO_CACHE`'e iki yeni dosya |
| `tests/e2e_test_runner.js` | Sandbox'ta `grammar-data.js`+`grammar.js`'i `app.js`'ten önce çalıştırmak; yeni `'Gramer'` test kategorisi |

Paylaşılan tipler:

```
GrammarPoint = { id, module:'maarif'|'yds', grade?, unitNum?, unitTitleTr?, titleEn, titleTr, explanationTr, examples:[{en,tr}] }
GrammarItem  = { id, grammarPointId, prompt, options:[{text, correct:boolean}], explanationTr }
Progress     = { attempts, correct, consecutiveCorrect, mastered:boolean, lastSeen:'YYYY-MM-DD'|null }
```

`deps` (`GRAMMAR.createEngine` girdisi):
```
{ points: GrammarPoint[], items: GrammarItem[], store:{get(k):string|null, set(k,v):void}, today:()=>'YYYY-MM-DD', rand?:()=>number }
```

---

### Task 1: grammar.js iskeleti — listeleme, gruplama, uç durumlar

**Files:**
- Create: `grammar.js`, `tests/grammar_unit_test.js`

**Interfaces:**
- Produces:
  - `GRAMMAR.createEngine(deps) → Engine`
  - `engine.availableGrades() → number[]` (yalnızca `module:'maarif'` noktalarından türetilen, tekil ve artan sıralı sınıf listesi — hiçbir sınıf sabit kodlanmaz)
  - `engine.hasContent(module) → boolean` (`points.some(p => p.module === module)`)
  - `engine.listUnits(grade) → { unitNum, unitTitleTr, points: GrammarPoint[] }[]` (yalnızca `module==='maarif' && grade===grade` olan noktalar, ilk görülme sırasına göre ünite gruplu)
  - `engine.getPoint(id) → GrammarPoint | null`

- [ ] **Step 1: Başarısız testleri yaz**

```js
const { createEngine } = require('../grammar.js');
const P = (over) => Object.assign({ id: 1, module: 'maarif', grade: 5, unitNum: 1, unitTitleTr: 'Okul Yaşamı', titleEn: 'X', titleTr: 'X', explanationTr: 'açıklama', examples: [{en:'a',tr:'b'}] }, over);
const mkStore = () => { const m = new Map(); return { get: k => m.has(k) ? m.get(k) : null, set: (k,v) => m.set(k,v) }; };

test('availableGrades veriden türer, sabit değil', () => {
  const e = createEngine({ points: [P({grade:5}), P({id:2,grade:9})], items: [], store: mkStore(), today: () => '2026-12-05' });
  assert.deepEqual(e.availableGrades(), [5, 9]);
});
test('hasContent', () => {
  const e = createEngine({ points: [P({module:'yds'})], items: [], store: mkStore(), today: () => '2026-12-05' });
  assert.equal(e.hasContent('yds'), true); assert.equal(e.hasContent('oxford'), false);
});
test('listUnits gruplar ve filtreler', () => {
  const pts = [P({id:1,unitNum:1}), P({id:2,unitNum:1}), P({id:3,unitNum:2,unitTitleTr:'Sınıf Yaşamı'}), P({id:4,grade:9,unitNum:1})];
  const e = createEngine({ points: pts, items: [], store: mkStore(), today: () => '2026-12-05' });
  const units = e.listUnits(5);
  assert.deepEqual(units.map(u => u.unitNum), [1, 2]);
  assert.equal(units[0].points.length, 2); assert.equal(units[1].unitTitleTr, 'Sınıf Yaşamı');
});
test('getPoint bulur / bulamaz', () => {
  const e = createEngine({ points: [P({id:7})], items: [], store: mkStore(), today: () => '2026-12-05' });
  assert.equal(e.getPoint(7).id, 7); assert.equal(e.getPoint(999), null);
});
```

- [ ] **Step 2: Çalıştır, başarısız olduğunu gör**

Run: `node --test tests/grammar_unit_test.js`
Expected: FAIL (`Cannot find module '../grammar.js'`)

- [ ] **Step 3: `grammar.js`'i yaz** — `mentor.js`'in dosya başındaki UMD sarmalayıcısının (`(function (root, factory) {...})(this, function () {...})`) aynısı. Yukarıdaki dört fonksiyonu uygula.

- [ ] **Step 4: Çalıştır, geçtiğini gör**

Run: `node --test tests/grammar_unit_test.js`
Expected: PASS

- [ ] **Step 5: Commit** — `feat(gramer): grammar.js iskeleti — listeleme, gruplama, uç durumlar`

---

### Task 2: Pratik oturumu ve ustalık/ilerleme kaydı

**Files:** Modify `grammar.js`, `tests/grammar_unit_test.js`

**Interfaces:**
- Consumes: Task 1'deki `createEngine`, `getPoint`.
- Produces:
  - `engine.buildPracticeSession(pointId) → GrammarItem[]` (o noktanın tüm item bankası, `deps.rand` varsa onunla karıştırılır, yoksa `Math.random`)
  - `engine.recordAnswer(pointId, correct:boolean) → { consecutiveCorrect, mastered, justMastered }`
  - `engine.getProgress(pointId) → Progress`
- Depolama: `mk_grammar_progress` → `{ [pointId]: Progress }`, her `recordAnswer`'da `deps.store.set` ile yazılır.

- [ ] **Step 1: Başarısız testleri yaz**

```js
test('consecutiveCorrect artar/sıfırlanır, 3te pekişir', () => {
  const store = mkStore(); const e = createEngine({ points: [P()], items: [], store, today: () => '2026-12-05' });
  let r = e.recordAnswer(1, true); assert.deepEqual([r.consecutiveCorrect, r.mastered, r.justMastered], [1, false, false]);
  r = e.recordAnswer(1, false); assert.deepEqual([r.consecutiveCorrect, r.mastered], [0, false]);
  e.recordAnswer(1, true); e.recordAnswer(1, true);
  r = e.recordAnswer(1, true); assert.deepEqual([r.consecutiveCorrect, r.mastered, r.justMastered], [3, true, true]);
  r = e.recordAnswer(1, true); assert.deepEqual([r.mastered, r.justMastered], [true, false]); // tekrar true dönmez
});
test('pekişme tek yönlü: sonraki yanlış rozeti geri almaz', () => {
  const store = mkStore(); const e = createEngine({ points: [P()], items: [], store, today: () => '2026-12-05' });
  [true, true, true].forEach(c => e.recordAnswer(1, c));
  const r = e.recordAnswer(1, false);
  assert.equal(r.mastered, true); assert.equal(e.getProgress(1).mastered, true);
});
test('ilerleme oturumlar arası (ayrı createEngine) sürer', () => {
  const store = mkStore();
  createEngine({ points: [P()], items: [], store, today: () => '2026-12-05' }).recordAnswer(1, true);
  createEngine({ points: [P()], items: [], store, today: () => '2026-12-06' }).recordAnswer(1, true);
  const r = createEngine({ points: [P()], items: [], store, today: () => '2026-12-07' }).recordAnswer(1, true);
  assert.deepEqual([r.consecutiveCorrect, r.mastered, r.justMastered], [3, true, true]);
});
test('getProgress dokunulmamış için sıfır değer döner', () => {
  const e = createEngine({ points: [P()], items: [], store: mkStore(), today: () => '2026-12-05' });
  assert.deepEqual(e.getProgress(1), { attempts: 0, correct: 0, consecutiveCorrect: 0, mastered: false, lastSeen: null });
});
test('bozuk depo çökmez, sıfırdan başlar', () => {
  const store = { get: () => '{bozuk', set: () => {} };
  const e = createEngine({ points: [P()], items: [], store, today: () => '2026-12-05' });
  assert.equal(e.getProgress(1).attempts, 0);
  const r = e.recordAnswer(1, true); assert.equal(r.consecutiveCorrect, 1);
});
test('artık var olmayan id için getProgress/listUnits çökmez', () => {
  const store = mkStore(); store.set('mk_grammar_progress', JSON.stringify({ '999': { attempts: 2, correct: 2, consecutiveCorrect: 2, mastered: false, lastSeen: '2026-01-01' } }));
  const e = createEngine({ points: [P({id:1})], items: [], store, today: () => '2026-12-05' });
  assert.equal(e.getProgress(999).attempts, 2); assert.equal(e.listUnits(5).length, 1);
});
test('buildPracticeSession item bankasını döner, deterministik karıştırma', () => {
  const items = [1,2,3,4].map(i => ({ id: i, grammarPointId: 1, prompt: 'p'+i, options: [{text:'a',correct:true},{text:'b',correct:false},{text:'c',correct:false}], explanationTr: 'e' }));
  const e = createEngine({ points: [P()], items, store: mkStore(), today: () => '2026-12-05', rand: () => 0.999 });
  const session = e.buildPracticeSession(1);
  assert.equal(session.length, 4); assert.deepEqual(session.map(i=>i.id).sort(), [1,2,3,4]);
});
```

- [ ] **Step 2: Çalıştır, başarısız olduğunu gör.**

- [ ] **Step 3: Uygula.** `mastered` bir kez `true` olduktan sonra hiçbir yoldan `false`'a dönmez (yanlış cevap yalnızca `consecutiveCorrect`'i sıfırlar). `attempts`/`correct` her cevapta artar, `lastSeen = deps.today()`.

- [ ] **Step 4: Çalıştır, geçtiğini gör.**

- [ ] **Step 5: Commit** — `feat(gramer): pratik oturumu, tek yönlü ustalık ve kalıcı ilerleme`

---

### Task 3: Paketleme hattı — boş grammar-data.js, build.py/service-worker/index.html, MEB aday çıkarımı

**Files:**
- Create: `grammar-data.js` (boş diziler), `belgeler/grammar_candidates_meb.json` (üretilir, elle oluşturulmaz)
- Modify: `index.html`, `build.py`, `service-worker.js`, `tests/e2e_test_runner.js`

**Interfaces:**
- Produces: `window.GRAMMAR_POINTS = []`, `window.GRAMMAR_ITEMS = []` (bu task'ta boş; içerik Task 4/5'te eklenir) — `words-data.js`'in kuyruk kalıbıyla (`window`+`globalThis`+`module.exports`) aynı.
- `build.py`: `extract_grammar_candidates()` — `CURRICULUM_DATA`'nın 5/6/9/10. sınıf ünitelerinin `functions` alanını `-Use of ` ile böler, her parçayı `{grade, unitNum, unitTitleTr, titleEn, purposeEn}` olarak `belgeler/grammar_candidates_meb.json`'a yazar. Ayraç eksik son nokta toleranslı (sondaki `.` opsiyonel).

- [ ] **Step 1: index.html'e ekle** — `<script src="words-data.js?...">` ile `<script src="mentor.js?...">` arasına `grammar-data.js` ve `mentor.js`'ten sonra `grammar.js` script etiketleri; `view-notebooks` bölümünden sonra `<section id="view-grammar" class="view-section" aria-label="Gramer"><!-- Rendered by app.js --></section>`.

- [ ] **Step 2: `grammar-data.js`'i yaz** — baştaki yorum hariç yalnızca:
```js
const GRAMMAR_POINTS = [];
const GRAMMAR_ITEMS = [];
```
ve `words-data.js`'in kuyruk bloğunun `WORDS_DATA`→`GRAMMAR_POINTS`/`GRAMMAR_ITEMS` olarak uyarlanmış hali.

- [ ] **Step 3: `build.py`'yi güncelle**
  - `bundle_single_file`: `script_pattern`'a `words-data.js` ile `mentor.js` arasına `grammar-data.js`, `mentor.js` ile `app.js` arasına `grammar.js` eklenir; ikame şablonu 6 script'e çıkar; "harici X scripti kaldı" geçersizlik kontrolleri ikisi için de eklenir.
  - `check_bundle_sync`: `sub_checks`'e "grammar-data.js içeriği pakette mevcut" ve "grammar.js içeriği pakette mevcut" eklenir.
  - `stamp_asset_versions`: `assets` listesine `'grammar-data.js'`, `'grammar.js'` eklenir.
  - Yeni fonksiyon `extract_grammar_candidates()` + `argparse`'a `--extract-grammar-candidates` bayrağı (mevcut `--append-extra-yds` bayrağının deseniyle aynı).

- [ ] **Step 4: `service-worker.js`'e ekle** — `ASSETS_TO_CACHE`'e `'./grammar-data.js'`, `'./grammar.js'`.

- [ ] **Step 5: `tests/e2e_test_runner.js`'e ekle** — `rawGrammarDataCode`/`rawGrammarCode` okuma (`mentor.js` okuma satırının yanına), `createFreshAppEnvironment` içinde `app.js`'ten önce ikisini de `vm.runInNewContext` ile çalıştırıp `windowMock.GRAMMAR_POINTS`/`GRAMMAR_ITEMS`/`GRAMMAR` atamaları (mevcut `rawMentorCode`/`windowMock.MENTOR` satırlarının hemen yanına).

- [ ] **Step 6: Doğrula**

Run: `python3 build.py --extract-grammar-candidates && python3 -c "import json; d=json.load(open('belgeler/grammar_candidates_meb.json')); print(len(d)); print(sum(1 for x in d if x['grade']==5))"`
Expected: 5/6/9/10 toplamı 88, grade 5 alt toplamı 31.

Run: `python3 build.py --bundle && python3 build.py --check && node tests/e2e_test_runner.js --strict`
Expected: "%100 senkronize", exit 0; mevcut testlerin hepsi PASS (GRAMMAR_POINTS boş olduğu için app.js henüz hiçbir yerde ona dokunmuyor).

- [ ] **Step 7: Commit** — `feat(gramer): paketleme hattı, boş veri dosyası ve MEB aday çıkarımı`

---

### Task 4: 5. sınıf içeriği — Ünite 1–3 (16 gramer yapısı)

**Files:** Modify `grammar-data.js`, `tests/grammar_unit_test.js`

**Interfaces:** Consumes: Task 1/2'nin `GrammarPoint`/`GrammarItem` tipleri. Üretilen noktalar `module.exports`'tan test dosyasında okunur: `const { GRAMMAR_POINTS, GRAMMAR_ITEMS } = require('../grammar-data.js');`

Aşağıdaki 16 kayıt, müfredat verisinden (`curriculum-data.js`, 5. sınıf) çıkarılmış **gerçek** İngilizce isim+amaç metinleridir — Türkçe başlık/açıklama/örnek/alıştırma metni builder tarafından yazılır, ama her noktanın `titleEn`/temelindeki yapı bu tablodaki karşılığıyla **eşleşmek zorundadır**:

| unitNum | unitTitleTr | titleEn (kaynak) | amaç (kaynak, bağlam için) |
|---|---|---|---|
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | Simple Present Tense (do you like + ing) | Asking preferences about activities |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | Modals "Mustn't & Can't" (prohibition) | Expressing obligations or rules |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | To Be Present | Expressing a state, a condition, an identity or a location |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | a, an, the | Referring to a specific or non-specific noun |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | Personal Pronouns | Indicating who is involved in the action/possession/relationship |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | Imperatives | Giving commands |
| 1 | Okul Yaşamı, Kulüpler & Ülkeler | Wh- questions (who, what) | Asking about people, things, actions, time, ideas |
| 2 | Sınıf Yaşamı, Dersler & Ders Programı | Simple Present Tense | Describing classroom roles and daily/study routines |
| 2 | Sınıf Yaşamı, Dersler & Ders Programı | There is / There are | Expressing the presence of something or somebody |
| 2 | Sınıf Yaşamı, Dersler & Ders Programı | Object Pronouns | Replacing nouns that receive the action |
| 2 | Sınıf Yaşamı, Dersler & Ders Programı | To Be (zaman) | Telling the time (What time is it?) |
| 2 | Sınıf Yaşamı, Dersler & Ders Programı | Wh- questions (What time..?) | Asking about the time of actions |
| 3 | Kişisel Yaşam, Rutinler & Sağlık | The Simple Present Tense | Describing daily routines or habits |
| 3 | Kişisel Yaşam, Rutinler & Sağlık | Question Tags (Simple Present) | Checking/confirming general truths, actions, habits |
| 3 | Kişisel Yaşam, Rutinler & Sağlık | Adverbs of Frequency (How often) | Expressing the frequency of actions/events |
| 3 | Kişisel Yaşam, Rutinler & Sağlık | Possessive Adjectives | Showing ownership in relation to nouns |

- [ ] **Step 1: Başarısız testleri yaz**

```js
const { GRAMMAR_POINTS, GRAMMAR_ITEMS } = require('../grammar-data.js');
test('5. sınıf Ünite 1-3: 16 kayıt, alanlar dolu', () => {
  const pts = GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [1,2,3].includes(p.unitNum));
  assert.equal(pts.length, 16);
  pts.forEach(p => {
    assert.ok(p.titleTr && p.titleTr.trim(), p.id);
    assert.ok(p.explanationTr && p.explanationTr.trim(), p.id);
    assert.ok(p.examples.length >= 2 && p.examples.length <= 3, p.id);
    p.examples.forEach(ex => { assert.ok(ex.en.trim()); assert.ok(ex.tr.trim()); });
  });
});
test('her Ünite 1-3 noktasının geçerli bir alıştırma bankası var', () => {
  const ids = new Set(GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [1,2,3].includes(p.unitNum)).map(p => p.id));
  ids.forEach(id => {
    const items = GRAMMAR_ITEMS.filter(it => it.grammarPointId === id);
    assert.ok(items.length >= 3 && items.length <= 5, id);
    items.forEach(it => {
      assert.ok(it.prompt.trim());
      assert.ok(it.explanationTr.trim());
      assert.equal(it.options.filter(o => o.correct).length, 1, id + '/' + it.id);
      assert.ok(it.options.length >= 3, id + '/' + it.id);
      const norm = it.options.map(o => o.text.trim().toLowerCase());
      assert.equal(new Set(norm).size, norm.length, id + '/' + it.id + ' tekrarsız şık');
    });
  });
});
```

- [ ] **Step 2: Çalıştır, başarısız olduğunu gör.**

- [ ] **Step 3: İçeriği yaz.** Yukarıdaki tablodaki 16 yapı için Türkçe başlık, 5. sınıf çocuğuna uygun bir-iki cümlelik açıklama, o ünitenin kendi hedef kelimelerinden (`curriculum-data.js`'teki ilgili `targetVocab`) beslenen 2–3 örnek cümle çifti ve 3–5 soruluk alıştırma bankası. `id` alanları `501`–`516` aralığında, artan ve tekil.

- [ ] **Step 4: Çalıştır, geçtiğini gör.**

- [ ] **Step 5: Commit** — `feat(gramer): 5. sınıf Ünite 1-3 içeriği (16 yapı)`

---

### Task 5: 5. sınıf içeriği — Ünite 4–8 (15 gramer yapısı)

**Files:** Modify `grammar-data.js`, `tests/grammar_unit_test.js`

| unitNum | unitTitleTr | titleEn (kaynak) | amaç (kaynak, bağlam için) |
|---|---|---|---|
| 4 | Aile Yaşamı, Rutinler & Hobiler | Present Progressive Tense | Actions happening now, temporary actions, planned future actions |
| 4 | Aile Yaşamı, Rutinler & Hobiler | Present Progressive vs Present Simple | Ongoing/temporary vs habitual/permanent |
| 4 | Aile Yaşamı, Rutinler & Hobiler | Question tags (Present Progressive) | Confirming/checking ongoing actions |
| 5 | Mahalle ve Şehirde Yaşam, Mekanlar | Comparatives of Adjectives (regular/irregular) | Comparing two people/objects/ideas |
| 5 | Mahalle ve Şehirde Yaşam, Mekanlar | Possessive 's | Indicating ownership or relationship |
| 5 | Mahalle ve Şehirde Yaşam, Mekanlar | Present Simple Tense | Habitual actions, general truths, permanent states |
| 5 | Mahalle ve Şehirde Yaşam, Mekanlar | There is / There are | Indicating existence or location |
| 6 | Dünyada Yaşam & Kültür, Restoran | Modal "Can" (permission) | Asking or giving permission |
| 6 | Dünyada Yaşam & Kültür, Restoran | Modal "Have got / Has got" | Expressing possession |
| 6 | Dünyada Yaşam & Kültür, Restoran | Countable and Uncountable Nouns | Expressing the amount/quantity of nouns |
| 7 | Doğada Yaşam & Vahşi Hayvanlar | Modal "Can" (ability) | Expressing ability of animals/people to do something |
| 7 | Doğada Yaşam & Vahşi Hayvanlar | Modal "Must" (external obligation) | Expressing an obligation from external rules |
| 7 | Doğada Yaşam & Vahşi Hayvanlar | Wh- questions (where) | Asking about location |
| 7 | Doğada Yaşam & Vahşi Hayvanlar | Comparative and Superlative Adjectives | Comparing characteristics of animals/things/people |
| 8 | Evrende Yaşam, Gezegenler & Tatil | Be Going to (future plans) | Expressing planned/likely future actions |

- [ ] **Step 1: Başarısız testleri yaz** — Task 4'ün iki test fonksiyonunun aynısı, `[1,2,3]` yerine `[4,5,6,7,8]` ile ve beklenen sayı `16` yerine `15`.
- [ ] **Step 2: Çalıştır, başarısız olduğunu gör.**
- [ ] **Step 3: İçeriği yaz.** `id` aralığı `517`–`531`. Aynı kalite/yapı kuralları (Task 4, Step 3) geçerli.
- [ ] **Step 4: Çalıştır, geçtiğini gör.** Ayrıca tüm dosya için: `GRAMMAR_POINTS.filter(p=>p.grade===5).length === 31` ve `id` alanlarının tekil olduğunu doğrulayan bir bütünlük testi ekle, çalıştır.
- [ ] **Step 5: Commit** — `feat(gramer): 5. sınıf Ünite 4-8 içeriği (15 yapı) — 31/31 tamam`

---

### Task 6: app.js entegrasyonu — Ana Sayfa kutucuğu, liste/ders/pratik ekranları, dışa/içe aktarma

**Files:** Modify `app.js`, `app.css`. Test: `tests/e2e_test_runner.js` (yeni `'Gramer'` kategorisi).

**Interfaces:**
- Consumes: Task 1/2/3'ün `GRAMMAR.createEngine`, Task 4/5'in `GRAMMAR_POINTS`/`GRAMMAR_ITEMS`.
- Produces:
  - `grammarEngine()` — `Buddy.brain()`'in (`app.js:9233`) aynı gecikmeli-kurulum deseni: `GRAMMAR.createEngine({ points: GRAMMAR_POINTS, items: GRAMMAR_ITEMS, store: {get,set} (localStorage, anahtar `'mk_grammar_progress'`), today: getTodayDateString })`.
  - `STATE.grammarView = { grade: null, pointId: null, practiceItems: [], practiceIdx: 0 }` (kalıcı değil, yalnızca oturum içi; `grade` ilk kullanımda `engine.availableGrades()` içinde `STATE.selectedGrade` varsa ondan, yoksa listenin ilk elemanından kurulur).
  - `renderGrammarView()` — üç alt durum: liste (`STATE.activeModule === 'maarif'` ve o sınıfta içerik varsa), boş durum (`yds`/`oxford`/`all`, ya da içeriksiz bir maarif sınıfı), ders+pratik (`STATE.grammarView.pointId` doluyken).
  - `window.APP.switchGrammarGrade(grade)`, `window.APP.openGrammarPoint(id)`, `window.APP.startGrammarPractice()`, `window.APP.answerGrammarPractice(optionIdx)`, `window.APP.closeGrammarPractice()` — Ana Sayfa kutucuğu ve ekran içi düğmeler bunları çağırır.

- [ ] **Step 1: Başarısız e2e testlerini yaz**

(Bu dosyadaki tüm `registerTest` gövdeleri, `tests/e2e_test_runner.js`'in kendi doğrulama yardımcılarını kullanır — `assert(condition, message)`, `assertEqual(actual, expected, message)`, `assertDeepEqual(actual, expected, message)`, `assertIncludes(haystack, needle, message)` (`:563-585`). Node'un yerleşik `assert` modülünün `.equal`/`.deepEqual`/`.match`/`.ok` biçimi bu dosyada **yoktur**.)

```js
registerTest(2, 'Gramer', 'test_grammar_home_tile_navigates_no_nav_active', () => {
  const env = createFreshAppEnvironment();
  const tile = env.document.querySelector('[onclick*="switchView(\'grammar\')"]');
  assert(tile, 'Ana Sayfa\'da Gramer kutucuğu bulunmalı');
  env.APP.switchView('grammar');
  assertEqual(env.document.getElementById('view-grammar').classList.contains('active'), true, 'view-grammar aktif olmalı');
  assertEqual([...env.document.querySelectorAll('.nav-btn')].some(b => b.classList.contains('active')), false, 'hiçbir nav-btn aktif olmamalı');
});
registerTest(3, 'Gramer', 'test_grammar_list_groups_by_unit_real_content', () => {
  const env = createFreshAppEnvironment(); env.APP.switchView('grammar');
  const html = env.document.getElementById('view-grammar').innerHTML;
  assert(/Okul Yaşamı/.test(html), 'Ünite 1 başlığı görünmeli');
});
registerTest(3, 'Gramer', 'test_grammar_lesson_and_practice_isolated_from_quiz_srs', () => {
  const env = createFreshAppEnvironment(); env.APP.switchView('grammar');
  const firstId = env.sandbox.GRAMMAR_POINTS.find(p => p.grade === 5).id;
  env.APP.openGrammarPoint(firstId); env.APP.startGrammarPractice();
  env.APP.answerGrammarPractice(0); // hangi şık doğru olursa olsun
  assertEqual(env.APP.getState().quizState.active, false, 'kelime quiz oturumu başlatılmamalı');
  assertEqual(env.localStorage.getItem('mk_mistakes'), null, 'mk_mistakes\'e yazılmamalı');
  assertEqual(env.localStorage.getItem('mk_srs'), null, 'mk_srs\'e yazılmamalı');
  assert(env.localStorage.getItem('mk_grammar_progress'), 'mk_grammar_progress\'e yazılmalı');
});
registerTest(3, 'Gramer', 'test_grammar_mastery_persists_and_is_one_way', () => {
  // Her startGrammarPractice() çağrısı practiceIdx'i 0'a sıfırlar; bu test yalnızca her
  // oturumun ilk sorusunu cevaplar, böylece "kısa gecikmeyle practiceIdx++" ekran geçişinin
  // zamanlamasına bağlı kalmaz — recordAnswer'ın her çağrıda hemen (eş zamanlı) tetiklendiğini varsayar.
  const env = createFreshAppEnvironment();
  const id = env.sandbox.GRAMMAR_POINTS.find(p => p.grade === 5).id;
  env.APP.switchView('grammar'); env.APP.openGrammarPoint(id);
  for (let i = 0; i < 3; i++) {
    env.APP.startGrammarPractice();
    const item = env.APP.getState().grammarView.practiceItems[0];
    env.APP.answerGrammarPractice(item.options.findIndex(o => o.correct));
  }
  let progress = JSON.parse(env.localStorage.getItem('mk_grammar_progress'))[id];
  assertEqual(progress.mastered, true, 'üç ardışık doğru cevaptan sonra pekişmeli');
  env.APP.startGrammarPractice();
  const item = env.APP.getState().grammarView.practiceItems[0];
  env.APP.answerGrammarPractice(item.options.findIndex(o => !o.correct));
  progress = JSON.parse(env.localStorage.getItem('mk_grammar_progress'))[id];
  assertEqual(progress.mastered, true, 'pekişmiş rozet yanlış cevapla geri dönmemeli (tek yönlü)');
});
registerTest(3, 'Gramer', 'test_grammar_local_grade_does_not_hijack_global_state', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_selected_grade: '5', learnish_active_module: 'maarif' } });
  env.APP.switchView('grammar'); env.APP.switchGrammarGrade(9);
  assertEqual(env.APP.getState().selectedGrade, 5, 'global selectedGrade değişmemeli');
  assertEqual(env.APP.getState().activeModule, 'maarif', 'global activeModule değişmemeli');
  assertEqual(env.localStorage.getItem('learnish_selected_grade'), '5', 'kalıcı global sınıf anahtarı değişmemeli');
  assertEqual(env.localStorage.getItem('learnish_active_module'), 'maarif', 'kalıcı global modül anahtarı değişmemeli');
});
registerTest(2, 'Gramer', 'test_grammar_oxford_all_share_yds_empty_state', () => {
  const env = createFreshAppEnvironment({ initialStorage: { learnish_active_module: 'yds' } });
  env.APP.switchView('grammar');
  const ydsHtml = env.document.getElementById('view-grammar').innerHTML;
  env.APP.switchModule('oxford'); env.APP.switchView('grammar');
  const oxfordHtml = env.document.getElementById('view-grammar').innerHTML;
  assert(/hazırlan/i.test(ydsHtml), 'yds boş durumu "hazırlanıyor" metnini göstermeli');
  assert(/hazırlan/i.test(oxfordHtml), 'oxford yds ile aynı boş durumu paylaşmalı');
});
registerTest(2, 'Gramer', 'test_grammar_quiz_session_untouched_while_open', () => {
  const env = createFreshAppEnvironment();
  env.APP.startDailyQuiz();
  const before = JSON.stringify(env.APP.getState().quizState);
  env.APP.switchView('grammar'); env.APP.switchView('quiz');
  assertEqual(JSON.stringify(env.APP.getState().quizState), before, 'Gramer\'e girip çıkmak yarım kalan quiz oturumunu bozmamalı');
});
registerTest(2, 'Gramer', 'test_grammar_export_import_reset_include_progress', () => {
  // test_mentor2_export_import_reset_include_mentor_keys (app.js:1809/1858/1908) ile aynı kalıp.
  const env = createFreshAppEnvironment();
  const progress = { 501: { attempts: 1, correct: 1, consecutiveCorrect: 1, mastered: false, lastSeen: '2026-12-05' } };
  env.localStorage.setItem('mk_grammar_progress', JSON.stringify(progress));
  let parts = null;
  env.sandbox.Blob = class { constructor(p) { parts = p; } };
  env.APP.exportProgress();
  assert(parts, 'yedek oluşturulmalı');
  const payload = JSON.parse(parts[0]);
  assertDeepEqual(payload.userData.grammarProgress, progress, 'yedek grammarProgress içermeli');
  env.APP.resetProgress(); // sandbox'ın confirm() mock'u true döner (tests/e2e_test_runner.js:451)
  assertEqual(env.localStorage.getItem('mk_grammar_progress'), null, 'sıfırlama mk_grammar_progress anahtarını silmeli');

  const env2 = createFreshAppEnvironment();
  env2.sandbox.FileReader = class { readAsText() { this.onload({ target: { result: JSON.stringify(payload) } }); } };
  env2.APP.handleImportFile({ files: [{}], value: 'x' });
  assertDeepEqual(JSON.parse(env2.localStorage.getItem('mk_grammar_progress')), progress, 'geri yükleme mk_grammar_progress yazmalı');
});
```

- [ ] **Step 2: Çalıştır, başarısız olduğunu gör.**

- [ ] **Step 3: Uygula.**
  - `index.html`'deki `#view-grammar`'a (Task 3) bağlı, Ana Sayfa'nın `home-qa-btn` ızgarasına (`app.js` ~5103–5111 civarı) bir kutucuk eklenir: `<button type="button" class="home-qa-btn" onclick="window.APP.switchView('grammar')">${renderIcon('bookOpen', 20)}<span>Gramer</span></button>` (PDF'den sonra, son sırada).
  - `grammarEngine()` yukarıdaki arayüzle `Buddy.brain()`'in yanına eklenir.
  - `renderGrammarView()`: `STATE.activeModule !== 'maarif'` ya da `engine.availableGrades()` boşsa/`STATE.grammarView.grade` içerik yoksa → boş durum şablonu (yds/oxford/all için aynı metin). Aksi halde `engine.listUnits(grade)` ile ünite/nokta listesi; her noktada mevcutsa `engine.getProgress(id).mastered` rozeti.
  - Sınıf seçici (yalnızca `engine.availableGrades().length > 1` olduğunda görünür — bu plan sonunda tek eleman olduğu için **gizli** kalır, ama kod gelecekteki sınıflar için hazır): `switchGrammarGrade(g)` sadece `STATE.grammarView.grade = g` yapar, `switchGrade`'i çağırmaz.
  - `openGrammarPoint(id)` → `STATE.grammarView.pointId = id`, ders kartını render eder (başlık, açıklama, örnekler, "Alıştır" düğmesi).
  - `startGrammarPractice()` → `STATE.grammarView.practiceItems = engine.buildPracticeSession(pointId)`, `practiceIdx = 0`, pratik görünümünü render eder.
  - `answerGrammarPractice(optionIdx)` → seçilen şıkkın `correct` değeriyle `engine.recordAnswer(pointId, correct)` çağrılır, görsel geri bildirim (doğru/yanlış renklendirme, `explanationTr`) gösterilir, kısa gecikmeyle `practiceIdx++`; son soru bitince özet ekranı (`mastered` ise kutlama cümlesi).
  - `exportProgress`: `userData`'ya `grammarProgress: readJSONKey('mk_grammar_progress')` eklenir (mentorLog/mentorFlags satırlarının yanına). `handleImportFile`: aynı write-or-remove deseniyle geri yazılır. `resetProgress`'in `keysToRemove`'una `'mk_grammar_progress'` eklenir.
  - `window.APP`'e yeni fonksiyonlar eklenir.

- [ ] **Step 4: Doğrula.** Run: `node tests/e2e_test_runner.js --strict`. Expected: tüm testler (eski + yeni `'Gramer'` kategorisi) PASS.

- [ ] **Step 5: Commit** — `feat(gramer): Ana Sayfa kutucuğu, liste/ders/pratik ekranları, dışa/içe aktarma`

---

### Task 7: Görsel cila, erişilebilirlik ve tek dosya paketleme

**Files:** Modify `app.css`, `Learnish_Tek_Dosya_Web_App.html` (üretilir), `index.html` (`?v=`), `service-worker.js` (`CACHE_NAME`).

- [ ] **Step 1:** `.gv-*` sınıflarını DESIGN.md'deki radius/renk tokenlarıyla yaz (24px kart, 16px iç öğe, pill düğme); koyu tema karşılıkları; `prefers-reduced-motion`'da geçiş animasyonu yok.
- [ ] **Step 2:** Run: `python3 build.py --bundle && python3 build.py --check`. Expected: "%100 senkronize", exit 0.
- [ ] **Step 3:** Run: `node --test tests/grammar_unit_test.js && node tests/e2e_test_runner.js --strict`. Expected: hepsi PASS.
- [ ] **Step 4: Gerçek tarayıcı kontrolü.** Playwright (önceden kurulu Chromium), `Learnish_Tek_Dosya_Web_App.html` `file://` ile. Senaryo: Ana Sayfa → "Gramer" kutucuğu → Ünite 1 → bir yapı aç → "Alıştır" → 3 soruyu cevapla → "pekişti" rozetini gör. `page.route('**', ...)` ile `file:` dışı her istek reddedilip sayılır (beklenen: 0). 1440×900 ve 390×844'te, açık/koyu temada ekran görüntüsü. Panel açıkken `scripts/a11y-check.js` içeriği `page.evaluate` ile çalıştırılır; `.gv-*` öğelerine ait `contrast`/`tap` kayıtları boş olmalı.
- [ ] **Step 5: Commit** — `chore(gramer): görsel cila, tek dosya paketi ve önbellek sürümü`
