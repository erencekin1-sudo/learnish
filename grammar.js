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

    return {
      availableGrades: availableGrades,
      hasContent: hasContent,
      listUnits: listUnits,
      getPoint: getPoint
    };
  }

  return { createEngine: createEngine };
});
