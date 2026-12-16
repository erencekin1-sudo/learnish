/* Learnish Soru Bankası: DOM-free session engine. Browser: window.SORUBANKASI, Node: module.exports. */
(function (root, factory) {
  var M = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
  else root.SORUBANKASI = M;
})(this, function () {
  'use strict';

  function createEngine(deps) {
    var questions = deps.questions || [];
    var store = deps.store;
    var rng = deps.rng || Math.random;
    var now = deps.now || Date.now;
    var byId = {};
    questions.forEach(function (q) { byId[q.id] = q; });
    var S = null; // {theme,total,idx,items:[{qid,order,picks,attempts,done,ms}]}
    var shownAt = 0;

    function read(k, def) {
      try { var v = JSON.parse(store.get(k)); return v == null ? def : v; } catch (e) { return def; }
    }
    function readArr(k) { var v = read(k, []); return Array.isArray(v) ? v : []; }
    function write(k, v) { store.set(k, JSON.stringify(v)); }

    function shuffle(a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    // needsReview (cevabı kaynakta doğrulanmamış / şıkları bozuk) sorular hiçbir koşulda sunulmaz.
    function visible() { return questions.filter(function (q) { return !q.needsReview; }); }
    function group(key) {
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var out = {}, order = [];
      visible().forEach(function (q) {
        if (q[key] == null || (key === 'topic' && q.theme != null)) return;
        var t = out[q[key]] || (order.push(q[key]), out[q[key]] = { id: q[key], count: 0, seen: 0 });
        t.count++; if (seen[q.id]) t.seen++;
      });
      return order.map(function (k) { return out[k]; });
    }
    function themes() { return group('theme').sort(function (a, b) { return a.id - b.id; }); }
    function topics() { return group('topic'); }

    function persist() { write('sb_current', S); }
    function show() { shownAt = now(); }

    function start(opts) {
      var theme = opts && opts.theme != null ? opts.theme : null;
      var topic = opts && opts.topic != null ? opts.topic : null;
      var count = opts && opts.count > 0 ? opts.count : 10;
      var pool = visible().filter(function (q) {
        return topic != null ? q.theme == null && q.topic === topic : theme == null ? q.theme != null : q.theme === theme;
      });
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var picked = shuffle(pool.filter(function (q) { return !seen[q.id]; })).slice(0, count);
      if (picked.length < count && picked.length < pool.length) {
        var inPool = {}; pool.forEach(function (q) { inPool[q.id] = 1; });
        write('sb_seen', readArr('sb_seen').filter(function (id) { return !inPool[id]; }));
        var got = {}; picked.forEach(function (q) { got[q.id] = 1; });
        picked = picked.concat(shuffle(pool.filter(function (q) { return !got[q.id]; })).slice(0, count - picked.length));
      }
      S = {
        theme: theme, topic: topic, total: picked.length, idx: 0,
        items: picked.map(function (q) {
          var order = q.options.map(function (_, i) { return i; });
          return { qid: q.id, order: q.fixedOrder ? order : shuffle(order), picks: [], attempts: 0, done: false, ms: 0 };
        })
      };
      show(); persist();
      return { theme: S.theme, total: S.total };
    }

    function current() {
      if (!S || S.idx >= S.total) return null;
      var it = S.items[S.idx], q = byId[it.qid];
      return {
        id: q.id, stem: q.stem, stemImage: q.stemImage, position: S.idx + 1, total: S.total,
        picks: it.picks.map(function (o) { return it.order.indexOf(o); }), done: it.done,
        options: it.order.map(function (o, i) { return { text: q.options[o].text, image: q.options[o].image, pick: i }; })
      };
    }

    function answer(pick) {
      if (!S || S.idx >= S.total) return { correct: false, attempts: 0, done: false };
      var it = S.items[S.idx], q = byId[it.qid];
      if (it.done) return { correct: it.order[pick] === q.answer, attempts: it.attempts, done: true };
      var orig = it.order[pick];
      if (orig === undefined || it.picks.indexOf(orig) >= 0) return { correct: false, attempts: it.attempts, done: false };
      it.picks.push(orig); it.attempts++;
      if (orig === q.answer) { it.done = true; it.ms = now() - shownAt; }
      persist();
      return { correct: it.done, attempts: it.attempts, done: it.done };
    }

    function next() {
      if (!S || S.idx >= S.total) return null;
      if (!S.items[S.idx].done) return current();
      S.idx++; show(); persist();
      return current();
    }

    function finish() {
      if (!S) return null;
      var items = S.items.filter(function (it) { return it.attempts > 0 || it.done; }).map(function (it) {
        return { qid: it.qid, theme: byId[it.qid].theme, ms: it.ms, picks: it.picks, attempts: it.attempts, correct: it.done };
      });
      var byTheme = {}, first = 0, ev = 0, msSum = 0;
      items.forEach(function (it) {
        var t = byTheme[byId[it.qid].theme] || (byTheme[byId[it.qid].theme] = { total: 0, correctFirstTry: 0 });
        t.total++;
        if (it.correct) { ev++; msSum += it.ms; }
        if (it.correct && it.attempts === 1) { first++; t.correctFirstTry++; }
      });
      var sum = {
        theme: S.theme, topic: S.topic, total: items.length, correctFirstTry: first, correctEventually: ev,
        avgMs: ev ? Math.round(msSum / ev) : 0, items: items, byTheme: byTheme
      };
      if (items.length) write('sb_sessions', readArr('sb_sessions').concat([{ at: now(), summary: sum }]).slice(-200));
      write('sb_seen', readArr('sb_seen').concat(items.map(function (i) { return i.qid; })).filter(function (id, i, a) { return a.indexOf(id) === i; }));
      store.set('sb_current', null);
      S = null;
      return sum;
    }

    function resume() {
      var c = read('sb_current', null);
      if (!c || !Array.isArray(c.items) || !c.items.every(function (it) { return byId[it.qid]; })) return null;
      S = c; show();
      return { theme: S.theme, total: S.total };
    }

    return { themes: themes, topics: topics, start: start, current: current, answer: answer, next: next, finish: finish, resume: resume };
  }

  var L = 'ABCD', MAX_URL = 1900, MORE = '… (tamamı için CSV indirin)';
  var letters = function (picks) { return picks.map(function (p) { return L[p]; }).join(' → '); };
  var NAMES = { 1: 'Okul Hayatı', 2: 'Sınıf Hayatı', 3: 'Kişisel Hayat', 4: 'Aile Hayatı', 5: 'Mahalle ve Şehir Hayatı', 6: 'Dünyada Hayat', 7: 'Doğada Hayat', 8: 'Evren ve Gelecek' };
  var themeName = function (t) { return typeof t === 'number' ? NAMES[t] || t + '. Tema' : t; };
  var sec = function (ms) { return String(Math.round(ms / 100) / 10).replace('.', ','); };
  var took = function (it) { return it.correct ? sec(it.ms) + ' sn' : 'çözülmedi'; };
  // hiz5-t3-q7 -> "Test 3 · Soru 7"; gc5-p20-B1 / gc5-t1-C3 -> "<konu> · s. 20 · Soru B1"; tanımsız id aynen.
  var label = function (id, topic) {
    var m = /^hiz\d+-t(\d+)-q(\d+)$/.exec(id), g = /^gc\d+-(?:p(\d+)|t(\d+))-([A-Z]\d+)$/.exec(id);
    if (m) return 'Test ' + m[1] + ' · Soru ' + m[2];
    if (g) return (topic ? topic + ' · ' : '') + (g[1] ? 's. ' + g[1] : 'Test ' + g[2]) + ' · Soru ' + g[3];
    return id;
  };
  var csvCell = function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };

  function buildReport(sum, opts) {
    var name = opts && opts.studentName;
    var rows = sum.items.map(function (it) { return { it: it, theme: themeName(it.theme != null ? it.theme : sum.theme != null ? sum.theme : sum.topic || '') }; });
    var lines = [];
    if (name) lines.push('Öğrenci: ' + name);
    if (sum.date) lines.push('Tarih: ' + sum.date);
    lines.push(sum.topic ? 'Konu: ' + sum.topic : 'Tema: ' + (sum.theme == null ? 'Karışık' : themeName(sum.theme)),
      'Toplam soru: ' + sum.total,
      'İlk denemede doğru: ' + sum.correctFirstTry + '/' + sum.total,
      'Sonunda doğru: ' + sum.correctEventually + '/' + sum.total,
      'Ortalama süre: ' + sec(sum.avgMs) + ' saniye', '',
      'Sorular (soru, süre, deneme, kitaptaki şık seçimleri):');
    sum.items.forEach(function (it) {
      lines.push(label(it.qid, sum.topic) + ' | ' + took(it) + ' | ' + it.attempts + ' deneme | ' + letters(it.picks));
    });
    var csv = ['soru,tema,süre_sn,deneme,ilk_denemede_doğru,kitaptaki_şık'].concat(rows.map(function (r) {
      return [label(r.it.qid, sum.topic), r.theme, r.it.correct ? sec(r.it.ms) : 'çözülmedi', r.it.attempts, r.it.correct && r.it.attempts === 1 ? 'evet' : 'hayır', letters(r.it.picks)].map(csvCell).join(',');
    })).join('\n');
    return { subject: 'Soru Bankası raporu' + (name ? ' - ' + name : ''), body: lines.join('\n'), csv: csv };
  }

  function buildMailto(m) {
    var head = 'mailto:' + m.to.join(',') + '?subject=' + encodeURIComponent(m.subject) + '&body=';
    var url = head + encodeURIComponent(m.body);
    if (url.length <= MAX_URL) return { url: url, truncated: false };
    var lines = m.body.split('\n');
    do { lines.pop(); url = head + encodeURIComponent(lines.join('\n') + '\n' + MORE); } while (url.length > MAX_URL && lines.length);
    return { url: url, truncated: true };
  }

  function isValidEmail(s) { return /^[^\s@,;?&#%]+@[^\s@,;?&#%]+\.[^\s@,;?&#%]+$/.test(s); }

  return { createEngine: createEngine, buildReport: buildReport, buildMailto: buildMailto, isValidEmail: isValidEmail };
});
