const test = require('node:test');
const assert = require('node:assert');
const { createEngine } = require('../sorubankasi.js');

const mkStore = () => { const m = new Map(); return { get: k => m.has(k) ? m.get(k) : null, set: (k, v) => m.set(k, v) }; };
const lcg = (seed = 1) => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
// per theme n questions; answer = id % 4; every 5th is fixedOrder
const mkQs = (themes, n) => {
  const qs = []; let id = 1;
  for (let t = 1; t <= themes; t++) for (let i = 0; i < n; i++, id++)
    qs.push({ id, source: 's', theme: t, test: 1, no: i + 1, stem: 'S' + id, stemImage: null,
      options: [0, 1, 2, 3].map(k => ({ text: 'o' + k, image: null })), answer: id % 4, fixedOrder: i % 5 === 4, needsReview: false });
  return qs;
};
const mk = (o = {}) => { const store = o.store || mkStore(); return { store, e: createEngine({ questions: o.qs || mkQs(2, 20), store, rng: lcg(o.seed || 7), now: o.now }) }; };
const solve = (e, qs) => { const ids = []; for (let v = e.current(); v; v = e.next()) { ids.push(v.id); const a = qs.find(q => q.id === v.id).answer; const o = v.options.find(x => x.text === 'o' + a); e.answer(o.pick); } return ids; };

test('oturumda tekrar yok', () => {
  const qs = mkQs(2, 20); const { e } = mk({ qs });
  e.start({ theme: 1, count: 10 });
  const ids = solve(e, qs);
  assert.equal(ids.length, 10); assert.equal(new Set(ids).size, 10);
});
test('görülmeyenler önce gelir', () => {
  const qs = mkQs(1, 20); const { e, store } = mk({ qs });
  store.set('sb_seen', JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
  e.start({ theme: 1, count: 10 });
  assert.ok(solve(e, qs).every(id => id > 10));
});
test('tema tükenince sıfırlanır ve döngü sürer', () => {
  const qs = mkQs(1, 10); const { e, store } = mk({ qs });
  store.set('sb_seen', JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8]));
  e.start({ theme: 1, count: 5 });
  const ids = solve(e, qs);
  assert.equal(new Set(ids).size, 5);
  assert.ok(ids.includes(9) && ids.includes(10));
  e.finish();
  assert.ok(JSON.parse(store.get('sb_seen')).length <= 10);
  e.start({ theme: 1, count: 5 });
  assert.equal(solve(e, qs).length, 5);
});
test('istek havuzdan büyükse havuz kadar verir', () => {
  const { e } = mk({ qs: mkQs(2, 6) });
  assert.equal(e.start({ theme: 2, count: 50 }).total, 6);
  assert.equal(e.start({ theme: null, count: 50 }).total, 12);
});
test('fixedOrder karıştırılmaz', () => {
  const qs = mkQs(1, 50).filter(q => q.fixedOrder); const { e } = mk({ qs });
  e.start({ theme: 1, count: qs.length });
  for (let v = e.current(); v; v = e.next()) {
    assert.deepEqual(v.options.map(o => o.text), ['o0', 'o1', 'o2', 'o3']);
    e.answer(qs.find(q => q.id === v.id).answer);
  }
});
test('karıştırmada doğru index izlenir', () => {
  const qs = mkQs(1, 40).filter(q => !q.fixedOrder); const { e } = mk({ qs });
  e.start({ theme: 1, count: qs.length });
  let shuffled = 0;
  for (let v = e.current(); v; v = e.next()) {
    const q = qs.find(x => x.id === v.id);
    assert.deepEqual(v.options.map(o => o.pick), [0, 1, 2, 3]);
    if (v.options[0].text !== 'o0') shuffled++;
    const r = e.answer(v.options.find(o => o.text === 'o' + q.answer).pick);
    assert.deepEqual([r.correct, r.done, r.attempts], [true, true, 1]);
  }
  assert.ok(shuffled > 0);
});
test('yanlış sonra doğru: attempts=2, picks=[yanlış,doğru]', () => {
  const qs = mkQs(1, 5); const { e } = mk({ qs });
  e.start({ theme: 1, count: 1 });
  const v = e.current(); const ans = qs.find(q => q.id === v.id).answer;
  const wrong = ((ans + 1) % 4), wp = v.options.find(o => o.text === 'o' + wrong).pick;
  const r1 = e.answer(wp);
  assert.deepEqual(r1, { correct: false, attempts: 1, done: false });
  assert.deepEqual(e.answer(wp), { correct: false, attempts: 1, done: false });
  assert.deepEqual(e.answer(v.options.find(o => o.text === 'o' + ans).pick), { correct: true, attempts: 2, done: true });
  const s = e.finish();
  assert.deepEqual(s.items[0].picks, [wrong, ans]); assert.equal(s.items[0].attempts, 2);
  assert.equal(s.correctFirstTry, 0); assert.equal(s.correctEventually, 1);
});
test('süre ms olarak toplanır', () => {
  const qs = mkQs(1, 5); let t = 1000; const { e } = mk({ qs, now: () => t });
  e.start({ theme: 1, count: 2 });
  for (const dt of [300, 700]) { t += dt; const v = e.current(); e.answer(v.options.find(o => o.text === 'o' + qs.find(q => q.id === v.id).answer).pick); e.next(); }
  const s = e.finish();
  assert.deepEqual(s.items.map(i => i.ms), [300, 700]); assert.equal(s.avgMs, 500);
});
test('bozuk localStorage JSON boş başlar', () => {
  const store = mkStore(); ['sb_seen', 'sb_sessions', 'sb_current'].forEach(k => store.set(k, '{bozuk'));
  const { e } = mk({ store });
  assert.equal(e.resume(), null);
  assert.equal(e.themes()[0].seen, 0);
  e.start({ theme: 1, count: 3 });
  assert.doesNotThrow(() => e.finish());
  assert.equal(JSON.parse(store.get('sb_sessions')).length, 1);
});
test('resume yarım oturumu geri getirir', () => {
  const qs = mkQs(1, 20); const store = mkStore();
  const a = mk({ qs, store }).e; a.start({ theme: 1, count: 4 });
  const v1 = a.current(); a.answer(v1.options.find(o => o.text === 'o' + qs.find(q => q.id === v1.id).answer).pick);
  const v2 = a.next();
  const b = mk({ qs, store, seed: 99 }).e;
  assert.deepEqual(b.resume(), { theme: 1, total: 4 });
  assert.deepEqual(b.current(), v2);
  assert.equal(b.current().position, 2);
  b.finish(); assert.equal(store.get('sb_current'), null);
});
test('themes sayar', () => {
  const { e, store } = mk({ qs: mkQs(2, 3) }); store.set('sb_seen', '[1,2,4]');
  assert.deepEqual(e.themes(), [{ id: 1, count: 3, seen: 2 }, { id: 2, count: 3, seen: 1 }]);
});
