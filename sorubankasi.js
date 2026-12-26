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

    // Karıştırır, sonra her kalıbın (tpl) ilk sorularını öne alır: kısa sette aynı kalıp üst üste gelmez.
    function mixed(list) {
      var n = {};
      return shuffle(list).map(function (q) { var k = q.tpl || q.id; n[k] = (n[k] || 0) + 1; return { q: q, turn: n[k] }; })
        .sort(function (a, b) { return a.turn - b.turn; }).map(function (x) { return x.q; });
    }

    // needsReview (cevabı kaynakta doğrulanmamış / şıkları bozuk) sorular hiçbir koşulda sunulmaz.
    function visible() { return questions.filter(function (q) { return !q.needsReview; }); }
    function group(key) {
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var out = {}, order = [];
      visible().forEach(function (q) {
        if (q[key] == null || (key === 'topic' && q.theme != null)) return;
        var t = out[q[key]] || (order.push(q[key]), out[q[key]] = { id: q[key], count: 0, seen: 0 });
        if (q.group) t.group = q.group;
        t.count++; if (seen[q.id]) t.seen++;
      });
      return order.map(function (k) { return out[k]; });
    }
    function themes() { return group('theme').sort(function (a, b) { return a.id - b.id; }); }
    function topics() { return group('topic'); }

    function persist() { write('sb_current', S); }
    function show() { shownAt = now(); }

    // Tür ve zorluk yalnız temalı sorularda vardır; dilbilgisi konusunda dikkate alınmaz.
    function matching(o) {
      o = o || {};
      return visible().filter(function (q) {
        if (o.topic != null) return q.theme == null && q.topic === o.topic;
        return (o.theme == null ? q.theme != null : q.theme === o.theme) && (!o.type || q.type === o.type) && (!o.level || q.level === o.level);
      });
    }
    // Yazdırılacak kâğıt: açık oturumu ve görülen soruları değiştirmez.
    function sheet(opts) { return mixed(matching(opts)).slice(0, opts && opts.count > 0 ? opts.count : 10); }

    function start(opts) {
      var theme = opts && opts.theme != null ? opts.theme : null;
      var topic = opts && opts.topic != null ? opts.topic : null;
      var count = opts && opts.count > 0 ? opts.count : 10;
      var pool = matching(opts);
      var seen = {}; readArr('sb_seen').forEach(function (id) { seen[id] = 1; });
      var picked = mixed(pool.filter(function (q) { return !seen[q.id]; })).slice(0, count);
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
        id: q.id, lang: q.lang || 'en', stem: q.stem, stemImage: q.stemImage, visual: q.visual || null, explain: q.explain || '', position: S.idx + 1, total: S.total,
        picks: it.picks.map(function (o) { return it.order.indexOf(o); }), done: it.done,
        options: it.order.map(function (o, i) { return { text: q.options[o].text, image: q.options[o].image, art: q.options[o].art, named: q.options[o].named, pick: i }; })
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

    return { themes: themes, topics: topics, count: function (o) { return matching(o).length; }, sheet: sheet, start: start, current: current, answer: answer, next: next, finish: finish, resume: resume };
  }

  var L = 'ABCD', MAX_URL = 1900, MORE = '… (tamamı için CSV indirin)';
  var letters = function (picks) { return picks.map(function (p) { return L[p]; }).join(' → '); };
  var NAMES = { 1: 'Okul Hayatı', 2: 'Sınıf Hayatı', 3: 'Kişisel Hayat', 4: 'Aile Hayatı', 5: 'Mahalle ve Şehir Hayatı', 6: 'Dünyada Hayat', 7: 'Doğada Hayat', 8: 'Evren ve Gelecek' };
  var themeName = function (t) { return typeof t === 'number' ? NAMES[t] || t + '. Tema' : t; };
  var sec = function (ms) { return String(Math.round(ms / 100) / 10).replace('.', ','); };
  var took = function (it) { return it.correct ? sec(it.ms) + ' sn' : 'çözülmedi'; };
  // m5-t3-k9x2, m5-g-k9x2 -> "Soru 4" (oturumdaki sıra); hiz5-t3-q7 -> "Test 3 · Soru 7"; gc5-p20-B1 / gc5-t1-C3 -> "<konu> · s. 20 · Soru B1"; tanımsız id aynen.
  var label = function (id, topic, i) {
    if (/^m\d+-/.test(id)) return 'Soru ' + (i + 1);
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
      'Sorular (soru, süre, deneme, seçilen şıklar):');
    sum.items.forEach(function (it, i) {
      lines.push(label(it.qid, sum.topic, i) + ' | ' + took(it) + ' | ' + it.attempts + ' deneme | ' + letters(it.picks));
    });
    var csv = ['soru,tema,süre_sn,deneme,ilk_denemede_doğru,seçilen_şık'].concat(rows.map(function (r, i) {
      return [label(r.it.qid, sum.topic, i), r.theme, r.it.correct ? sec(r.it.ms) : 'çözülmedi', r.it.attempts, r.it.correct && r.it.attempts === 1 ? 'evet' : 'hayır', letters(r.it.picks)].map(csvCell).join(',');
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

  // ---- Soru görselleri: her visual.kind için HTML metni. icon(ad, boyut) uygulamadan gelir. ----
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // "----" boşluğu çizgiyle gösterilir; ekran okuyucu "blank" der.
  function txt(s) { return esc(s).replace(/-{4}/g, '<span class="sbv-blank"><span class="sr-only">blank</span></span>'); }
  function stemHtml(s) { return txt(s).replace(/\b(NOT|CANNOT|NO|BAD|ODD)\b/g, '<strong>$1</strong>').replace(/\*\*(.+?)\*\*/g, '<b class="sb-en" lang="en">$1</b>'); }

  // ---- İlkokul resimleri: emoji, "#renk" kutusu ya da "@ad" çizimi. Emojisi olmayan eşyalar burada çizilir. ----
  var RED = '#ca0013', SKIN = '#ffd9b3', WOOD = '#c98a4b';
  function box(x, y, w, h, fill, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"/>'; }
  function line(d, extra) { return '<path fill="none" d="' + d + '"' + (extra || '') + '/>'; }
  function dot(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>'; }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="5"/>'; }
  function board(fill, inner) { return box(8, 16, 84, 54, WOOD, 4) + box(14, 22, 72, 42, fill) + (inner || '') + box(30, 72, 40, 6, WOOD, 2); }
  // Yüz: uzun ya da kısa saç, verilen renkte.
  function face(hair, long) {
    return (long ? '<path fill="' + hair + '" d="M20 92V44a30 30 0 0 1 60 0v48z"/>' : '<path fill="' + hair + '" d="M20 54V44a30 30 0 0 1 60 0v10z"/>') + dot(50, 50, 23, SKIN) +
      '<path fill="' + hair + '" d="M27 46c4-22 42-22 46 0-14-2-22-6-27-11-4 6-10 10-19 11z"/>' + dot(42, 52, 2.5, '#1b2747') + dot(58, 52, 2.5, '#1b2747') + line('M42 62q8 7 16 0');
  }
  function person(x, top, fill) {
    var s = (92 - top) / 76;
    return dot(x, top + 11 * s, 11 * s, SKIN) + '<path fill="' + fill + '" d="M' + (x - 12 * s) + ' ' + (top + 24 * s) + 'h' + 24 * s + 'v' + 28 * s + 'h' + -24 * s + 'z"/>' + line('M' + (x - 6 * s) + ' ' + (top + 52 * s) + 'V92M' + (x + 6 * s) + ' ' + (top + 52 * s) + 'V92');
  }
  function arrow(x, y) { return '<path stroke="none" fill="' + RED + '" d="M' + (x - 4) + ' ' + (y - 18) + 'h8v9h6l-10 11-10-11h6z"/>'; }
  function artText(x, y, size, text) { return '<text x="' + x + '" y="' + y + '" stroke="none" fill="#1b2747" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="' + size + '">' + text + '</text>'; }
  // Yakından göz; kirpik ve kaş sorularında sorulan yer kırmızıdır.
  function eye(brow, lash) {
    return line('M12 26q38-22 76 2', ' stroke-width="9" stroke="' + brow + '"') + '<path fill="#fff" d="M10 62q40-40 80 0-40 36-80 0z"/>' + dot(50, 60, 15, '#7a4a24') + dot(50, 60, 6, '#1b2747') +
      line('M18 52l-8-10M32 44l-5-12M50 41V28M68 44l5-12M82 52l8-10', ' stroke-width="5" stroke="' + lash + '"');
  }
  // Bayrak: kendi oranında çizilir, çizgi yalnız çerçevededir.
  function flag(w, h, inner) {
    var H = 96 * h / w, y = (100 - H) / 2;
    return '<svg x="2" y="' + y + '" width="96" height="' + H + '" viewBox="0 0 ' + w + ' ' + h + '" stroke="none">' + inner + '</svg><rect x="2" y="' + y + '" width="96" height="' + H + '" fill="none" stroke-width="2"/>';
  }
  function star(cx, cy, r) {
    for (var p = [], i = 0; i < 10; i++) { var a = Math.PI * (i / 5 - 0.5), q = i % 2 ? r * 0.382 : r; p.push((cx + q * Math.cos(a)).toFixed(2) + ',' + (cy + q * Math.sin(a)).toFixed(2)); }
    return '<polygon points="' + p.join(' ') + '" fill="#fff"/>';
  }
  function usFlag() {
    for (var s = box(0, 0, 190, 100, '#fff'), i = 0; i < 13; i += 2) s += box(0, i * 100 / 13, 190, 100 / 13, '#b22234');
    s += box(0, 0, 76, 700 / 13, '#3c3b6e');
    for (var r = 0; r < 9; r++) for (var c = 0; c < (r % 2 ? 5 : 6); c++) s += star(76 / 12 * (2 * c + (r % 2 ? 2 : 1)), 700 / 130 * (r + 1), 3.1);
    return s;
  }
  // Pusula: sorulan yön kırmızı.
  function compass(turn) {
    function hand(a, fill) { return '<path fill="' + fill + '" transform="rotate(' + a + ' 50 50)" d="M50 6l13 22h-8v14h-10V28h-8z"/>'; }
    return [0, 90, 180, 270].map(function (a) { return hand(a, a === turn ? RED : '#dcdfe7'); }).join('') + dot(50, 50, 7, '#ffd21f');
  }
  function table(x) { return box(x, 42, 56, 8, WOOD, 2) + line('M' + (x + 6) + ' 50v42M' + (x + 50) + ' 50v42'); }
  function crate(y) { return box(26, y, 48, 90 - y, WOOD, 2) + line('M26 ' + (y + 12) + 'h48'); }
  var pair = person(30, 22, '#1f6fd6') + person(72, 54, '#2e9e4f');
  var catFace = '<path fill="#f0a04b" d="M22 14l18 12h20l18-12 4 40a32 32 0 0 1-64 0z"/>' + dot(38, 46, 3.5, '#1b2747') + dot(62, 46, 3.5, '#1b2747') + '<path fill="#ff8fc4" d="M45 57h10l-5 6z"/>';
  var ART = {
    desk: box(10, 34, 80, 10, WOOD, 3) + box(18, 44, 64, 16, '#e3b27c') + line('M18 60v30M82 60v30'),
    table: '<ellipse cx="50" cy="38" rx="42" ry="11" fill="' + WOOD + '"/>' + line('M22 47l-6 43M78 47l6 43M42 49v34M58 49v34'),
    coffeetable: '<ellipse cx="50" cy="56" rx="42" ry="10" fill="' + WOOD + '"/>' + line('M24 64l-4 18M76 64l4 18') + box(42, 40, 14, 14, '#fff', 3) + line('M56 44q8 3 0 7'),
    blackboard: board('#1d3b2f', line('M24 36h30M24 48h20', ' stroke="#fff"')),
    whiteboard: board('#ffffff', line('M24 36h30M24 48h20', ' stroke="#1f6fd6"')),
    bookcase: box(18, 8, 64, 84, WOOD, 3) + box(24, 14, 52, 20, '#fff3e0') + box(24, 40, 52, 20, '#fff3e0') + box(24, 66, 52, 20, '#fff3e0') +
      box(27, 17, 7, 17, '#d62839') + box(35, 17, 7, 17, '#1f6fd6') + box(43, 17, 7, 17, '#ffd21f') + box(54, 43, 7, 17, '#2e9e4f') + box(62, 43, 7, 17, '#d62839') + box(28, 69, 7, 17, '#7a3fc0') + box(36, 69, 7, 17, '#2e9e4f'),
    window: box(14, 10, 72, 76, WOOD, 3) + box(22, 18, 26, 27, '#bfe3ff') + box(52, 18, 26, 27, '#bfe3ff') + box(22, 50, 26, 28, '#bfe3ff') + box(52, 50, 26, 28, '#bfe3ff') + box(8, 86, 84, 6, WOOD, 2),
    rubber: '<path fill="#ff8fc4" d="M14 58l40-30 32 12-40 32z"/><path fill="#fff" d="M40 38l14-10 32 12-14 11z"/><path fill="#e56ba6" d="M14 58l32 14v14L14 71z"/><path fill="#d9d9e3" d="M46 72l40-32v13L46 86z"/>',
    pencilcase: '<path fill="#d62839" d="M36 38l5-22 6 0 1 22z"/><path fill="#ffd21f" d="M54 38l4-26 6 1-2 25z"/>' + box(10, 36, 80, 44, '#1f6fd6', 12) + line('M16 50h62', ' stroke="#fff"') + dot(80, 50, 4, '#ffd21f'),
    sharpener: '<path fill="#ffd21f" d="M52 44l40-9v22l-40-3z"/>' + box(14, 24, 44, 50, '#d62839', 6) + '<path fill="#d9d9e3" d="M22 34l28 6v18l-28 8z"/>' + dot(36, 50, 4, '#1b2747') + line('M20 82q8-7 16 0t16 0', ' stroke="' + WOOD + '"'),
    chalk: '<path fill="#ffffff" d="M20 66l44-38 10 11-44 39z"/><path fill="#ff8fc4" d="M34 84l44-30 8 11-44 30z"/>' + line('M10 46q8-10 16-2t16-6'),
    glue: box(34, 30, 32, 62, '#fff', 5) + box(34, 48, 32, 26, '#1f6fd6') + '<path fill="#ff8a1f" d="M38 30l6-14h12l6 14z"/>' + box(46, 8, 8, 9, '#ff8a1f', 2),
    classroom: box(6, 10, 88, 50, '#fff3e0') + box(26, 16, 48, 26, '#1d3b2f', 2) + line('M34 26h18M34 33h12', ' stroke="#fff"') + box(12, 58, 32, 8, WOOD, 2) + box(56, 58, 32, 8, WOOD, 2) + line('M17 66v22M39 66v22M61 66v22M83 66v22'),
    playground: line('M10 92h80') + line('M24 92V26M42 92V26M24 42h18M24 58h18M24 74h18') + '<path fill="#ffd21f" d="M40 26c26 4 16 52 50 56v8C46 88 56 40 40 36z"/>' + '<path fill="#d62839" d="M18 26l15-16 15 16z"/>',
    canteen: box(14, 44, 72, 46, '#fff3e0') + box(10, 60, 80, 9, WOOD, 2) + '<path fill="#d62839" d="M8 20h84l-6 24H14z"/><path fill="#fff" d="M25 20h17l-2 24H27zM58 20h17l-2 24H60z"/>' + box(24, 48, 10, 12, '#1f6fd6', 2) + '<path fill="#ffd21f" d="M46 60l9-12 9 12z"/>' + dot(76, 55, 5, '#d62839'),
    kitchen: box(8, 12, 30, 78, '#dbe9f7', 3) + line('M8 40h30M32 22v10M32 48v12') + box(46, 50, 46, 40, '#f4f4f7', 3) + box(53, 62, 32, 20, '#1b2747', 2) + line('M46 50h46') + box(56, 34, 26, 15, '#d62839', 3) + line('M52 38h4M82 38h4M63 28q3-5 0-9M74 28q3-5 0-9'),
    dining: box(24, 44, 52, 9, WOOD, 2) + line('M32 53v37M68 53v37') + line('M8 30v60M8 62h13v28M92 30v60M92 62H79v28') + '<ellipse cx="50" cy="40" rx="13" ry="4" fill="#fff"/>' + '<path fill="#ffd21f" d="M46 8h8l8 13H38z"/>',
    balcony: box(12, 6, 76, 52, '#fff3e0') + box(34, 12, 32, 46, '#bfe3ff', 2) + line('M50 12v46') + box(6, 56, 88, 6, '#8a94ab', 2) + line('M12 62v26M26 62v26M40 62v26M54 62v26M68 62v26M82 62v26') + line('M6 88h88') + '<path fill="#2e9e4f" d="M70 56q-2-14 8-16 8 4 6 16z"/>',
    doorbell: box(32, 10, 36, 58, '#f4f4f7', 8) + dot(50, 46, 10, RED) + line('M42 22h16M42 29h16') + '<path fill="' + SKIN + '" d="M46 92V60a5 5 0 0 1 10 0v14h10q6 1 6 8v10z"/>',
    head: person(50, 12, '#1f6fd6') + ring(50, 22, 17),
    hair: face('#7a4a24', true) + arrow(50, 20),
    longhair: face('#7a4a24', true), shorthair: face('#7a4a24', false),
    blond: face('#ffd21f', true) + arrow(50, 20), dark: face('#2b1a12', true) + arrow(50, 20),
    family: person(20, 20, '#1f6fd6') + person(80, 26, '#d62839') + person(50, 50, '#2e9e4f'),
    calendar: box(12, 16, 76, 74, '#fff', 6) + box(12, 16, 76, 20, '#d62839', 6) + line('M30 8v16M70 8v16M12 54h76M12 72h76M31 36v54M50 36v54M69 36v54'),
    tall: pair + arrow(30, 20), short: pair + arrow(72, 52),
    tail: '<ellipse cx="42" cy="66" rx="25" ry="17" fill="#f0a04b"/><path fill="#f0a04b" d="M8 32l7 6h10l7-6 2 20a13 13 0 0 1-28 0z"/>' + dot(16, 48, 2, '#1b2747') + dot(25, 48, 2, '#1b2747') + line('M28 82v10M54 82v10') + line('M66 66q18 0 14-22-3-12 6-14', ' stroke="#f0a04b" stroke-width="8"') + ring(79, 45, 19),
    whiskers: catFace + line('M36 60L10 54M36 65L10 67M64 60l26-6M64 65l26 2', ' stroke="' + RED + '" stroke-width="4"'),
    tablet: box(18, 8, 64, 84, '#1b2747', 7) + box(24, 15, 52, 64, '#bfe3ff', 2) + dot(50, 86, 3, '#fff') + box(30, 22, 14, 14, '#d62839', 3) + box(50, 22, 14, 14, '#ffd21f', 3) + box(30, 42, 14, 14, '#2e9e4f', 3) + box(50, 42, 14, 14, '#ff8a1f', 3),
    english: '<path fill="#bfe3ff" d="M14 14h72q8 0 8 8v38q0 8-8 8H46L26 88V68H14q-8 0-8-8V22q0-8 8-8z"/>' + artText(50, 49, 26, 'Hello!'),
    chin: face('#7a4a24', false) + '<path stroke="none" fill="' + RED + '" d="M46 97h8v-9h6L50 77 40 88h6z"/>',
    eyebrow: eye(RED, '#1b2747'), eyelash: eye('#7a4a24', RED),
    curly: [[22, 40], [20, 56], [24, 71], [78, 40], [80, 56], [76, 71], [30, 27], [44, 19], [58, 19], [70, 27]].map(function (c) { return dot(c[0], c[1], 11, '#7a4a24'); }).join('') + dot(50, 52, 24, SKIN) +
      [[34, 34], [46, 31], [58, 32], [67, 37]].map(function (c) { return dot(c[0], c[1], 7, '#7a4a24'); }).join('') + dot(42, 54, 2.5, '#1b2747') + dot(58, 54, 2.5, '#1b2747') + line('M42 64q8 7 16 0'),
    jumper: '<path fill="#d62839" d="M34 16q16 12 32 0l20 14 6 46H76L73 48v40H27V48l-3 28H8l6-46z"/>' + line('M28 58l8-7 7 7 7-7 7 7 7-7 8 7', ' stroke="#fff"') + line('M27 80h46'),
    skirt: '<path fill="#7a3fc0" d="M34 24h32l22 58q-38 12-76 0z"/>' + box(32, 14, 36, 10, '#ffd21f', 2) + line('M42 30l-9 50M58 30l9 50M50 30v52'),
    necklace: line('M18 12q2 50 32 56 30-6 32-56', ' stroke="#e0a800" stroke-width="5"') + '<path fill="#d62839" d="M50 94L34 77q-3-12 8-12 6 0 8 6 2-6 8-6 11 0 8 12z"/>',
    earring: '<path fill="' + SKIN + '" d="M32 58q-14-20 0-38 16-16 34-4 14 14 2 32-6 6-8 14-6 12-18 8-8-4-10-12z"/>' + line('M42 46q-6-16 8-20 12 0 10 12') + line('M46 70v8') + dot(46, 84, 8, '#ffd21f'),
    chess: '<path fill="#fff3e0" d="M26 88h48v-9H26zM32 79q4-14 14-24-10 4-18 6l-8-9q12-18 28-28l2-10 9 10q17 14 13 55z"/>' + dot(47, 37, 2.5, '#1b2747'),
    toothbrush: '<path fill="#fff" d="M22 40q0-18 16-16 12 5 24 0 16-2 16 16 0 14-8 28-3 22-9 22-6 0-6-16-5-8-10 0 0 16-6 16-6 0-9-22-8-14-8-28z"/>' + '<path fill="#1f6fd6" d="M4 14h60v8H4z"/><path fill="#bfe3ff" d="M40 22h22v10H40z"/>' + dot(76, 18, 5, '#bfe3ff') + dot(88, 28, 4, '#bfe3ff'),
    iron: '<path fill="#1f6fd6" d="M8 70q2-32 40-34h38v34z"/>' + line('M36 36q0-20 20-20h30v20', ' stroke-width="7"') + box(6, 70, 82, 9, '#d9d9e3', 3) + line('M18 88q4-4 8 0t8 0M54 88q4-4 8 0t8 0', ' stroke="#8a94ab"'),
    dishes: '<path fill="#bfe3ff" d="M8 56h84l-8 34H16z"/>' + dot(40, 40, 23, '#fff') + dot(40, 40, 13, '#e4ebf9') + '<path fill="#bfe3ff" d="M8 58h84l-8 32H16z"/>' + dot(24, 58, 8, '#fff') + dot(38, 60, 9, '#fff') + dot(54, 58, 9, '#fff') + dot(70, 60, 8, '#fff') + dot(76, 24, 5, '#bfe3ff') + dot(86, 38, 4, '#bfe3ff') + line('M76 58V44q0-6 6-6'),
    donkey: '<path fill="#9aa3b5" d="M34 34Q18 24 20 4q14 6 20 24zM66 34Q82 24 80 4 66 10 60 28z"/><path fill="#9aa3b5" d="M30 36q20-16 40 0l-4 32H34z"/><ellipse cx="50" cy="76" rx="20" ry="16" fill="#f4f4f7"/><path fill="#48526e" d="M42 30q8-18 16 0l-8 10z"/>' + dot(39, 48, 3.5, '#1b2747') + dot(61, 48, 3.5, '#1b2747') + dot(43, 74, 2.5, '#1b2747') + dot(57, 74, 2.5, '#1b2747') + line('M42 84q8 5 16 0'),
    barn: '<path fill="#d62839" d="M14 90V46l12-20 24-14 24 14 12 20v44z"/>' + box(34, 54, 32, 36, '#fff') + line('M34 54l32 36M66 54L34 90') + box(43, 28, 14, 12, '#fff', 2) + line('M8 90h84'),
    olive: '<ellipse cx="38" cy="58" rx="17" ry="22" fill="#6b8e23"/><ellipse cx="68" cy="66" rx="15" ry="20" fill="#4b3b5c"/>' + dot(38, 74, 4, '#d62839') + line('M38 36q4-16 22-22M68 46q0-20-8-32') + '<path fill="#2e9e4f" d="M60 14q14-10 28 2-14 10-28-2z"/>',
    waiter: person(38, 14, '#fff') + '<path fill="' + RED + '" d="M31 38l7 4-7 4zM45 38l-7 4 7 4z"/>' + line('M50 44l18-4v-6') + '<path fill="#d9d9e3" d="M52 34h38v-5H52z"/><path fill="#ffd21f" d="M60 29a11 11 0 0 1 22 0z"/>',
    tr: flag(90000, 60000, '<path fill="#e30a17" d="M0 0h90000v60000H0z"/><path fill="#fff" d="m41750 30000 13568-4408-8386 11541V22867l8386 11541zm925 8021a15000 15000 0 1 1 0-16042 12000 12000 0 1 0 0 16042z"/>'),
    gb: flag(60, 30, '<path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path fill="#c8102e" d="M0 0l20 10h4.500L4.500 0zM60 30L40 20h-4.500l20 10zM60 0h-4.500L35.500 10H40zM0 30h4.500l20-10H20z"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/>'),
    us: flag(190, 100, usFlag()),
    de: flag(5, 3, box(0, 0, 5, 1, '#000') + box(0, 1, 5, 1, '#d00') + box(0, 2, 5, 1, '#ffce00')),
    jp: flag(3, 2, box(0, 0, 3, 2, '#fff') + dot(1.5, 1, 0.6, '#bc002d')),
    ru: flag(9, 6, box(0, 0, 9, 2, '#fff') + box(0, 2, 9, 2, '#0039a6') + box(0, 4, 9, 2, '#d52b1e')),
    north: compass(0), east: compass(90), south: compass(180), west: compass(270),
    marbles: dot(30, 66, 20, '#1f6fd6') + dot(70, 70, 17, '#2e9e4f') + dot(54, 32, 15, '#d62839') + line('M20 60q10-10 18 2M62 64q8-6 14 4M48 26q6-4 11 3', ' stroke="#fff"'),
    wash: face('#7a4a24', false) + [[14, 60], [86, 60], [22, 82], [78, 82], [50, 92]].map(function (c) { return '<path fill="#5fb4ff" d="M' + c[0] + ' ' + (c[1] - 10) + 'q8 10 0 15-8-5 0-15z"/>'; }).join(''),
    fold: '<path fill="#fff" d="M18 12h44l20 20v58H18z"/><path fill="#bfe3ff" d="M62 12v20h20z"/>' + line('M18 56h64', ' stroke-dasharray="7 6"') + line('M92 74q10-20-8-34M84 40l1 9M84 40l8 3', ' stroke="' + RED + '" stroke-width="4"'),
    melt: dot(80, 18, 11, '#ffd21f') + line('M62 18h-5M80 38v5M66 32l-4 4') + '<path fill="#bfe3ff" d="M28 40l24-10 20 10v32H28z"/>' + line('M28 40l22 8 22-10M50 48v24') + '<path fill="#5fb4ff" d="M10 78q10-10 40-8 34-2 40 8 0 12-40 12T10 78z"/>',
    shake: '<g transform="rotate(18 50 50)"><path fill="#bfe3ff" d="M42 14h16v16l8 12v44H34V42l8-12z"/><path fill="#1f6fd6" d="M34 56h32v30H34z"/>' + box(40, 8, 20, 9, '#d62839', 2) + '</g>' + line('M16 34q-8 14 0 28M8 40q-4 8 0 16M88 38q8 14 0 28M96 44q4 8 0 16', ' stroke="' + RED + '" stroke-width="4"'),
    poson: table(22) + dot(50, 30, 12, RED), posunder: table(22) + dot(50, 80, 12, RED), posnext: table(6) + dot(82, 80, 12, RED),
    posin: '<path fill="#8a5a2b" d="M26 50h48l-6-10H32z"/>' + dot(50, 42, 13, RED) + crate(50), posbehind: dot(66, 32, 14, RED) + crate(38), posfront: crate(30) + dot(40, 80, 13, RED),
    moustache: face('#7a4a24', false) + '<path fill="#2b1a12" d="M50 58q-6-5-12 0-4 4-9 2 6 9 21 3 15 6 21-3-5 2-9-2-6-5-12 0z"/>',
    beak: '<path fill="#1f6fd6" d="M14 90V46a28 28 0 0 1 56 0c0 18-14 22-14 44z"/>' + dot(50, 40, 5, '#fff') + dot(51, 40, 2.5, '#1b2747') + '<path fill="#ffd21f" d="M68 38l22 9-22 8z"/>' + ring(78, 47, 17)
  };
  function artHtml(art) {
    if (/^\d+$/.test(art)) return '<span class="art art-num">' + art + '</span>';
    if (art.charAt(0) === '#') return '<span class="art art-color" style="background:' + esc(art) + '"></span>';
    if (art.charAt(0) === '@') {
      if (!Object.prototype.hasOwnProperty.call(ART, art.slice(1))) throw new Error('Bilinmeyen çizim: ' + art);
      return '<svg class="art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + ART[art.slice(1)] + '</svg>';
    }
    return '<span class="art art-emoji" aria-hidden="true">' + esc(art) + '</span>';
  }

  function clockHtml(v) {
    var s = '', a, k;
    for (k = 0; k < 60; k++) s += '<line x1="100" y1="13" x2="100" y2="' + (k % 5 ? 17 : 23) + '" stroke-width="' + (k % 5 ? 1.2 : 3) + '" transform="rotate(' + k * 6 + ' 100 100)"/>';
    for (k = 1; k <= 12; k++) { a = k * Math.PI / 6; s += '<text x="' + (100 + 66 * Math.sin(a)).toFixed(1) + '" y="' + (100 - 66 * Math.cos(a)).toFixed(1) + '">' + k + '</text>'; }
    // Saati metinle yazmak cevabı verir; ekran okuyucuya akrep ve yelkovanın yeri söylenir.
    return '<figure class="sbv-clock"><svg viewBox="0 0 200 200" role="img" aria-label="Analog clock. The short hand is ' + (v.m ? 'after' : 'on') + ' ' + (v.h % 12 || 12) + ' and the long hand is on ' + (v.m / 5 || 12) + '.">' +
      '<circle class="face" cx="100" cy="100" r="92"/><g class="ticks">' + s + '</g><line class="hour" x1="100" y1="110" x2="100" y2="58" transform="rotate(' + ((v.h % 12) * 30 + v.m / 2) + ' 100 100)"/>' +
      '<line class="minute" x1="100" y1="114" x2="100" y2="29" transform="rotate(' + v.m * 6 + ' 100 100)"/><circle class="pin" cx="100" cy="100" r="5"/></svg><figcaption>' + esc(v.caption) + '</figcaption></figure>';
  }

  function mapHtml(v) {
    var T = v.topRow, B = v.bottomRow;
    function place(name, x, y, w) {
      var words = name.split(' '), lines = words.length > 1 ? [words[0], words.slice(1).join(' ')] : words, cx = x + w / 2;
      return '<rect class="place" x="' + x + '" y="' + y + '" width="' + w + '" height="88" rx="12"/><text x="' + cx + '" y="' + (y + 44 - (lines.length - 1) * 13) + '">' +
        lines.map(function (l, i) { return '<tspan x="' + cx + '" dy="' + (i ? 26 : 0) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
    }
    // Rose Street alttan gelir ve alt sıradaki 1. ile 2. bina arasından Main Street'e çıkar.
    return '<figure class="sbv-map"><svg viewBox="0 0 600 350" role="img" aria-label="Map. Main Street goes from west to east. North side: ' + esc(T.join(', ')) + '. South side: ' + esc(B.join(', ')) + '. Rose Street comes from the south between the ' + esc(B[0]) + ' and the ' + esc(B[1]) + '. The star is on Rose Street.">' +
      '<rect class="ground" width="600" height="350" rx="16"/><path class="road" d="M0 116h600v58H236v176h-58V174H0z"/><path class="lane" d="M0 145h600M207 174v120"/>' +
      '<text class="street" x="420" y="146">Main Street</text><text class="street" transform="translate(208 236) rotate(-90)">Rose Street</text>' +
      place(T[0], 12, 14, 180) + place(T[1], 210, 14, 180) + place(T[2], 408, 14, 180) + place(B[0], 12, 188, 154) + place(B[1], 248, 188, 154) + place(B[2], 416, 188, 172) +
      '<path class="star" d="M207 303l5.300 10.800 11.900 1.700-8.600 8.400 2 11.900-10.600-5.600-10.600 5.600 2-11.900-8.600-8.400 11.900-1.700z"/></svg></figure>';
  }

  function visualHtml(v, icon) {
    function mark(ok) { return '<span class="sbv-mark ' + (ok ? 'yes' : 'no') + '">' + icon(ok ? 'check' : 'cross', 16) + '<span class="sr-only">' + (ok ? 'yes' : 'no') + '</span></span>'; }
    function say(name, text, cls) { return '<div class="sbv-say ' + (cls || '') + '"><b>' + esc(name) + '</b><p>' + txt(text) + '</p></div>'; }
    function four(list) { return '<div class="sbv-four">' + list.map(function (c) { return say(c.name, c.text); }).join('') + '</div>'; }
    function title(t) { return t ? '<p class="sbv-title">' + esc(t) + '</p>' : ''; }
    function ul(items, cls) { return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    switch (v.kind) {
      case 'picture': return (!v.items.length ? '' : '<div class="sbv-pics">' + v.items.map(function (p) {
        return '<figure><span class="art-tile" role="img" aria-label="' + esc(p.alt) + '">' + artHtml(p.art) + '</span>' + (p.label ? '<figcaption>' + esc(p.label) + '</figcaption>' : '') + '</figure>';
      }).join('') + '</div>') + (v.turns || v.text ? '<div lang="en">' + visualHtml(v.turns ? { kind: 'bubbles', turns: v.turns } : { kind: 'passage', text: v.text }, icon) + '</div>' : '');
      case 'bubbles': return '<div class="sbv-talk">' + v.turns.map(function (t) { return say(t.speaker, t.text, t.side); }).join('') + '</div>';
      case 'speakers4': return four(v.items);
      case 'situation': return '<div class="sbv-box"><p>' + txt(v.text) + '</p></div>';
      case 'clock_svg': return clockHtml(v);
      case 'map_svg': return mapHtml(v);
      case 'numbered_lines': return '<div class="sbv-box sbv-lines">' + title(v.title) + ul(v.lines.map(function (l) { return '<b>' + esc(l.badge) + '</b><span>' + txt(l.text) + '</span>'; })) + '</div>';
      case 'card': return '<div class="sbv-box">' + title(v.title) + (/POINTS/.test(v.badge) ? '<p class="sbv-note">' + esc(v.badge) + '</p>' : '') + '<dl>' + v.rows.map(function (r) {
        return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1].split('  |  ').map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</dd></div>';
      }).join('') + '</dl></div>';
      case 'poster': return '<div class="sbv-box sbv-poster">' + title(v.title) + ul(v.bullets.map(function (b) {
        var m = /^([✓✗]) (.*)$/.exec(b);
        return m ? mark(m[1] === '✓') + '<span>' + txt(m[2]) + '</span>' : '<span>' + txt(b).replace(/ {3}B:/, '<br>B:') + '</span>';
      })) + '</div>' + (v.comments.length ? four(v.comments) : '');
      case 'passage':
        var lines = v.text.split('\n'), words = v.text.split('   •   ');
        return '<div class="sbv-box">' + title((v.title || '').replace(/^CATEGORY: /, '')) + (words.length > 1 ? ul(words.map(esc), 'sbv-words')
          : lines.every(function (l) { return l.charAt(0) === '•'; }) ? ul(lines.map(function (l) { return txt(l.slice(2)); }), 'sbv-dots')
            : lines.map(function (l) { return '<p>' + txt(l) + '</p>'; }).join('')) + '</div>';
      case 'table':
        var rowHead = v.rows[0].length > 2 || /^\d+$/.test(v.rows[0][1]);
        return '<div class="sbv-table" tabindex="0" role="region" aria-label="' + esc(v.title) + '"><table><caption>' + esc(v.title) + '</caption><thead><tr>' + v.headers.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          v.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 && rowHead ? '<th scope="row">' + esc(c) + '</th>' : '<td>' + (c === '✔' || c === '✘' ? mark(c === '✔') : esc(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    throw new Error('Bilinmeyen soru görseli: ' + v.kind);
  }

  return { artHtml: artHtml, visualHtml: visualHtml, stemHtml: stemHtml, txt: txt, createEngine: createEngine, buildReport: buildReport, buildMailto: buildMailto, isValidEmail: isValidEmail };
});
