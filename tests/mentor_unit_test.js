const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sb = { window: {}, globalThis: {} };
sb.window = sb; sb.globalThis = sb;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'words-data.js'), 'utf8'), sb);
const WORDS = sb.WORDS_DATA;

const COMMANDS = [
  { id: 'continue-daily', label: 'Bugünün çalışmasına git', keywords: ['bugun', 'gunluk', 'calisma', 'devam', 'basla', 'daily'], type: 'action' },
  { id: 'daily-flashcards', label: 'Günün kartlarını çalış', keywords: ['kart', 'flashcard', 'gunluk', 'calis'], type: 'action' },
  { id: 'daily-quiz', label: 'Günün testini çöz', keywords: ['test', 'quiz', 'sinav', 'gunluk', 'coz'], type: 'action' },
  { id: 'srs-flashcards', label: 'Tekrar zamanı gelen kartlar', keywords: ['tekrar', 'srs', 'kart', 'flashcard', 'gelen'], type: 'action' },
  { id: 'srs-quiz', label: 'Tekrar zamanı gelenleri test et', keywords: ['tekrar', 'srs', 'test', 'quiz', 'sinav', 'gelen'], type: 'action' },
  { id: 'mistakes-flashcards', label: 'Yanlışlarımı kartlarla tekrar et', keywords: ['yanlis', 'hata', 'kart', 'flashcard', 'tekrar'], type: 'action' },
  { id: 'mistakes-quiz', label: 'Yanlışlarımı test et', keywords: ['yanlis', 'hata', 'test', 'quiz', 'sinav'], type: 'action' },
  { id: 'study-modes', label: 'Çalışma modlarını aç', keywords: ['mod', 'calisma', 'secenek', 'modlar'], type: 'action' },
  { id: 'open-directory', label: 'Sözlüğü (kelime kütüphanesi) aç', keywords: ['sozluk', 'kelime', 'kutuphane', 'ara', 'directory', 'liste'], type: 'action' },
  { id: 'open-stats', label: 'İstatistiklerime bak', keywords: ['istatistik', 'ilerleme', 'analiz', 'stats', 'durum'], type: 'action' },
  { id: 'curriculum', label: 'Müfredatı görüntüle', keywords: ['mufredat', 'tema', 'unite', 'program', 'curriculum'], type: 'action' },
  { id: 'pdf-studio', label: 'PDF / çalışma kağıdı stüdyosu', keywords: ['pdf', 'calisma', 'kagidi', 'worksheet', 'yazdir', 'cikti'], type: 'action' },
  { id: 'speech-coach', label: 'Telaffuz / konuşma koçunu aç', keywords: ['telaffuz', 'konusma', 'koc', 'ses', 'speaking', 'pronunciation'], type: 'action' },
  { id: 'module-maarif', label: 'Maarif (5. sınıf) modülüne geç', keywords: ['maarif', 'meb', 'modul', '5', 'sinif', 'gec'], type: 'action' },
  { id: 'module-yds', label: 'YDS / YÖKDİL modülüne geç', keywords: ['yds', 'yokdil', 'akademik', 'modul', 'gec'], type: 'action' },
  { id: 'module-oxford', label: 'Oxford 5000 modülüne geç', keywords: ['oxford', '5000', 'cefr', 'modul', 'gec'], type: 'action' },
  { id: 'settings', label: 'Ayarları aç (aksan, hız, tema)', keywords: ['ayar', 'aksan', 'hiz', 'tema', 'settings', 'koyu', ' acik'], type: 'action' },
  { id: 'feedback', label: 'Geri bildirim gönder', keywords: ['geri', 'bildirim', 'oneri', 'hata', 'iletisim', 'feedback'], type: 'action' },
  { id: 'reset-progress', label: 'İlerlememi sıfırla (ayarlardan)', keywords: ['sifirla', 'reset', 'sil', 'temizle', 'ilerleme'], type: 'action' },
  { id: 'guide-flashcard-flip', label: 'Kartı nasıl çeviririm?', keywords: ['kart', 'cevir', 'flip', 'nasil', 'flashcard'], type: 'guide' },
  { id: 'guide-listen', label: 'Telaffuzu nasıl dinlerim?', keywords: ['telaffuz', 'dinle', 'ses', 'nasil', 'oku'], type: 'guide' },
  { id: 'guide-mistakes', label: 'Yanlışlarımı nerede görürüm?', keywords: ['yanlis', 'hata', 'nerede', 'gor', 'nasil'], type: 'guide' },
  { id: 'guide-backup', label: 'İlerlememi nasıl yedeklerim?', keywords: ['yedek', 'kaydet', 'disa', 'aktar', 'backup', 'nasil'], type: 'guide' }
];

