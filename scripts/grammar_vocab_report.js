#!/usr/bin/env node
/**
 * Gramer örnek cümlelerini MEB kelime havuzuyla karşılaştırır ve seviye ölçülerini basar.
 *
 * Rapor üretir, test değil: havuz dışı kelime her zaman yasak değil (özel ad, şeffaf
 * kelime, kuralın gerektirdiği tek kelime serbest). Cümle başına birden çok havuz dışı
 * kelime çıkıyorsa cümle sadeleştirilmeli.
 *
 * Kullanım: node scripts/grammar_vocab_report.js [--grade N] [unitNum ...]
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
got haven't hasn't aren't shouldn't couldn't wouldn't of course sorry please
while although until across through along past onto off
last next another other same own kind sort way part thing
people person someone something anyone anything everyone everything nobody
think thinks stop stops start starts keep keeps need needs hope hopes
maybe probably really quite enough instead together alone
myself yourself himself herself itself ourselves yourselves themselves
team guest idea job moment plan project test question answer word sentence
arrive check ask listen prefer choose bring take give show tell visit travel
build finish continue prepare carry wait pass join leave enter move turn
difficult easy important new old young busy free quiet loud dark bright
friendly famous local public special different true false
plane bus car train station airport city town street road park garden shop
money water food air land sea sky summer winter spring autumn weather
audience reporter cook manager engineer scientist singer''')
was were went saw took made had came said ate drank wrote ran found gave knew
left met put sat told thought brought bought began became sent spoke won lost
going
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

// Havuz sarmal: 6. sınıf cümlesi 5. sınıfın kelimelerini de kullanabilir ("revisional
// vocabulary"), tersi geçerli değil.
function curriculumVocab(grade) {
  const words = new Set();
  for (let g = 5; g <= grade; g++) {
    const data = CURRICULUM_DATA[String(g)];
    if (!data) continue;
    data.units.forEach(u => (u.targetVocab || []).forEach(entry => {
      String(entry).toLowerCase().split(/[\s/-]+/).forEach(w => w && words.add(w));
    }));
  }
  return words;
}

function buildPool(grade) {
  const pool = curriculumVocab(grade);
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
  // Karşılaştırma ve en üstünlük: big -> bigger/biggest, easy -> easier/easiest
  if (word.endsWith('er') || word.endsWith('est')) {
    const stem = word.endsWith('est') ? word.slice(0, -3) : word.slice(0, -2);
    v.push(stem, stem + 'e', stem + 'y');
    if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) v.push(stem.slice(0, -1));
    if (stem.endsWith('i')) v.push(stem.slice(0, -1) + 'y');
  }
  if (word.endsWith('y')) v.push(word.slice(0, -1));
  return v;
}

/** Bir İngilizce cümledeki havuz dışı kelimeler. Cümle başı dışındaki büyük harfli
 *  kelimeler özel ad sayılıp atlanır. */
