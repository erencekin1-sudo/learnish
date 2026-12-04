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
    }
  };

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

    return { normalize: normalize, t: t, findWord: findWord, wordById: wordById };
  }

  return { createBrain: createBrain, TEXT: TEXT };
});