const snap = over => Object.assign({ module: 'yds', learned: new Set(), srs: {}, mistakes: {}, dueCount: 0, activeMistakes: 0, todayNewCount: 0 }, over);

const ydsPool = () => WORDS.filter(w => w.isYds);
const yds = suf => WORDS.filter(w => w.cat === 'YDS & YÖKDİL (' + suf + ')');

function makeBrain(overrides) {
  const MENTOR = require('../mentor.js');
  const patch = (overrides && overrides.patch) || {};
  const words = WORDS.map(w => (patch[w.en] ? Object.assign({}, w, patch[w.en]) : w));
  const m = new Map(Object.entries((overrides && overrides.initial) || {}));
  return MENTOR.createBrain(Object.assign({
    words,
    store: { get: k => (m.has(k) ? m.get(k) : null), set: (k, v) => { m.set(k, String(v)); } },
    today: () => '2026-12-04', hour: () => 10,
    commands: COMMANDS, modulePool: m => (m === 'yds' ? ydsPool() : WORDS), unitOf: () => null
  }, overrides, overrides && overrides.words ? {} : { words }));
}

const byEn = en => WORDS.find(w => w.en === en);
const seeded = n => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; };
const sampleWords = k => ['maarif', 'yds', 'oxford'].flatMap(m => { const p = WORDS.filter(w => (m === 'maarif' ? w.isMaarif : m === 'yds' ? w.isYds : w.isOxford)); return p.filter((_, i) => i % Math.floor(p.length / k) === 0); });

test('normalize türkçe', () => { const b = makeBrain();
  assert.equal(b.normalize('ŞINAV'), 'sinav'); assert.equal(b.normalize("  Çok   Güzel! "), 'cok guzel'); });
test('findWord tam eşleşme', () => { const r = makeBrain().findWord('threshold');
  assert.equal(r.word.en, 'threshold'); assert.equal(r.exact, true); });
test('findWord türkçe ek', () => { const b = makeBrain();
  ["threshold'u", 'THRESHOLDU', "threshold'un"].forEach(q => assert.equal(b.findWord(q).word.en, 'threshold')); });
test('findWord en uzun ek değil, ilk geçerli kök', () => assert.equal(makeBrain().findWord('abandonun').word.en, 'abandon'));
test('findWord tek harf hata', () => { const r = makeBrain().findWord('threshhold');
  assert.equal(r.word.en, 'threshold'); assert.equal(r.exact, false); });
test('findWord çok kelimeli kalıp', () => assert.equal(makeBrain().findWord('take into account').exact, true));
test('findWord yok', () => assert.equal(makeBrain().findWord('zzqxw'), null));
test('wordById', () => { const b = makeBrain(); assert.equal(b.wordById(WORDS[0].id), WORDS[0]); assert.equal(b.wordById(-5), null); });
test('t ton ve geri düşüş', () => { const b = makeBrain();
  assert.match(b.t('nudge3', 'maarif'), /doğal/); assert.equal(b.t('nudge3', 'unknownmod'), b.t('nudge3', 'oxford')); });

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
test('matchCommands en çok 6, azalan', () => { const r = makeBrain().matchCommands('kart tekrar test'); assert.ok(r.length <= 6);
  for (let k = 1; k < r.length; k++) assert.ok(r[k - 1].score >= r[k].score); });
