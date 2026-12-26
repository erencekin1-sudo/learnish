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
  e.start({ theme: 1, count: 3 }); e.answer(0);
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
  for (let i = 0; i < 205; i++) { e.start({ theme: 1, count: 1 }); e.answer(0); e.finish(); }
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
  assert.equal(h, 'soru,tema,süre_sn,deneme,ilk_denemede_doğru,seçilen_şık');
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
  assert.equal(r.csv.split('\n')[1].split(',')[1], 'Sınıf Hayatı');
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
test('needsReview soruları her zaman gizli (tema ve konu), ayar etkisiz', () => {
  const qs = mkGrammar(); qs[0].needsReview = true; // sayısal temadaki bir soru
  const { e, store } = mk({ qs });
  store.set('sb_settings', JSON.stringify({ showUnreviewed: true }));
  assert.deepEqual(e.topics().map(t => t.id), ['Will']);
  assert.equal(e.themes()[0].count, 3);
  assert.equal(e.start({ topic: 'Nouns', count: 10 }).total, 0);
  assert.equal(e.start({ theme: 1, count: 10 }).total, 3);
  assert.ok(!solve(e, qs).includes(qs[0].id));
});

test('resume: doğru çözülmüş soruda yanlış şık doğru sayılmaz; current() picks/done verir', () => {
  const qs = mkQs(1, 10); const store = mkStore();
  const a = mk({ qs, store }).e; a.start({ theme: 1, count: 3 });
  const v = a.current(), ans = qs.find(q => q.id === v.id).answer;
  assert.deepEqual([v.picks, v.done], [[], false]);
  const wrong = v.options.find(o => o.text !== 'o' + ans), right = v.options.find(o => o.text === 'o' + ans);
  a.answer(wrong.pick); a.answer(right.pick);
  const b = mk({ qs, store, seed: 5 }).e; b.resume();
  const c = b.current();
  assert.deepEqual(c.picks, [wrong.pick, right.pick]); assert.equal(c.done, true);
  assert.equal(b.answer(wrong.pick).correct, false);
  assert.equal(b.answer(right.pick).correct, true);
});

test('finish(): ulaşılan soru yoksa oturum yazılmaz, sb_current temizlenir', () => {
  const { e, store } = mk({ qs: mkQs(1, 5) });
  e.start({ theme: 1, count: 3 });
  const s = e.finish();
  assert.equal(s.total, 0);
  assert.equal(store.get('sb_sessions'), null);
  assert.equal(store.get('sb_current'), null);
});

test('rapor: okunur soru etiketleri, virgüllü saniye, çözülmedi, tema adı', () => {
  const s = { theme: null, total: 3, correctFirstTry: 1, correctEventually: 1, avgMs: 2500, byTheme: {},
    items: [{ qid: 'hiz5-t3-q7', theme: 2, ms: 2500, picks: [1], attempts: 1, correct: true },
      { qid: 'hiz5-t11-q10', theme: 6, ms: 0, picks: [0], attempts: 1, correct: false },
      { qid: 'gc5-p20-B1', theme: null, ms: 1000, picks: [0], attempts: 1, correct: true }] };
  const r = buildReport({ ...s, topic: 'Will' }, {});
  assert.ok(r.body.includes('Test 3 · Soru 7 | 2,5 sn'));
  assert.ok(r.body.includes('Test 11 · Soru 10 | çözülmedi'));
  assert.ok(r.body.includes('Will · s. 20 · Soru B1'));
  assert.ok(r.body.includes('Ortalama süre: 2,5 saniye'));
  assert.ok(r.body.includes('seçilen şıklar):'));
  const rows = r.csv.split('\n');
  assert.equal(rows[1], 'Test 3 · Soru 7,Sınıf Hayatı,"2,5",1,evet,B');
  assert.equal(rows[2].split(',')[2], 'çözülmedi');
  assert.equal(rows[3].split(',')[1], 'Will');
});

test('isValidEmail # ve % içeren adresleri reddeder', () => {
  for (const s of ['a#b@c.com', 'a%b@c.com', 'a@b#c.com', 'a@b%c.com']) assert.equal(isValidEmail(s), false);
});

