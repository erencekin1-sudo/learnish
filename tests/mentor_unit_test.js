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

function makeBrain(overrides) {
  const MENTOR = require('../mentor.js');
  const m = new Map(Object.entries((overrides && overrides.initial) || {}));
  return MENTOR.createBrain(Object.assign({
    words: WORDS,
    store: { get: k => (m.has(k) ? m.get(k) : null), set: (k, v) => { m.set(k, String(v)); } },
    today: () => '2026-12-04', hour: () => 10,
    commands: COMMANDS, modulePool: () => WORDS, unitOf: () => null
  }, overrides));
}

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