test('plan sınırı: plant/planet kelime', () => {
  const a = P('plant ne demek'); assert.equal(a.type, 'define'); assert.equal(a.word.en, 'plant');
  const b = P('planet'); assert.equal(b.type, 'define'); assert.equal(b.word.en, 'planet');
  assert.equal(P('plan').type, 'plan'); });

test('3 yanlışta nudge, oturumda en fazla 2', () => { const b = makeBrain();
  assert.equal(b.recordAnswer(1, false, 'quiz', 's1'), null); assert.equal(b.recordAnswer(2, false, 'quiz', 's1'), null);
  assert.ok(b.recordAnswer(3, false, 'quiz', 's1').nudge);
  assert.equal(b.recordAnswer(4, false, 'quiz', 's1'), null);
  b.recordAnswer(5, true, 'quiz', 's1'); [6,7].forEach(id => b.recordAnswer(id, false, 'quiz', 's1'));
  assert.ok(b.recordAnswer(8, false, 'quiz', 's1').nudge);
  b.recordAnswer(9, true, 'quiz', 's1'); [10,11].forEach(id => b.recordAnswer(id, false, 'quiz', 's1'));
  assert.equal(b.recordAnswer(12, false, 'quiz', 's1'), null);
  [13,14].forEach(id => b.recordAnswer(id, false, 'quiz', 's2')); assert.ok(b.recordAnswer(15, false, 'quiz', 's2').nudge); });
test('nudge yalnızca quiz', () => { const b = makeBrain(); [1,2,3].forEach(id => assert.equal(b.recordAnswer(id, false, 'mentor'), null)); });
test('levelup x yazmaz', () => { const b = makeBrain(); b.recordAnswer(7, false, 'levelup');
  const s = b.dayStats('2026-12-04', '2026-12-04'); assert.equal(s.answered, 1); assert.deepEqual(s.byWord, {}); });
test('dayStats toplamları ve recovered', () => { const b = makeBrain();
  b.recordAnswer(1, true, 'quiz'); b.recordAnswer(1, false, 'mentor'); b.recordRecovered();
  const s = b.dayStats('2026-12-01', '2026-12-04');
  assert.equal(s.answered, 2); assert.equal(s.correct, 1); assert.equal(s.recovered, 1); assert.deepEqual(s.byWord, { 1: [1, 1] }); });
test('seri', () => { let clock = '2026-12-01'; const b = makeBrain({ today: () => clock });
  b.recordStudy(); clock = '2026-12-02'; b.recordStudy(); clock = '2026-12-03'; b.recordStudy();
  clock = '2026-12-04'; assert.equal(b.streak(), 3); b.recordStudy(); assert.equal(b.streak(), 4);
  clock = '2026-12-06'; assert.equal(b.streak(), 0); });
test('seri ay sınırı', () => { let clock = '2026-02-27'; const b = makeBrain({ today: () => clock });
  ['2026-02-27', '2026-02-28', '2026-03-01'].forEach(d => { clock = d; b.recordStudy(); }); assert.equal(b.streak(), 3); });
test('backfill srs ve mistakes tarihlerinden, bir kez', () => { const b = makeBrain();
  b.backfill(snap({ srs: { 1: { lastReview: '2026-12-02' } }, mistakes: { 2: { lastWrongDate: '2026-12-03', wrongCount: 1 } } }));
  assert.deepEqual([...b.studiedDays()].sort(), ['2026-12-02', '2026-12-03']);
  b.backfill(snap({ srs: { 1: { lastReview: '2026-11-20' } } })); assert.equal(b.studiedDays().has('2026-11-20'), false); });