// Özgün havuz (scripts/soru_uretici)
const fs = require('fs'), path = require('path');
const SB = require('../sorubankasi.js');
const load = (file, name) => { const window = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', file), 'utf8'))(window); return window[name]; };
const shipped = load('sorubankasi-data.js', 'SORUBANKASI_DATA'), grammar = load('sorubankasi-data-grammar.js', 'SORUBANKASI_DATA_GRAMMAR');
test('yayındaki havuz özgün üreticinin denetimden geçmiş çıktısıdır; yayınevi sorusu yok', () => {
  assert.deepEqual(shipped, JSON.parse(JSON.stringify(require('../scripts/soru_uretici/build.js').build())));
  assert.ok(shipped.questions.every(q => q.source === 'maarif5' && shipped.types[q.type] && q.level && q.options.length === 4));
  assert.equal(new Set(shipped.questions.map(q => q.id)).size, shipped.questions.length);
  const e = createEngine({ questions: shipped.questions, store: mkStore() });
  // Her temada her soru türü bulunur; süzgeçte boş seçenek kalmaz.
  for (let theme = 1; theme <= 8; theme++) Object.keys(shipped.types).forEach(type => assert.ok(e.count({ theme, type }) > 0, theme + type));
  const n = [0, 1, 2, 3].map(a => shipped.questions.filter(q => q.answer === a).length);
  assert.ok(Math.max(...n) - Math.min(...n) <= 8, String(n));
});
test('dilbilgisi ve ünite soruları özgün üreticinin çıktısıdır; 32 başlık, 10 ünite ve tekrar, dengeli cevaplar', () => {
  assert.deepEqual(grammar, JSON.parse(JSON.stringify(require('../scripts/soru_uretici/build.js').buildTopics())));
  assert.ok(grammar.questions.every(q => q.source === 'maarif5' && q.theme === null && q.options.length === 4 && q.explain));
  const topics = createEngine({ questions: grammar.questions, store: mkStore() }).topics(), units = topics.filter(t => t.group === 'unit');
  const heads = topics.filter(t => t.group !== 'unit');
  assert.equal(heads.length, 32); assert.ok(heads.every(t => t.group && t.count >= 32));
  assert.ok(heads.find(t => t.id === 'A / An / The').count >= 60);
  // Miktar başlığında şıklar yalnız some, any, a lot of, a, an olur.
  grammar.questions.filter(q => q.topic === 'Some / Any / A lot of').forEach(q => assert.ok(q.options.every(o => /^(some|any|a lot of|a|an)$/i.test(o.text)), q.id));
  assert.equal(units.length, 11); assert.ok(units.every(t => t.count === 30));
  const n = [0, 1, 2, 3].map(a => grammar.questions.filter(q => q.answer === a).length);
  assert.ok(Math.max(...n) - Math.min(...n) <= 2, String(n));
});
test('hiçbir testte aynı soru iki kez gelmez; istenen sayı havuzu aşarsa hepsi bir kez gelir', () => {
  const all = [...shipped.questions, ...grammar.questions], face = id => { const q = all.find(x => x.id === id); return JSON.stringify([q.visual, q.stem]); };
  assert.equal(new Set(shipped.questions.map(q => JSON.stringify([q.visual, q.stem]))).size, shipped.questions.length);
  assert.equal(new Set(grammar.questions.map(q => JSON.stringify([q.visual, q.stem]))).size, grammar.questions.length);
  const store = mkStore(), e = createEngine({ questions: all, store, rng: lcg(7) });
  for (const o of [{ topic: 'A / An / The', count: 37 }, { topic: 'A / An / The', count: 37 }, { topic: 'Some / Any / A lot of', count: 100 }, { theme: 4, count: 100 }, { count: 100 }]) {
    const total = e.start(o).total, ids = JSON.parse(store.get('sb_current')).items.map(i => i.qid);
    assert.ok(total > 0); assert.equal(total, Math.min(o.count, e.count(o)));
    assert.equal(new Set(ids.map(face)).size, total);
    for (let c = e.current(); c; c = e.next()) while (!e.answer(c.options.findIndex(x => x.text === all.find(q => q.id === c.id).options[all.find(q => q.id === c.id).answer].text)).correct);
    e.finish();
  }
});
test('her soru görseli çizilir ve metin HTML olarak kaçırılır', () => {
  [...shipped.questions, ...grammar.questions].forEach(q => assert.doesNotMatch(SB.visualHtml(q.visual, () => '<svg></svg>'), /undefined|----|NaN/, q.id));
  assert.match(SB.visualHtml({ kind: 'situation', text: '<img onerror=1> ----' }, () => ''), /&lt;img onerror=1&gt; <span class="sbv-blank">/);
});
test('tür ve zorluk süzer; kâğıt oturumu ve görülenleri değiştirmez', () => {
  const store = mkStore(), e = createEngine({ questions: shipped.questions, store, rng: lcg(3) });
  const o = { theme: 2, type: 'table', level: 2, count: 20 };
  const qs = e.sheet(o);
  assert.equal(qs.length, 20); assert.equal(new Set(qs.map(q => q.id)).size, 20);
  assert.ok(qs.every(q => q.theme === 2 && q.type === 'table' && q.level === 2));
  assert.equal(store.get('sb_seen'), null); assert.equal(e.current(), null);
  assert.equal(new Set(e.sheet({ count: 20 }).map(q => q.tpl)).size, 20);
  assert.equal(e.count({ theme: 2, type: 'social', level: 3 }), 0);
  assert.equal(e.start(o).total, 20);
  assert.ok(e.current().visual && e.current().explain);
});
test('rapor özgün soruyu oturumdaki sırasıyla adlandırır', () => {
  const r = buildReport({ ...sum, items: [{ qid: 'm5-t1-abc', theme: 1, ms: 1000, picks: [2], attempts: 1, correct: true }] }, {});
  assert.ok(r.body.includes('Soru 1 | 1 sn') && r.csv.split('\n')[1].startsWith('Soru 1,'));
});

// 2, 3 ve 4. sınıf: Türkçe, resimli, 3 şıklı
const primary = Object.fromEntries([2, 3, 4].map(g => [g, load(`sorubankasi-data-${g}.js`, `SORUBANKASI_DATA_${g}`)])), grade2 = primary[2];
const curriculum = (() => { const window = {}; new Function('window', fs.readFileSync(path.join(__dirname, '..', 'curriculum-data.js'), 'utf8'))(window); return window.CURRICULUM_DATA; })();
for (const grade of [2, 3, 4]) {
const bank = primary[grade], units = curriculum[grade].units, perUnit = { 2: 50, 3: 50, 4: 40 }[grade];
test(grade + '. sınıf: üreticinin çıktısı; her temada eşit soru, 3 farklı şık, dinleme yok, dengeli cevaplar', () => {
  assert.deepEqual(bank, JSON.parse(JSON.stringify(require('../scripts/soru_uretici/build.js')['buildGrade' + grade]())));
  const qs = bank.questions, e = createEngine({ questions: qs, store: mkStore() });
  assert.deepEqual(e.themes().map(t => [t.id, t.count]), units.map(u => [u.unitNum, perUnit]));
  assert.ok(qs.every(q => q.source === 'maarif' + grade && q.lang === 'tr' && q.level === 1 && q.explain && q.options.length === 3 && new Set(q.options.map(o => o.text)).size === 3));
  assert.ok(Object.values(bank.types).every(t => !/dinle/i.test(t)));
  Object.keys(bank.types).forEach(type => assert.ok(e.count({ type }) > 0, type));
  assert.equal(new Set(qs.map(q => JSON.stringify([q.visual, q.stem, q.options.map(o => o.text).sort()]))).size, qs.length);
  const all = [...Object.values(primary).flatMap(b => b.questions), ...shipped.questions, ...grammar.questions].map(q => q.id);
  assert.equal(new Set(all).size, all.length);
  const n = [0, 1, 2].map(a => qs.filter(q => q.answer === a).length);
  assert.ok(Math.max(...n) - Math.min(...n) <= 2, String(n));
});
test(grade + '. sınıf: her temada soruların en az %70’i resimli; her resim çizilir, Türkçe adı vardır ve kaçırılır', () => {
  const pic = q => (q.visual && (q.visual.kind !== 'picture' || q.visual.items.length > 0)) || q.options.some(o => o.art);
  units.forEach(u => { const n = bank.questions.filter(q => q.theme === u.unitNum && pic(q)).length; assert.ok(n >= perUnit * 0.7, u.unitNum + ': ' + n); });
  bank.questions.forEach(q => {
    if (q.visual) assert.doesNotMatch(SB.visualHtml(q.visual, () => ''), /undefined|NaN/, q.id);
    q.options.filter(o => o.art).forEach(o => assert.ok(SB.artHtml(o.art) && o.text));
    assert.ok(q.options.every(o => !!o.art === !!q.options[0].art), 'şıkların ya hepsi resimli ya hiçbiri: ' + q.id);
  });
  const drawn = new Set(JSON.stringify(primary).match(/@[a-z]+/g)), defined = fs.readFileSync(path.join(__dirname, '..', 'sorubankasi.js'), 'utf8').match(/var ART = \{[\s\S]*?\n  \};/)[0].match(/(?<=^    |, )[a-z]+(?=: )/gm);
  assert.deepEqual([...drawn].map(a => a.slice(1)).sort(), defined.sort()); // kullanılmayan çizim kalmaz
  assert.throws(() => SB.artHtml('@yok'));
  assert.doesNotMatch(SB.artHtml('<img src=x>'), /<img/);
});
test(grade + '. sınıf: tema kelimeleri plandan gelir', () => {
  units.filter(u => u.vocabSource === 'plan').forEach(u => {
    const text = JSON.stringify(bank.questions.filter(q => q.theme === u.unitNum)).toLowerCase().replace(/’/g, "'");
    const used = u.targetVocab.filter(w => text.includes(w.replace(/ies$/, '').replace(/oes$/, 'o').replace(/s$/, '')));
    assert.ok(used.length >= u.targetVocab.length * 0.7, `${u.unitNum}: ${u.targetVocab.filter(w => !used.includes(w))}`);
  });
});
}
test('4. sınıf: her soru plandaki bir kazanıma bağlıdır; 47 kazanımın her birinde en az 4 soru var', () => {
  const codes = curriculum[4].units.flatMap(u => u.outcomesList.map(o => o.code)), n = {};
  assert.equal(codes.length, 47);
  primary[4].questions.forEach(q => { assert.ok(codes.includes(q.outcome) && q.outcome.split('.')[1] === String(q.theme), q.id + ' ' + q.outcome); n[q.outcome] = (n[q.outcome] || 0) + 1; });
  codes.forEach(c => assert.ok(n[c] >= 4, `${c}: ${n[c] || 0}`));
});
test('4. sınıf: konuşmadaki boşluk çizgi olur, metin ve resim birlikte çizilir', () => {
  const h = SB.visualHtml({ kind: 'picture', items: [{ art: '12', alt: 'on iki' }], turns: [{ speaker: 'A', side: 'left', text: 'Hi! ----' }] }, () => '');
  assert.match(h, /art-num">12</); assert.match(h, /<div lang="en">.*sbv-blank/);
  assert.doesNotMatch(SB.visualHtml({ kind: 'picture', items: [], text: 'It is hot.' }, () => ''), /sbv-pics/);
});
test('current() dil ve resimli şık verir; vurgulu kelime İngilizce işaretlenir', () => {
  const e = createEngine({ questions: grade2.questions.filter(q => q.type === 'find'), store: mkStore(), rng: lcg(4) });
  e.start({ theme: 5, count: 3 });
  const c = e.current();
  assert.equal(c.lang, 'tr'); assert.ok(c.options.every(o => o.art && o.text));
  assert.equal(SB.stemHtml('Hangisi **cat**?'), 'Hangisi <b class="sb-en" lang="en">cat</b>?');
  const r = buildReport({ ...sum, items: [{ qid: 'm2-t1-abc', theme: 'Okul Yaşamı', ms: 1000, picks: [2], attempts: 1, correct: true }] }, {});
  assert.ok(r.csv.split('\n')[1].startsWith('Soru 1,Okul Yaşamı,'));
});
