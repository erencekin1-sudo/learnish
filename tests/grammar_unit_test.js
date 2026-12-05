const test = require('node:test');
const assert = require('node:assert');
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