function offPoolWords(sentence, pool) {
  const tokens = sentence.split(/[^A-Za-zÀ-ÿışğüöçİIŞĞÜÖÇ'’]+/).filter(Boolean);
  const out = [];
  tokens.forEach((raw, i) => {
    if (i > 0 && /^[A-Z]/.test(raw)) return;
    const word = raw.toLowerCase().replace(/[’]/g, "'");
    // İyelik takısı: sister's -> sister
    const base = word.replace(/'s$/, '').replace(/'$/, '');
    if (variants(word).concat(variants(base)).some(v => pool.has(v))) return;
    out.push(word);
  });
  return out;
}

// Türkçe karakter içeren hücre İngilizce cümle değildir (tablo başlıkları, açıklamalar).
function isTurkish(text) { return /[ıİğĞşŞçÇöÖüÜ]/.test(String(text)); }

function englishStrings(point) {
  const out = [];
  (point.examples || []).forEach(ex => out.push(['örnek', ex.en]));
  (point.usageTr || []).forEach(u => out.push(['kullanım', u.example]));
  if (point.formTable) {
    (point.formTable.rows || []).forEach(row => {
      const last = row[row.length - 1];
      if (!isTurkish(last) && /[a-z]\s+[a-z]/i.test(String(last))) out.push(['kalıp', String(last)]);
    });
  }
  return out;
}

const CONJUNCTIONS = ['and', 'but', 'because', 'so', 'when', 'while', 'if', 'before', 'after', 'although'];
const PREPOSITIONS = ['in', 'on', 'at', 'for', 'with', 'from', 'by', 'of', 'into', 'onto', 'across',
  'through', 'during', 'before', 'after', 'between', 'near', 'under', 'behind', 'among', 'beside',
  'about', 'against', 'around', 'over', 'without', 'to'];
const DETERMINERS = ['the', 'a', 'an', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'this', 'that', 'these', 'those', 'every', 'each', 'all', 'both'];

/** Bir cümlenin seviye ölçüsü: kelime sayısı, bağlaç var mı, edat sayısı.
 *  "to" yalnız ardından belirteç ya da özel ad gelirse edat sayılır; "to raise" gibi
 *  mastarlar sayılmaz. "to school" gibi belirteçsiz yer adlarını da eler — rapor
 *  karşılaştırma için kullanıldığından bu eksik sayım her sınıfta aynı. */
function measure(sentence) {
  const tokens = String(sentence).split(/\s+/).filter(Boolean);
  const words = tokens.map(t => t.replace(/[^A-Za-zÀ-ÿ'’]/g, '').toLowerCase());
  let preps = 0;
  words.forEach((w, i) => {
    if (!PREPOSITIONS.includes(w)) return;
    if (w === 'to') {
      const next = words[i + 1] || '';
      const nextRaw = tokens[i + 1] || '';
      if (!DETERMINERS.includes(next) && !/^[A-Z]/.test(nextRaw)) return;
    }
    preps++;
  });
  return {
    words: tokens.length,
    hasConj: words.some(w => CONJUNCTIONS.includes(w)),
    preps: preps
  };
}

function sentencesOf(point) {
  // Ölçüme yalnız tam cümleler girer: örnekler ve kullanım örnekleri.
  // formTable hücreleri kalıp parçası, alıştırma soruları boşluklu — ikisi de sayılmaz.
  const out = [];
  (point.examples || []).forEach(ex => out.push(String(ex.en)));
  (point.usageTr || []).forEach(u => out.push(String(u.example)));
  return out.filter(Boolean);
}

function levelSummary(points) {
  let total = 0, wordSum = 0, conj = 0, prepSum = 0;
  const noConjLessons = [];
  points.forEach(point => {
    const sents = sentencesOf(point);
    if (!sents.length) return;
    let lessonConj = 0;
    sents.forEach(sentence => {
      const m = measure(sentence);
      total++; wordSum += m.words; prepSum += m.preps;
      if (m.hasConj) { conj++; lessonConj++; }
    });
    if (!lessonConj) noConjLessons.push(point.id);
  });
  if (!total) return null;
  return {
    dersler: points.length,
    cumle: total,
    ortKelime: wordSum / total,
    baglacOrani: (100 * conj) / total,
    ortEdat: prepSum / total,
    baglacsizDersler: noConjLessons
  };
}

function report(opts) {
  const grades = opts.grades.length
    ? opts.grades
    : [...new Set(GRAMMAR_POINTS.filter(p => p.module === 'maarif').map(p => p.grade))].sort((a, b) => a - b);

  grades.forEach(grade => {
    const points = GRAMMAR_POINTS.filter(p =>
      p.grade === grade && (!opts.units.length || opts.units.includes(p.unitNum)));
    const s = levelSummary(points);
    if (!s) { console.log(`${grade}. sınıf: kayıt yok`); return; }
    console.log(`${grade}. sınıf · ${s.dersler} ders · ${s.cumle} cümle · ort. ${s.ortKelime.toFixed(1)} kelime · bağlaçlı %${s.baglacOrani.toFixed(0)} · cümle başına ${s.ortEdat.toFixed(1)} edat`);
    if (s.baglacsizDersler.length) {
      console.log(`   bağlaçsız dersler (${s.baglacsizDersler.length}): ${s.baglacsizDersler.join(', ')}`);
    }
  });

  console.log('');
  let flagged = 0;
  grades.forEach(grade => {
    const pool = buildPool(grade);
    GRAMMAR_POINTS
      .filter(p => p.grade === grade && (!opts.units.length || opts.units.includes(p.unitNum)))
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
  });
  console.log(flagged ? `\n${flagged} cümlede havuz dışı kelime var.` : 'Havuz dışı kelime yok.');
}

function parseArgs(argv) {
  const grades = [], units = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--grade') { const n = Number(argv[++i]); if (!Number.isNaN(n)) grades.push(n); continue; }
    const n = Number(argv[i]);
    if (!Number.isNaN(n)) units.push(n);
  }
  return { grades, units };
}

function selfTest() {
  const pool = buildPool(5);
  const a = offPoolWords('The coach is in the lab.', pool);
  if (a.length) throw new Error(`havuz içi cümle işaretlendi: ${a.join(', ')}`);
  const b = offPoolWords('Zebras eat kryptonite in Ankara.', pool);
  if (!b.includes('kryptonite')) throw new Error('havuz dışı kelime yakalanmadı');
  if (b.includes('ankara')) throw new Error('özel ad atlanmalıydı');

  // Seviye ölçüsü: uzunluk, bağlaç, edat. Mastar "to" edat sayılmaz.
  const m1 = measure('I brush my teeth every morning, but today I am brushing them after breakfast.');
  if (m1.words !== 14) throw new Error(`uzunluk 14 olmalı, ${m1.words} ölçüldü`);
  if (!m1.hasConj) throw new Error('"but" bağlaç sayılmalı');
  if (m1.preps !== 1) throw new Error(`edat 1 olmalı ("after"), ${m1.preps} ölçüldü`);
  const m2 = measure('She is from Türkiye.');
  if (m2.words !== 4) throw new Error(`uzunluk 4 olmalı, ${m2.words} ölçüldü`);
  if (m2.hasConj) throw new Error('bağlaçsız cümle bağlaçlı sayıldı');
  if (m2.preps !== 1) throw new Error(`edat 1 olmalı ("from"), ${m2.preps} ölçüldü`);
  const m3 = measure('We planned to raise money for the festival.');
  if (m3.preps !== 1) throw new Error(`mastar "to" sayılmamalı, edat 1 olmalı, ${m3.preps} ölçüldü`);
}

selfTest();
report(parseArgs(process.argv.slice(2)));
