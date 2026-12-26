/* Soru Bankası verisini üretir: node scripts/soru_uretici/build.js
 * Sorular js/ altındaki özgün şablonlardan ve units.js, grammar.js içindeki özgün cümlelerden gelir. Aynı tohum aynı havuzu verir.
 * Denetimden geçmeyen tek soru bile varsa dosya yazılmaz. */
'use strict';
const fs = require('fs');
const path = require('path');
const G = require('./js/generator-engine.js');
const { auditQuestion } = require('./tests/audit.js');
const { buildGrammar } = require('./grammar.js');
const { buildUnits, buildThemeExtras } = require('./units.js');
const { buildGrade2 } = require('./grade2.js');
const { buildGrade3 } = require('./grade3.js');
const { buildGrade4 } = require('./grade4.js');
const PER_THEME = 320, SEED = 2026;

function build() {
  const out = [], ids = new Set(), faces = new Set();
  for (let theme = 1; theme <= 8; theme++) {
    const g = G.createGenerator(SEED + theme);
    const qs = g.generateBatch({ themes: [theme], count: PER_THEME });
    if (qs.length < PER_THEME) throw new Error(`Tema ${theme}: ${PER_THEME} yerine ${qs.length} soru üretildi`);
    for (const q of qs) {
      const errors = auditQuestion(q);
      if (errors.length) throw new Error(`${q.blueprintId}: ${errors.join('; ')}`);
      // Yalnız şıkları değişen soru öğrenciye aynı soru gibi görünür; ikincisi atlanır.
      const face = JSON.stringify([q.visual, q.stem]);
      if (faces.has(face)) continue;
      faces.add(face);
      // Kimlik içerikten türer: havuz yeniden üretilince “görüldü” kaydı başka soruya kaymaz.
      const id = `m5-t${theme}-${G.hashStr(g.fingerprintQuestion(q)).toString(36)}`;
      if (ids.has(id)) throw new Error('kimlik çakıştı: ' + id);
      ids.add(id);
      // fixedOrder: A/B/C/D dengesi üretimde kuruldu; ekran, kâğıt ve rapor aynı harfi gösterir.
      out.push({ id, source: 'maarif5', theme, type: q.type, tpl: q.blueprintId.replace(/^(curr_)?t\d_/, ''), level: q.difficulty, stem: q.stem, visual: q.visual,
        options: q.options.map(text => ({ text })), answer: q.answer, explain: q.explanationTr, fixedOrder: true });
    }
  }
  const extra = buildThemeExtras();
  for (const q of extra.questions) if (ids.has(q.id)) throw new Error('kimlik çakıştı: ' + q.id);
  return { types: { ...G.TYPE_LABELS, ...extra.types }, questions: out.concat(extra.questions) };
}
// Konu başlıklı sorular tek dosyada: dilbilgisi başlıkları (group: başlık öbeği), ardından üniteler (group: 'unit').
const buildTopics = () => ({ questions: buildGrammar().questions.concat(buildUnits().questions) });
module.exports = { build, buildTopics, buildGrade2, buildGrade3, buildGrade4 };

if (require.main === module) {
  const write = (file, name, data) => {
    fs.writeFileSync(path.join(__dirname, '..', '..', file),
      `/* scripts/soru_uretici/build.js üretir; elle düzenlemeyin. */\nwindow.${name} = ${JSON.stringify(data)};\n`);
    console.log(`${file}: ${data.questions.length} soru yazıldı.`);
  };
  write('sorubankasi-data.js', 'SORUBANKASI_DATA', build());
  write('sorubankasi-data-grammar.js', 'SORUBANKASI_DATA_GRAMMAR', buildTopics());
  write('sorubankasi-data-2.js', 'SORUBANKASI_DATA_2', buildGrade2());
  write('sorubankasi-data-3.js', 'SORUBANKASI_DATA_3', buildGrade3());
  write('sorubankasi-data-4.js', 'SORUBANKASI_DATA_4', buildGrade4());
}
