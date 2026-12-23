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
        id: q.id, stem: q.stem, stemImage: q.stemImage, visual: q.visual || null, explain: q.explain || '', position: S.idx + 1, total: S.total,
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
    if (/^m5-/.test(id)) return 'Soru ' + (i + 1);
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
  function stemHtml(s) { return txt(s).replace(/\b(NOT|CANNOT|NO|BAD|ODD)\b/g, '<strong>$1</strong>'); }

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

  return { visualHtml: visualHtml, stemHtml: stemHtml, txt: txt, createEngine: createEngine, buildReport: buildReport, buildMailto: buildMailto, isValidEmail: isValidEmail };
});
