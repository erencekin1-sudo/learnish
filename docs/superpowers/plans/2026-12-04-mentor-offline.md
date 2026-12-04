# Mentor 2.0 (Çevrimdışı) Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mentor'u internet ve yapay zekâ modeli olmadan çalışan dört rollü bir yardımcıya dönüştürmek. Roller: koç, öğretmen, doğal konuşma ve anında müdahale.

**Architecture:** Yeni `mentor.js`, DOM'a dokunmayan saf bir "beyin"dir: `MENTOR.createBrain(deps)` bir nesne döndürür. app.js'teki `Buddy` görünüm katmanı olarak kalır. Beynin döndürdüğü düz nesneleri çizer, eylem kimliklerini var olan APP fonksiyonlarına eşler ve kullanıcı olaylarını beyne bildirir. Beyin, kalıcı veriyi `mk_mentor_log` ve `mk_mentor_flags` anahtarlarında tutar.

**Tech Stack:** Bağımlılıksız tarayıcı JS (ES2017, derleyici yok). Testler Node 22 ile yazılır: beyin için `node:test`, entegrasyon için mevcut `tests/e2e_test_runner.js`. Paketleme ve sürüm etiketleri `build.py` ile yapılır.

**Spec:** `docs/superpowers/specs/2026-12-04-mentor-offline-design.md`. Özellikle §9'daki kararlar bağlayıcıdır.

## Global Constraints

- Hiçbir ağ isteği yok (`fetch`, XHR, uzak URL yok). Tek dosya sürümü (`Learnish_Tek_Dosya_Web_App.html`) birebir çalışmalı.
- `mentor.js` hem tarayıcıda `window.MENTOR` olarak, hem Node'da `module.exports` ile kullanılabilmeli. DOM, `window` ya da `localStorage`'a doğrudan erişmez; her şeyi `deps` üzerinden alır.
- Yeni localStorage anahtarları yalnızca `mk_mentor_log` ve `mk_mentor_flags`. Log en fazla son 60 günü tutar.
- Ton aktif modülden gelir (`maarif` | `yds` | `oxford`). Bir ton eksikse `oxford` tonuna düşülür. `maarif` metinlerinde "CEFR", "%" ve POS terimleri geçmez.
- Mentor test ya da kart çalışmasını bölmez, odağı çalmaz ve o sırada düğmeli bir şey göstermez. Açılışta panel kendiliğinden açılmaz. İlk girişteki tek seferlik tur bunun istisnasıdır.
- Mevcut ARIA düzeni korunur: panel `role="dialog"`, giriş `combobox`, liste `listbox`, kısa balonlar `aria-live="polite"`. `prefers-reduced-motion`, açık ve koyu tema desteklenir, kontrast AA seviyesindedir.
- Var olmayan bir APP fonksiyonuna bağlanan eylem kimliği olamaz.
- Mevcut 197 e2e testi geçmeye devam eder. `python3 build.py --check` exit 0 döner.

## Review Focus

1. **Türkçe ekli ve büyük harfli kelime sorguları** ("THRESHOLD'U ÖĞRET", "abandonun anlamı", "threshhold ne demek"): kullanıcı doğru kelimenin kartını ya da "Bunu mu demek istedin?" önerisini bekler. Testi Task 2'de.
2. **Hiç verisi olmayan yeni kullanıcı** (log boş, SRS boş): plan, karne, zayıf nokta ve rozet çökmemeli. Karne "henüz veri yok" demeli, zayıf nokta `null` olmalı. Testleri Task 3 ve Task 4'te.
3. **Zaten 600 öğrenilmiş kelimesi olan kullanıcı ilk kez açıyor:** hiçbir eşik kutlaması çıkmamalı, seri geçmişten kurulmalı. Testi Task 4'te.
4. **Maarif'te ve 4'ten az çeldirici bulunabilen kelimede mini test** (ör. nadir POS, örnek cümlesinde kelimenin geçmediği durum): yine 3 geçerli soru çıkmalı. Her sorunun tam 1 doğru şıkkı olmalı, şıklar birbirinin tekrarı olmamalı. Testi Task 5'te.
5. **Bozuk ya da eski biçimli `mk_mentor_log`** (JSON değil, alan eksik): uygulama açılmalı, log sıfırdan başlamalı. Testi Task 3'te.

---

## Dosya yapısı