test('bozuk log', () => { const b = makeBrain({ initial: { mk_mentor_log: '{bozuk' } });
  assert.equal(b.streak(), 0); b.recordStudy(); assert.equal(b.streak(), 1); });
test('eski biçimli log ve bayraklar çökertmez', () => { const b = makeBrain({ initial: { mk_mentor_log: '{"x":1}', mk_mentor_flags: '[1]' } });
  assert.equal(b.streak(), 0); b.backfill(snap({ srs: { 1: { lastReview: '2026-12-04' } } })); assert.equal(b.streak(), 1); });
test('backfill diğer bayrakları korur', () => { const m = { mk_mentor_flags: '{"seeded":true}' };
  const st = new Map(Object.entries(m)); const b = makeBrain({ store: { get: k => (st.has(k) ? st.get(k) : null), set: (k, v) => st.set(k, String(v)) } });
  b.backfill(snap()); assert.deepEqual(JSON.parse(st.get('mk_mentor_flags')), { seeded: true, backfilled: true }); });
test('60 gün budama', () => { let clock = '2026-09-01'; const b = makeBrain({ today: () => clock }); b.recordStudy();
  clock = '2026-12-04'; b.recordStudy(); assert.equal(b.studiedDays().has('2026-09-01'), false); });
test('nudge metni son backfill modülünden', () => { const b = makeBrain(); b.backfill(snap({ module: 'maarif' }));
  [1, 2].forEach(id => b.recordAnswer(id, false, 'quiz', 's')); assert.equal(b.recordAnswer(3, false, 'quiz', 's').nudge, b.t('nudge3', 'maarif')); });
test('60 gün sınırı: -59 kalır, -60 silinir', () => { let clock = '2026-10-05'; const b = makeBrain({ today: () => clock });
  b.recordStudy(); clock = '2026-10-06'; b.recordStudy(); clock = '2026-12-04'; b.recordStudy();
  const d = b.studiedDays(); assert.equal(d.has('2026-10-06'), true); assert.equal(d.has('2026-10-05'), false); });

test('plan süre ve kalemler', () => { const p = makeBrain().plan(snap({ dueCount: 5, todayNewCount: 10, activeMistakes: 3 }));
  assert.deepEqual(p.items.map(i => [i.kind, i.count, i.actionId]), [['review',5,'srs-quiz'],['new',10,'continue-daily'],['mistakes',3,'mistakes-quiz']]);
  assert.equal(p.minutes, 14); });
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
  pool.slice(600, 1000).forEach(w => learned.add(w.id)); assert.deepEqual(b.milestones(snap({ module: 'yds', learned })), []);
  const b2 = makeBrain(); const l2 = new Set(pool.slice(0, 9).map(w => w.id)); b2.milestones(snap({ module: 'yds', learned: l2 }));
  l2.add(pool[9].id); assert.equal(b2.milestones(snap({ module: 'yds', learned: l2 })).length, 1);
  l2.delete(pool[9].id); l2.add(pool[9].id); assert.equal(b2.milestones(snap({ module: 'yds', learned: l2 })).length, 0); });
test('hatırlatma', () => { let clock = '2026-12-03', h = 19; const b = makeBrain({ today: () => clock, hour: () => h });
  b.recordStudy(); clock = '2026-12-04'; assert.ok(b.reminder(snap({}))); assert.equal(b.reminder(snap({})), null);
  const b2 = makeBrain({ today: () => '2026-12-04', hour: () => 12 }); assert.equal(b2.reminder(snap({})), null); });
test('rozet', () => assert.equal(makeBrain().badgeCount(snap({ dueCount: 4, activeMistakes: 2 })), 2));
test('seri eşiği ve ilk telafi kutlaması', () => { let clock = '2026-12-01'; const b = makeBrain({ today: () => clock });
  assert.deepEqual(b.milestones(snap({})), []);
  for (let i = 1; i <= 7; i++) { clock = '2026-12-0' + i; b.recordStudy(); }
  assert.equal(b.milestones(snap({})).length, 1); assert.equal(b.milestones(snap({})).length, 0);
  b.recordRecovered(); assert.equal(b.milestones(snap({})).length, 1); b.recordRecovered(); assert.equal(b.milestones(snap({})).length, 0); });
