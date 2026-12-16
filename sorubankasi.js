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

    function themes() {
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var out = {};
      questions.forEach(function (q) {
        var t = out[q.theme] || (out[q.theme] = { id: q.theme, count: 0, seen: 0 });
        t.count++; if (seen[q.id]) t.seen++;
      });
      return Object.keys(out).map(function (k) { return out[k]; }).sort(function (a, b) { return a.id - b.id; });
    }

    function persist() { write('sb_current', S); }
    function show() { shownAt = now(); }

    function start(opts) {
      var theme = opts && opts.theme != null ? opts.theme : null;
      var count = opts && opts.count > 0 ? opts.count : 10;
      var pool = questions.filter(function (q) { return theme == null || q.theme === theme; });
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var picked = shuffle(pool.filter(function (q) { return !seen[q.id]; })).slice(0, count);
      if (picked.length < count && picked.length < pool.length) {
        var inPool = {}; pool.forEach(function (q) { inPool[q.id] = 1; });
        write('sb_seen', readArr('sb_seen').filter(function (id) { return !inPool[id]; }));
        var got = {}; picked.forEach(function (q) { got[q.id] = 1; });
        picked = picked.concat(shuffle(pool.filter(function (q) { return !got[q.id]; })).slice(0, count - picked.length));
      }
      S = {
        theme: theme, total: picked.length, idx: 0,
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
        options: it.order.map(function (o, i) { return { text: q.options[o].text, image: q.options[o].image, pick: i }; })
      };
    }

    function answer(pick) {
      if (!S || S.idx >= S.total) return { correct: false, attempts: 0, done: false };
      var it = S.items[S.idx], q = byId[it.qid];
      if (it.done) return { correct: true, attempts: it.attempts, done: true };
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
      var items = S.items.map(function (it) {
        return { qid: it.qid, ms: it.ms, picks: it.picks, attempts: it.attempts, correct: it.done };
      });
      var byTheme = {}, first = 0, ev = 0, msSum = 0;
      items.forEach(function (it) {
        var t = byTheme[byId[it.qid].theme] || (byTheme[byId[it.qid].theme] = { total: 0, correctFirstTry: 0 });
        t.total++;
        if (it.correct) { ev++; msSum += it.ms; }
        if (it.correct && it.attempts === 1) { first++; t.correctFirstTry++; }
      });
      var sum = {
        theme: S.theme, total: S.total, correctFirstTry: first, correctEventually: ev,
        avgMs: ev ? Math.round(msSum / ev) : 0, items: items, byTheme: byTheme
      };
      write('sb_sessions', readArr('sb_sessions').concat([{ at: now(), summary: sum }]).slice(-200));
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

    return { themes: themes, start: start, current: current, answer: answer, next: next, finish: finish, resume: resume };
  }

  return { createEngine: createEngine };
});
