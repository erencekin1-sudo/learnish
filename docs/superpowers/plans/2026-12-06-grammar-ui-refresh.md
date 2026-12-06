# Gramer Ekranları Görsel Yenileme — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Gramer liste/ders/alıştırma/özet ekranlarını uygulamanın imza görsel diliyle (Hero Card, 3 parçalı ilerleme halkası, ilerleme çubuğu, ✓/✗) yeniden çizmek; davranış ve veri aynı kalır.

**Architecture:** Yalnız `app.js` içindeki gramer render bölümü (≈satır 9208–9470: `renderGrammarListHtml`, `renderGrammarLessonHtml`, `renderGrammarPracticeHtml`) ve `app.css` `.gv-*` bloğu (≈satır 8028–8080) değişir. Küçük saf yardımcılar (durum, devam hedefi, halka SVG) aynı bölüme eklenir. `grammar.js` / `grammar-data.js` dokunulmaz.

**Tech Stack:** Saf tarayıcı JS (ES2017), CSS custom properties (`--dp-*`), e2e test koşucusu `tests/e2e_test_runner.js` (sandbox DOM).

**Spec:** `docs/superpowers/specs/2026-12-06-grammar-ui-refresh-design.md` (üst bağlam: `docs/superpowers/specs/2026-12-05-grammar-section-design.md`, `DESIGN.md`)

## Global Constraints

- Palet yalnız mevcut token'larla: `--dp-color-ink` (#171e19), `--dp-color-accent`/`--dp-color-red` (#ca0013, yalnız CTA/kritik), `--dp-color-sage*` (#b7c6c2), krem zemin; yeşil "doğru" için mevcut `--dp-ink-green`. Yeni sabit hex yok, saf siyah yok.
- Radius: kart `--dp-radius-card` (40px), iç kart `--dp-radius-nested` (24px), bento/şık `--dp-radius-bento` (16px), pill `--dp-radius-pill`. Gölge `--dp-shadow-soft-*`. Yazı tipi Nunito (miras).
- Hareket: `0.25s cubic-bezier(0.4, 0, 0.2, 1)`; `@media (prefers-reduced-motion: reduce)` içinde tüm `.gv-*` animasyon/geçişleri kapalı.
- Her dokunulabilir `.gv-*` öğesi en az 44×44px ve `touch-action: manipulation` (commit b118966 kuralı yeni sınıflara genişletilir).
- Renk tek bilgi taşıyıcı değildir: doğru/yanlış her zaman simge (`renderIcon('check')` / `renderIcon('cross')`) + metinle de verilir.
- Halka `aria-hidden="true"`; durum metni ("Yeni" / "n/3" / "Pekişti") görünür ve kartın erişilebilir adında.
- Açık/koyu tema: yalnız token kullanıldığı için `[data-theme="dark"]` otomatik uyar; gerekirse `[data-theme="dark"] .gv-…` kuralı eklenir.
- Mevcut odak yönetimi (`focusGrammarPracticeEl`), `announceStatus` duyuruları ve 1300ms gecikmeli geçiş jetonu (`_grammarSessionToken`) aynen korunur.
- UI düzenlemesinden önce uygulayıcı `../.claude/skills/impeccable/reference/craft-floor.md` dosyasını (İntegral kökünden) okur; yasaklar ve kalite tabanı oradan.
- Bitişte `python3 build.py --bundle && python3 build.py --check` temiz; `node tests/e2e_test_runner.js --strict`, `node --test tests/grammar_unit_test.js tests/mentor_unit_test.js` geçer.

## Review Focus

1. Pekişmiş ama sonra yanlış cevaplanmış yapı (`mastered:true, consecutiveCorrect:0`) → halka tam dolu, etiket "Pekişti" (Task 1 testi `test_grammar_card_status_labels_and_ring`).
2. Hiç ilerleme kaydı olmayan ilk açılış (`mk_grammar_progress` yok) → tüm kartlar "Yeni", hero `0/N pekişti`, Devam et ilk yapıya (Task 1 testi `test_grammar_continue_target_selection`).
3. Tüm yapılar pekişmiş → Devam et düğmesi yok, "Tümü pekişti" metni (Task 1, aynı test).
4. Yanlış cevapta doğru şık da işaretlenir (✓) ve seçilen şık ✗ taşır; ikisi de devre dışı (Task 3 testi `test_grammar_practice_option_marks`).
5. Dar ekran (375px) + koyu tema + 200% yazı boyutu → kart metni taşmaz, halka küçülmez (Task 4 görsel kontrol).

