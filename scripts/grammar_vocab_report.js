#!/usr/bin/env node
/**
 * Gramer örnek cümlelerindeki kelimeleri 5. sınıf MEB kelime havuzuyla karşılaştırır.
 *
 * Rapor üretir, test değil: havuz dışı kelime her zaman yasak değil (özel ad, şeffaf
 * kelime, kuralın gerektirdiği tek kelime serbest). Cümle başına birden çok havuz dışı
 * kelime çıkıyorsa cümle sadeleştirilmeli.
 *
 * Kullanım: node scripts/grammar_vocab_report.js [unitNum ...]
 */

const { GRAMMAR_POINTS } = require('../grammar-data.js');
const { CURRICULUM_DATA } = require('../curriculum-data.js');

// Cümle kurmak için gereken temel sözcükler; MEB ünite listelerinde yer almazlar.
const FUNCTION_WORDS = `
a an the this that these those there here
i you he she it we they me him her us them my your his its our their mine yours
am is are was were be been being do does did done have has had having
can could will would shall should may might must
not no yes and or but so because if then than as at in on under over near next to
of for from with without about into onto by between behind front back
up down out away together
school teacher student class classroom lesson homework friend name
help use wait open close read write play study learn work live eat drink sleep
mother father sister brother family home room door window wall floor table chair
late early ready happy young tall short clean tidy
eleven twelve twenty thirty forty fifty hundred
what who where when why how which whose whom
very too much many more most some any all both each every few little
please let don't doesn't didn't isn't aren't wasn't weren't can't mustn't won't
i'm it's he's she's we're they're you're that's there's i've don't
one two three four five six seven eight nine ten
now today tonight always usually often sometimes never again still just only also
go goes going went come comes coming get gets like likes liked want wants
say says said see sees look looks make makes take takes give gives put puts
good bad big small new old nice fine great happy sad ready open close left right
time day week month year morning evening night o'clock
yesterday tomorrow after before during
`.trim().split(/\s+/);

function gradeFiveVocab() {
  const grade = CURRICULUM_DATA['5'];
  const words = new Set();
  grade.units.forEach(u => (u.targetVocab || []).forEach(entry => {
    String(entry).toLowerCase().split(/[\s/-]+/).forEach(w => w && words.add(w));
  }));
  return words;
}

function buildPool() {
  const pool = gradeFiveVocab();
  FUNCTION_WORDS.forEach(w => pool.add(w));
  return pool;
}

// "clubs" -> club, "playing" -> play, "studies" -> study gibi basit geri dönüşler.
function variants(word) {
  const v = [word];
  if (word.endsWith('s')) v.push(word.slice(0, -1));
  if (word.endsWith('es')) v.push(word.slice(0, -2));
  if (word.endsWith('ies')) v.push(word.slice(0, -3) + 'y');
  if (word.endsWith('ing')) { v.push(word.slice(0, -3)); v.push(word.slice(0, -3) + 'e'); }
  if (word.endsWith('ed')) { v.push(word.slice(0, -2)); v.push(word.slice(0, -1)); }
  if (word.endsWith('er')) v.push(word.slice(0, -2));
  if (word.endsWith('est')) v.push(word.slice(0, -3));
  if (word.endsWith('y')) v.push(word.slice(0, -1));
  return v;
}

/** Bir İngilizce cümledeki havuz dışı kelimeler. Cümle başı dışındaki büyük harfli
 *  kelimeler özel ad sayılıp atlanır. */
function offPoolWords(sentence, pool) {
  const tokens = sentence.split(/[^A-Za-zÀ-ÿ'’]+/).filter(Boolean);
  const out = [];
  tokens.forEach((raw, i) => {
    if (i > 0 && /^[A-Z]/.test(raw)) return;
    const word = raw.toLowerCase().replace(/[’]/g, "'");
    if (variants(word).some(v => pool.has(v))) return;
    out.push(word);
  });
  return out;
}

function englishStrings(point) {
  const out = [];
  (point.examples || []).forEach(ex => out.push(['örnek', ex.en]));
  (point.usageTr || []).forEach(u => out.push(['kullanım', u.example]));
  if (point.formTable) {
    (point.formTable.rows || []).forEach(row => {
      const last = row[row.length - 1];
      if (/[a-z]\s+[a-z]/i.test(String(last))) out.push(['kalıp', String(last)]);
    });
  }
  return out;
}

function report(units) {
  const pool = buildPool();
  let flagged = 0;
  GRAMMAR_POINTS
    .filter(p => p.grade === 5 && (!units.length || units.includes(p.unitNum)))
    .forEach(point => {
      englishStrings(point).forEach(([kind, text]) => {
        String(text).split(/(?<=[.?!])\s+/).forEach(sentence => {
          const off = offPoolWords(sentence, pool);
          if (!off.length) return;
          flagged++;
          console.log(`${point.id} U${point.unitNum} ${kind.padEnd(8)} ${off.join(', ')}  |  ${sentence.trim()}`);
        });
      });
    });
  console.log(flagged ? `\n${flagged} cümlede havuz dışı kelime var.` : 'Havuz dışı kelime yok.');
}

function selfTest() {
  const pool = buildPool();
  const a = offPoolWords('The coach is in the lab.', pool);
  if (a.length) throw new Error(`havuz içi cümle işaretlendi: ${a.join(', ')}`);
  const b = offPoolWords('Zebras eat kryptonite in Ankara.', pool);
  if (!b.includes('kryptonite')) throw new Error('havuz dışı kelime yakalanmadı');
  if (b.includes('ankara')) throw new Error('özel ad atlanmalıydı');
}

selfTest();
report(process.argv.slice(2).map(Number).filter(n => !Number.isNaN(n)));
