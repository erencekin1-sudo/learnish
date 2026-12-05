// Gramer bölümü veri dosyası (Task 3: boş iskelet — içerik Task 4/5'te eklenir)

const GRAMMAR_POINTS = [];
const GRAMMAR_ITEMS = [];

if (typeof window !== 'undefined') {
  window.GRAMMAR_POINTS = GRAMMAR_POINTS;
  window.GRAMMAR_ITEMS = GRAMMAR_ITEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.GRAMMAR_POINTS = GRAMMAR_POINTS;
  globalThis.GRAMMAR_ITEMS = GRAMMAR_ITEMS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRAMMAR_POINTS, GRAMMAR_ITEMS };
}
