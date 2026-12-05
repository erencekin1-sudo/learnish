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