test('eşik bayrakları backfilled bayrağını korur', () => { const b = makeBrain(); b.backfill(snap()); b.milestones(snap());
  const b2 = makeBrain({ initial: { mk_mentor_flags: '{"backfilled":true}' } }); b2.milestones(snap({ module: 'yds' }));
  b2.backfill(snap({ srs: { 1: { lastReview: '2026-12-02' } } })); assert.equal(b2.studiedDays().size, 0); });

test('maarif tüm metinler teknik terimsiz', () => { const MENTOR = require('../mentor.js');
  Object.keys(MENTOR.TEXT).forEach(k => assert.doesNotMatch(MENTOR.TEXT[k].maarif, /CEFR|%|\b(noun|verb|adjective|adverb)\b|isim|fiil|sıfat|zarf/i, k)); });
test('maarif etiketi CEFR/tür içermez, havuz dışı kelime zayıf grup olmaz', () => {
  const c2 = WORDS.find(w => w.isMaarif && /\(.*C2\)/.test(w.cat)), mw = [1, 2, 3, 4, 5, 6].map(i => Object.assign({}, c2, { id: 900000 + i, en: 'zzfake' + i })), ox = WORDS.filter(w => !w.isMaarif).slice(0, 8);
  const all = WORDS.concat(mw), b = makeBrain({ words: all, modulePool: m => (m === 'maarif' ? all.filter(w => w.isMaarif) : all) });
  ox.forEach(w => b.recordAnswer(w.id, false, 'quiz', 's')); // outside maarif pool
  assert.equal(b.weakSpot(snap({ module: 'maarif' })), null);
  mw.forEach(w => b.recordAnswer(w.id, false, 'quiz', 's'));
  WORDS.filter(w => w.isMaarif && !/\(.*C2\)/.test(w.cat)).slice(0, 20).forEach(w => b.recordAnswer(w.id, true, 'quiz', 's'));
  const ws = b.weakSpot(snap({ module: 'maarif' })); assert.ok(ws);
  const txt = ws.label + ' ' + b.weeklyReport(snap({ module: 'maarif' })).text + ' ' + b.quizEnd(snap({ module: 'maarif' }), { total: 6, correct: 0, wrongIds: mw.map(w => w.id) }).text;
  assert.doesNotMatch(txt, /CEFR|%|[abc][12]|isim|fiil|sıfat|zarf/i); });

// --- Task 5: teacher ---
test('kart yds sayıları', () => { const b = makeBrain(); const w = byEn('collect'); const c = b.wordCard(w.id, snap({}));
  assert.deepEqual([c.yds.count, c.yds.exams], [13, 7]); assert.ok(c.yds.samples.length >= 1); assert.equal(c.status, 'new'); });
test('kart geçersiz ydsStats sayı göstermez', () => { const b = makeBrain({ patch: { collect: { ydsStats: '1 2' } } });
  const c = b.wordCard(byEn('collect').id, snap({})); assert.equal(c.yds.count, null); });
test('kart durumları', () => { const b = makeBrain(); const id = byEn('threshold').id;
  assert.equal(b.wordCard(id, snap({ mistakes: { [id]: { wrongCount: 1, cleared: false } } })).status, 'mistake');
  assert.equal(b.wordCard(id, snap({ srs: { [id]: { state: 'mastered', interval: 20 } } })).status, 'mastered');
  assert.equal(b.wordCard(id, snap({ srs: { [id]: { state: 'learning', interval: 1 } } })).status, 'learning'); });
