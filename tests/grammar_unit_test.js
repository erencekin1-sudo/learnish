const test = require('node:test');
const assert = require('node:assert');
const { createEngine } = require('../grammar.js');
const { GRAMMAR_POINTS, GRAMMAR_ITEMS } = require('../grammar-data.js');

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
test('buildPracticeSession şıkları da karıştırır, GRAMMAR_ITEMS mutasyona uğramaz', () => {
  const items = [1, 2, 3].map(i => ({
    id: i, grammarPointId: 1, prompt: 'p' + i,
    options: [{ text: 'a' + i, correct: true }, { text: 'b' + i, correct: false }, { text: 'c' + i, correct: false }],
    explanationTr: 'e' + i
  }));
  // rand() == 0 sabit: Fisher-Yates her adımda dizinin ilk elemanıyla takas eder — deterministik
  // ama kimlik (no-op) değil, [a,b,c] -> [b,c,a] gibi gerçek bir türetme üretir.
  const e = createEngine({ points: [P()], items, store: mkStore(), today: () => '2026-12-05', rand: () => 0 });
  const session = e.buildPracticeSession(1);

  let reordered = false;
  session.forEach((sessionItem) => {
    const original = items.find(it => it.id === sessionItem.id);
    assert.notEqual(sessionItem, original, 'oturum öğesi orijinalin kopyası olmalı, aynısı değil');
    assert.notEqual(sessionItem.options, original.options, 'options dizisi kopya olmalı');
    // Her şıkkın text/correct çifti aynen bulunmalı — kaybolma/çoğalma yok, sadece sıra değişebilir.
    const normalize = (opts) => opts.map(o => `${o.text}|${o.correct}`).sort();
    assert.deepEqual(normalize(sessionItem.options), normalize(original.options), 'şık içerikleri korunmalı');
    if (JSON.stringify(sessionItem.options) !== JSON.stringify(original.options)) reordered = true;
  });
  assert.ok(reordered, 'en az bir öğede şık sırası orijinalden farklı olmalı');

  // deps.items (GRAMMAR_ITEMS'ın yerine geçen test verisi) ve iç options dizileri okunur, asla yazılmaz.
  assert.deepEqual(items.map(it => it.options.map(o => o.text)), [['a1', 'b1', 'c1'], ['a2', 'b2', 'c2'], ['a3', 'b3', 'c3']]);
});

test('5. sınıf Ünite 1-3: 16 kayıt, alanlar dolu', () => {
  const pts = GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [1,2,3].includes(p.unitNum));
  assert.equal(pts.length, 16);
  pts.forEach(p => {
    assert.ok(p.titleTr && p.titleTr.trim(), p.id);
    assert.ok(p.explanationTr && p.explanationTr.trim(), p.id);
    assert.equal(p.examples.length, 6, p.id);
    p.examples.forEach(ex => { assert.ok(ex.en.trim()); assert.ok(ex.tr.trim()); });
  });
});
test('her Ünite 1-3 noktasının geçerli bir alıştırma bankası var', () => {
  const ids = new Set(GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [1,2,3].includes(p.unitNum)).map(p => p.id));
  ids.forEach(id => {
    const items = GRAMMAR_ITEMS.filter(it => it.grammarPointId === id);
    assert.ok(items.length >= 3 && items.length <= 5, id);
    items.forEach(it => {
      assert.ok(it.prompt.trim());
      assert.ok(it.explanationTr.trim());
      assert.equal(it.options.filter(o => o.correct).length, 1, id + '/' + it.id);
      assert.ok(it.options.length >= 3, id + '/' + it.id);
      const norm = it.options.map(o => o.text.trim().toLowerCase());
      assert.equal(new Set(norm).size, norm.length, id + '/' + it.id + ' tekrarsız şık');
    });
  });
});

