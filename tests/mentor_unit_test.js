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

function makeBrain(overrides) {
  const MENTOR = require('../mentor.js');
  const m = new Map();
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
