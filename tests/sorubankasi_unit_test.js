const test = require('node:test');
const assert = require('node:assert');
const { createEngine, buildReport, buildMailto, isValidEmail } = require('../sorubankasi.js');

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

test('erken bitirme yalnız ulaşılan soruları sayar ve seen\'e yalnız onları yazar', () => {
  const qs = mkQs(1, 20); const { e, store } = mk({ qs });
  e.start({ theme: 1, count: 5 });
  const v = e.current(); e.answer(v.options.find(o => o.text === 'o' + qs.find(q => q.id === v.id).answer).pick);
  e.next();
  const s = e.finish();
  assert.equal(s.total, 1); assert.equal(s.items.length, 1); assert.equal(s.byTheme[1].total, 1);
  assert.deepEqual(JSON.parse(store.get('sb_seen')), [v.id]);
});
test('sb_sessions son 200 oturumla sınırlıdır', () => {
  const { e, store } = mk({ qs: mkQs(1, 5) });
  for (let i = 0; i < 205; i++) { e.start({ theme: 1, count: 1 }); e.finish(); }
  assert.equal(JSON.parse(store.get('sb_sessions')).length, 200);
});
test('next() soru bitmeden no-op', () => {
  const { e } = mk({ qs: mkQs(1, 5) });
  e.start({ theme: 1, count: 3 });
  const v = e.current();
  assert.deepEqual(e.next(), v); assert.equal(e.current().position, 1);
});

const sum = { theme: 1, total: 2, correctFirstTry: 1, correctEventually: 2, avgMs: 2500, byTheme: { 1: { total: 2, correctFirstTry: 1 } },
  items: [{ qid: 5, ms: 1000, picks: [2], attempts: 1, correct: true }, { qid: 6, ms: 4000, picks: [1, 2], attempts: 2, correct: true }] };
test('rapor Türkçe, yüzdesiz, seçimler harf', () => {
  const r = buildReport(sum, { studentName: 'Ayşe' });
  assert.ok(r.body.includes('Ayşe') && r.body.includes('1/2') && r.body.includes('2/2'));
  assert.ok(!r.body.includes('%'));
  assert.ok(r.body.includes('B → C'));
  assert.ok(r.subject.includes('Ayşe'));
});
test('csv başlığı ve kaçış', () => {
  const r = buildReport({ ...sum, items: [{ qid: 'a,"b"', ms: 1500, picks: [0, 3], attempts: 2, correct: true }] }, {});
  const [h, row] = r.csv.split('\n');
  assert.equal(h, 'soru,tema,süre_sn,deneme,ilk_denemede_doğru,seçimler');
  assert.ok(row.startsWith('"a,""b""",'));
  assert.ok(row.includes('A → D'));
  assert.ok(!r.csv.startsWith('\uFEFF'));
});
test('mailto iki alıcıyı virgülle birleştirir', () => {
  const m = buildMailto({ to: ['a@b.com', 'c@d.com'], subject: 'Konu ş', body: 'x\ny' });
  assert.ok(m.url.startsWith('mailto:a@b.com,c@d.com?subject=' + encodeURIComponent('Konu ş') + '&body='));
  assert.equal(m.truncated, false);
});
test('body 1800 karakteri aşınca truncated=true ve gövde kesilir', () => {
  const body = Array.from({ length: 300 }, (_, i) => 'satır ' + i).join('\n');
  const m = buildMailto({ to: ['a@b.com'], subject: 's', body });
  assert.equal(m.truncated, true); assert.ok(m.url.length <= 1900);
  assert.ok(decodeURIComponent(m.url).endsWith('… (tamamı için CSV indirin)'));
});
test('geçersiz adres isValidEmail=false', () => {
  for (const s of ['', 'a@b', 'x y@z.com']) assert.equal(isValidEmail(s), false);
  assert.equal(isValidEmail('a@b.co'), true);
});

test('finish() her soruya theme ekler; CSV tema sütunu item.theme kullanır', () => {
  const qs = mkQs(2, 5); const { e } = mk({ qs });
  e.start({ theme: null, count: 6 });
  solve(e, qs);
  const sum = e.finish();
  assert.ok(sum.items.every(it => it.theme === 1 || it.theme === 2));
  const r = buildReport({ ...sum, items: [{ ...sum.items[0], theme: 2 }] }, {});
  assert.equal(r.csv.split('\n')[1].split(',')[1], '2');
});
test('isValidEmail virgül, noktalı virgül, ? ve & içeren yerel kısmı reddeder', () => {
  for (const s of ['a,b@c.com', 'a;b@c.com', 'a?b@c.com', 'a&b@c.com']) assert.equal(isValidEmail(s), false);
});

test('isValidEmail alan kısmında ? & , ; reddeder', () => {
  for (const s of ['a@b.com?cc=x', 'a@b.com&x', 'a@b.com,c@d.com', 'a@b.com;x']) assert.equal(isValidEmail(s), false);
  assert.equal(isValidEmail('ad.soyad@okul.k12.tr'), true);
});

// Dilbilgisi: theme:null + topic; needsReview yalnız ayar açıkken
const mkGrammar = () => mkQs(1, 4).concat([
  ...[1, 2, 3].map(i => ({ id: 'g' + i, source: 'gc5', theme: null, topic: 'Will', test: null, no: i, stem: 'x ____', stemImage: null,
    options: [{ text: 'o0', image: null }, { text: 'o1', image: null }], answer: 1, fixedOrder: false, needsReview: false })),
  ...[1, 2].map(i => ({ id: 'v' + i, source: 'viva5', theme: null, topic: 'Nouns', test: null, no: i, stem: 'y ____', stemImage: null,
    options: [{ text: 'c', image: null }, { text: 'd', image: null }], answer: 0, fixedOrder: false, needsReview: true }))
]);
test('themes yalnız sayısal temaları, topics dilbilgisi konularını sayar', () => {
  const { e } = mk({ qs: mkGrammar() });
  assert.deepEqual(e.themes().map(t => t.id), [1]);
  assert.deepEqual(e.topics(), [{ id: 'Will', count: 3, seen: 0 }]);
});
test('start({topic}) yalnız o konudan; Karışık dilbilgisini almaz', () => {
  const qs = mkGrammar(); const { e } = mk({ qs });
  assert.equal(e.start({ topic: 'Will', count: 10 }).total, 3);
  assert.ok(solve(e, qs).every(id => /^g/.test(id)));
  const s = e.finish();
  assert.equal(s.topic, 'Will');
  assert.match(buildReport(s, {}).body, /Konu: Will/);
  assert.equal(e.start({ theme: null, count: 50 }).total, 4);
});
test('onaysız sorular ayar açılınca havuza girer', () => {
  const { e, store } = mk({ qs: mkGrammar() });
  assert.equal(e.start({ topic: 'Nouns', count: 10 }).total, 0);
  store.set('sb_settings', JSON.stringify({ showUnreviewed: true }));
  assert.deepEqual(e.topics().map(t => t.id), ['Will', 'Nouns']);
  assert.equal(e.start({ topic: 'Nouns', count: 10 }).total, 2);
});