test('mini test geçerliliği', () => { const b = makeBrain({ rand: seeded(42) });
  [byEn('threshold'), byEn('assistant'), ...sampleWords(30)].forEach(w => { const qs = b.miniQuiz(w.id);
    assert.equal(qs.length, 3, w.en); assert.equal(new Set(qs.map(q => q.type)).size, 3, w.en + ' tipler farklı');
    qs.forEach(q => { assert.equal(q.options.filter(o => o.correct).length, 1, w.en);
      assert.equal(new Set(q.options.map(o => b.normalize(o.text))).size, q.options.length, w.en);
      assert.ok(q.options.length >= 3, w.en);
      assertNoSharedMeaning(b, w, q); }); }); });
const trToks = (b, tr) => String(tr || '').split(/[;,]/).map(b.normalize).filter(Boolean);
// every wrong option must map to words none of whose tr tokens overlap the target's
function assertNoSharedMeaning(b, w, q) {
  const mine = new Set(trToks(b, w.tr));
  q.options.filter(o => !o.correct).forEach(o => {
    const n = b.normalize(o.text), src = WORDS.filter(v => b.normalize(v.en) === n || b.normalize(String(v.tr).split(';')[0]) === n);
    assert.ok(src.length, w.en + ' kaynak yok: ' + o.text);
    src.forEach(v => { if (v.id !== w.id) assert.ok(!trToks(b, v.tr).some(x => mine.has(x)), w.en + ' ~ ' + v.en + ' ortak anlam'); });
  });
}
test('mini test eş anlamlı sızıntı yok', () => { const b = makeBrain({ rand: seeded(7) });
  [['massive', 'enormous'], ['correction', 'amendment'], ['compelling', 'credible'], ['go', 'do'], ['running', 'race'], ['tell', 'sing']].forEach(([a, c]) => {
    const wa = byEn(a), wc = byEn(c); if (!wa || !wc) return;
    for (let s = 1; s <= 40; s++) { const bb = makeBrain({ rand: seeded(s) });
      [[wa, wc], [wc, wa]].forEach(([t, d]) => bb.miniQuiz(t.id).forEach(q => { assert.ok(!q.options.some(o => !o.correct && (o.text === d.en || (b.normalize(o.text) === b.normalize(String(d.tr).split(';')[0]) && trToks(b, t.tr).includes(b.normalize(o.text))))), t.en + '/' + d.en); })); } }); });
test('maarif kelimesi quiz', () => { const mp = WORDS.filter(w => w.isMaarif), b = makeBrain({ rand: seeded(3), modulePool: m => (m === 'maarif' ? mp : WORDS) });
  mp.filter((_, i) => i % 40 === 0).forEach(w => { const qs = b.miniQuiz(w.id); assert.equal(new Set(qs.map(q => q.type)).size, 3); qs.forEach(q => { assert.ok(q.options.length >= 3); assert.equal(q.options.filter(o => o.correct).length, 1); assertNoSharedMeaning(b, w, q); }); }); });
test('küçük havuz geri düşüş seviyeleri', () => { const w = byEn('threshold');
  const same = WORDS.filter(v => v.isYds && v.pos === w.pos && v.cefr === w.cefr).slice(0, 2).concat([w]);
  const pools = { 'tek kelime': [w], 'aynı poz': same, 'aynı modül az': WORDS.filter(v => v.isYds).slice(0, 2).concat([w]) };
  Object.entries(pools).forEach(([name, pool]) => { const b = makeBrain({ rand: seeded(5), modulePool: () => pool });
    const qs = b.miniQuiz(w.id); assert.equal(qs.length, 3, name); assert.equal(new Set(qs.map(q => q.type)).size, 3, name);
    qs.forEach(q => { assert.ok(q.options.length >= 3, name); assert.equal(q.options.filter(o => o.correct).length, 1, name);
      assert.equal(new Set(q.options.map(o => b.normalize(o.text))).size, q.options.length, name); assertNoSharedMeaning(b, w, q); }); }); });
