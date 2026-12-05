/* Learnish Mentor: DOM-free offline brain. Browser: window.MENTOR, Node: module.exports. */
(function (root, factory) {
  var M = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
  else root.MENTOR = M;
})(this, function () {
  'use strict';

  // Tone table: { key: { maarif, yds, oxford } }; missing tone falls back to oxford.
  var TEXT = {
    nudge3: {
      maarif: 'Hata yapmak çok doğal! Soruyu yavaşça bir kez daha oku.',
      yds: 'Hata yapmak doğal. Soruyu bir kez daha dikkatle oku.',
      oxford: 'Hata yapmak doğal. Soruyu bir kez daha dikkatle oku.'
    },
    planEmpty: {
      maarif: 'Bugün bekleyen bir şey yok. Yeni kelimelere bakmaya ne dersin?',
      yds: 'Bugün için bekleyen tekrar ya da yanlış yok. Yeni kelime çalışabilirsin.',
      oxford: 'Bugün için bekleyen tekrar ya da yanlış yok. Yeni kelime çalışabilirsin.'
    },
    plan: {
      maarif: 'Bugünkü planın hazır: {list}. Yaklaşık {min} dakika sürer.',
      yds: 'Bugünün planı: {list}. Tahmini süre {min} dk.',
      oxford: 'Bugünün planı: {list}. Tahmini süre {min} dk.'
    },
    planReview: { maarif: '{n} tekrar', yds: '{n} tekrar', oxford: '{n} tekrar' },
    planNew: { maarif: '{n} yeni kelime', yds: '{n} yeni kelime', oxford: '{n} yeni kelime' },
    planMistakes: { maarif: '{n} yanlış', yds: '{n} yanlış', oxford: '{n} yanlış' },
    weakLine: {
      maarif: 'Biraz zorlandığın yer: {label}.',
      yds: 'En çok zorlandığın grup: {label} ({wrong}/{total} yanlış).',
      oxford: 'En çok zorlandığın grup: {label} ({wrong}/{total} yanlış).'
    },
    reportEmpty: {
      maarif: 'Bu hafta henüz soru çözmedin. Küçük bir başlangıç yapalım!',
      yds: 'Son 7 günde henüz cevaplanmış soru yok. Bir testle başlayabilirsin.',
      oxford: 'Son 7 günde henüz cevaplanmış soru yok. Bir testle başlayabilirsin.'
    },
    report: {
      maarif: 'Bu hafta {days} gün çalıştın: {stars}',
      yds: 'Son 7 günde {days} gün çalıştın, {answered} soru çözdün; doğruluk %{pct}.',
      oxford: 'Son 7 günde {days} gün çalıştın, {answered} soru çözdün; doğruluk %{pct}.'
    },
    recoveredLine: {
      maarif: '{n} yanlışını düzelttin, aferin!',
      yds: '{n} yanlışı telafi ettin.',
      oxford: '{n} yanlışı telafi ettin.'
    },
    quizPass: {
      maarif: 'Çok iyi! Testten başarıyla çıktın.',
      yds: 'Çok iyi! Testten başarıyla çıktın.',
      oxford: 'Çok iyi! Testten başarıyla çıktın.'
    },
    quizTry: {
      maarif: 'Bu sefer olmadı, ama her deneme seni ileri taşır.',
      yds: 'Bu sefer olmadı; her deneme seni ileri taşır.',
      oxford: 'Bu sefer olmadı; her deneme seni ileri taşır.'
    },
    quizRetry: {
      maarif: 'Yanlışlarını birlikte tekrar edelim mi?',
      yds: 'Yanlışlarını tekrar edelim.',
      oxford: 'Yanlışlarını tekrar edelim.'
    },
    quizAction: { maarif: 'Yanlışlarımı çalış', yds: 'Yanlışları çalış', oxford: 'Yanlışları çalış' },
    msLearned: {
      maarif: '{n} kelime öğrendin, harikasın!',
      yds: '{n} kelimeye ulaştın, tebrikler.',
      oxford: '{n} kelimeye ulaştın, tebrikler.'
    },
    listUnitUnsupported: {
      maarif: 'Tema filtresi bu listede kullanılamıyor.',
      yds: 'Tema filtresi yalnızca Maarif modülünde çalışır.',
      oxford: 'Tema filtresi yalnızca Maarif modülünde çalışır.'
    },
    msStreak: {
      maarif: '{n} gündür aralıksız çalışıyorsun, süpersin!',
      yds: '{n} günlük seri yakaladın, böyle devam.',
      oxford: '{n} günlük seri yakaladın, böyle devam.'
    },
    msRecovery: {
      maarif: 'İlk yanlışını düzelttin, harika!',
      yds: 'İlk yanlışını telafi ettin, tebrikler.',
      oxford: 'İlk yanlışını telafi ettin, tebrikler.'
    },
    mqDone: {
      maarif: 'Harika! 3 sorunun hepsini bildin.',
      yds: 'Hepsi doğru, 3/3. Kelime tekrar planına girdi.',
      oxford: 'Hepsi doğru, 3/3. Kelime tekrar planına girdi.'
    },
    mqMiss: {
      maarif: '3 sorudan {ok} tanesini bildin. Bu kelimeyi tekrar edeceğiz.',
      yds: '{ok}/3 doğru. Kelime yanlışlar listene eklendi.',
      oxford: '{ok}/3 doğru. Kelime yanlışlar listene eklendi.'
    },
    reminder: {
      maarif: 'Dün çalışmıştın, bugün de bir göz atalım mı? Serin bozulmasın!',
      yds: 'Dün çalıştın, bugün henüz yok. Kısa bir tekrar serini korur.',
      oxford: 'Dün çalıştın, bugün henüz yok. Kısa bir tekrar serini korur.'
    }
  };
  var POS_TR = { noun: 'isimler', verb: 'fiiller', adjective: 'sıfatlar', adverb: 'zarflar' };
  var TECH = /cefr|noun|verb|adjective|adverb|isim|fiil|sıfat|sifat|zarf|\b[abc][12]\b/i;
  var THRESHOLDS = [10, 50, 100, 500], STREAKS = [7, 30];

  var TR_MAP = { 'İ': 'i', 'I': 'i', 'ı': 'i', 'Ş': 's', 'ş': 's', 'Ğ': 'g', 'ğ': 'g', 'Ü': 'u', 'ü': 'u', 'Ö': 'o', 'ö': 'o', 'Ç': 'c', 'ç': 'c' };
  function normalize(str) {
    return String(str == null ? '' : str)
      .replace(/[İIıŞşĞğÜüÖöÇç]/g, function (ch) { return TR_MAP[ch] || ch; })
      .toLowerCase()
      .replace(/[^a-z0-9\s]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Turkish case/possessive suffixes, tried longest first.
  var SUFFIXES = 'nin nın nun nün yi yı yu yü in ın un ün i ı u ü e a ye ya de da te ta'
    .split(' ').sort(function (a, b) { return b.length - a.length; }).map(normalize);

  // Optimal-string-alignment distance <= 1 (one insert/delete/substitute/adjacent swap).
  function within1(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0;
    while (i < la && i < lb && a[i] === b[i]) i++;
    if (la === lb) {
      if (a.slice(i + 1) === b.slice(i + 1)) return true;
      return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
    }
    return la > lb ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  }

  function createBrain(deps) {
    var words = deps.words || [];
    var byNorm = null, byLen = null, byId = null;

    function build() { // index built once, on first lookup
      byNorm = new Map(); byLen = {}; byId = new Map();
      words.forEach(function (w) {
        if (!w || !w.en) return;
        byId.set(w.id, w);
        var n = normalize(w.en);
        if (!n || byNorm.has(n)) return;
        byNorm.set(n, w);
        (byLen[n.length] = byLen[n.length] || []).push({ n: n, w: w });
      });
    }

    function t(key, mod, vars) {
      var row = TEXT[key];
      if (!row) return '';
      var s = row[mod] || row.oxford;
      return s.replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
    }

    function findWord(query) {
      if (!byNorm) build();
      var raw = String(query == null ? '' : query);
      var norm = normalize(raw), hit, i;
      if (!norm) return null;
      if ((hit = byNorm.get(norm))) return { word: hit, exact: true };

      // R1: an apostrophe marks a suffix: "threshold'u" -> "threshold" (or "thresholdu").
      var ap = raw.split(/['’ʼ`]/);
      if (ap.length > 1) {
        if ((hit = byNorm.get(normalize(ap[0]))) || (hit = byNorm.get(normalize(ap.join(''))))) return { word: hit, exact: true };
      }
      for (i = 0; i < SUFFIXES.length; i++) {
        var suf = SUFFIXES[i];
        if (norm.length - suf.length >= 2 && norm.slice(-suf.length) === suf &&
            (hit = byNorm.get(norm.slice(0, -suf.length)))) return { word: hit, exact: true };
      }

      if (norm.length >= 4) {
        var best = null;
        for (var l = norm.length - 1; l <= norm.length + 1; l++) {
          (byLen[l] || []).forEach(function (c) {
            if (within1(norm, c.n) && (!best || c.w.en.length < best.en.length)) best = c.w;
          });
        }
        if (best) return { word: best, exact: false };
      }
      return null;
    }

    function wordById(id) { if (!byId) build(); return byId.get(id) || null; }


    // --- Commands: token sets and scoring (exact token +2, substring +1) ---
    var cmdToks = null, allToks = null;
    function cmdTokens() {
      if (cmdToks) return cmdToks;
      cmdToks = []; allToks = new Set();
      (deps.commands || []).forEach(function (c) {
        var set = new Set();
        normalize(c.label).split(' ').forEach(function (x) { if (x) set.add(x); });
        (c.keywords || []).forEach(function (k) { var n = normalize(k); if (n) set.add(n); });
        set.forEach(function (x) { allToks.add(x); });
        cmdToks.push({ id: c.id, toks: set });
      });
      return cmdToks;
    }

    function matchCommands(query) {
      var qt = normalize(query).split(' ').filter(Boolean), out = [];
      if (!qt.length) return out;
      cmdTokens().forEach(function (c) {
        var score = 0;
        qt.forEach(function (q) {
          if (c.toks.has(q)) { score += 2; return; }
          var sub = false;
          c.toks.forEach(function (ct) { if (ct && (ct.indexOf(q) >= 0 || q.indexOf(ct) >= 0)) sub = true; });
          if (sub) score += 1;
        });
        if (score > 0) out.push({ id: c.id, score: score });
      });
      out.sort(function (a, b) { return b.score - a.score; });
      return out.slice(0, 6);
    }

    // --- Intent parser ---
    var STOP = new Set('ne demek anlami anlamini nedir ogret ogretir misin turkcesi sor test et sina dene'.split(' '));
    var POS = { isim: 'noun', isimler: 'noun', fiil: 'verb', fiiller: 'verb', sifat: 'adjective', sifatlar: 'adjective', zarf: 'adverb', zarflar: 'adverb' };

    function lookup(raw, strip) { // -> {word, exact} | null; strip drops command/pattern tokens first
      cmdTokens();
      var toks = String(raw).split(/\s+/).filter(function (t) {
        var n = normalize(t);
        return n && !(strip && (STOP.has(n) || allToks.has(n)));
      });
      if (!toks.length) return null;
      var r = findWord(toks.join(' ')), fuzzy = null;
      if (r && r.exact) return r;
      if (r) fuzzy = r;
      for (var i = 0; i < toks.length; i++) {
        var x = findWord(toks[i]);
        if (x && x.exact) return x;
        if (x && !fuzzy) fuzzy = x;
      }
      return fuzzy;
    }

    function parse(text) {
      var n = normalize(text), m, f = {};
      if (!n) return { type: 'unknown' };
      // explicit define phrase with an exact dictionary word beats plan/report/weak patterns ("plant ne demek")
      if (/\b(ne demek|anlami|nedir|ogret|turkcesi)/.test(n)) {
        var dh = lookup(text, true);
        if (dh && dh.exact) return { type: 'define', word: dh.word };
      }
      if (/\b(bugun ne|ne calis|ne yap|plan\b)/.test(n)) return { type: 'plan' };
      if (/\b(nasil gidiyorum|karne|bu hafta|haftalik|rapor)/.test(n)) return { type: 'report' };
      if (/\b(zorlan|zayif|eksik)/.test(n)) return { type: 'weak' };

      var tk = n.split(' ');
      if (/\b(en cok cikan|listele|kelimeleri)\b/.test(n) || /\b[abc][12]\b/.test(n) || tk.some(function (x) { return POS[x]; }) || /\btema \d+/.test(n)) {
        if ((m = n.match(/\b(yds|oxford|maarif)\b/))) f.module = m[1];
        tk.some(function (x) { if (POS[x]) { f.pos = POS[x]; return true; } });
        if ((m = n.match(/\b([abc][12])\b/))) f.cefr = m[1].toUpperCase();
        if ((m = n.match(/\btema (\d+)/))) f.unit = +m[1];
        if (/\ben cok cikan\b/.test(n)) f.sort = 'yds';
        if (Object.keys(f).length) return { type: 'list', filter: f };
      }

      var cm = matchCommands(text);
      // R2: a single exact command keyword is a command (word attached when it is also a dictionary word)
      if (tk.length === 1 && cm.length && cm[0].score >= 2) {
        var w1 = findWord(text), c1 = { type: 'command', commands: cm };
        if (w1 && w1.exact) c1.word = w1.word;
        return c1;
      }
      var hit = lookup(text, true);
      function withWord(type) {
        var i = { type: type };
        if (hit.exact) i.word = hit.word; else i.didYouMean = hit.word;
        return i;
      }
      if (hit && /\b(sor|test et|sina|dene)\b/.test(n)) return withWord('quiz_word');
      if (hit && /\b(ne demek|anlami|nedir|ogret|turkcesi)/.test(n)) return withWord('define');
      var whole = findWord(text);
      if (whole && whole.exact) return { type: 'define', word: whole.word };
      if (cm.length) {
        var c = { type: 'command', commands: cm };
        if (hit && hit.exact) c.word = hit.word;
        return c;
      }
      return { type: 'unknown' };
    }

    // --- Event log (mk_mentor_log), flags (mk_mentor_flags), streak ---
    var LOG_KEY = 'mk_mentor_log', FLAGS_KEY = 'mk_mentor_flags', KEEP_DAYS = 60;
    var curModule = 'oxford', sess = { sid: null, streakWrong: 0, nudges: 0, armed: true };

    function readJSON(key) { try { return JSON.parse(deps.store.get(key)); } catch (e) { return null; } }
    function isObj(o) { return o && typeof o === 'object' && !Array.isArray(o); }
    function readLog() { var l = readJSON(LOG_KEY); return isObj(l) && l.v === 1 && isObj(l.d) ? l : { v: 1, d: {} }; }
    function readFlags() { var f = readJSON(FLAGS_KEY); return isObj(f) ? f : {}; }
    function shiftDay(ymd, n) { // UTC arithmetic: timezone-safe
      var p = ymd.split('-');
      return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10);
    }
    function dayOf(log, ymd) {
      var e = isObj(log.d[ymd]) ? log.d[ymd] : (log.d[ymd] = {});
      ['a', 'c', 's', 'r'].forEach(function (k) { if (typeof e[k] !== 'number') e[k] = 0; });
      if (!isObj(e.x)) e.x = {};
      return e;
    }
    function writeLog(log) {
      var cut = shiftDay(deps.today(), -(KEEP_DAYS - 1));
      Object.keys(log.d).forEach(function (d) { if (d < cut) delete log.d[d]; });
      deps.store.set(LOG_KEY, JSON.stringify(log));
    }

    function recordAnswer(wordId, correct, ctx, sid) {
      var log = readLog(), e = dayOf(log, deps.today());
      e.a++; if (correct) e.c++;
      e.s = 1;
      if (ctx !== 'levelup') {
        var x = Array.isArray(e.x[wordId]) ? e.x[wordId] : (e.x[wordId] = [0, 0]);
        x[correct ? 0 : 1]++;
      }
      writeLog(log);
      if (ctx !== 'quiz') return null;
      sid = sid == null ? '' : sid;
      if (sess.sid !== sid) sess = { sid: sid, streakWrong: 0, nudges: 0, armed: true };
      if (correct) { sess.streakWrong = 0; sess.armed = true; return null; }
      if (++sess.streakWrong >= 3 && sess.armed && sess.nudges < 2) {
        sess.nudges++; sess.armed = false;
        return { nudge: t('nudge3', curModule) };
      }
      return null;
    }
    function recordStudy() { var log = readLog(); dayOf(log, deps.today()).s = 1; writeLog(log); }
    function writeFlags(f) { deps.store.set(FLAGS_KEY, JSON.stringify(f)); }
    function recordRecovered() {
      var log = readLog(); dayOf(log, deps.today()).r++; writeLog(log);
      var f = readFlags();
      if (!f.firstRecovery && !f.pendingRecovery) { f.pendingRecovery = true; writeFlags(f); }
    }

    function backfill(user) {
      if (user && user.module) curModule = user.module;
      var flags = readFlags();
      if (flags.backfilled || !user) return;
      var log = readLog();
      function mark(d) { if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) dayOf(log, d).s = 1; }
      Object.keys(user.srs || {}).forEach(function (id) { mark(user.srs[id] && user.srs[id].lastReview); });
      Object.keys(user.mistakes || {}).forEach(function (id) { mark(user.mistakes[id] && user.mistakes[id].lastWrongDate); });
      (user.activityDays || []).forEach(mark);
      writeLog(log);
      // daha önce kurtarılmış yanlışı olan kullanıcıya "ilk kurtarma" kutlanmaz
      if (Object.keys(user.mistakes || {}).some(function (id) { return user.mistakes[id] && user.mistakes[id].cleared; })) flags.firstRecovery = true;
      flags.backfilled = true;
      deps.store.set(FLAGS_KEY, JSON.stringify(flags));
    }

    function studiedDays() {
      var d = readLog().d;
      return new Set(Object.keys(d).filter(function (k) { return isObj(d[k]) && d[k].s === 1; }));
    }
    function streak() {
      var days = studiedDays(), day = deps.today(), n = 0;
      if (!days.has(day)) day = shiftDay(day, -1);
      while (days.has(day)) { n++; day = shiftDay(day, -1); }
      return n;
    }
    function dayStats(from, to) {
      var out = { answered: 0, correct: 0, recovered: 0, byWord: {} }, d = readLog().d;
      Object.keys(d).forEach(function (k) {
        if (k < from || k > to || !isObj(d[k])) return;
        var e = dayOf({ d: d }, k);
        out.answered += e.a; out.correct += e.c; out.recovered += e.r;
        Object.keys(e.x).forEach(function (id) {
          var v = e.x[id], o = out.byWord[id] || (out.byWord[id] = [0, 0]);
          if (Array.isArray(v)) { o[0] += v[0] || 0; o[1] += v[1] || 0; }
        });
      });
      return out;
    }

    // --- Coach ---
    function setUser(u) { if (u && u.module) curModule = u.module; return curModule; }
    var ACTION = { review: 'srs-quiz', new: 'continue-daily', mistakes: 'mistakes-quiz' };
    var COST = { review: 0.5, new: 1, mistakes: 0.5 };

    function plan(user) {
      var mod = setUser(user), items = [], mins = 0;
      [['review', user.dueCount], ['new', user.todayNewCount], ['mistakes', user.activeMistakes]].forEach(function (p) {
        var n = +p[1] || 0;
        if (n > 0) { items.push({ kind: p[0], count: n, actionId: ACTION[p[0]] }); mins += n * COST[p[0]]; }
      });
      var minutes = Math.ceil(mins);
      if (!items.length) return { items: items, minutes: 0, text: t('planEmpty', mod) };
      var list = items.map(function (i) { return t('plan' + i.kind.charAt(0).toUpperCase() + i.kind.slice(1), mod, { n: i.count }); }).join(', ');
      return { items: items, minutes: minutes, text: t('plan', mod, { list: list, min: minutes }) };
    }

    // group key/label of a word per module: maarif cat, yds cat's parenthesised kind, oxford cefr + pos
    function groupOf(w, mod) {
      var m = /\((.*)\)\s*$/.exec(w.cat || ''), inner = m ? m[1] : (w.cat || '');
      if (mod === 'oxford') { var k = (w.cefr || '?') + ' ' + (POS_TR[w.pos] || 'diğer'); return { key: k, label: k }; }
      if (mod !== 'maarif') return { key: inner, label: inner };
      // maarif tone has no CEFR/grammar terms: use the whole cat when the paren part is a level, generic label if still technical
      var label = /\b[abc][12]\b/i.test(inner) ? (w.cat || '').replace(/\s*\(.*\)\s*$/, '') : inner;
      return { key: w.cat, label: TECH.test(label) ? 'Bazı kelimeler' : label };
    }
    function pickGroup(counts, minTotal, minRate, overall) { // counts: key -> {label, wrong, total, ids}
      var best = null;
      Object.keys(counts).forEach(function (k) {
        var g = counts[k], rate = g.wrong / g.total;
        if (g.total < minTotal || rate < minRate || (overall > 0 && rate < 1.5 * overall)) return;
        if (!best || rate > best.rate || (rate === best.rate && g.total > best.g.total)) best = { g: g, rate: rate };
      });
      return best && { key: best.g.key, label: best.g.label, wrong: best.g.wrong, total: best.g.total, wordIds: best.g.ids.slice(0, 20) };
    }
    function bump(counts, w, mod, wrong, right) {
      var g = groupOf(w, mod), c = counts[g.key] || (counts[g.key] = { key: g.key, label: g.label, wrong: 0, total: 0, ids: [] });
      c.wrong += wrong; c.total += wrong + right;
      if (wrong) c.ids.push(w.id);
    }

    function poolSet(mod) { return new Set((deps.modulePool(mod) || []).map(function (w) { return w.id; })); }

    function weakSpot(user, days) {
      var mod = setUser(user), pool = poolSet(mod), today = deps.today(), counts = {}, ov = 0, tot = 0;
      var st = dayStats(shiftDay(today, -((days || 7) - 1)), today);
      Object.keys(st.byWord).forEach(function (id) {
        var w = wordById(+id), v = st.byWord[id];
        if (!w || !pool.has(w.id)) return;
        bump(counts, w, mod, v[1], v[0]); ov += v[1]; tot += v[0] + v[1];
      });
      var g = pickGroup(counts, 5, 0.4, tot ? ov / tot : 0);
      if (g) return g;
      counts = {};
      Object.keys(user.mistakes || {}).forEach(function (id) {
        var m = user.mistakes[id], w = wordById(+id);
        if (w && pool.has(w.id) && m && !m.cleared) bump(counts, w, mod, 1, 0);
      });
      var big = null;
      Object.keys(counts).forEach(function (k) {
        if (counts[k].wrong >= 3 && (!big || counts[k].wrong > big.wrong)) big = counts[k];
      });
      return big && { key: big.key, label: big.label, wrong: big.wrong, total: big.wrong, wordIds: big.ids.slice(0, 20) };
    }

    function weeklyReport(user) {
      var mod = setUser(user), today = deps.today(), from = shiftDay(today, -6);
      var st = dayStats(from, today), days = 0;
      studiedDays().forEach(function (d) { if (d >= from && d <= today) days++; });
      var ws = weakSpot(user), weak = ws ? ws.label : null;
      var acc = st.answered ? st.correct / st.answered : 0;
      var stars = !st.answered ? 0 : acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
      var text;
      if (!st.answered) text = t('reportEmpty', mod);
      else {
        text = t('report', mod, { days: days, answered: st.answered, pct: Math.round(acc * 100), stars: '★★★☆☆☆'.slice(3 - stars, 6 - stars) });
        if (st.recovered) text += ' ' + t('recoveredLine', mod, { n: st.recovered });
        if (ws) text += ' ' + t('weakLine', mod, ws);
      }
      return { daysStudied: days, answered: st.answered, correct: st.correct, newLearned: null, recovered: st.recovered, weak: weak, stars: stars, text: text };
    }

    function quizEnd(user, r) {
      var mod = setUser(user), pool = poolSet(mod), total = r.total || 0, wrong = r.wrongIds || [], parts = [];
      parts.push(total && r.correct / total >= 0.7 ? t('quizPass', mod) : t('quizTry', mod));
      var action = null;
      if (wrong.length) {
        parts.push(t('quizRetry', mod));
        var counts = {}, best = null;
        wrong.forEach(function (id) { var w = wordById(id); if (w && pool.has(w.id)) bump(counts, w, mod, 1, 0); });
        Object.keys(counts).forEach(function (k) { if (counts[k].wrong >= 2 && (!best || counts[k].wrong > best.wrong)) best = counts[k]; });
        if (best) parts.push(t('weakLine', mod, { label: best.label, wrong: best.wrong, total: wrong.length }));
        action = { label: t('quizAction', mod), actionId: 'mentor-quiz', wordIds: wrong.slice() };
      }
      return { text: parts.join(' '), action: action };
    }

    function milestones(user) {
      var mod = setUser(user), out = [], f = readFlags(), dirty = false;
      var pool = new Set((deps.modulePool(mod) || []).map(function (w) { return w.id; }));
      var n = 0; (user.learned || new Set()).forEach(function (id) { if (pool.has(id)) n++; });
      var ms = isObj(f.ms) ? f.ms : (f.ms = {}), seeded = isObj(f.seeded) ? f.seeded : (f.seeded = {});
      var done = Array.isArray(ms[mod]) ? ms[mod] : (ms[mod] = []);
      THRESHOLDS.forEach(function (th) {
        if (n < th || done.indexOf(th) >= 0) return;
        done.push(th); dirty = true;
        if (seeded[mod]) out.push(t('msLearned', mod, { n: th }));
      });
      if (!seeded[mod]) { seeded[mod] = true; dirty = true; }
      var sk = streak(), seen = Array.isArray(f.streak), sdone = seen ? f.streak : (f.streak = []);
      STREAKS.forEach(function (th) {
        if (sk < th || sdone.indexOf(th) >= 0) return;
        sdone.push(th); dirty = true;
        if (seen) out.push(t('msStreak', mod, { n: th }));
      });
      if (!seen) dirty = true;
      if (f.pendingRecovery) { out.push(t('msRecovery', mod)); delete f.pendingRecovery; f.firstRecovery = true; dirty = true; }
      if (dirty) writeFlags(f);
      return out;
    }

    function missedToday() { // studied yesterday, not today
      var d = studiedDays(), today = deps.today();
      return !d.has(today) && d.has(shiftDay(today, -1));
    }
    function reminder(user) {
      var mod = setUser(user), f = readFlags(), today = deps.today();
      if (deps.hour() < 18 || !missedToday() || f.reminded === today) return null;
      f.reminded = today; writeFlags(f);
      return t('reminder', mod);
    }
    function badgeCount(user) {
      return ((user.dueCount || 0) > 0 ? 1 : 0) + ((user.activeMistakes || 0) > 0 ? 1 : 0) + (deps.hour() >= 18 && missedToday() ? 1 : 0);
    }

    // --- Teacher: word card, 3-question mini quiz, filtered list ---
    var POS_NORM = { noun: 'noun', isim: 'noun', verb: 'verb', fiil: 'verb', adjective: 'adjective', 'sıfat': 'adjective', adverb: 'adverb', zarf: 'adverb' };
    function posOf(w) { return POS_NORM[w.pos] || 'other'; }
    function modOf(w) { return w.isMaarif ? 'maarif' : w.isYds ? 'yds' : 'oxford'; }

    function ydsNums(w) { // 6 integers with n0 = n1+n2+n3+n4, else null
      var a = String(w.ydsStats || '').trim().split(/\s+/);
      if (a.length !== 6 || !a.every(function (x) { return /^\d+$/.test(x); })) return null;
      var n = a.map(Number);
      return n[0] === n[1] + n[2] + n[3] + n[4] ? n : null;
    }

    function wordCard(wordId, user) {
      var w = wordById(wordId);
      if (!w) return null;
      var n = ydsNums(w), mis = user && user.mistakes && user.mistakes[w.id], srs = user && user.srs && user.srs[w.id];
      var yds = null;
      if (n || w.ydsStats || w.ydsExample) {
        yds = { count: n ? n[0] : null, exams: n ? n[5] : null,
          samples: String(w.ydsExample || '').split(/\s+(?=\d{4}\s)/).filter(function (x) { return x.indexOf('·') > 0; }).slice(0, 4) };
      }
      var status = mis && !mis.cleared ? 'mistake' : srs && srs.state === 'mastered' ? 'mastered'
        : srs || (user && user.learned && user.learned.has(w.id)) ? 'learning' : 'new';
      return { id: w.id, en: w.en, tr: w.tr, ipa: w.phonetic || '', definition: w.definition || '', example: w.example || '', yds: yds, status: status };
    }

    function miniQuiz(wordId) {
      var w = wordById(wordId), rand = deps.rand || Math.random;
      if (!w) return [];
      function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
      function shortTr(v) { return String(v.tr || '').split(';')[0].trim(); }
      function toks(v) { return String(v.tr || '').split(/[;,]/).map(normalize).filter(Boolean); }
      var myToks = new Set(toks(w));
      var pool = (deps.modulePool(modOf(w)) || []).filter(function (v) { return v && v.en; }), myTr = normalize(w.tr);
      var levels = [
        pool.filter(function (v) { return posOf(v) === posOf(w) && v.cefr === w.cefr; }),
        pool.filter(function (v) { return posOf(v) === posOf(w); }),
        pool, words
      ];
      // field: 'tr' or 'en'; used: normalized option texts already taken (correct answer first); never mutates after return
      function distractors(field, used) {
        var out = [];
        for (var l = 0; l < levels.length && out.length < 3; l++) {
          shuffle(levels[l]).some(function (v) {
            var txt = field === 'tr' ? shortTr(v) : v.en, nt = normalize(txt);
            if (v.id === w.id || !nt || used.has(nt) || normalize(v.tr) === myTr || toks(v).some(function (x) { return myToks.has(x); })) return false; // R6 + shared meaning token = second correct answer
            used.add(nt); out.push(txt);
            return out.length >= 3;
          });
        }
        return out;
      }
      function opts(correct, field, used) {
        used.add(normalize(correct));
        return shuffle([{ text: correct, correct: true }].concat(distractors(field, used).map(function (x) { return { text: x, correct: false }; })));
      }
      var usedEn = new Set([normalize(w.en)]);
      var qs = [
        { type: 'meaning', prompt: w.en, options: opts(shortTr(w), 'tr', new Set()) },
        { type: 'reverse', prompt: shortTr(w), options: opts(w.en, 'en', usedEn) }
      ];
      var re = null;
      try { re = new RegExp('\\b' + String(w.en).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-z]*\\b', 'ig'); } catch (e) { re = null; }
      var cloze = re && w.example && re.test(w.example) ? w.example.replace(re, '_____') : null;
      if (cloze && !new RegExp(String(w.en).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(cloze)) {
        qs.push({ type: 'cloze', prompt: cloze, options: opts(w.en, 'en', new Set([normalize(w.en)])) });
      } else {
        var def = w.definition && normalize(w.definition) !== myTr ? w.definition : '‘' + shortTr(w) + '’ anlamına gelen kelime hangisi?';
        qs.push({ type: 'definition', prompt: def, options: opts(w.en, 'en', usedEn) }); // shares usedEn: differs from reverse
      }
      return qs;
    }

    function list(filter, user) {
      var f = filter || {}, mod = f.module || (user && user.module) || curModule;
      if (f.unit != null && (mod !== 'maarif' || !deps.unitOf)) return [];
      var out = (deps.modulePool(mod) || []).filter(function (w) {
        if (f.pos && posOf(w) !== f.pos) return false;
        if (f.cefr && String(w.cefr).toUpperCase() !== String(f.cefr).toUpperCase()) return false;
        if (f.catKey && groupOf(w, mod).key !== f.catKey) return false;
        if (f.unit != null) { var u = deps.unitOf(w.id); if (!u || u.unitNum !== f.unit) return false; }
        return true;
      });
      if (f.sort === 'yds') {
        out = out.map(function (w, i) { var n = ydsNums(w); return { w: w, i: i, c: n ? n[0] : -1 }; })
          .sort(function (a, b) { return b.c - a.c || a.i - b.i; }).map(function (x) { return x.w; });
      }
      return out.slice(0, 20);
    }

    return { wordCard: wordCard, miniQuiz: miniQuiz, list: list, plan: plan, weakSpot: weakSpot, weeklyReport: weeklyReport, quizEnd: quizEnd, milestones: milestones, reminder: reminder, badgeCount: badgeCount,
      normalize: normalize, t: t, findWord: findWord, wordById: wordById, matchCommands: matchCommands, parse: parse, lookup: lookup,
      recordAnswer: recordAnswer, recordStudy: recordStudy, recordRecovered: recordRecovered, backfill: backfill,
      studiedDays: studiedDays, streak: streak, dayStats: dayStats,
      get module() { return curModule; }, set module(m) { curModule = m; } };
  }

  return { createBrain: createBrain, TEXT: TEXT };
});