---

### Task 1: Liste ekranı — Hero ilerleme kartı, halkalı yapı kartları, Devam et

**Files:**
- Modify: `app.js` gramer bölümü (`renderGrammarListHtml` ≈9292; yeni yardımcılar onun hemen üstüne)
- Modify: `app.css` `.gv-*` bloğu (liste kuralları: `.gv-list-header`, `.gv-unit*`, `.gv-point-*`, `.gv-mastered-badge` yerine yenileri)
- Test: `tests/e2e_test_runner.js` (mevcut `Gramer` testlerinin sonuna)

**Interfaces:**
- Produces (Task 2–3 kullanır):
  - `grammarPointStatus(progress) -> { kind: 'new'|'partial'|'mastered', filled: 0|1|2|3, label: string }` — `attempts===0` → `{kind:'new', filled:0, label:'Yeni'}`; `mastered` → `{kind:'mastered', filled:3, label:'Pekişti'}`; aksi → `{kind:'partial', filled:min(consecutiveCorrect,3), label:`${filled}/3`}`.
  - `renderGrammarRing(status, size) -> string` — `<svg class="gv-ring gv-ring-<kind>" aria-hidden="true" width=size height=size>` içinde tam 3 `<path class="gv-ring-seg">` yayı (120°'lik, aralarında ~8° boşluk); ilk `filled` tanesi ek olarak `is-filled` sınıfı taşır. `mastered`'da ortada küçük ✓.
  - `grammarContinueTarget(engine, units) -> point|null` — ünite/yapı sırasıyla ilk `kind==='partial' && filled>0`; yoksa ilk `kind!=='mastered'`; hepsi pekiştiyse `null`.

- [ ] **Step 1: Write the failing tests**

```js
registerTest(3, 'Gramer', 'test_grammar_list_hero_shows_mastered_count', () => {
  const probe = createFreshAppEnvironment();
  const pts = probe.sandbox.GRAMMAR_POINTS.filter(p => p.grade === 5);
  const prog = {}; prog[pts[0].id] = { attempts: 3, correct: 3, consecutiveCorrect: 3, mastered: true, lastSeen: null };
  prog[pts[1].id] = { attempts: 4, correct: 3, consecutiveCorrect: 0, mastered: true, lastSeen: null };
  const env = createFreshAppEnvironment({ initialStorage: { mk_grammar_progress: JSON.stringify(prog) } });
  env.APP.switchView('grammar');
  const hero = env.document.querySelector('#view-grammar .gv-hero');
  assert(hero, '.gv-hero kartı olmalı');
  assert(hero.textContent.includes(`2/${pts.length} pekişti`), 'hero pekişen/toplam sayısını göstermeli');
});
registerTest(3, 'Gramer', 'test_grammar_card_status_labels_and_ring', () => {
  // pts[0]: kayıt yok → "Yeni", 0 dolu; pts[1]: {attempts:2, consecutiveCorrect:1, mastered:false} → "1/3", 1 dolu;
  // pts[2]: {attempts:5, consecutiveCorrect:0, mastered:true} → "Pekişti", 3 dolu
  // Her kart: button.gv-point-card[data-point-id], içinde svg.gv-ring (aria-hidden="true") ve tam 3 .gv-ring-seg
  // assertEqual(card.querySelectorAll('.gv-ring-seg.is-filled').length, <0|1|3>)
  // assert(card.getAttribute('aria-label').includes(point.titleTr) && .includes(<label>))
  // assert(card.textContent.includes(<label>))
});
registerTest(3, 'Gramer', 'test_grammar_continue_target_selection', () => {
  // (a) ilerleme yok → .gv-continue-btn onclick içinde `openGrammarPoint(${pts[0].id})`
  // (b) pts[3] partial (consecutiveCorrect:2), pts[0..2] yok → hedef pts[3]
  // (c) tüm grade-5 noktaları mastered → .gv-continue-btn yok, hero metni "Tümü pekişti" içerir
});
```

(İkinci ve üçüncü testlerin gövdesi, birincideki gibi `initialStorage.mk_grammar_progress` ile kurulur; yorumdaki her satır bir `assert`/`assertEqual`'dır.)

- [ ] **Step 2: Run to verify they fail**

Run: `node tests/e2e_test_runner.js --strict 2>&1 | grep -E "test_grammar_(list_hero|card_status|continue_target)"`
Expected: üçü FAIL (`.gv-hero kartı olmalı` vb.)

- [ ] **Step 3: Implement helpers and the new list markup**

`renderGrammarListHtml(engine, units, grades, grade)` imzası aynı kalır. Yapı:
- `.gv-hero` (40px radius, beyaz yüzey, `--dp-shadow-soft-lg`, sağ üstte `--dp-color-sage-bg` dekoratif blob `::before`): 64px `.gv-hero-icon` (16px radius, `renderIcon('bookOpen', 28)`), etiket `GRAMER · {grade}. SINIF` (12px uppercase, `letter-spacing:0.08em`, `--dp-color-ink-subtle`), başlık `Gramer Yapıları` (h2), `{n}/{total} pekişti` metni + `.gv-hero-bar` (8px pill, dolu kısım `--dp-ink-green`, `role="progressbar" aria-valuenow aria-valuemin="0" aria-valuemax={total}`), ve kırmızı `.gv-continue-btn` (pill, min-height 48px, `--dp-color-red`, hover `--dp-color-red-hover`, gölge `--dp-color-red-shadow`) metni `Devam et: {titleTr}` → `onclick="window.APP.openGrammarPoint(id)"`. Hedef `null` ise buton yerine `Tümü pekişti 🎉` satırı. Sınıf seçici (`gradeSwitcherHtml`) hero'nun altına taşınır, davranışı aynı.
- Her ünite: `.gv-unit-title` = `Ünite {n} · {unitTitleTr}` (20px, 800).
- Her yapı: `button.gv-point-card[data-point-id]` (24px radius, `--dp-color-border`, min-height 72px, grid: halka 40px | başlık + durum satırı), `aria-label="{titleTr} — {label}"`. Durum satırı `.gv-status.gv-status-<kind>` (12px bold; new: `--dp-color-ink-subtle`, partial: `--dp-color-ink-muted`, mastered: `--dp-ink-green` + ✓). Hover: kenarlık `--dp-color-sage`, `translateY(-1px)`; focus-visible: 2px `--dp-color-ink` outline.
- Halka CSS: `.gv-ring-seg { stroke: var(--dp-color-sage-border); stroke-width: 4; fill: none; stroke-linecap: round }`, `.is-filled { stroke: var(--dp-ink-green) }`, dolma geçişi yalnız `stroke` rengi için 0.25s (boşalma için animasyon yok: geçiş `.is-filled` eklenirken çalışır, render her seferinde baştan çizildiği için eksilme anlık olur — ek kod gerekmez).
- Eski `.gv-mastered-badge` kuralı ve kullanımı kaldırılır.

- [ ] **Step 4: Run to verify they pass (and old grammar tests still pass)**

Run: `node tests/e2e_test_runner.js --strict 2>&1 | tail -5`
Expected: tüm testler PASS (önceki toplam + 3)

- [ ] **Step 5: Commit**

```bash
git add app.js app.css tests/e2e_test_runner.js
git commit -m "feat(gramer): liste ekranında ilerleme kartı, halkalı yapı kartları ve devam et"
```

---

### Task 2: Ders ekranı

**Files:**
- Modify: `app.js` `renderGrammarLessonHtml` (≈9320)
- Modify: `app.css` `.gv-lesson*`, `.gv-example*`, `.gv-practice-btn`, `.gv-back-btn`
- Test: `tests/e2e_test_runner.js`

**Interfaces:**
- Consumes: `grammarPointStatus`, `renderGrammarRing` (Task 1); `grammarEngine().getProgress(id)`.

- [ ] **Step 1: Write the failing test**

```js
registerTest(3, 'Gramer', 'test_grammar_lesson_header_shows_status', () => {
  // pts[0] için {attempts:2, consecutiveCorrect:2, mastered:false}; openGrammarPoint(pts[0].id)
  // const head = document.querySelector('#view-grammar .gv-lesson-head');
  // assert(head.querySelector('svg.gv-ring')); assertEqual(head.querySelectorAll('.gv-ring-seg.is-filled').length, 2);
  // assert(head.textContent.includes('2/3'));
  // assertEqual(document.querySelectorAll('#view-grammar .gv-example').length, pts[0].examples.length);
  // assert(document.querySelector('#view-grammar .gv-practice-btn'));
});
```

- [ ] **Step 2: Run to verify it fails** — `node tests/e2e_test_runner.js --strict 2>&1 | grep test_grammar_lesson_header` → FAIL

- [ ] **Step 3: Implement**

`.gv-lesson` = 40px radius beyaz kart (mobilde 24px iç boşluk, ≥600px'te 32px). `.gv-back-btn` 44px min yükseklik, `renderIcon('chevronDown')` -90° döndürülmüş ya da mevcut `&larr;` korunur — metin "Listeye Dön" aynen kalır. `.gv-lesson-head`: 48px halka + `h2.gv-lesson-title` + `.gv-status` (Task 1 ile aynı sınıf). Açıklama 17px/1.6, `--dp-color-ink`. Örnekler `.gv-example` → 16px radius, `--dp-color-sage-bg`, solda 3px `--dp-color-sage` şerit; EN 16px 700, TR 14px `--dp-color-ink-muted`. `.gv-practice-btn` kırmızı pill CTA, min-height 52px; `max-width:599px`'ta `width:100%`.

- [ ] **Step 4: Run** — `node tests/e2e_test_runner.js --strict 2>&1 | tail -5` → tümü PASS

- [ ] **Step 5: Commit** — `git commit -am "feat(gramer): ders ekranı kart düzeni ve durum halkası"`

---

### Task 3: Alıştırma ve özet ekranı

**Files:**
- Modify: `app.js` `renderGrammarPracticeHtml` (≈9340)
- Modify: `app.css` `.gv-practice*`, `.gv-option*`, `.gv-feedback*`
- Test: `tests/e2e_test_runner.js`

**Interfaces:**
- Consumes: `grammarPointStatus`, `renderGrammarRing` (Task 1); modül değişkenleri `_grammarFeedback`, `_grammarSessionOutcome`, `_grammarSessionCorrect` (mevcut, değişmez).

- [ ] **Step 1: Write the failing tests**

```js
registerTest(3, 'Gramer', 'test_grammar_practice_progress_segments', () => {
  // openGrammarPoint + startGrammarPractice; n = practiceItems.length
  // const segs = document.querySelectorAll('#view-grammar .gv-step');
  // assertEqual(segs.length, n); assert(segs[0].classList.contains('is-current'));
  // assert(document.querySelector('#view-grammar .gv-steps').getAttribute('aria-label').includes(`1/${n}`));
});
registerTest(3, 'Gramer', 'test_grammar_practice_option_marks', () => {
  // Yanlış şık seçilir: item.options.findIndex(o => !o.correct) → wi, doğru ci
  // const opts = document.querySelectorAll('#view-grammar .gv-option');
  // assert(opts[wi].classList.contains('gv-option-incorrect') && opts[wi].querySelector('.gv-option-mark'));
  // assert(opts[ci].classList.contains('gv-option-correct') && opts[ci].querySelector('.gv-option-mark'));
  // assert(opts[wi].getAttribute('aria-label').includes('yanlış') && opts[ci].getAttribute('aria-label').includes('doğru'));
  // assert(/^\s*Yanlış/.test(document.querySelector('#view-grammar .gv-feedback-title').textContent));
  // Yeni oturumda doğru şık: .gv-feedback-title metni "Doğru!" ile başlar
});
registerTest(3, 'Gramer', 'test_grammar_summary_ring_and_celebration', () => {
  // Hiç kaydı olmayan pts[0]; 3 kez startGrammarPractice + ilk soruyu doğru cevapla (mevcut mastery testindeki desen)
  // Sonra: st = env.APP.getState().grammarView; st.practiceIdx = st.practiceItems.length; env.APP.switchView('grammar');
  // const sum = document.querySelector('#view-grammar .gv-practice-summary');
  // assert(sum.querySelector('svg.gv-ring')); assert(sum.classList.contains('is-celebrate'), 'justMastered kutlama sınıfı');
  // assert(sum.querySelector('h2[tabindex="-1"]'), 'odak hedefi korunmalı');
});
```

- [ ] **Step 2: Run to verify they fail** — `node tests/e2e_test_runner.js --strict 2>&1 | grep -E "test_grammar_(practice_progress|practice_option|summary_ring)"` → FAIL

- [ ] **Step 3: Implement**

- Üst satır: `.gv-back-btn` + `.gv-practice-title` (yapı adı) ve `.gv-steps` (`role="img"`, `aria-label="Soru {i+1}/{n}"`): n adet `.gv-step` pill segment (6px yükseklik, eşit genişlik, gap 6px); cevaplanmış `is-done` (`--dp-ink-green`), o anki `is-current` (`--dp-color-ink`), kalanlar `--dp-color-sage-border`. Geribildirim karesinde o anki segment sonuca göre `is-done`/`is-wrong` (`--dp-color-red`) olur.
- Soru `h3.gv-practice-prompt` 20px 800, beyaz 24px-radius kart içinde.
- Şıklar `.gv-option` min-height 56px, 16px radius, 2px kenarlık `--dp-color-border`, sağda boş 28px `.gv-option-mark` yuvası. Geri bildirimde: doğru şık `gv-option-correct` (kenarlık `--dp-ink-green`, zemin `rgba(4,120,87,0.10)`, işaret `renderIcon('check', 18)` yeşil daire içinde), yanlış seçilen `gv-option-incorrect` (kenarlık `--dp-color-red`, zemin `--dp-color-red-light`, işaret `renderIcon('cross', 18)`), diğerleri `opacity:0.55`. İşaretli şıkların `aria-label`'ı `{metin} — doğru cevap` / `{metin} — senin cevabın, yanlış`. İşaret girişinde `scale(0.6→1)` 0.25s (reduced-motion'da yok).
- Geri bildirim kutusu `.gv-feedback-explanation` içinde önce `.gv-feedback-title`: doğruysa `✓ Doğru!`, yanlışsa `✗ Yanlış — doğrusu: {doğru şık metni}`; sonra `item.explanationTr`.
- Özet: `.gv-practice-summary` kart; 96px `renderGrammarRing(grammarPointStatus(getProgress(pointId)), 96)`, altında `h2[tabindex="-1"]` (mevcut metin "Alıştırma tamamlandı!"), skor, mevcut `summaryText` cümleleri aynen. `_grammarSessionOutcome==='justMastered'` ise kök sınıfa `is-celebrate`: halka segmentleri sırayla 80ms arayla dolar + `sparkles` ikonu hafif ölçek atımı (reduced-motion'da statik). Düğmeler: "Tekrar Alıştır" kırmızı CTA, "Listeye Dön" ikincil (beyaz pill, sage kenarlık, 44px).

- [ ] **Step 4: Run** — `node tests/e2e_test_runner.js --strict 2>&1 | tail -5` → tümü PASS; `node --test tests/grammar_unit_test.js` → PASS

- [ ] **Step 5: Commit** — `git commit -am "feat(gramer): alıştırma ilerleme çubuğu, ✓/✗ işaretleri ve özet halkası"`

---

### Task 4: Paket, tarayıcı doğrulaması ve cila

**Files:**
- Modify: `app.css` (yalnız doğrulamada bulunan düzeltmeler), `Learnish_Tek_Dosya_Web_App.html`, `index.html`, `service-worker.js` (build.py damgaları)

- [ ] **Step 1: Paketle** — Run: `python3 build.py --bundle && python3 build.py --check` → "in sync"/hatasız çıkış.
- [ ] **Step 2: Tarayıcıda bak** — `index.html`'i yerel sunucuyla aç; Ana Sayfa → Gramer. Her biri için ekran görüntüsü: liste, ders, alıştırma (doğru ve yanlış geri bildirim), özet (justMastered). Genişlikler 375px ve 1280px; açık ve koyu tema (`[data-theme="dark"]`). Ayrıca 375px'te tarayıcı yazı boyutu %200.
- [ ] **Step 3: Kontrol listesi** — konsol hatası 0; tüm `.gv-*` dokunulabilir öğeler ≥44px (`getBoundingClientRect`); metin taşması yok; `prefers-reduced-motion: reduce` emülasyonunda animasyon yok; klavyeyle Tab sırası: hero CTA → kartlar → ders → şıklar; odak halkası görünür; koyu temada halka boş segmentleri ve metinler AA kontrastta.
- [ ] **Step 4: Bulunanları düzelt, Step 1–3'ü bir kez tekrarla.**
- [ ] **Step 5: Tam test** — `node tests/e2e_test_runner.js --strict` ve `node --test tests/grammar_unit_test.js tests/mentor_unit_test.js` → tümü PASS.
- [ ] **Step 6: Commit** — `git add app.css index.html service-worker.js Learnish_Tek_Dosya_Web_App.html && git commit -m "chore(gramer): görsel yenileme paketi, önbellek sürümü ve tarayıcı cilası"` (ekran görüntüleri repoya girmez).