test('definition geri düşüşü: eksik ya da tr ile aynı tanım', () => {
  const noDef = makeBrain({ patch: { threshold: { example: 'x', definition: '' } } }).miniQuiz(byEn('threshold').id);
  assert.equal(noDef[2].type, 'definition'); assert.match(noDef[2].prompt, /anlamına gelen kelime hangisi\?$/);
  const w = byEn('threshold'), eq = makeBrain({ patch: { threshold: { example: 'x', definition: w.tr } } }).miniQuiz(w.id);
  assert.equal(eq[2].type, 'definition'); assert.match(eq[2].prompt, /anlamına gelen kelime hangisi\?$/);
  const okDef = makeBrain({ patch: { threshold: { example: 'x' } } }).miniQuiz(w.id)[2]; assert.equal(okDef.prompt, w.definition);
  assert.equal(new Set([noDef[1], noDef[2]].flatMap(q => q.options.filter(o => !o.correct).map(o => o.text))).size, 6); });
test('kart durumu: yalnızca learned kümesinde', () => { const id = byEn('threshold').id;
  assert.equal(makeBrain().wordCard(id, snap({ learned: new Set([id]) })).status, 'learning'); });
test('cloze yalnızca örnekte kelime geçiyorsa', () => { const b = makeBrain(); const w = byEn('threshold');
  const cz = b.miniQuiz(w.id).find(q => q.type === 'cloze'); assert.ok(cz); assert.doesNotMatch(cz.prompt, /threshold/i);
  const b2 = makeBrain({ patch: { threshold: { example: 'no match here' } } });
  assert.ok(!b2.miniQuiz(w.id).some(q => q.type === 'cloze')); });
test('liste yds fiil sıklık', () => { const l = makeBrain().list({ module: 'yds', pos: 'verb', sort: 'yds' }, snap({}));
  assert.ok(l.length > 0 && l.length <= 20); const n = w => +w.ydsStats.split(' ')[0];
  for (let i = 1; i < l.length; i++) assert.ok(n(l[i - 1]) >= n(l[i])); });
test('liste tema maarif', () => { const b = makeBrain({ unitOf: id => ({ unitNum: id % 2 ? 3 : 4 }), modulePool: m => (m === 'maarif' ? WORDS.filter(w => w.isMaarif) : WORDS) });
  const l = b.list({ unit: 3 }, snap({ module: 'maarif' })); assert.ok(l.length > 0);
  l.forEach(w => assert.equal(w.id % 2, 1));
  assert.deepEqual(b.list({ unit: 3 }, snap({ module: 'yds' })), []); });
test('listUnitUnsupported üç ton', () => { const b = makeBrain();
  ['maarif', 'yds', 'oxford'].forEach(m => assert.ok(b.t('listUnitUnsupported', m).length > 0)); });
test('backfill: daha önce kurtarılmış yanlış varsa ilk kurtarma kutlanmaz', () => { const b = makeBrain();
  b.backfill(snap({ mistakes: { 2: { lastWrongDate: '2026-12-01', wrongCount: 2, cleared: true } } })); b.milestones(snap());
  b.recordRecovered(); assert.equal(b.milestones(snap()).includes(b.t('msRecovery', 'yds')), false);
  const b2 = makeBrain(); b2.backfill(snap({ mistakes: { 2: { lastWrongDate: '2026-12-01', wrongCount: 1, cleared: false } } })); b2.milestones(snap());
  b2.recordRecovered(); assert.deepEqual(b2.milestones(snap()), [b2.t('msRecovery', 'yds')]); });
test('backfill etkinlik günlerini de çalışılmış sayar', () => { const b = makeBrain();
  b.backfill(snap({ activityDays: ['2026-12-01', 'bozuk'] })); assert.deepEqual([...b.studiedDays()], ['2026-12-01']); });
