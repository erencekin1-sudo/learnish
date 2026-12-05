/* Learnish Grammar: DOM-free offline brain. Browser: window.GRAMMAR, Node: module.exports. */
(function (root, factory) {
  var M = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
  else root.GRAMMAR = M;
})(this, function () {
  'use strict';

  function createEngine(deps) {
    var points = (deps && deps.points) || [];

    function availableGrades() {
      var seen = {};
      var grades = [];
      points.forEach(function (p) {
        if (p.module !== 'maarif') return;
        if (!seen[p.grade]) { seen[p.grade] = true; grades.push(p.grade); }
      });
      return grades.sort(function (a, b) { return a - b; });
    }

    function hasContent(module) {
      return points.some(function (p) { return p.module === module; });
    }

    function listUnits(grade) {
      var order = [];
      var byUnit = {};
      points.forEach(function (p) {
        if (p.module !== 'maarif' || p.grade !== grade) return;
        if (!byUnit[p.unitNum]) {
          byUnit[p.unitNum] = { unitNum: p.unitNum, unitTitleTr: p.unitTitleTr, points: [] };
          order.push(p.unitNum);
        }
        byUnit[p.unitNum].points.push(p);
      });
      return order.map(function (n) { return byUnit[n]; });
    }

    function getPoint(id) {
      for (var i = 0; i < points.length; i++) {
        if (points[i].id === id) return points[i];
      }
      return null;
    }

    var PROGRESS_KEY = 'mk_grammar_progress';
    var MASTERY_STREAK = 3;

    function emptyProgress() {
      return { attempts: 0, correct: 0, consecutiveCorrect: 0, mastered: false, lastSeen: null };
    }

    // Reads the whole { [pointId]: Progress } map from deps.store. Corrupt or
    // missing data yields an empty map so the app never crashes on bad storage.
    function readAll() {
      var raw = null;
      try { raw = deps.store.get(PROGRESS_KEY); } catch (err) { return {}; }
      if (!raw) return {};
      try {
        var parsed = JSON.parse(raw);
        return (parsed && typeof parsed === 'object') ? parsed : {};
      } catch (err) {
        return {};
      }
    }

    function getProgress(pointId) {
      var stored = readAll()[pointId];
      if (!stored || typeof stored !== 'object') return emptyProgress();
      var base = emptyProgress();
      Object.keys(base).forEach(function (k) {
        if (stored[k] !== undefined) base[k] = stored[k];
      });
      return base;
    }

    var rand = deps.rand || Math.random;

    // Fisher-Yates shuffle, in place, over the array passed in. Callers always
    // pass a fresh copy — this never touches deps.points/deps.items originals.
    function shuffle(arr) {
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(rand() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    }

    function buildPracticeSession(pointId) {
      var items = (deps.items || []).filter(function (it) {
        return it.grammarPointId === pointId;
      });
      var bank = shuffle(items.slice());
      // Each item is a shallow copy with its own shuffled options copy, so the
      // static GRAMMAR_ITEMS entries (and their options arrays) are never mutated.
      return bank.map(function (it) {
        return Object.assign({}, it, { options: shuffle(it.options.slice()) });
      });
    }

    function recordAnswer(pointId, correct) {
      var all = readAll();
      var prev = all[pointId];
      var p = emptyProgress();
      if (prev && typeof prev === 'object') {
        Object.keys(p).forEach(function (k) {
          if (prev[k] !== undefined) p[k] = prev[k];
        });
      }
      var wasMastered = p.mastered === true;

      p.attempts += 1;
      if (correct) {
        p.correct += 1;
        p.consecutiveCorrect += 1;
      } else {
        p.consecutiveCorrect = 0;
      }
      p.lastSeen = deps.today();
      // One-way rule: once mastered, it is never cleared.
      p.mastered = wasMastered || p.consecutiveCorrect >= MASTERY_STREAK;

      all[pointId] = p;
      deps.store.set(PROGRESS_KEY, JSON.stringify(all));

      return {
        consecutiveCorrect: p.consecutiveCorrect,
        mastered: p.mastered,
        justMastered: !wasMastered && p.mastered
      };
    }

    return {
      availableGrades: availableGrades,
      hasContent: hasContent,
      listUnits: listUnits,
      getPoint: getPoint,
      buildPracticeSession: buildPracticeSession,
      recordAnswer: recordAnswer,
      getProgress: getProgress
    };
  }

  return { createEngine: createEngine };
});