test('5. sınıf Ünite 4-8: 15 kayıt, alanlar dolu', () => {
  const pts = GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [4,5,6,7,8].includes(p.unitNum));
  assert.equal(pts.length, 15);
  pts.forEach(p => {
    assert.ok(p.titleTr && p.titleTr.trim(), p.id);
    assert.ok(p.explanationTr && p.explanationTr.trim(), p.id);
    assert.equal(p.examples.length, 6, p.id);
    p.examples.forEach(ex => { assert.ok(ex.en.trim()); assert.ok(ex.tr.trim()); });
  });
});
test('her Ünite 4-8 noktasının geçerli bir alıştırma bankası var', () => {
  const ids = new Set(GRAMMAR_POINTS.filter(p => p.module === 'maarif' && p.grade === 5 && [4,5,6,7,8].includes(p.unitNum)).map(p => p.id));
  ids.forEach(id => {
    const items = GRAMMAR_ITEMS.filter(it => it.grammarPointId === id);
    assert.ok(items.length >= 3 && items.length <= (id === 526 ? 10 : 5), id); // 526: some, any ve a lot of birlikte
    items.forEach(it => {
      assert.ok(it.prompt.trim());
      assert.ok(it.explanationTr.trim());
      assert.equal(it.options.filter(o => o.correct).length, 1, id + '/' + it.id);
      assert.ok(it.options.length >= 3, id + '/' + it.id);
      const norm = it.options.map(o => o.text.trim().toLowerCase());
      assert.equal(new Set(norm).size, norm.length, id + '/' + it.id + ' tekrarsız şık');
    });
  });
});
// Zengin ders alanlarının sözleşmesi (plan 2026-12-08): 5. sınıfın 31 yapısının tamamı.
const RICH_POINT_IDS = [
  ...Array.from({ length: 31 }, (_, i) => 501 + i), // 5. sınıfın 31 yapısı
  ...Array.from({ length: 30 }, (_, i) => 601 + i)  // 6. sınıfın 30 yapısı
];
test('zengin ders alanları sözleşmeye uyuyor', () => {
  RICH_POINT_IDS.forEach(id => {
    const p = GRAMMAR_POINTS.find(x => x.id === id);
    assert.ok(p, `${id} kaydı yok`);
    assert.ok(p.explanationTr.trim().length > 0, `${id} explanationTr dolu olmalı`);
    assert.ok(p.formTable && p.formTable.head.length >= 2, `${id} formTable en az 2 sütunlu olmalı`);
    assert.ok(p.formTable.rows.length >= 2, `${id} formTable en az 2 satır olmalı`);
    p.formTable.rows.forEach((row, i) => {
      assert.equal(row.length, p.formTable.head.length, `${id} formTable satır ${i} sütun sayısı head ile uyuşmalı`);
      row.forEach(cell => assert.ok(String(cell).trim(), `${id} formTable satır ${i} boş hücre`));
    });
    assert.ok(p.usageTr.length >= 2 && p.usageTr.length <= 4, `${id} usageTr 2-4 madde olmalı`);
    p.usageTr.forEach(u => { assert.ok(u.use.trim(), `${id} usageTr.use boş`); assert.ok(u.example.trim(), `${id} usageTr.example boş`); });
    assert.equal(p.examples.length, 6, `${id} tam 6 örnek olmalı`);
    assert.ok(p.pitfallTr && p.pitfallTr.trim(), `${id} pitfallTr dolu olmalı`);
  });
});
// 52103 alıştırması "town's" cevabını istiyor; ders bunu öğretmeden sorarsa öğrenci
// kendi okuduğu dersle çelişen bir geri bildirim alır.
test('521 dersi, yer/kurum adlarının da iyelik takısı aldığını gösteriyor', () => {
  const p = GRAMMAR_POINTS.find(x => x.id === 521);
  const text = JSON.stringify([p.formTable, p.usageTr, p.examples, p.pitfallTr]);
  assert.match(text, /town's|şehrin|kurum/i, '521 dersi yer/kurum adlarındaki \'s kullanımını kapsamalı');
});
test('526 dersi ve alıştırmaları "a lot of" kalıbını öğretir', () => {
  const p = GRAMMAR_POINTS.find(x => x.id === 526), items = GRAMMAR_ITEMS.filter(it => it.grammarPointId === 526);
  assert.ok(p.examples.filter(e => /a lot of/.test(e.en)).length >= 2);
  const pack = items.filter(it => it.options.some(o => o.text === 'a lot of'));
  assert.ok(pack.length >= 5);
  pack.forEach(it => assert.match(it.options.map(o => o.text).sort().join(), /^an?,a lot of,any,some$/, it.id)); // şıklar: some, any, a lot of, a/an
});
test('5. sınıf toplam 31 yapı, tüm id\'ler tekil', () => {
  const pts5 = GRAMMAR_POINTS.filter(p => p.grade === 5);
  assert.equal(pts5.length, 31);
  const ids = GRAMMAR_POINTS.map(p => p.id);
  assert.equal(new Set(ids).size, ids.length, 'GRAMMAR_POINTS id tekrarı var');
});
test('6. sınıf: 30 yapı, her yapının 5 geçerli sorusu var', () => {
  const ids = GRAMMAR_POINTS.filter(p => p.grade === 6).map(p => p.id);
  assert.equal(ids.length, 30, '6. sınıf 30 yapı olmalı');
  ids.forEach(id => {
    const items = GRAMMAR_ITEMS.filter(it => it.grammarPointId === id);
    assert.equal(items.length, 5, `${id} için 5 soru olmalı`);
    items.forEach(it => {
      assert.ok(it.prompt.trim(), `${it.id} soru metni boş`);
      assert.ok(it.explanationTr.trim(), `${it.id} açıklama boş`);
      assert.equal(it.options.filter(o => o.correct).length, 1, `${it.id} tek doğru şık olmalı`);
      assert.ok(it.options.length >= 3, `${it.id} en az 3 şık olmalı`);
      const norm = it.options.map(o => o.text.trim().toLowerCase());
      assert.equal(new Set(norm).size, norm.length, `${it.id} şıklar tekrarsız olmalı`);
    });
  });
});
// Geçmiş zaman 6. sınıfta ünite 5'te (618) giriyor; ünite 1-4 içeriği onu kullanamaz,
// çünkü öğrenci henüz görmedi ve 5. sınıfta da hiç geçmiyor.
const PAST_FORMS = /\b(was|were|wrote|thanked|paid|finished|visited|celebrated|tasted|went|took|made|saw|came|said|began|bought|brought|left|met|started|lost|found|gave|ate|drank|ran|sat|told|thought|sent|spoke|won|became|did|didn't)\b/i;
test("6. sınıf ünite 1-4 içeriğinde geçmiş zaman yok", () => {
  const ids = Array.from({ length: 17 }, (_, i) => 601 + i);
  GRAMMAR_POINTS.filter(p => ids.includes(p.id)).forEach(p => {
    const strings = [
      ...p.examples.map(e => e.en),
      ...p.usageTr.map(u => u.example),
      ...p.formTable.rows.map(r => r[r.length - 1])
    ];
    strings.forEach(text => {
      const hit = String(text).match(PAST_FORMS);
      assert.ok(!hit, `${p.id} ünite 1-4 cümlesinde geçmiş zaman var ("${hit && hit[0]}"): ${text}`);
    });
  });
  GRAMMAR_ITEMS.filter(it => ids.includes(it.grammarPointId)).forEach(it => {
    const text = it.prompt + ' ' + it.options.map(o => o.text).join(' ');
    const hit = text.match(PAST_FORMS);
    assert.ok(!hit, `${it.id} sorusunda geçmiş zaman var ("${hit && hit[0]}")`);
  });
});

test('sınıflar arası id çakışması yok', () => {
  const pointIds = GRAMMAR_POINTS.map(p => p.id);
  assert.equal(new Set(pointIds).size, pointIds.length, 'yapı id tekrarı var');
  const itemIds = GRAMMAR_ITEMS.map(it => it.id);
  assert.equal(new Set(itemIds).size, itemIds.length, 'soru id tekrarı var');
  const g5 = new Set(GRAMMAR_POINTS.filter(p => p.grade === 5).map(p => p.id));
  GRAMMAR_POINTS.filter(p => p.grade === 6).forEach(p => {
    assert.ok(!g5.has(p.id), `${p.id} hem 5 hem 6. sınıfta`);
  });
});
test('veri bütünlüğü: her item geçerli bir grammarPointId\'ye bağlı, item id\'leri tekil', () => {
  const pointIds = new Set(GRAMMAR_POINTS.map(p => p.id));
  GRAMMAR_ITEMS.forEach(it => {
    assert.ok(pointIds.has(it.grammarPointId), `item ${it.id} var olmayan grammarPointId ${it.grammarPointId}'ye işaret ediyor`);
  });
  const itemIds = GRAMMAR_ITEMS.map(it => it.id);
  assert.equal(new Set(itemIds).size, itemIds.length, 'GRAMMAR_ITEMS id tekrarı var');
});