| Dosya | Sorumluluk |
|---|---|
| `mentor.js` (yeni) | Beyin: metin/ton tablosu, normalize, kelime bulma, niyet çözümleme, olay günlüğü ve seri, koç (plan, zayıf nokta, karne, test sonu, eşikler, hatırlatma, rozet), öğretmen (kelime kartı, mini test, liste) |
| `tests/mentor_unit_test.js` (yeni) | Beynin `node:test` birim testleri (DOM yok, sahte store) |
| `app.js` | `Buddy` görünüm katmanı; olay kancaları; `applyMentorQuizResult`, `startMentorQuiz`; ana sayfa haftalık şerit; dışa/içe aktarma ve sıfırlama |
| `app.css` | Yeni `lb-*` panel bölümleri (plan, karne, kart, mini test, liste, kısa balon) |
| `index.html` | `mentor.js` script etiketi (`app.js`'ten önce) |
| `build.py` | Paketleme regex'i, senkron kontrolleri ve `stamp_asset_versions` listesine `mentor.js` |
| `service-worker.js` | `ASSETS_TO_CACHE` listesine `./mentor.js` |
| `tests/e2e_test_runner.js` | Sandbox'ta `mentor.js`'i `app.js`'ten önce çalıştırmak; entegrasyon testleri |

Paylaşılan tipler (tüm görevler bu adları kullanır):

```
Word      = WORDS_DATA öğesi ({id,en,tr,pos,cefr,cat,phonetic,definition,example,ydsStats,ydsExample,isMaarif,isYds,isOxford,...})
UserSnap  = { module:'maarif'|'yds'|'oxford', learned:Set<number>, srs:{[id]:{state,interval,nextReview,lastReview}},
              mistakes:{[id]:{wrongCount,cleared,lastWrongDate}}, dueCount:number, activeMistakes:number, todayNewCount:number }
Intent    = { type:'define'|'quiz_word'|'plan'|'report'|'weak'|'list'|'command'|'unknown',
              word?:Word, didYouMean?:Word, filter?:ListFilter, commands?:[{id,score}] }
ListFilter= { module?:string, pos?:'noun'|'verb'|'adjective'|'adverb', cefr?:string, unit?:number, catKey?:string, sort?:'yds' }
```

`deps` (createBrain girdisi):

```
{ words: Word[], store:{get(k):string|null, set(k,v:string):void},
  today:()=>'YYYY-MM-DD', hour:()=>number, commands:[{id,label,keywords,type,help}],
  modulePool:(mod)=>Word[], unitOf:(wordId)=>({unitNum,unitTitleTr}|null), rand?:()=>number }
```

---

### Task 1: mentor.js iskeleti, ton tablosu, kelime bulma ve yükleme hattı

**Files:**
- Create: `mentor.js`, `tests/mentor_unit_test.js`
- Modify: `index.html:458-460`, `build.py` (`bundle_single_file`, `check_bundle_sync`, `stamp_asset_versions`), `service-worker.js:7-22`, `tests/e2e_test_runner.js:155-160` ve `:470` civarı (`vm.runInNewContext` öncesi)

**Interfaces:**
- Produces:
  - `MENTOR.createBrain(deps) → Brain`
  - `brain.normalize(str) → string` (mevcut `Buddy.normalize` ile aynı davranış)
  - `brain.t(key, module, vars?) → string`
  - `brain.findWord(query) → {word:Word, exact:boolean}|null`
  - `brain.wordById(id) → Word|null`
- Test yardımcısı: `tests/mentor_unit_test.js` başında `makeBrain(overrides)`. Kelimeleri runner'daki gibi `vm` ile `words-data.js`'ten yükler, `store` olarak `Map` sarmalayıcı kullanır, `today: () => '2026-12-04'` ve `hour: () => 10` verir.

- [ ] **Step 1: Başarısız testleri yaz** (`tests/mentor_unit_test.js`)

```js
test('normalize türkçe', () => { const b = makeBrain();
  assert.equal(b.normalize('ŞINAV'), 'sinav'); assert.equal(b.normalize("  Çok   Güzel! "), 'cok guzel'); });
test('findWord tam eşleşme', () => { const r = makeBrain().findWord('threshold');
  assert.equal(r.word.en, 'threshold'); assert.equal(r.exact, true); });
test('findWord türkçe ek', () => { const b = makeBrain();
  ["threshold'u", 'THRESHOLDU', "threshold'un"].forEach(q => assert.equal(b.findWord(q).word.en, 'threshold')); });
test('findWord tek harf hata', () => { const r = makeBrain().findWord('threshhold');
  assert.equal(r.word.en, 'threshold'); assert.equal(r.exact, false); });
test('findWord yok', () => assert.equal(makeBrain().findWord('zzqxw'), null));
test('t ton ve geri düşüş', () => { const b = makeBrain();
  assert.match(b.t('nudge3', 'maarif'), /doğal/); assert.equal(b.t('nudge3', 'unknownmod'), b.t('nudge3', 'oxford')); });
```

- [ ] **Step 2: Çalıştır, başarısız olduğunu gör**
Run: `node --test tests/mentor_unit_test.js`
Expected: FAIL (`Cannot find module '../mentor.js'`).

- [ ] **Step 3: `mentor.js` dosyasını yaz**
  - UMD sarmalayıcı: `typeof module !== 'undefined' ? module.exports = MENTOR : window.MENTOR = MENTOR`.
  - `TEXT` tablosu `{ key: { maarif, yds, oxford } }` biçiminde. İlk anahtar `nudge3` ve kopyası sabittir:
    - maarif: "Hata yapmak çok doğal! Soruyu yavaşça bir kez daha oku."
    - oxford ve yds: "Hata yapmak doğal. Soruyu bir kez daha dikkatle oku."
  - `t()` içinde `{name}` değişkenleri yerine konur.
  - `findWord` kuralları:
    1. Normalize edilmiş tam eşleşme.
    2. Sondan ek atma. Ek listesi: `nin nın nun nün yi yı yu yü in ın un ün i ı u ü e a ye ya de da te ta`, uzundan kısaya denenir. Kalan kök sözlükte varsa `exact:true`.
    3. Uzunluğu 4 ve üzeri olan sorgular için Damerau 1 mesafe. Ön indeks uzunluğa göre gruplanır, adaylar en kısa `en`'e göre seçilir. Bu durumda `exact:false`.
  - Çok kelimeli kalıplar ("take into account") tam ifade olarak aranır.
  - İndeks ilk çağrıda bir kez kurulur.

- [ ] **Step 4: Yükleme hattı**
  - `index.html`'de `app.js` etiketinden önce `<script src="mentor.js?v=0"></script>` eklenir.
  - `build.py`:
    - `script_pattern`'a words-data ile app arasında `mentor\.js` etiketi eklenir ve aynı yerde satır içine alınır.
    - Geçersizlik kontrollerine "harici mentor.js scripti kaldı" eklenir.
    - `check_bundle_sync`'e "mentor.js içeriği pakette mevcut" alt kontrolü eklenir.
    - `stamp_asset_versions` `assets` listesine `'mentor.js'` eklenir.
  - `service-worker.js` listesine `'./mentor.js'` eklenir.
  - e2e runner'da `rawMentorCode` okunur. `createFreshAppEnvironment` içinde `app.js`'ten önce `vm.runInNewContext(rawMentorCode, sandbox)` çalıştırılır. Sandbox'ta `window.MENTOR` görünür olmalı: `sandbox.MENTOR = windowMock.MENTOR` ya da eşdeğeri.

- [ ] **Step 5: Doğrula**
Run: `node --test tests/mentor_unit_test.js && python3 build.py --bundle && python3 build.py --check && node tests/e2e_test_runner.js --strict`
Expected: unit PASS; `--check` exit 0; e2e `Tests Failed : 0`.

- [ ] **Step 6: Commit** — `feat(mentor): mentor.js beyin iskeleti, kelime bulma ve paketleme hattı`

---

### Task 2: Niyet çözümleyici ve komut eşleştirme

**Files:**
- Modify: `mentor.js`, `app.js` (`Buddy`: `MENTOR_COMMANDS`, `matchCommands`, `resolveWordLookup`, `normalize`)
- Test: `tests/mentor_unit_test.js`

**Interfaces:**
- Consumes: `findWord`, `normalize` (Task 1).
- Produces:
  - `brain.matchCommands(query) → [{id, score}]` (en fazla 6, puana göre azalan sırada)
  - `brain.parse(text) → Intent`
- `Buddy.normalize`, `Buddy.resolveWordLookup` ve `Buddy.matchCommands` dönüş biçimleri değişmez. Bunlar beyne delege eden ince sarmalayıcılar olur. Beyin, `deps.commands`'a `run` fonksiyonları olmadan `MENTOR_COMMANDS`'tan türetilmiş bir dizi olarak alır. Buddy, `id` üzerinden `run`'ı geri bağlar.

- [ ] **Step 1: Başarısız testleri yaz**

```js
const P = (q) => makeBrain().parse(q);
test('define', () => { ['threshold ne demek', "threshold'un anlamı", 'threshold nedir', 'threshold', "THRESHOLD'U ÖĞRET"]
  .forEach(q => { const i = P(q); assert.equal(i.type, 'define', q); assert.equal(i.word.en, 'threshold'); }); });
test('didYouMean', () => { const i = P('threshhold ne demek'); assert.equal(i.type, 'define'); assert.equal(i.word, undefined); assert.equal(i.didYouMean.en, 'threshold'); });
test('quiz_word', () => { const i = P("threshold'u sor"); assert.equal(i.type, 'quiz_word'); assert.equal(i.word.en, 'threshold'); });
test('plan/report/weak', () => {
  assert.equal(P('bugün ne çalışayım').type, 'plan'); assert.equal(P('ne yapmalıyım').type, 'plan');
  assert.equal(P('nasıl gidiyorum').type, 'report'); assert.equal(P('karnem').type, 'report'); assert.equal(P('bu hafta').type, 'report');
  assert.equal(P('nerede zorlanıyorum').type, 'weak'); });
test('list filtreleri', () => {
  assert.deepEqual(P("yds'de en çok çıkan fiiller").filter, { module: 'yds', pos: 'verb', sort: 'yds' });
  assert.deepEqual(P('B2 isimler').filter, { cefr: 'B2', pos: 'noun' });
  assert.deepEqual(P('tema 3 kelimeleri').filter, { unit: 3 }); });
test('komutlar geri uyumlu', () => { const i = P('quiz'); assert.equal(i.type, 'command'); assert.equal(i.commands[0].id, 'daily-quiz'); });
test('anlaşılmayan', () => assert.equal(P('qqqq wwww').type, 'unknown'));
```

  `makeBrain` içindeki `commands`, testte app.js'teki 25 komutun `id`, `label`, `keywords` ve `type` alanlarının kopyasıdır. Kopya `tests/mentor_unit_test.js` içinde `COMMANDS` sabiti olarak tutulur.

- [ ] **Step 2: Çalıştır ve başarısız olduğunu gör.** Run: `node --test tests/mentor_unit_test.js`. Expected: FAIL.

- [ ] **Step 3: `parse` fonksiyonunu uygula**
  - Sıra: `plan` → `report` → `weak` → `list` → `quiz_word` → `define` → `command` → `unknown`.
  - Kalıplar normalize edilmiş metin üzerinde çalışır:
    - plan: `bugun ne|ne calis|ne yap|plan`
    - report: `nasil gidiyorum|karne|bu hafta|haftalik|rapor`
    - weak: `zorlan|zayif|eksik`
    - list: `en cok cikan|listele|kelimeleri` ya da (`a1..c1` | `isim(ler)` | `fiil(ler)` | `sifat(lar)` | `zarf(lar)`) ya da `tema \d+`
    - quiz_word: kelime + `sor|test et|sina|dene`
    - define: kelime + (`ne demek|anlami|nedir|ogret|turkcesi`) ya da tüm metin tek başına bir kelime
  - `list` niyetinde ilgili yerlerde modül `yds|oxford|maarif` yakalanır, `sort:'yds'` yalnızca "en çok çıkan" için konur.
  - Kelime araması, komut tetikleyici token'lar düşüldükten sonra yapılır (mevcut kural). "quiz" ve "test" kelime sayılmaz.
  - `findWord` sonucu `exact:false` ise `define` ve `quiz_word` niyetleri `word` yerine `didYouMean` taşır.
  - `matchCommands`, mevcut Buddy puanlamasının (tam token +2, alt dize +1) birebir taşınmış halidir.

- [ ] **Step 4: Buddy sarmalayıcıları.** `Buddy.matchCommands(q)` beyinden `{id,score}` alır. `MENTOR_COMMANDS`'tan `label`, `type`, `run` ve `help` alanlarını ekler. Kelime sonucu varsa mevcut `word-<w>` seçeneğini başa ekler.

- [ ] **Step 5: Doğrula.** Run: `node --test tests/mentor_unit_test.js && node tests/e2e_test_runner.js --strict --filter=mentor`. Expected: hepsi PASS. Mevcut 18 "Mentor Concierge" testi değişmeden geçmeli.

- [ ] **Step 6: Commit** — `feat(mentor): Türkçe niyet çözümleyici (define/plan/report/weak/list/command)`

---

### Task 3: Olay günlüğü, seri ve testte 3 yanlış müdahalesi

**Files:** Modify `mentor.js`. Test: `tests/mentor_unit_test.js`.

**Interfaces:**
- Produces:
  - `brain.recordAnswer(wordId, correct, ctx, sid?) → {nudge:string}|null`. `ctx` değerleri: `'quiz'|'levelup'|'mentor'`.
  - `brain.recordStudy() → void`
  - `brain.recordRecovered() → void`
  - `brain.backfill(user:UserSnap) → void` (idempotent)
  - `brain.studiedDays() → Set<'YYYY-MM-DD'>`
  - `brain.streak() → number`
  - `brain.dayStats(fromDate, toDate) → {answered, correct, recovered, byWord:{[id]:[c,w]}}`
- Log biçimi (`mk_mentor_log`): `{ v:1, d:{ 'YYYY-MM-DD': { a, c, s, r, x:{ [id]:[correct, wrong] } } } }`.
  - `ctx` `levelup` ise `a`, `c` ve `s` artar, `x`'e yazılmaz.
  - `quiz` ve `mentor` için `x`'e de yazılır.
  - `recordStudy` yalnızca `s=1` yapar.
  - Her yazımda 60 günden eski günler silinir.

- [ ] **Step 1: Başarısız testleri yaz**

```js
test('3 yanlışta nudge, oturumda en fazla 2', () => { const b = makeBrain();
  assert.equal(b.recordAnswer(1, false, 'quiz', 's1'), null); assert.equal(b.recordAnswer(2, false, 'quiz', 's1'), null);
  assert.ok(b.recordAnswer(3, false, 'quiz', 's1').nudge);
  assert.equal(b.recordAnswer(4, false, 'quiz', 's1'), null);            // arada doğru yok → tekrar yok
  b.recordAnswer(5, true, 'quiz', 's1'); [6,7].forEach(id => b.recordAnswer(id, false, 'quiz', 's1'));
  assert.ok(b.recordAnswer(8, false, 'quiz', 's1').nudge);               // 2. nudge
  b.recordAnswer(9, true, 'quiz', 's1'); [10,11].forEach(id => b.recordAnswer(id, false, 'quiz', 's1'));
  assert.equal(b.recordAnswer(12, false, 'quiz', 's1'), null);           // tavan 2
  [13,14].forEach(id => b.recordAnswer(id, false, 'quiz', 's2')); assert.ok(b.recordAnswer(15, false, 'quiz', 's2').nudge); });
test('nudge yalnızca quiz', () => { const b = makeBrain(); [1,2,3].forEach(id => assert.equal(b.recordAnswer(id, false, 'mentor'), null)); });
test('levelup x yazmaz', () => { const b = makeBrain(); b.recordAnswer(7, false, 'levelup');
  const s = b.dayStats('2026-12-04', '2026-12-04'); assert.equal(s.answered, 1); assert.deepEqual(s.byWord, {}); });
test('seri', () => { const days = {}; let clock = '2026-12-01'; const b = makeBrain({ today: () => clock });
  b.recordStudy(); clock = '2026-12-02'; b.recordStudy(); clock = '2026-12-03'; b.recordStudy();
  clock = '2026-12-04'; assert.equal(b.streak(), 3); b.recordStudy(); assert.equal(b.streak(), 4);
  clock = '2026-12-06'; assert.equal(b.streak(), 0); });
test('backfill srs ve mistakes tarihlerinden, bir kez', () => { const b = makeBrain();
  b.backfill(snap({ srs: { 1: { lastReview: '2026-12-02' } }, mistakes: { 2: { lastWrongDate: '2026-12-03', wrongCount: 1 } } }));
  assert.deepEqual([...b.studiedDays()].sort(), ['2026-12-02', '2026-12-03']);
  b.backfill(snap({ srs: { 1: { lastReview: '2026-11-20' } } })); assert.equal(b.studiedDays().has('2026-11-20'), false); });
test('bozuk log', () => { const b = makeBrain({ initial: { mk_mentor_log: '{bozuk' } });
  assert.equal(b.streak(), 0); b.recordStudy(); assert.equal(b.streak(), 1); });
test('60 gün budama', () => { let clock = '2026-09-01'; const b = makeBrain({ today: () => clock }); b.recordStudy();
  clock = '2026-12-04'; b.recordStudy(); assert.equal(b.studiedDays().has('2026-09-01'), false); });
```

  `snap(over)` yardımcısı varsayılan bir `UserSnap` döndürür: `module:'yds'`, boş kümeler, sayılar 0.

- [ ] **Step 2: Çalıştır ve başarısız olduğunu gör.**

- [ ] **Step 3: Uygula.**
  - Seri hesabı: bugün çalışıldıysa bugünden geriye, çalışılmadıysa dünden geriye ardışık `s=1` olan günler sayılır.
  - Nudge kuralı: oturum başına (`sid`) bellekte tutulur, kalıcı değildir: `{streakWrong, nudges, armed}`.
    - Yanlışta `streakWrong++`. `streakWrong >= 3`, `armed` ve `nudges < 2` ise nudge döner, `nudges++` ve `armed=false` olur.
    - Doğruda `streakWrong=0` ve `armed=true` olur.
    - `sid` değişince durum sıfırlanır.
    - `nudge` metni `t('nudge3', module)` ile üretilir. Modül, son `backfill` ya da `plan` çağrısındaki `UserSnap.module` değeridir, varsayılan `oxford`.
  - Backfill bayrağı `mk_mentor_flags.backfilled = true` olarak tutulur.

- [ ] **Step 4: Doğrula.** Run: `node --test tests/mentor_unit_test.js`. Expected: PASS.

- [ ] **Step 5: Commit** — `feat(mentor): gün günlüğü, seri, geçmişten kurulum ve 3-yanlış müdahalesi`

---

### Task 4: Koç — plan, zayıf nokta, haftalık karne, test sonu, eşikler, hatırlatma, rozet

**Files:** Modify `mentor.js`. Test: `tests/mentor_unit_test.js`.

**Interfaces:**
- Consumes: `dayStats`, `streak`, `studiedDays`, `t` (Task 1 ve 3).
- Produces:
  - `brain.plan(user) → { items:[{kind:'review'|'new'|'mistakes', count, actionId}], minutes:number, text:string }`
    - `actionId` eşlemesi: `review`→`'srs-quiz'`, `new`→`'continue-daily'`, `mistakes`→`'mistakes-quiz'`. Bunlar mevcut komut kimlikleridir.
  - `brain.weakSpot(user, days=7) → { key, label, wrong, total, wordIds:number[] }|null`
  - `brain.weeklyReport(user) → { daysStudied, answered, correct, newLearned:null, recovered, weak, stars:0..3, text }`
    - `newLearned` her zaman `null` kalır. Günlükte bu bilgi yok, bu yüzden metinde yer almaz.
  - `brain.quizEnd(user, {sid,total,correct,wrongIds}) → { text, action:{label, actionId:'mentor-quiz', wordIds}|null }`
  - `brain.milestones(user) → string[]` (şimdi kutlanacak metinler)
  - `brain.reminder(user) → string|null`
  - `brain.badgeCount(user) → number`

- [ ] **Step 1: Başarısız testleri yaz**

```js
test('plan süre ve kalemler', () => { const p = makeBrain().plan(snap({ dueCount: 5, todayNewCount: 10, activeMistakes: 3 }));
  assert.deepEqual(p.items.map(i => [i.kind, i.count, i.actionId]), [['review',5,'srs-quiz'],['new',10,'continue-daily'],['mistakes',3,'mistakes-quiz']]);
  assert.equal(p.minutes, 14); });   // ceil(5*0.5 + 10*1 + 3*0.5)
test('plan boş kullanıcı', () => { const p = makeBrain().plan(snap({})); assert.deepEqual(p.items, []); assert.ok(p.text.length > 0); });
test('maarif metninde teknik terim yok', () => { const b = makeBrain();
  const txt = [b.plan(snap({ module: 'maarif', dueCount: 2 })).text, b.weeklyReport(snap({ module: 'maarif' })).text].join(' ');
  assert.doesNotMatch(txt, /CEFR|%|\b(noun|verb|adjective)\b/i); });
test('zayıf nokta yds cat', () => { const b = makeBrain(); const verbs = yds('Fiiller').slice(0, 6), nouns = yds('İsim, Sıfat ve Zarf').slice(0, 6);
  verbs.forEach((w, i) => b.recordAnswer(w.id, i < 1, 'quiz', 's')); nouns.forEach(w => b.recordAnswer(w.id, true, 'quiz', 's'));
  const ws = b.weakSpot(snap({ module: 'yds' })); assert.equal(ws.label, 'Fiiller'); assert.equal(ws.wrong, 5); assert.equal(ws.total, 6); });
test('zayıf nokta yetersiz veri null', () => { const b = makeBrain(); b.recordAnswer(yds('Fiiller')[0].id, false, 'quiz', 's');
  assert.equal(b.weakSpot(snap({ module: 'yds' })), null); });
test('karne boş', () => { const r = makeBrain().weeklyReport(snap({})); assert.equal(r.answered, 0); assert.match(r.text, /henüz/i); });
test('test sonu yanlışlarla eylem', () => { const q = makeBrain().quizEnd(snap({}), { sid: 's', total: 10, correct: 6, wrongIds: [1,2,3,4] });
  assert.equal(q.action.actionId, 'mentor-quiz'); assert.deepEqual(q.action.wordIds, [1,2,3,4]); });
test('test sonu tam puan eylemsiz kutlama', () => { const q = makeBrain().quizEnd(snap({}), { sid: 's', total: 10, correct: 10, wrongIds: [] });
  assert.equal(q.action, null); assert.ok(q.text.length > 0); });
test('eşik: ilk çalıştırma sessiz, sonra bir kez', () => { const pool = ydsPool(); const b = makeBrain();
  const learned = new Set(pool.slice(0, 600).map(w => w.id));
  assert.deepEqual(b.milestones(snap({ module: 'yds', learned })), []);
  pool.slice(600, 1000).forEach(w => learned.add(w.id)); assert.deepEqual(b.milestones(snap({ module: 'yds', learned })), []); // 500 zaten geçilmişti
  const b2 = makeBrain(); const l2 = new Set(pool.slice(0, 9).map(w => w.id)); b2.milestones(snap({ module: 'yds', learned: l2 }));
  l2.add(pool[9].id); assert.equal(b2.milestones(snap({ module: 'yds', learned: l2 })).length, 1);
  l2.delete(pool[9].id); l2.add(pool[9].id); assert.equal(b2.milestones(snap({ module: 'yds', learned: l2 })).length, 0); });
test('hatırlatma', () => { let clock = '2026-12-03', h = 19; const b = makeBrain({ today: () => clock, hour: () => h });
  b.recordStudy(); clock = '2026-12-04'; assert.ok(b.reminder(snap({}))); assert.equal(b.reminder(snap({})), null); // günde bir kez
  const b2 = makeBrain({ today: () => '2026-12-04', hour: () => 12 }); assert.equal(b2.reminder(snap({})), null); });
test('rozet', () => assert.equal(makeBrain().badgeCount(snap({ dueCount: 4, activeMistakes: 2 })), 2));
```

  Yardımcılar: `yds(catSuffix)` cat'i `"YDS & YÖKDİL (" + catSuffix + ")"` olan kelimeleri döndürür. `ydsPool()` `isYds` olan kelimeleri döndürür. `makeBrain`'de `modulePool('yds')` bu havuzu verir.

- [ ] **Step 3: Uygula.** Değerler ve kurallar:
  - Plan süresi: tekrar başına 0,5 dk, yeni kelime başına 1 dk, yanlış başına 0,5 dk. Toplam yukarı yuvarlanır. Sayısı 0 olan kalemler listeye girmez.
  - Zayıf nokta grup anahtarı:
    - `maarif`: `cat`. Etiket olarak parantez içindeki Türkçe kısım kullanılır, ör. "Okuldaki Kişiler".
    - `yds`: `cat` içindeki parantez içi tür (ör. "Fiiller").
    - `oxford`: `cefr + ' ' + posTr`, ör. "B2 fiiller".
  - Kural: son `days` gün içinde `x` cevapları gruplanır. Grup için şunların hepsi gerekir:
    - toplam cevap ≥ 5
    - hata oranı ≥ 0,4
    - grup oranı ≥ 1,5 × genel oran (genel oran 0 ise yalnızca ilk iki koşul aranır)
    En yüksek oran seçilir, eşitlikte büyük `total` öne geçer.
  - Log yetersizse aktif yanlışlar aynı anahtarla gruplanır. ≥ 3 aktif yanlışı olan en büyük grup seçilir, `total` = `wrong` olur.
  - `wordIds`, o gruptaki yanlış kelimelerdir (en fazla 20).
  - Karne `stars`: `answered = 0` ise 0. Aksi halde doğruluk ≥ 0,9 için 3, ≥ 0,7 için 2, diğer durumlarda 1. `maarif` metni yıldız ve gün sayısıyla, `yds` metni yüzde ve zayıf grupla anlatır.
  - Test sonu metni:
    - doğruluk ≥ 0,7 ise kutlama cümlesi (eski `quizPass` metni buraya katılır)
    - `wrongIds` doluysa "yanlışlarını tekrar edelim" cümlesi ve eylem
    - bu testteki `wrongIds` için gruplama yapılabiliyorsa zayıf grup cümlesi
  - Eşikler: `learned ∩ modulePool(module)` sayısı için 10, 50, 100, 500. Seri için 7 ve 30. Bayrak `mk_mentor_flags.ms[module] = [geçilen eşikler]`, seri bayrağı `streak:[7,30]`.
    - İlk çağrıda (`seeded[module]` yoksa) o anda geçilmiş eşikler sessizce işaretlenir.
    - `recordRecovered` ilk kez çağrıldığında `firstRecovery` kutlaması kuyruğa girer, sonraki `milestones` çağrısında döner.
  - Hatırlatma: `hour() >= 18`, dün çalışılmış, bugün çalışılmamış ve `flags.reminded !== today` ise metin döner ve `reminded = today` yazılır.
  - Rozet: `dueCount > 0`, `activeMistakes > 0` ve `hour() >= 18` iken dün çalışılmış ama bugün çalışılmamış olması. Bu üç koşuldan sağlananların sayısıdır. Rozet hesabı hatırlatma bayrağını değiştirmez.

- [ ] **Step 2/4: Çalıştır** (önce FAIL, uygulamadan sonra PASS). Run: `node --test tests/mentor_unit_test.js`.

- [ ] **Step 5: Commit** — `feat(mentor): koç — plan, zayıf nokta, karne, test sonu, eşikler, hatırlatma`

---

### Task 5: Öğretmen — kelime kartı, mini test, liste

**Files:** Modify `mentor.js`. Test: `tests/mentor_unit_test.js`.

**Interfaces:**
- Produces:
  - `brain.wordCard(wordId, user) → { id, en, tr, ipa, definition, example, yds:{count, exams, samples:string[]}|null, status:'new'|'learning'|'mastered'|'mistake' }|null`
  - `brain.miniQuiz(wordId) → [{ type:'meaning'|'reverse'|'cloze'|'definition', prompt, options:[{text, correct:boolean}] }]` (uzunluk 3)
  - `brain.list(filter:ListFilter, user) → Word[]` (en fazla 20)

- [ ] **Step 1: Başarısız testleri yaz**

```js
test('kart yds sayıları', () => { const b = makeBrain(); const w = byEn('collect'); const c = b.wordCard(w.id, snap({}));
  assert.deepEqual([c.yds.count, c.yds.exams], [13, 7]); assert.ok(c.yds.samples.length >= 1); assert.equal(c.status, 'new'); });
test('kart geçersiz ydsStats sayı göstermez', () => { const b = makeBrain({ patch: { collect: { ydsStats: '1 2' } } });
  const c = b.wordCard(byEn('collect').id, snap({})); assert.equal(c.yds.count, null); });
test('kart durumları', () => { const b = makeBrain(); const id = byEn('threshold').id;
  assert.equal(b.wordCard(id, snap({ mistakes: { [id]: { wrongCount: 1, cleared: false } } })).status, 'mistake');
  assert.equal(b.wordCard(id, snap({ srs: { [id]: { state: 'mastered', interval: 20 } } })).status, 'mastered'); });
test('mini test geçerliliği', () => { const b = makeBrain({ rand: seeded(42) });
  [byEn('threshold'), byEn('assistant'), ...sampleWords(30)].forEach(w => { const qs = b.miniQuiz(w.id);
    assert.equal(qs.length, 3, w.en); assert.equal(new Set(qs.map(q => q.type)).size, 3, w.en + ' tipler farklı');
    qs.forEach(q => { assert.equal(q.options.filter(o => o.correct).length, 1); assert.equal(new Set(q.options.map(o => o.text)).size, q.options.length);
      assert.ok(q.options.length >= 3); }); }); });
test('cloze yalnızca örnekte kelime geçiyorsa', () => { const b = makeBrain(); const w = byEn('threshold');
  const cz = b.miniQuiz(w.id).find(q => q.type === 'cloze'); if (cz) assert.doesNotMatch(cz.prompt, /threshold/i); });
test('liste yds fiil sıklık', () => { const l = makeBrain().list({ module: 'yds', pos: 'verb', sort: 'yds' }, snap({}));
  assert.ok(l.length > 0 && l.length <= 20); const n = w => +w.ydsStats.split(' ')[0];
  for (let i = 1; i < l.length; i++) assert.ok(n(l[i - 1]) >= n(l[i])); });
test('liste tema maarif', () => { const b = makeBrain({ unitOf: id => ({ unitNum: id % 2 ? 3 : 4 }) });
  b.list({ unit: 3 }, snap({ module: 'maarif' })).forEach(w => assert.equal(w.id % 2, 1)); });
```

  Yardımcılar: `byEn(en)`, `sampleWords(n)` (her modülden sabit seçilmiş kelimeler), `seeded(n)` (deterministik rastgele). `patch` seçeneği, belirtilen kelimenin bir kopyasını değiştirir.

- [ ] **Step 3: Uygula.**
  - `ydsStats` 6 tam sayı değilse ya da `n[0] !== n[1]+n[2]+n[3]+n[4]` ise `count` ve `exams` `null` olur.
  - `samples`: `ydsExample` içinden "YIL Ay · S.xx …" parçaları ayrıştırılır, en fazla 4 tane.
  - POS normalleştirme: `noun/isim`→noun, `verb/fiil`→verb, `adjective/sıfat`→adjective, `adverb/zarf`→adverb, diğerleri `other`.
  - Mini test soru tipleri, öncelik sırasıyla:
    - `meaning`: en → tr seçimi
    - `reverse`: tr → en seçimi
    - `cloze`: `example` içinde kelime (`\b<en>[a-z]*\b`) geçiyorsa boşluklu örnek cümle
    - `definition`: cloze yapılamıyorsa üçüncü soru budur. Kelimenin `definition` alanı varsa ve `tr`'den farklıysa prompt bu İngilizce tanımdır. Değilse prompt "'<tr>' anlamına gelen kelime hangisi?" olur ve seçenekler `reverse`'tekilerden farklı çeldiricilerle kurulur. Böylece 3 soru tipi her zaman birbirinden farklı olur.
  - Çeldiriciler: 3 tane. Önce aynı modül, aynı POS ve aynı CEFR'den seçilir. Yetmezse aynı modül ve aynı POS, o da yetmezse aynı modül. Şık metni doğru cevapla ya da birbiriyle (normalize edilmiş halde) aynı olan adaylar atlanır.
  - `list`:
    - `module` verilmemişse `user.module` kullanılır.
    - `unit` yalnızca maarif'te, `unitOf` üzerinden çalışır. Oxford ve YDS'de `unit` filtresi boş liste döndürür, panel bunun için `t('listUnitUnsupported')` mesajını gösterir.
    - `sort:'yds'` sıralaması `ydsStats[0]` değerine göre azalandır, geçersiz olanlar sona gider.

- [ ] **Step 2/4: Çalıştır** (önce FAIL, sonra PASS).

- [ ] **Step 5: Commit** — `feat(mentor): öğretmen — kelime kartı, 3 soruluk mini test, filtreli liste`

---

### Task 6: app.js entegrasyonu — olay kancaları, ilerleme yazımı, haftalık şerit, yedek ve sıfırlama

**Files:**
- Modify `app.js` şu noktalarda:
  - `Buddy` init
  - `handleQuizAnswer` (~8283)
  - konuşma quiz'i (~8570–8606)
  - `markFlashcardSRS` (~8681)
  - `toggleLearned` (~2020)
  - `recordMistakeSuccess` (~2775)
  - quiz bitişi (~6131–6158)
  - `startQuiz` (~8154; yeni `mentor_set` kaynağı)
  - ana sayfa haftalık şerit (~4984–4996)
  - `exportProgress`, `handleImportFile` ve `resetProgress` (~1807–1905)
  - `window.APP` dışa aktarımları
- Test: `tests/e2e_test_runner.js` (yeni kategori `'Mentor 2.0'`)

**Interfaces:**
- Consumes: Task 1–5'teki tüm `brain.*` fonksiyonları.
- Produces:
  - `Buddy.brain()` → `Brain` (tembel kurulur). `deps` şöyle bağlanır:
    - `store` localStorage'ı sarar
    - `today` → `getTodayDateString()`
    - `hour` → `new Date().getHours()`
    - `modulePool(mod)` → maarif için `getActiveGradePool()`, diğerleri için `WORDS_DATA.filter(isYDSWord | isOxfordWord)`
    - `unitOf` → `gradeWordMeta`
  - `Buddy.snap()` → `UserSnap`. `getSRSStats()`, `getMistakeStats()` ve bugünkü gün kelimelerinin öğrenilmemiş sayısından kurulur.
  - `Buddy.onAnswer(wordId, correct, ctx)`, `Buddy.onStudy()`, `Buddy.onRecovered()`, `Buddy.onQuizEnd(summary)`
  - `Buddy.nudge(text)`: düğmesiz, `×` gizli, 3,5 sn sonra kaybolan kısa balon. Odak almaz.
  - `applyMentorQuizResult(wordId, allCorrect) → void`
  - `startMentorQuiz(wordIds:number[]) → void`
  - `getMentorStudiedDays() → Set<string>`
  - Hepsi `window.APP` üzerinden de erişilebilir.

- [ ] **Step 1: Başarısız e2e testlerini yaz**

```js
registerTest(4, 'Mentor 2.0', 'test_mentor2_quiz_answers_logged_and_nudge', () => {
  const env = createFreshAppEnvironment(); /* startQuiz ile 3 soruluk test kur; 3 kez yanlış şık seç (handleQuizAnswer) */
  // beklenti: localStorage mk_mentor_log bugünün a===3, c===0; lb-bubble metni /doğal/ içerir; lb-bubble içinde .lb-btn yok
});
registerTest(2, 'Mentor 2.0', 'test_mentor2_levelup_not_in_weak_data', () => { /* source notebook_levelup ile yanlış → log x boş, a===1, SRS/mistakes değişmedi */ });
registerTest(3, 'Mentor 2.0', 'test_mentor2_flashcard_marks_studied_only', () => { /* markFlashcardSRS(id,1) → log s===1, a===0 */ });
registerTest(3, 'Mentor 2.0', 'test_mentor2_mini_quiz_new_word_not_learned', () => {
  // hiç çalışılmamış id: applyMentorQuizResult(id,true) → learned.has(id)===false, srs[id].state==='learning', srs[id].nextReview===yarın
  // çalışılmış (learned) id: applyMentorQuizResult(id,true) → srs[id] calculateSRS(id,4) ile aynı; applyMentorQuizResult(id2,false) → mistakes[id2].context==='mentor'
});
registerTest(3, 'Mentor 2.0', 'test_mentor2_quiz_end_replaces_quizPass', () => { /* testi %100 bitir → Buddy.react('quizPass') çağrılmaz, balon onQuizEnd metnini gösterir */ });
registerTest(2, 'Mentor 2.0', 'test_mentor2_export_import_reset_include_mentor_keys', () => {
  // exportProgress payload.userData.mentorLog/mentorFlags içerir; resetProgress kaldırılacak anahtarlar mk_mentor_log ve mk_mentor_flags içerir
});
registerTest(3, 'Mentor 2.0', 'test_mentor2_home_strip_uses_mentor_days', () => { /* mk_mentor_log'da dün s=1 → ana sayfa .hw-day.is-done sayısı ≥1 (activityLog boşken) */ });
registerTest(2, 'Mentor 2.0', 'test_mentor2_no_autopanel_on_open', () => { /* mk_buddy_seen=1 ve bekleyen tekrarlarla açılış → lb-concierge is-on DEĞİL; lb-ping görünür ve sayı ≥1 */ });
```

  Her testin gövdesi, runner'daki mevcut quiz ve flashcard testlerinin kurulum kalıbıyla yazılır, yorumlardaki beklentileri `assert*` ile sınar. Zamanlayıcıya bağlı balonlar için mevcut Mentor testlerindeki bekleme kalıbı kullanılır.

- [ ] **Step 2: Çalıştır ve başarısız olduğunu gör.** Run: `node tests/e2e_test_runner.js --filter=mentor2`.

- [ ] **Step 3: Kancaları uygula**
  - `handleQuizAnswer` ve konuşma quiz'i:
    - `ctx = source === 'notebook_levelup' ? 'levelup' : 'quiz'`
    - `sid`, `STATE.quizState.mentorSid`'den alınır. Yoksa `Date.now()` atanır ve kaydedilir.
    - Yanlış cevapta `STATE.quizState.mentorWrong` (dizi) içine id eklenir.
    - Dönen `nudge` varsa `Buddy.nudge`'a gönderilir.
  - Quiz bitişi:
    - `Buddy.react('quizPass')` bloğu kaldırılır, yerine `Buddy.onQuizEnd({sid, total, correct: score, wrongIds: mentorWrong||[]})` gelir (700 ms gecikmeyle).
    - `onQuizEnd` milestones da kontrol eder.
    - Kutlamalar sırayla tek balonda birleştirilir.
  - `markFlashcardSRS` ve `toggleLearned` (ekleme yönü) → `Buddy.onStudy()`. `toggleLearned` ayrıca milestones kontrolü yapar.
  - `recordMistakeSuccess` içinde `justCleared` ise → `Buddy.onRecovered()`.
  - `applyMentorQuizResult(wordId, allCorrect)`:
    - Kelimenin `srs` kaydı yoksa ve `learned` içinde değilse ("yeni"):
      - `allCorrect` ise `srs[id] = {interval:1, repetitions:0, easeFactor:2.5, lastReview:bugün, nextReview:yarın, streak:0, state:'learning'}` olur. `learned`'e eklenmez.
      - Değilse `calculateSRS(id,1)` ve `recordMistake(id,'mentor')` çağrılır.
    - Kelime yeni değilse: `allCorrect` ise `calculateSRS(id,4)` ve `recordMistakeSuccess(id)`. Değilse `calculateSRS(id,1)` ve `recordMistake(id,'mentor')`.
    - Her iki durumda da `brain.recordAnswer(id, allCorrect, 'mentor')` ve `saveUserData()` çağrılır.
  - Eylem kimliği eşlemesi (`Buddy.runAction(actionId, payload)`): `MENTOR_COMMANDS` içindeki kimlikler kendi `run` fonksiyonlarını çağırır. `'mentor-quiz'` ise `startMentorQuiz(payload.wordIds)` çağırır. Bilinmeyen bir kimlik hiçbir şey yapmaz ve `console.warn` yazar.
  - `startMentorQuiz(ids)`: `STATE.mentorQuizIds = ids` ve `startQuiz('mentor_set')`.
    - `startQuiz` içinde `mentor_set` kaynağı `pool = WORDS_DATA.filter(w => ids.includes(w.id))` olur.
    - "En az 4 kelime" kuralından `srs_due` ve `mistakes` gibi muaf tutulur.
  - Haftalık şerit: `activeDays`, `getMentorStudiedDays()` ile `activityLog` günlerinin birleşimi olur. Koddaki `shortcut:` yorumu kaldırılır.
  - Yedek ve sıfırlama:
    - `exportProgress` `userData`'ya `mentorLog` ve `mentorFlags` ekler (ham JSON nesneleri).
    - `handleImportFile` bunları varsa geri yazar.
    - `resetProgress` `keysToRemove` listesine `'mk_mentor_log'` ve `'mk_mentor_flags'` ekler.
  - Açılış: `Buddy.init` → `brain.backfill(snap())`. `lb-ping`, mevcut gizleme mantığı yerine `brain.badgeCount(snap())` değerini gösterir: 0 ise gizli, değilse sayı.
  - `onView` ipuçları: `quiz` ve `flashcard` ekranlarında `say(TIPS[v], [], {})` olur (düğmesiz, kendiliğinden kaybolur). Diğer ekranlar "Anladım" düğmesini korur.

- [ ] **Step 4: Doğrula.** Run: `node tests/e2e_test_runner.js --strict`. Expected: tüm testler PASS (eski 197 test ve yeniler).

- [ ] **Step 5: Commit** — `feat(mentor): app.js olay kancaları, mentor mini test ilerleme yazımı, haftalık şerit ve yedekleme`

---

### Task 7: Mentor paneli — plan, karne, kelime kartı, mini test, liste görünümleri

**Files:** Modify `app.js` (`Buddy`: `cgBuild`, `renderSug`, `renderList`, `selectItem`, yeni render fonksiyonları) ve `app.css` (`#lb-root` bölümü, ~7639+). Test: `tests/e2e_test_runner.js`.

**Interfaces:**
- Consumes:
  - `brain.parse`, `plan`, `weeklyReport`, `weakSpot`, `wordCard`, `miniQuiz`, `list`, `reminder`, `t`
  - `applyMentorQuizResult`, `startMentorQuiz`, `speakWord`, `enrollNotebookWord`, `toggleStarred`, `searchDirectory`
- Produces:
  - Panelde `.lb-cg-view` kabı. İçeriği niyete göre şu görünümlerden biri olur: `.lb-plan`, `.lb-report`, `.lb-card`, `.lb-mq` (mini test), `.lb-listv`, ya da mevcut komut `listbox`'ı.
  - `Buddy.showIntent(intent)` (test edilebilirlik için dışa açık).

- [ ] **Step 1: Başarısız e2e testlerini yaz**

```js
registerTest(4, 'Mentor 2.0', 'test_mentor2_panel_plan_on_open', () => { /* bekleyen 2 tekrar → openConcierge → .lb-plan görünür, "2" ve 'Başlat' düğmesi; tıklayınca startSRSDueQuiz çağrılır (quizState.source==='srs_due') */ });
registerTest(4, 'Mentor 2.0', 'test_mentor2_define_shows_card_and_speaks', () => { /* girişe "threshold ne demek" + Enter → .lb-card içinde 'eşik'; telaffuz düğmesi → env.spokenUtterances son öğe 'threshold' */ });
registerTest(4, 'Mentor 2.0', 'test_mentor2_mini_quiz_flow', () => { /* kartta 'Beni sına' → 3 soru sırayla; hepsi doğru → sonuç metni; srs[id].state==='learning' ve learned'e eklenmedi */ });
registerTest(3, 'Mentor 2.0', 'test_mentor2_did_you_mean', () => { /* "threshhold" → 'Bunu mu demek istedin' + threshold seçeneği; seçince kart */ });
registerTest(3, 'Mentor 2.0', 'test_mentor2_report_maarif_no_jargon', () => { /* maarif modülünde 'karnem' → .lb-report metni CEFR ve % içermez */ });
registerTest(3, 'Mentor 2.0', 'test_mentor2_list_rows_open_card', () => { /* "yds'de en çok çıkan fiiller" → .lb-listv satırları ≤20; ilk satır tıklanınca .lb-card */ });
registerTest(2, 'Mentor 2.0', 'test_mentor2_unknown_fallback_and_aria', () => { /* "qqqq" → status bölgesinde geri dönüş metni; listbox çocukları yalnızca role=option; Escape paneli kapatır */ });
```

- [ ] **Step 2: Çalıştır ve başarısız olduğunu gör.**

- [ ] **Step 3: Uygula**
  - Panel düzeni yukarıdan aşağıya:
    - başlık
    - hatırlatma satırı (varsa)
    - `.lb-plan`: plan kalemleri. Her kalemde sayı, Türkçe etiket ve "Başlat" düğmesi bulunur. Plan boşsa `plan.text` gösterilir. Altında "Karnem" ve "Nerede zorlanıyorum?" küçük düğmeleri yer alır.
    - giriş kutusu
    - `cgStatus`
    - `.lb-cg-view`
  - Eski öneri çipleri kaldırılır. `buildSuggestions` içindeki modüller arası öneri (`sg-cross`), plan boşken plan alanında tek satır olarak kalır.
  - Enter ya da girişte 300 ms debounce → `brain.parse`. Niyete göre görünüm:
    - `define` → `.lb-card`. İçeriği: en, IPA, tr, tanım, örnek, YDS satırı ("YDS'de N kez çıktı · M sınavda" ve örnek künyeler), durum rozeti. Eylemler: Dinle (`speakWord`), Beni sına, Defterime ekle (`enrollNotebookWord`), Favori (`toggleStarred`), Sözlükte aç (`switchView('directory')` ve `searchDirectory`).
    - `quiz_word` → doğrudan `.lb-mq`.
    - `plan`, `report` ve `weak` → ilgili görünüm. Zayıf nokta "Bu kelimeleri çalış" düğmesiyle `startMentorQuiz(wordIds)` çağırır.
    - `list` → satırlar. Her satır tıklanınca kart açılır.
    - `command` → mevcut listbox davranışı.
    - `unknown` → mevcut geri dönüş.
    - `didYouMean` → status metni ve tek seçenek.
  - `.lb-mq`: soru metni ve şık düğmeleri, ilerleme "1/3". Cevaptan sonra doğru/yanlış renklendirilir, 700 ms sonra sonraki soruya geçilir. Bitince `applyMentorQuizResult(id, hepsiDoğru)` çağrılır, `t('mqDone', ...)` metni ve "Tekrar" ile "Kapat" düğmeleri gösterilir. Soru değişince odak ilk şıkka taşınır, `aria-live` ile "Soru 2/3" duyurulur.
  - Test sonu konuşması (`onQuizEnd`) balonda gösterilir. Eylem varsa "Yanlışları çalış" düğmesi `startMentorQuiz` çağırır. Test bittiği için düğme serbesttir.
  - CSS:
    - Yeni bölümler mevcut `lb-*` token'ları ve DESIGN.md radius değerleriyle yazılır: kart 24px, iç öğeler 16px, düğmeler pill.
    - Panel `max-height: min(80vh, 640px)` ve `overflow:auto`.
    - Koyu tema için `[data-theme="dark"]` karşılıkları yazılır.
    - `prefers-reduced-motion` açıkken geçiş animasyonu olmaz.
    - Mobilde (≤ 600px) panel tam genişlikte alt sayfa gibi açılır.
  - Kısa balon (`nudge`) için `.lb-bubble.is-nudge`: `×` gizli, daha küçük.

- [ ] **Step 4: Doğrula.** Run: `node tests/e2e_test_runner.js --strict`. Expected: 0 fail. (`scripts/a11y-check.js` bir tarayıcı konsolu betiğidir. Task 8'de panel açıkken Playwright `page.evaluate` ile çalıştırılır.)

- [ ] **Step 5: Commit** — `feat(mentor): panel görünümleri — plan, karne, kelime kartı, mini test, liste`

---

### Task 8: Paket, önbellek ve gerçek tarayıcıda doğrulama

**Files:** Modify `Learnish_Tek_Dosya_Web_App.html` (üretilir), `index.html` (`?v=`), `service-worker.js` (`CACHE_NAME`). Geçici bir Playwright betiği yazılır, repoya girmez.

- [ ] **Step 1:** Run: `python3 build.py --bundle && python3 build.py --check`. Expected: "%100 senkronize", exit 0. `index.html`'de `mentor.js?v=<8 hex>` görünmeli.
- [ ] **Step 2:** Run: `node --test tests/mentor_unit_test.js && node tests/e2e_test_runner.js --strict`. Expected: hepsi PASS.
- [ ] **Step 3: Gerçek tarayıcı kontrolü.** Playwright (önceden kurulu Chromium) ile `Learnish_Tek_Dosya_Web_App.html` `file://` üzerinden açılır. `page.route('**', ...)` ile `file:` dışındaki her istek reddedilir ve sayılır.
  - Senaryo:
    1. Mentor'a tıkla
    2. "threshold ne demek" yaz, kart görünsün
    3. "Beni sına" ile 3 soruyu cevapla
    4. "karnem" yaz
    5. Günlük teste gir, 3 yanlış ver ve nudge balonunu gör (düğmesiz)
    6. Testi bitir ve konuşmayı gör
  - Beklenti: konsolda hata yok, engellenen istek sayısı 0 (Google Fonts hariç; çevrimdışında zaten düşer, sayılmaz).
  - 1440×900 ve 390×844 boyutlarında, açık ve koyu temada panel ekran görüntüleri alınır. Taşan metin ya da kırık ızgara varsa düzeltilir.
  - Panel açık durumdayken (kart, mini test ve karne görünümlerinde) `scripts/a11y-check.js` içeriği `page.evaluate` ile çalıştırılır. Mentor öğelerine (`lb-` sınıfları) ait `contrast` ve `tap` kayıtları boş olmalı.
- [ ] **Step 4: Commit** — `chore(mentor): tek dosya paketi ve önbellek sürümü`
