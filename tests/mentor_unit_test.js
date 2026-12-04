const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sb = { window: {}, globalThis: {} };
sb.window = sb; sb.globalThis = sb;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'words-data.js'), 'utf8'), sb);
const WORDS = sb.WORDS_DATA;

function makeBrain(overrides) {
  const MENTOR = require('../mentor.js');
  const m = new Map();
  return MENTOR.createBrain(Object.assign({
    words: WORDS,
    store: { get: k => (m.has(k) ? m.get(k) : null), set: (k, v) => { m.set(k, String(v)); } },
    today: () => '2026-12-04', hour: () => 10,
    commands: [], modulePool: () => WORDS, unitOf: () => null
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
