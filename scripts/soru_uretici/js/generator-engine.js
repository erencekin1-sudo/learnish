/*
 * 5. Sınıf MEB Maarif Modeli (TYMM) — Çevrimdışı Yeni Nesil Soru Üretim Motoru v2
 * Hem tarayıcıda (window.MAARIF5_GENERATOR) hem Node.js'te (module.exports) sıfır bağımlılıkla çalışır.
 * POOLS + 1.018 öğelik resmi MAARIF5_CURRICULUM veritabanını birleştirerek
 * 8 Tema × 8 Yeni Nesil Arketipte binlerce benzersiz, dilbilgisi doğrulanmış soru üretir.
 */
(function (root, factory) {
  'use strict';
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory(
      require('./domain-pools.js'),
      require('../data/curriculum-5.js')
    );
  } else {
    root.MAARIF5_GENERATOR = factory(root.MAARIF5_POOLS, root.MAARIF5_CURRICULUM);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (POOLS, CURRICULUM) {
  'use strict';

  var THEME_TITLES = {
    1: { en: 'School Life', tr: 'Okul Yaşamı' },
    2: { en: 'Classroom Life', tr: 'Sınıf Yaşamı' },
    3: { en: 'Personal Life', tr: 'Kişisel Yaşam' },
    4: { en: 'Family Life', tr: 'Aile Yaşamı' },
    5: { en: 'Life in the Neighbourhood & City', tr: 'Mahalle ve Şehir Hayatı' },
    6: { en: 'Life in the World', tr: 'Dünyada Yaşam ve Kültür' },
    7: { en: 'Life in Nature', tr: 'Doğada Yaşam' },
    8: { en: 'Life in the Universe & Future', tr: 'Evren ve Gelecek Planları' }
  };

  var TYPE_LABELS = {
    dialogue: 'Diyalog',
    table: 'Tablo',
    card: 'Kart ve menü',
    poster: 'Afiş, saat ve harita',
    negative: 'Metin ve boşluk',
    ordering: 'Sıralama',
    speakers: 'Dört kişi',
    social: 'Günlük konuşma'
  };

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStr(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeHelpers(rng) {
    function int(n) { return Math.floor(rng() * n); }
    function pick(arr) { return arr[int(arr.length)]; }
    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = int(i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function sample(arr, k) { return shuffle(arr).slice(0, k); }
    function sampleExcept(arr, excludeFn, k) {
      return shuffle(arr.filter(function (x) { return !excludeFn(x); })).slice(0, k);
    }
    function pron(st) {
      return st.gender === 'F'
        ? { subj: 'She', subjLow: 'she', obj: 'her', poss: 'Her', possLow: 'her', is: 'she is' }
        : { subj: 'He', subjLow: 'he', obj: 'him', poss: 'His', possLow: 'his', is: 'he is' };
    }
    return { int: int, pick: pick, shuffle: shuffle, sample: sample, sampleExcept: sampleExcept, pron: pron };
  }

  function cleanVocabTerm(en) {
    return String(en || '')
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s*\/.*$/, '')
      .replace(/\s+X\s+.*$/, '')
      .replace(/'/g, '’')
      .trim();
  }

  function cleanCatTitle(cat) {
    var m = /^([^(]+?)\s*\(([^)]+)\)/.exec(cat || '');
    return m
      ? { en: m[1].trim(), tr: m[2].trim() }
      : { en: String(cat || '').trim(), tr: String(cat || '').trim() };
  }

  // Resmî listedeki kategorilerin çoğu örtüşür (ör. Clothes / Accessories). "Hangi gruba ait?"
  // sorularında yalnızca aşağıdaki kategoriler, belirsiz sözcükler (drop) çıkarılarak kullanılır.
  var CAT_RULES = {
    1: { 'People at School': [], 'Places at School': ['department'], 'School Clubs': [], 'Countries': [], 'School Rules': [], 'National & Religious Days': [] },
    2: { 'Days of the Week': [], 'School Subjects': ['Elective Lesson', 'Foreign Language'], 'Numbers 1-100': [], 'Classroom Objects': ['seat', 'school material'], 'Classroom Rules': [] },
    3: { 'Body Parts': ['body'], 'Clothes': [], 'Accessories': [], 'Seasons': [], 'Frequency Adverbs': [], 'Daily Routines & Activities': ['computer', 'magazine', 'video game', 'find', 'smile', 'draw', 'travel'] },
    4: { 'Family Members': [], 'Daily Routine Activities': ['organise', 'relax'], 'Hobbies & Activities': ['be a member', 'stay at home', 'rest and relax', 'clean the room', 'tidy up the tent', 'pet care'], 'Time Expressions': [] },
    5: { 'Places in Neighbourhood & City': ['flat', 'hall', 'corner', 'coast', 'town'], 'Types of Houses': [], 'Parts of a House': ['ground'], 'Furniture & Items': ['furniture'], 'In the Kitchen': ['kitchen utensils'], 'Adjectives': ['glass', 'metal', 'plastic', 'steel', 'light', 'top', 'bottom', 'close', 'social', 'local'] },
    6: { 'Food Types & Ingredients': ['dairy'], 'Dishes & Food Items': [], 'Cooking Actions': ['dry', 'place', 'cover', 'wash'], 'Kitchen Tools': [], 'Describing Food': ['light', 'sweet', 'empty', 'special'], 'Quantities & Amounts': ['amount', 'a bit'] },
    7: { 'Wild Animals & Insects': [], 'Habitats': [], 'Body Parts of Animals': [], 'Verbs & Animal Actions': ['need', 'live', 'talk', 'drink'], 'Adjectives & Antonyms': ['cool'] },
    8: { 'Planet Earth & Natural Features': ['giant', 'climate', 'season', 'temperature'], 'Holiday Types & Tourism': ['adventure', 'including', 'tourism', 'holiday'], 'Tourist Attractions': ['beach', 'national park'], 'Holiday Activities & Plans': ['jolly', 'go on a holiday', 'make a wish'], 'Important Adjectives': ['giant', 'fun'] }
  };
  // Birlikte kullanılırsa iki doğru cevap doğurabilecek kategori çiftleri.
  var CAT_CLASH = [
    ['Clothes', 'Accessories'], ['Daily Routine Activities', 'Hobbies & Activities'], ['Types of Houses', 'Places in Neighbourhood & City'],
    ['In the Kitchen', 'Furniture & Items'], ['In the Kitchen', 'Parts of a House'], ['Food Types & Ingredients', 'Dishes & Food Items']
  ];

  var CURR_CATS = {};
  Object.keys(CAT_RULES).forEach(function (th) {
    var raw = CURRICULUM.vocabularyByTheme[th];
    CURR_CATS[th] = Object.keys(raw).map(function (catName) {
      var ct = cleanCatTitle(catName), drop = CAT_RULES[th][ct.en], seen = {};
      if (!drop) return null;
      var items = raw[catName].map(function (it) {
        var en = cleanVocabTerm(it.en);
        return { en: en === 'Fall' ? 'Autumn' : en, tr: String(it.tr || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+X\s+.*$/, '').trim() };
      }).filter(function (it) {
        var k = it.en.toLowerCase();
        if (seen[k] || it.en.length < 2 || it.en.length > 34 || /—|\?/.test(it.en) || drop.indexOf(it.en) >= 0) return false;
        return (seen[k] = true);
      });
      return items.length >= 4 ? { enTitle: ct.en, trTitle: ct.tr, items: items } : null;
    }).filter(Boolean);
  });

  function pickCatPair(H, th) {
    var a = H.pick(CURR_CATS[th]);
    var ok = CURR_CATS[th].filter(function (b) {
      return b !== a && !CAT_CLASH.some(function (c) { return c.indexOf(a.enTitle) >= 0 && c.indexOf(b.enTitle) >= 0; });
    });
    return [a, H.pick(ok)];
  }

  // Extract official Question-Answer pairs from CURRICULUM ("Important Expressions")
  var CURR_QA = {};
  if (CURRICULUM && CURRICULUM.vocabularyByTheme) {
    Object.keys(CURRICULUM.vocabularyByTheme).forEach(function (thStr) {
      var th = Number(thStr);
      var rawCats = CURRICULUM.vocabularyByTheme[thStr] || {};
      var qas = [];
      Object.keys(rawCats).forEach(function (catName) {
        (rawCats[catName] || []).forEach(function (it) {
          if (it.en && it.en.indexOf('—') > 0) {
            var parts = it.en.replace(/'/g, '’').split('—');
            var q = parts[0].trim(), a = parts[1].trim();
            if (q && a) qas.push({ q: q, a: a.replace('It is environment club', 'It is the environment club').replace('many fishes', 'many fish'), tr: it.tr });
          }
        });
      });
      CURR_QA[th] = qas;
    });
  }
  // Resmî listede 5. tema için soru-cevap çifti yok.
  CURR_QA[5] = [
    { q: 'Is there a library near here?', a: 'Yes, there is.', tr: 'Buralarda bir kütüphane var mı? — Evet, var.' },
    { q: 'How can I get to the museum?', a: 'Turn left and go straight ahead.', tr: 'Müzeye nasıl gidebilirim? — Sola dön ve dümdüz git.' },
    { q: 'How much is this handmade bag?', a: 'It is 200 TL.', tr: 'Bu el yapımı çanta ne kadar? — 200 TL.' },
    { q: 'Which is bigger, a castle or a tiny house?', a: 'A castle.', tr: 'Hangisi daha büyük, kale mi küçük ev mi? — Kale.' },
    { q: 'Can we take photos in the museum?', a: 'No, we can’t.', tr: 'Müzede fotoğraf çekebilir miyiz? — Hayır, çekemeyiz.' },
    { q: 'What is there in your living room?', a: 'There is a wide sofa.', tr: 'Oturma odanda ne var? — Geniş bir kanepe var.' }
  ];
  // Birbirinin sorusuna da uyabilen cevaplar aynı soruda kullanılmaz.
  var QA_CLASH = [
    ['What can’t you do', 'What are the rules'], ['What time does the maths', 'When is the English'],
    ['Can I see the menu', 'May I take your order'], ['May I take your order', 'What would you like as a drink'],
    ['Where can we find it', 'Where can a parrot live'], ['Where can we find it', 'Which animals must live'],
    ['Where are you going to go', 'Where are they going to collect'], ['What are you going to do', 'Why are you going to go'],
    ['What are you going to do', 'Where are you going to go']
  ];
  function qaClash(x, y) {
    return QA_CLASH.some(function (c) {
      return (x.q.indexOf(c[0]) === 0 && y.q.indexOf(c[1]) === 0) || (x.q.indexOf(c[1]) === 0 && y.q.indexOf(c[0]) === 0);
    });
  }

  function list3(a) { return a[0] + ', ' + a[1] + ' and ' + a[2]; }

  function withArt(noun) { return (/^[aeiou]/i.test(noun) ? 'an ' : 'a ') + noun; }

  // Ülkeye uygun öğrenci seçer (Kenji Japonya'dan, Bianca İtalya'dan, Türk adları Türkiye'den).
  function personFrom(H, c, notName) {
    var home = { Kenji: 'Japan', Bianca: 'Italy' };
    return H.pick(POOLS.students.filter(function (s) {
      if (s.name === notName) return false;
      if (home[s.name]) return home[s.name] === c.country;
      return s.tr === (c.country === 'Türkiye') && c.country !== 'Japan';
    }));
  }

  // Afiş + dört yorum: üç yorum afişle ilgilidir, biri değildir.
  function posterWho(H, theme, subTopic, pst, offTopic, ansSlot) {
    var kids = H.sample(POOLS.students, 4).map(function (k) { return k.name; });
    var odd = H.pick(offTopic);
    var packed = packOptions(H, kids[3], kids.slice(0, 3), false, ansSlot);
    return {
      theme: theme, subTopic: subTopic, type: 'poster', difficulty: 2, isNegativeRoot: true, fixedOrder: false,
      conceptKey: 'pst:' + theme + ':' + pst.key + ':' + odd,
      visual: {
        kind: 'poster', badge: pst.badge, title: pst.title, bullets: pst.rules,
        comments: H.shuffle(kids.map(function (k, i) { return { name: k, text: i < 3 ? pst.valid[i] : odd }; }))
      },
      stem: 'Read the poster and the students’ comments. Who does NOT talk about the poster above?',
      options: packed.options, answer: packed.answer,
      explanationTr: kids[3] + ' afişte olmayan bir konudan söz ediyor: “' + odd + '”'
    };
  }

  function packOptions(H, correctText, distractors, fixedOrder, preferredAnswerIdx) {
    var cleanCorrect = String(correctText).trim();
    var uniqDist = [];
    for (var i = 0; i < distractors.length; i++) {
      var d = String(distractors[i] || '').trim();
      if (d && d.toLowerCase() !== cleanCorrect.toLowerCase() &&
          uniqDist.every(function (u) { return u.toLowerCase() !== d.toLowerCase(); })) {
        uniqDist.push(d);
      }
    }
    if (uniqDist.length < 3) return { options: [], answer: -1 };
    var three = uniqDist.slice(0, 3);
    var slot = typeof preferredAnswerIdx === 'number' ? (preferredAnswerIdx % 4) : H.int(4);
    var ordered = fixedOrder ? three.slice() : H.shuffle(three);
    ordered.splice(slot, 0, cleanCorrect);
    return { options: ordered, answer: slot };
  }

  function buildOrderingQuestion(H, meta, canonicalLines, symbolsMode, preferredAns) {
    var labels = symbolsMode ? ['★', '●', '▲', '■'] : ['I', 'II', 'III', 'IV'];
    var perm = H.shuffle([0, 1, 2, 3]);
    if (perm[0] === 0 && perm[1] === 1 && perm[2] === 2 && perm[3] === 3) {
      perm = [2, 0, 3, 1];
    }
    var displayLines = perm.map(function (canonIdx, dispIdx) {
      return { badge: labels[dispIdx], text: canonicalLines[canonIdx] };
    });
    var correctSeq = [0, 1, 2, 3].map(function (c) {
      return labels[perm.indexOf(c)];
    }).join(' – ');

    var wrongPerms = [];
    [
      [1, 0, 2, 3], [0, 2, 1, 3], [2, 1, 0, 3],
      [0, 1, 3, 2], [1, 2, 3, 0], [3, 0, 1, 2], [2, 3, 0, 1]
    ].forEach(function (cand) {
      var s = cand.map(function (c) { return labels[perm.indexOf(c)]; }).join(' – ');
      if (s !== correctSeq && wrongPerms.indexOf(s) < 0) wrongPerms.push(s);
    });
    var packed = packOptions(H, correctSeq, H.shuffle(wrongPerms), true, preferredAns);
    if (!packed) return null;
    return {
      theme: meta.theme,
      subTopic: meta.subTopic,
      type: 'ordering',
      difficulty: meta.difficulty || 2,
      isNegativeRoot: false,
      fixedOrder: true,
      conceptKey: meta.conceptKey || ('ord:' + meta.theme + ':' + canonicalLines[0].slice(0, 28)),
      visual: { kind: 'numbered_lines', title: meta.title || null, lines: displayLines },
      stem: meta.stem || 'Read the sentences above. Which of the following is the CORRECT order of the dialogue?',
      options: packed.options,
      answer: packed.answer,
      explanationTr: meta.explanationTr
    };
  }

  // Dynamic matrix helper: 4 rows x 3 cols with mathematically verified statements
  function buildDynamicMatrixQuestion(H, cfg, ansSlot) {
    // cfg: { theme, subTopic, title, rowHeader, rows:[4 names], cols:[3 labels], verbPos, verbNeg }
    // Patterns of 4x3 booleans where col0 has 2T, col1 has 3T, col2 has 1T:
    var patterns = [
      [[true, true, false], [false, true, false], [true, true, false], [false, false, true]],
      [[true, false, false], [true, true, false], [false, true, true], [false, true, false]],
      [[false, true, false], [true, true, false], [false, false, true], [true, true, false]]
    ];
    var pat = H.shuffle(H.pick(patterns)); // permute rows!
    var tableRows = cfg.rows.map(function (rName, rIdx) {
      return [rName].concat(pat[rIdx].map(function (v) { return v ? '✔' : '✘'; }));
    });

    // Build candidate statements with exact truth evaluation
    var trueStmts = [];
    var falseStmts = [];

    for (var r = 0; r < 4; r++) {
      var rName = cfg.rows[r];
      var tCols = [], fCols = [];
      for (var c = 0; c < 3; c++) {
        if (pat[r][c]) tCols.push(cfg.cols[c]); else fCols.push(cfg.cols[c]);
      }
      if (tCols.length === 2) {
        trueStmts.push(rName + ' ' + cfg.verbPos(tCols[0] + ' and ' + tCols[1]) + '.');
      }
      if (tCols.length >= 1) {
        falseStmts.push(rName + ' ' + cfg.verbNeg(tCols[0]) + '.');
      }
      if (fCols.length >= 1) {
        falseStmts.push(rName + ' ' + cfg.verbPos(fCols[0]) + '.');
        trueStmts.push(rName + ' ' + cfg.verbNeg(fCols[0]) + '.');
      }
    }
    // Column-wide facts
    for (var col = 0; col < 3; col++) {
      var cnt = pat.reduce(function (s, row) { return s + (row[col] ? 1 : 0); }, 0);
      if (cnt === 3) {
        trueStmts.push('Three of them ' + cfg.verbPosPlural(cfg.cols[col]) + '.');
        falseStmts.push('None of them ' + cfg.verbPosPlural(cfg.cols[col]) + '.');
      } else if (cnt === 1) {
        trueStmts.push('Only one of them ' + cfg.verbPos(cfg.cols[col]) + '.');
        falseStmts.push('All of them ' + cfg.verbPosPlural(cfg.cols[col]) + '.');
      }
    }

    var askNot = H.int(2) === 1;
    var correct = askNot ? H.pick(falseStmts) : H.pick(trueStmts);
    var distPool = askNot ? trueStmts : falseStmts;
    var packed = packOptions(H, correct, H.shuffle(distPool), false, ansSlot);
    if (!packed) return null;

    return {
      theme: cfg.theme,
      subTopic: cfg.subTopic,
      type: 'table',
      difficulty: 2,
      isNegativeRoot: askNot,
      fixedOrder: false,
      conceptKey: 'mat:' + cfg.theme + ':' + cfg.cols.slice().sort().join(',') + ':' + (askNot ? 'N' : 'P'),
      visual: {
        kind: 'table',
        title: cfg.title,
        headers: [cfg.rowHeader].concat(cfg.cols),
        rows: tableRows
      },
      stem: askNot
        ? 'According to the table above, which of the following is NOT correct?'
        : 'According to the table above, which of the following is CORRECT?',
      options: packed.options,
      answer: packed.answer,
      explanationTr: askNot
        ? 'Soru YANLIŞ olan cümleyi istiyor. “' + correct + '” cümlesi tablodaki işaretlere uymaz.'
        : 'Tablodaki ✔ ve ✘ işaretlerine uyan tek cümle: “' + correct + '”'
    };
  }

  function getBlueprints() {
    var B = [];
    var LESSON_TIMES = POOLS.times.filter(function (t) { return t.h >= 8 || t.h <= 3; });

    // =========================================================================
    // UNIVERSAL CURRICULUM-DRIVEN BLUEPRINTS (Active for EVERY Theme 1..8!)
    // Uses all 1,018 official Maarif items across 80+ subcategories!
    // =========================================================================
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (th) {
      // 1) Curriculum Two-Category Swap Table (across any 2 categories of Theme th!)
      B.push({
        id: 'curr_t' + th + '_cat_swap_table', theme: th, type: 'table', difficulty: 2,
        fn: function (H, ansSlot) {
          var pair = pickCatPair(H, th);
          var cA = pair[0], cB = pair[1];
          // Ensure disjoint items
          var setB = {}; cB.items.forEach(function (x) { setB[x.en.toLowerCase()] = 1; });
          var setA = {}; cA.items.forEach(function (x) { setA[x.en.toLowerCase()] = 1; });
          var itemsA = cA.items.filter(function (x) { return !setB[x.en.toLowerCase()]; });
          var itemsB = cB.items.filter(function (x) { return !setA[x.en.toLowerCase()]; });
          if (itemsA.length < 4 || itemsB.length < 4) return null;
          var pickA = H.sample(itemsA, 4), pickB = H.sample(itemsB, 4);
          var wrongInA = pickB[3].en, wrongInB = pickA[3].en;
          var swapRowA = H.int(4), swapRowB = (swapRowA + 1 + H.int(3)) % 4;
          var colA = [pickA[0].en, pickA[1].en, pickA[2].en];
          colA.splice(swapRowA, 0, wrongInA);
          var colB = [pickB[0].en, pickB[1].en, pickB[2].en];
          colB.splice(swapRowB, 0, wrongInB);
          var rows = [0, 1, 2, 3].map(function (i) { return [colA[i], colB[i]]; });
          var correct = wrongInA + ' — ' + wrongInB;
          var dist = [
            pickA[0].en + ' — ' + pickB[0].en,
            pickA[1].en + ' — ' + pickB[1].en,
            pickA[2].en + ' — ' + pickB[2].en
          ];
          var packed = packOptions(H, correct, dist, false, ansSlot);
          if (!packed) return null;
          return {
            theme: th,
            subTopic: cA.enTitle + ' & ' + cB.enTitle,
            type: 'table',
            difficulty: 2,
            isNegativeRoot: false,
            fixedOrder: false,
            conceptKey: 'cswap:' + th + ':' + wrongInA.toLowerCase() + ':' + wrongInB.toLowerCase(),
            visual: {
              kind: 'table',
              title: THEME_TITLES[th].en.toUpperCase() + ' VOCABULARY TABLE',
              headers: [cA.enTitle, cB.enTitle],
              rows: rows
            },
            stem: 'Two words are placed in the wrong columns above. Which pair should change places to fix the table?',
            options: packed.options,
            answer: packed.answer,
            explanationTr: '“' + wrongInA + '” (' + pickB[3].tr + ') “' + cB.enTitle + '” grubuna; “' + wrongInB + '” (' + pickA[3].tr + ') ise “' + cA.enTitle + '” grubuna aittir.'
          };
        }
      });

      // 2) Curriculum Smartboard Word-Box Odd-One-Out (Negative Root)
      B.push({
        id: 'curr_t' + th + '_wordbox_odd', theme: th, type: 'negative', difficulty: 1,
        fn: function (H, ansSlot) {
          var pair = pickCatPair(H, th);
          var mainCat = pair[0], oddCat = pair[1];
          var mainSet = {}; mainCat.items.forEach(function (x) { mainSet[x.en.toLowerCase()] = 1; });
          var oddCandidates = oddCat.items.filter(function (x) { return !mainSet[x.en.toLowerCase()]; });
          if (mainCat.items.length < 3 || !oddCandidates.length) return null;
          var three = H.sample(mainCat.items, 3);
          var odd = H.pick(oddCandidates);
          var boardWords = H.shuffle(three.map(function (x) { return x.en; }).concat([odd.en]));
          var packed = packOptions(H, odd.en, three.map(function (x) { return x.en; }), false, ansSlot);
          if (!packed) return null;
          return {
            theme: th,
            subTopic: mainCat.enTitle + ' Vocabulary',
            type: 'negative',
            difficulty: 1,
            isNegativeRoot: true,
            fixedOrder: false,
            conceptKey: 'codd:' + th + ':' + mainCat.enTitle + ':' + odd.en.toLowerCase(),
            visual: {
              kind: 'passage',
              title: 'CATEGORY: ' + mainCat.enTitle.toUpperCase(),
              text: boardWords.join('   •   ')
            },
            stem: 'The teacher writes four items under the title “' + mainCat.enTitle + '”, but one of them does NOT belong to this group. Which one is ODD?',
            options: packed.options,
            answer: packed.answer,
            explanationTr: 'Diğer üç sözcük “' + mainCat.trTitle + '” kategorisindedir; “' + odd.en + '” (' + odd.tr + ') ise “' + oddCat.trTitle + '” grubundadır.'
          };
        }
      });

      // 3) Curriculum Official Q&A Expression Dialogue
      B.push({
        id: 'curr_t' + th + '_official_qa_dial', theme: th, type: 'dialogue', difficulty: 1,
        fn: function (H, ansSlot) {
          var localQas = CURR_QA[th];
          var target = H.pick(localQas);
          var s1 = H.pick(POOLS.students), s2 = H.sampleExcept(POOLS.students, function (x) { return x.name === s1.name; }, 1)[0];
          var askQuestion = H.int(2) === 0;
          var fits = function (x) { return x.q !== target.q && x.a !== target.a && !qaClash(x, target); };
          var dists = H.sample(localQas.filter(fits), 3);
          if (dists.length < 3) dists = dists.concat(H.sample(CURR_QA[th === 1 ? 4 : 1].filter(fits), 3 - dists.length));
          var packed = askQuestion
            ? packOptions(H, target.q, dists.map(function (d) { return d.q; }), false, ansSlot)
            : packOptions(H, target.a, dists.map(function (d) { return d.a; }), false, ansSlot);
          if (!packed) return null;
          return {
            theme: th,
            subTopic: 'Maarif Target Expressions',
            type: 'dialogue',
            difficulty: 1,
            isNegativeRoot: false,
            fixedOrder: false,
            conceptKey: 'cqa:' + th + ':' + target.q.toLowerCase() + ':' + (askQuestion ? 'Q' : 'A'),
            visual: {
              kind: 'bubbles',
              turns: askQuestion
                ? [{ speaker: s1.name, side: 'left', text: '----' }, { speaker: s2.name, side: 'right', text: target.a }]
                : [{ speaker: s1.name, side: 'left', text: target.q }, { speaker: s2.name, side: 'right', text: '----' }]
            },
            stem: 'Which of the following completes the dialogue above?',
            options: packed.options,
            answer: packed.answer,
            explanationTr: 'Doğru eşleşme: “' + target.q + ' — ' + target.a + '” (' + target.tr + ')'
          };
        }
      });

      // 4) Curriculum Cube / Flashcard Game (Scoring Puzzle like Hız 5 Test 5 Q4!)
      B.push({
        id: 'curr_t' + th + '_game_points_card', theme: th, type: 'card', difficulty: 3,
        fn: function (H, ansSlot) {
          var pair = pickCatPair(H, th);
          var cMain = pair[0], cOther = pair[1];
          var mainSet = {}; cMain.items.forEach(function (x) { mainSet[x.en.toLowerCase()] = 1; });
          var otherItems = cOther.items.filter(function (x) { return !mainSet[x.en.toLowerCase()]; });
          if (cMain.items.length < 3 || otherItems.length < 3) return null;

          var st = H.pick(POOLS.students), p = H.pron(st);
          var correctCount = Math.min(3, Math.max(1, ansSlot + H.int(2))); // sıralı şıklarda ansSlot'a denk gelir
          var ptsPer = H.pick([5, 10, 15]);
          var goodOnes = H.sample(cMain.items, correctCount);
          var badOnes = H.sample(otherItems, 4 - correctCount);
          var fourCards = H.shuffle(goodOnes.concat(badOnes));
          var rows = fourCards.map(function (it, idx) {
            return ['Card ' + (idx + 1), it.en];
          });
          var totalPts = correctCount * ptsPer;
          var dist = H.sample([0, 1, 2, 3, 4].filter(function (n) { return n < correctCount; }), ansSlot)
            .concat(H.sample([0, 1, 2, 3, 4].filter(function (n) { return n > correctCount; }), 3 - ansSlot))
            .sort(function (a, b) { return a - b; }).map(function (n) { return n * ptsPer + ' points'; });
          var packed = packOptions(H, totalPts + ' points', dist, true, ansSlot);
          if (!packed) return null;
          return {
            theme: th,
            subTopic: cMain.enTitle + ' Word Game',
            type: 'card',
            difficulty: 3,
            isNegativeRoot: false,
            fixedOrder: true,
            conceptKey: 'cgame:' + th + ':' + cMain.enTitle + ':' + correctCount + ':' + fourCards.map(function (x) { return x.en; }).sort().join(','),
            visual: {
              kind: 'card',
              subkind: 'fact_card',
              badge: 'WORD GAME: ' + ptsPer + ' POINTS FOR EACH CORRECT CARD',
              title: st.name + '’s Cards for “' + cMain.enTitle + '”',
              rows: rows
            },
            stem: st.name + ' must pick words about “' + cMain.enTitle + '”. ' + p.subj + ' gets ' + ptsPer + ' points for each CORRECT card above. How many points does ' + st.name + ' get in total?',
            options: packed.options,
            answer: packed.answer,
            explanationTr: 'Kartlardan yalnızca ' + correctCount + ' tanesi (' + goodOnes.map(function (g) { return g.en.replace(/\.$/, ''); }).join(', ') + ') “' + cMain.trTitle + '” kategorisindedir: ' + correctCount + ' × ' + ptsPer + ' = ' + totalPts + ' puan.'
          };
        }
      });
    });

    // =========================================================================
    // THEME 1: SCHOOL LIFE
    // =========================================================================
    B.push({
      id: 't1_dial_3blank_not', theme: 1, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var c = H.pick(POOLS.countries), s2 = personFrom(H, c), s1 = H.sampleExcept(POOLS.students, function (x) { return x.name === s2.name; }, 1)[0];
        var cl = H.pick(POOLS.schoolClubs), pl = H.pick(POOLS.schoolPlaces), nd = H.pick(POOLS.nationalDays);
        var age = 10 + H.int(3);
        var pairs = [
          { key: 'from:' + c.country, q: 'Where are you from', a: 'I’m from ' + c.country + '. I can speak ' + c.langs.join(' and ') + '.' },
          { key: 'club:' + cl.club, q: 'Which school club do you attend', a: 'The ' + cl.club + '. I really enjoy ' + cl.activity + '.' },
          { key: 'where:' + pl.place, q: 'Where is the ' + cl.club.toLowerCase() + ' room', a: 'It is right next to the ' + pl.place + '.' },
          { key: 'age:' + age, q: 'How old are you', a: 'I am ' + age + ' years old.' },
          { key: 'nd:' + nd.date, q: 'When do you celebrate ' + nd.name, a: 'We celebrate it on ' + nd.date + '.' },
          { key: 'coach', q: 'Who is your sports coach', a: H.pick(POOLS.teachers) + ' trains our team on Fridays.' }
        ];
        var chosen = H.sample(pairs, 4);
        var used = chosen.slice(0, 3), odd = chosen[3];
        var packed = packOptions(H, odd.q + '?', used.map(function (u) { return u.q + '?'; }), false, ansSlot);
        return {
          theme: 1, subTopic: 'Countries, Clubs & School Places', type: 'dialogue', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't1d3:' + odd.key + ':' + used.map(function (u) { return u.key; }).sort().join('|'),
          visual: {
            kind: 'bubbles',
            turns: [
              { speaker: s1.name, side: 'left', text: '(1) ----?' },
              { speaker: s2.name, side: 'right', text: used[0].a },
              { speaker: s1.name, side: 'left', text: '(2) ----?' },
              { speaker: s2.name, side: 'right', text: used[1].a },
              { speaker: s1.name, side: 'left', text: '(3) ----?' },
              { speaker: s2.name, side: 'right', text: used[2].a }
            ]
          },
          stem: 'Which of the following questions does ' + s1.name + ' NOT ask ' + s2.name + '?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Üç cevabı şıklardaki sorularla eşleştiririz. “' + odd.q + '?” sorusunun cevabı konuşmada yoktur.'
        };
      }
    });

    B.push({
      id: 't1_dial_single', theme: 1, type: 'dialogue', difficulty: 1,
      fn: function (H, ansSlot) {
        var two = H.sample(POOLS.students, 2), s1 = two[0], s2 = two[1];
        var variant = H.int(5);
        var turns, correct, dist, tip, sub, cKey;
        if (variant === 0) {
          var stf = H.pick(POOLS.schoolStaff);
          turns = [
            { speaker: s1.name, side: 'left', text: 'Who ' + stf.duty + '?' },
            { speaker: s2.name, side: 'right', text: 'The ---- does.' }
          ];
          correct = stf.role;
          dist = H.sampleExcept(POOLS.schoolStaff, function (x) { return x.role === stf.role; }, 3).map(function (x) { return x.role; });
          sub = 'People at School';
          cKey = 't1ds:stf:' + stf.role;
          tip = 'Bu görevi yapan kişi “' + stf.role + '” olur.';
        } else if (variant === 1) {
          var nd = H.pick(POOLS.nationalDays.filter(function (d) { return d.name.indexOf(d.date) < 0; }));
          turns = [
            { speaker: s1.name, side: 'left', text: 'Today is ' + nd.date + '. Which special day is it in Türkiye?' },
            { speaker: s2.name, side: 'right', text: 'It is ----.' }
          ];
          correct = nd.name;
          dist = H.sampleExcept(POOLS.nationalDays, function (d) { return d.name === nd.name; }, 3).map(function (d) { return d.name; });
          sub = 'National Days & Celebrations';
          cKey = 't1ds:nd:' + nd.date;
          tip = nd.date + ' tarihinde “' + nd.name + '” kutlanır.';
        } else if (variant === 2) {
          var cl = H.pick(POOLS.schoolClubs);
          turns = [
            { speaker: s1.name, side: 'left', text: 'Do you like ' + cl.verbIng + '?' },
            { speaker: s2.name, side: 'right', text: 'Yes, I love it! I want to join the ---- this year.' }
          ];
          correct = cl.club;
          dist = H.sampleExcept(POOLS.schoolClubs, function (c) { return c.club === cl.club; }, 3).map(function (c) { return c.club; });
          sub = 'School Clubs & Likes (-ing)';
          cKey = 't1ds:cl:' + cl.club;
          tip = '“' + cl.verbIng + '” etkinliğini seven bir öğrenci “' + cl.club + '” kulübünü seçer.';
        } else if (variant === 3) {
          var go = H.pick(POOLS.schoolPlaces);
          turns = [
            { speaker: s1.name, side: 'left', text: 'Where are you going, ' + s2.name + '?' },
            { speaker: s2.name, side: 'right', text: 'To the ----. I want to ' + go.activity + '.' }
          ];
          correct = go.place;
          dist = H.sampleExcept(POOLS.schoolPlaces, function (p) { return p.place === go.place; }, 3).map(function (p) { return p.place; });
          sub = 'Places at School';
          cKey = 't1ds:go:' + go.place;
          tip = '“' + go.activity + '” için okulda “' + go.place + '” bölümüne gideriz.';
        } else {
          var pl = H.pick(POOLS.schoolPlaces);
          turns = [
            { speaker: 'Teacher', side: 'left', text: 'Remember our rule for the ' + pl.place + ': ----' },
            { speaker: s1.name, side: 'right', text: 'Don’t worry, Teacher. We always obey the rules!' }
          ];
          correct = pl.forbidden;
          dist = H.sample(['You must shout loudly during the lesson.', 'You must leave rubbish on the floor.', 'You must be late every day.', 'You must be rude to your friends.', 'You must fight with your classmates.'], 3);
          sub = 'School Rules (Mustn’t & Can’t)';
          cKey = 't1ds:rule:' + pl.place;
          tip = '“' + pl.place + '” için mantıklı olan tek kural budur. Diğer şıklar kötü davranışları zorunlu gibi gösterir.';
        }
        var packed = packOptions(H, correct, dist, false, ansSlot);
        return {
          theme: 1, subTopic: sub, type: 'dialogue', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false, conceptKey: cKey,
          visual: { kind: 'bubbles', turns: turns },
          stem: 'Which of the following completes the conversation above?',
          options: packed.options, answer: packed.answer, explanationTr: tip
        };
      }
    });

    B.push({
      id: 't1_table_clubs_dyn', theme: 1, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4).map(function (s) { return s.name; });
        var clubs = H.sample(POOLS.schoolClubs, 3).map(function (c) { return c.club; });
        return buildDynamicMatrixQuestion(H, {
          theme: 1,
          subTopic: 'School Clubs Preferences Matrix',
          title: '5TH GRADE SCHOOL CLUBS CHART',
          rowHeader: 'Student',
          rows: kids,
          cols: clubs,
          verbPos: function (x) { return 'joins the ' + x; },
          verbPosPlural: function (x) { return 'join the ' + x; },
          verbNeg: function (x) { return 'doesn’t join the ' + x; }
        }, ansSlot);
      }
    });

    B.push({
      id: 't1_card_student_id', theme: 1, type: 'card', difficulty: 1,
      fn: function (H, ansSlot) {
        var c = H.pick(POOLS.countries), st = personFrom(H, c), cl = H.pick(POOLS.schoolClubs);
        // Kartta tam olarak BİR alan eksiktir; diğer üç şıkkın bilgisi mutlaka karttadır.
        var fields = [
          { field: 'age', label: 'Age', value: (10 + H.int(3)) + ' years old', q: 'How old is ' + st.name + '?' },
          { field: 'country', label: 'Country', value: c.country, q: 'Where is ' + st.name + ' from?' },
          { field: 'school club', label: 'School Club', value: cl.club, q: 'Which school club is ' + st.name + ' in?' },
          { field: 'languages', label: 'Languages', value: c.langs.join(' and '), q: 'Which languages can ' + st.name + ' speak?' }
        ];
        var chosen = H.pick(fields);
        var others = fields.filter(function (f) { return f !== chosen; });
        var askQ = H.int(2) === 1;
        var packed = packOptions(H, askQ ? chosen.q : chosen.field, others.map(function (o) { return askQ ? o.q : o.field; }), false, ansSlot);
        return {
          theme: 1, subTopic: 'Student ID Card Reading', type: 'card', difficulty: 1,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't1id:' + c.country + ':' + chosen.field + ':' + (askQ ? 'Q' : 'F'),
          visual: {
            kind: 'card', subkind: 'id_card', badge: 'STUDENT CARD', title: 'GREEN OAK SECONDARY SCHOOL',
            rows: [['Name', st.name]].concat(others.map(function (o) { return [o.label, o.value]; }))
          },
          stem: askQ
            ? 'Look at the student card above. Which question does NOT have an answer on the card?'
            : 'Look at the student card above. There is NO information about ' + st.name + '’s ----.',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Kartta “' + chosen.label + '” satırı yoktur. Diğer üç bilgi kartta yazar.'
        };
      }
    });

    B.push({
      id: 't1_poster_rules', theme: 1, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        var pl = H.pick(POOLS.schoolPlaces);
        return posterWho(H, 1, 'School Rules Poster (Must / Mustn’t)', H.pick([
          {
            key: 'online', title: 'BE SAFE ON THE SCHOOL BLOG!', badge: 'ONLINE SAFETY',
            rules: ['✓ Be polite to your classmates.', '✗ Don’t share your password.', '✗ Don’t post false news.'],
            valid: ['We must write kind comments to friends.', 'We must keep our passwords secret.', 'We mustn’t share false information.']
          },
          {
            key: pl.place, title: pl.place.toUpperCase() + ' RULES', badge: 'SCHOOL RULES',
            rules: ['✓ ' + pl.rule + '.', '✗ ' + pl.forbidden, '✓ Keep the ' + pl.place + ' clean.'],
            valid: ['We go there to ' + pl.activity + '.', pl.forbidden.replace('You', 'Students'), 'We must keep the ' + pl.place + ' clean.']
          }
        ]), ['We mustn’t chew gum on the streets in Singapore.', 'We must feed our dog every morning.', 'We must put on sunscreen at the beach.'], ansSlot);
      }
    });

    B.push({
      id: 't1_negative_cloze_staff', theme: 1, type: 'negative', difficulty: 2,
      fn: function (H, ansSlot) {
        var usePlaces = H.int(2) === 0;
        if (usePlaces) {
          var sets = H.sample(POOLS.schoolPlaces, 4);
          var used = sets.slice(0, 3), extra = sets[3];
          var lines = used.map(function (u) { return '• Students go to the ---- to ' + u.activity + '.'; }).join('\n');
          var p1 = packOptions(H, extra.place, used.map(function (u) { return u.place; }), false, ansSlot);
          return {
            theme: 1, subTopic: 'Places at School Cloze', type: 'negative', difficulty: 2,
            isNegativeRoot: true, fixedOrder: false,
            conceptKey: 't1neg:pl:' + extra.place + ':' + used.map(function (u) { return u.place; }).sort().join(','),
            visual: { kind: 'passage', title: 'PLACES AT OUR SCHOOL', text: lines },
            stem: 'Which of the following does NOT complete any of the blanks above?',
            options: p1.options, answer: p1.answer,
            explanationTr: 'Boşluklara sırasıyla “' + used[0].place + '”, “' + used[1].place + '” ve “' + used[2].place + '” gelir; “' + extra.place + '” açıkta kalır.'
          };
        } else {
          var stfs = H.sample(POOLS.schoolStaff, 4);
          var uS = stfs.slice(0, 3), exS = stfs[3];
          var lines2 = uS.map(function (s) { return '• The ---- ' + s.duty + '.'; }).join('\n');
          var p2 = packOptions(H, exS.role, uS.map(function (s) { return s.role; }), false, ansSlot);
          return {
            theme: 1, subTopic: 'People at School Cloze', type: 'negative', difficulty: 2,
            isNegativeRoot: true, fixedOrder: false,
            conceptKey: 't1neg:stf:' + exS.role + ':' + uS.map(function (s) { return s.role; }).sort().join(','),
            visual: { kind: 'passage', title: 'WHO WORKS AT OUR SCHOOL?', text: lines2 },
            stem: 'Which person at school is NOT mentioned in the sentences above?',
            options: p2.options, answer: p2.answer,
            explanationTr: 'Verilen görev tanımları “' + uS[0].role + '”, “' + uS[1].role + '” ve “' + uS[2].role + '” içindir; “' + exS.role + '” dışarıda kalır.'
          };
        }
      }
    });

    B.push({
      id: 't1_ordering_meet', theme: 1, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var c = H.pick(POOLS.countries), s1 = personFrom(H, c), cl = H.pick(POOLS.schoolClubs);
        var pl = H.sampleExcept(POOLS.schoolPlaces, function (p) { return p.place === 'administration department'; }, 1)[0];
        var variant = H.int(3);
        var lines, key;
        if (variant === 0) {
          lines = [
            'Hello! I’m ' + s1.name + '. I’m a new student here.',
            'Nice to meet you, ' + s1.name + '! Where are you from?',
            'I’m from ' + c.country + '. Do you know where the ' + cl.club.toLowerCase() + ' is?',
            'Yes, it is next to the ' + pl.place + '.'
          ];
          key = 'ord1a:' + c.country + ':' + cl.club;
        } else if (variant === 1) {
          lines = [
            'Which school club do you want to join this term?',
            'I want to join the ' + cl.club + ' because I love ' + cl.activity + '.',
            'That sounds great! When do you meet?',
            'Every Wednesday afternoon in the ' + pl.place + '.'
          ];
          key = 'ord1b:' + cl.club + ':' + pl.place;
        } else {
          var nd = H.pick(POOLS.nationalDays.slice(0, 3)); // yaz bayramlarında okul kapalıdır
          lines = [
            'Why are the students decorating the conference hall with flags?',
            'Because tomorrow is ' + nd.date + ', ' + nd.name + '!',
            'Wonderful! Are you taking part in the ceremony?',
            'Yes, I’m performing with the Folk Dance Club!'
          ];
          key = 'ord1c:' + nd.date;
        }
        return buildOrderingQuestion(H, {
          theme: 1, subTopic: 'School Life Conversations', difficulty: 2, conceptKey: key,
          explanationTr: 'Her cevap kendinden önceki soruya uyar. Soru ve cevapları eşleştirince sıra ortaya çıkar.'
        }, lines, H.int(2) === 1, ansSlot);
      }
    });

    B.push({
      id: 't1_speakers_clubs_not', theme: 1, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var clubs = H.sample(POOLS.schoolClubs, 5);
        var spoken = clubs.slice(0, 4);
        var items = kids.map(function (k, i) {
          return { name: k.name, text: 'In my free time at school, I love ' + spoken[i].activity + '.' };
        });
        var unmentioned = clubs[4];
        var packed = packOptions(
          H,
          unmentioned.club,
          [spoken[0].club, spoken[1].club, spoken[2].club],
          false,
          ansSlot
        );
        return {
          theme: 1, subTopic: 'School Clubs Inference', type: 'speakers', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't1spk:' + unmentioned.club + ':' + spoken.map(function (s) { return s.club; }).sort().join(','),
          visual: { kind: 'speakers4', items: items },
          stem: 'Read what the four students enjoy doing. Which school club is NOT suitable for any of them?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Diğer üç kulüp bir öğrencinin anlattığı etkinliğe uyar. “' + unmentioned.club + '” kulübüne uygun bir şey söyleyen yoktur.'
        };
      }
    });

    // =========================================================================
    // THEME 2: CLASSROOM LIFE
    // =========================================================================
    B.push({
      id: 't2_table_timetable', theme: 2, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var days = H.sample(POOLS.days, 4).sort(function (a, b) { return POOLS.days.indexOf(a) - POOLS.days.indexOf(b); });
        var subjs = H.sample(POOLS.subjects, 6);
        var targetDayIdx = H.int(4);
        var grid = [0, 1, 2, 3].map(function (dIdx) {
          if (dIdx === targetDayIdx) {
            return ['Double ' + subjs[0].name, subjs[3].name, subjs[4].name];
          }
          var pool = [subjs[1].name, subjs[2].name, subjs[3].name, subjs[4].name, subjs[5].name];
          return H.sample(pool, 3);
        });
        var rows = days.map(function (d, i) { return [d].concat(grid[i]); });
        var st = H.pick(POOLS.students);
        var useNeed = H.int(2) === 1;
        var stem = useNeed
          ? st.name + ' puts ' + subjs[0].need + ' into ' + H.pron(st).possLow + ' school bag for a double lesson. Which day is it?'
          : st.name + '’s favourite activity is ' + subjs[0].activity + '. On which day does ' + H.pron(st).subjLow + ' have this class?';
        var packed = packOptions(
          H,
          days[targetDayIdx],
          days.filter(function (_, i) { return i !== targetDayIdx; }),
          false,
          ansSlot
        );
        return {
          theme: 2, subTopic: 'Weekly Timetable & School Subjects', type: 'table', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't2tt:' + subjs[0].name + ':' + days[targetDayIdx] + ':' + (useNeed ? 'N' : 'A'),
          visual: {
            kind: 'table',
            title: 'CLASS 5-A TIMETABLE',
            headers: ['Day', 'Morning', 'Noon', 'Afternoon'],
            rows: rows
          },
          stem: stem,
          options: packed.options, answer: packed.answer,
          explanationTr: 'İpucu “' + subjs[0].name + '” dersini gösterir. Bu ders programda yalnızca “' + days[targetDayIdx] + '” satırındadır.'
        };
      }
    });

    B.push({
      id: 't2_poster_clock_svg', theme: 2, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        var t = H.pick(LESSON_TIMES);
        var subj = H.pick(POOLS.subjects);
        var others = H.sampleExcept(POOLS.times, function (x) { return x.text === t.text || x.text === t.trap; }, 2);
        var packed = packOptions(
          H,
          'It is ' + t.text + '.',
          ['It is ' + t.trap + '.', 'It is ' + others[0].text + '.', 'It is ' + others[1].text + '.'],
          false,
          ansSlot
        );
        return {
          theme: 2, subTopic: 'Telling the Time (Analog Clock)', type: 'poster', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't2clk:' + t.digital + ':' + subj.name,
          visual: { kind: 'clock_svg', h: t.h, m: t.m, caption: subj.name + ' lesson' },
          stem: 'Look at the clock above. What time is the ' + subj.name + ' lesson?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Saat kadranı ' + t.digital + ' zamanını gösterir; İngilizce karşılığı “' + t.text + '” ifadesidir (“' + t.trap + '” çeldiricisine dikkat!).'
        };
      }
    });

    B.push({
      id: 't2_dial_classroom_3blank', theme: 2, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var s1 = H.pick(POOLS.students), s2 = H.sampleExcept(POOLS.students, function (x) { return x.name === s1.name; }, 1)[0];
        var subj = H.pick(POOLS.subjects), tm = H.pick(LESSON_TIMES), day = H.pick(POOLS.days);
        var pairs = [
          { k: 'fav', q: 'What is your favourite school subject', a: 'My favourite lesson is ' + subj.name + (/\.$/.test(subj.name) ? '' : '.') },
          { k: 'when', q: 'When is your ' + subj.name + ' class', a: 'It is on ' + day + '.' },
          { k: 'time', q: 'What time does the lesson start', a: 'It starts at ' + tm.text + '.' },
          { k: 'need', q: 'What do you need for ' + subj.name, a: 'We need ' + subj.need + '.' },
          { k: 'hm', q: 'How many desks are there in your classroom', a: 'There are twenty-four desks.' }
        ];
        var chosen = H.sample(pairs, 4);
        var used = chosen.slice(0, 3), odd = chosen[3];
        var packed = packOptions(H, odd.q + '?', used.map(function (u) { return u.q + '?'; }), false, ansSlot);
        return {
          theme: 2, subTopic: 'Lessons, Days & Time Questions', type: 'dialogue', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't2d3:' + subj.name + ':' + odd.k + ':' + tm.digital,
          visual: {
            kind: 'bubbles',
            turns: [
              { speaker: s1.name, side: 'left', text: '(1) ----?' },
              { speaker: s2.name, side: 'right', text: used[0].a },
              { speaker: s1.name, side: 'left', text: '(2) ----?' },
              { speaker: s2.name, side: 'right', text: used[1].a },
              { speaker: s1.name, side: 'left', text: '(3) ----?' },
              { speaker: s2.name, side: 'right', text: used[2].a }
            ]
          },
          stem: 'Which question DOES NOT complete the conversation above?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Cevaplarla sorular eşleştirildiğinde “' + odd.q + '?” sorusu açıkta kalır.'
        };
      }
    });

    B.push({
      id: 't2_card_lesson_reminder', theme: 2, type: 'card', difficulty: 1,
      fn: function (H, ansSlot) {
        var subj = H.pick(POOLS.subjects), day = H.pick(POOLS.days), tm = H.pick(LESSON_TIMES);
        var missingMode = H.int(3);
        var rows, missingQ, validQs;
        if (missingMode === 0) {
          rows = [['Subject', subj.name], ['Day', day], ['Time', tm.text], ['Materials', subj.need]];
          missingQ = 'Who teaches ' + subj.name + '?';
          validQs = ['Which day is the ' + subj.name + ' class?', 'What time does the class start?', 'What do students need for the lesson?'];
        } else if (missingMode === 1) {
          rows = [['Subject', subj.name], ['Teacher', H.pick(POOLS.teachers)], ['Day', day], ['Materials', subj.need]];
          missingQ = 'What time does the ' + subj.name + ' lesson finish?';
          validQs = ['Who is the ' + subj.name + ' teacher?', 'When is the ' + subj.name + ' lesson?', 'Which objects should students bring?'];
        } else {
          rows = [['Subject', subj.name], ['Teacher', H.pick(POOLS.teachers)], ['Time', tm.text], ['Classroom', 'Room 204']];
          missingQ = 'What materials do students need to bring?';
          validQs = ['Where is the lesson?', 'What time is the lesson?', 'Who is the teacher?'];
        }
        var packed = packOptions(H, missingQ, validQs, false, ansSlot);
        return {
          theme: 2, subTopic: 'Classroom Notice Card', type: 'card', difficulty: 1,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't2crd:' + subj.name + ':' + missingMode + ':' + day,
          visual: { kind: 'card', subkind: 'event_card', badge: 'CLASS 5-C NOTICE', title: 'LESSON INFORMATION CARD', rows: rows },
          stem: 'Look at the classroom card above. Which question has NO answer on the card?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Kartta “' + missingQ + '” sorusunun cevabı yoktur. Diğer üç cevap kartta yazar.'
        };
      }
    });

    B.push({
      id: 't2_ordering_borrow', theme: 2, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var obj = H.pick(POOLS.classroomObjects);
        var subj = H.pick(POOLS.subjects);
        var variant = H.int(2);
        var lines = variant === 0
          ? [
              'Oh no! I left my ' + obj + ' at home. Can I borrow yours?',
              'Of course, here you are!',
              'Thank you so much! I’ll return it at break time.',
              'You’re welcome. Let’s listen to the teacher now.'
            ]
          : [
              'What is our first lesson after the lunch break?',
              'We have ' + subj.name + ' at half past one.',
              'Great! Do we need ' + subj.need + ' today?',
              'Yes, we do. Let’s get ready for the lesson.'
            ];
        return buildOrderingQuestion(H, {
          theme: 2, subTopic: 'Classroom Dialogues Ordering', difficulty: 2,
          conceptKey: 't2ord:' + variant + ':' + (variant === 0 ? obj : subj.name),
          explanationTr: 'Konuşma bir soruyla başlar, cevapla devam eder. En sonda konuşmayı bitiren cümle gelir.'
        }, lines, H.int(2) === 1, ansSlot);
      }
    });

    B.push({
      id: 't2_speakers_needs', theme: 2, type: 'speakers', difficulty: 1,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var subjs = H.sample(POOLS.subjects, 4);
        var items = kids.map(function (k, i) {
          return { name: k.name, text: 'My favourite lesson is next. I am putting ' + subjs[i].need + ' on my desk.' };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          kids[tIdx].name,
          kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }),
          false,
          ansSlot
        );
        return {
          theme: 2, subTopic: 'Matching Classroom Materials & Subjects', type: 'speakers', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't2spk:' + subjs[tIdx].name,
          visual: { kind: 'speakers4', items: items },
          stem: 'According to the speech bubbles above, whose favourite lesson is “' + subjs[tIdx].name + '”?',
          options: packed.options, answer: packed.answer,
          explanationTr: '“' + subjs[tIdx].need + '” sözleri “' + subjs[tIdx].name + '” dersini anlatır. Bunu söyleyen kişi: ' + kids[tIdx].name + '.'
        };
      }
    });

    // =========================================================================
    // THEME 3: PERSONAL LIFE
    // =========================================================================
    B.push({
      id: 't3_dial_like_vs_looklike', theme: 3, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var three = H.sample(POOLS.students, 3), s1 = three[0], s2 = three[1], target = three[2];
        var p = H.pron(target), app = H.pick(POOLS.appearances), pers = H.pick(POOLS.personalities);
        var mode = H.int(3);
        var turns, correct, dist, tip, key;
        if (mode === 0) {
          turns = [{ speaker: s1.name, side: 'left', text: 'What is ' + target.name + ' like?' }, { speaker: s2.name, side: 'right', text: '----' }];
          correct = p.subj + ' is ' + pers.adj + '.';
          dist = [p.subj + ' is ' + app.height + ' and ' + app.build + '.', p.subj + ' has got ' + app.hair + '.', p.subj + ' wears ' + app.acc + '.'];
          key = pers.adj;
          tip = '“What is ... like?” kişiliği sorar. Boy, saç ve kıyafet anlatan şıklar dış görünüşle ilgilidir.';
        } else if (mode === 1) {
          turns = [{ speaker: s1.name, side: 'left', text: 'What does ' + target.name + ' look like?' }, { speaker: s2.name, side: 'right', text: '----' }];
          correct = p.subj + ' is ' + app.height + ' with ' + app.hair + '.';
          dist = [p.subj + ' is ' + pers.adj + '.', p.subj + ' never watches TV at night.', p.subj + ' likes solving maths problems.'];
          key = app.hair;
          tip = '“What does ... look like?” dış görünüşü (boy, saç, göz) sorar.';
        } else {
          var fq = H.pick(POOLS.frequencies);
          var act = H.pick([
            ['brushes ' + p.possLow + ' teeth after meals', 'brush ' + p.possLow + ' teeth'],
            ['goes for a walk in the park', 'go for a walk'],
            ['reads a magazine before bed', 'read a magazine'],
            ['wears casual clothes at school', 'wear casual clothes at school'],
            ['goes jogging in the morning', 'go jogging'],
            ['listens to music at home', 'listen to music']
          ]);
          turns = [{ speaker: s1.name, side: 'left', text: '----' }, { speaker: s2.name, side: 'right', text: p.subj + ' ' + fq.adv + ' ' + act[0] + '.' }];
          correct = 'How often does ' + target.name + ' ' + act[1] + '?';
          dist = ['Where does ' + target.name + ' buy ' + p.possLow + ' clothes?', 'Whose blue backpack is on the desk?', 'What does ' + target.name + ' look like?'];
          key = fq.adv + act[1].slice(0, 8);
          tip = 'Cevapta sıklık zarfı (“' + fq.adv + '”) var. Sıklık “How often ...?” ile sorulur.';
        }
        var packed = packOptions(H, correct, dist, false, ansSlot);
        return {
          theme: 3, subTopic: 'Appearance, Personality & Frequency', type: 'dialogue', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false, conceptKey: 't3dl:' + mode + ':' + key,
          visual: { kind: 'bubbles', turns: turns },
          stem: 'Which of the following completes the dialogue above?',
          options: packed.options, answer: packed.answer, explanationTr: tip
        };
      }
    });

    B.push({
      id: 't3_table_habits_dyn', theme: 3, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4).map(function (s) { return s.name; });
        var habits = H.sample([
          'getting up early', 'wearing casual clothes', 'reading magazines',
          'going for a walk', 'playing board games', 'travelling in summer'
        ], 3);
        return buildDynamicMatrixQuestion(H, {
          theme: 3,
          subTopic: 'Personal Habits & Preferences Table',
          title: 'PERSONAL HABITS & PREFERENCES',
          rowHeader: 'Name',
          rows: kids,
          cols: habits,
          verbPos: function (x) { return 'likes ' + x; },
          verbPosPlural: function (x) { return 'like ' + x; },
          verbNeg: function (x) { return 'doesn’t like ' + x; }
        }, ansSlot);
      }
    });

    B.push({
      id: 't3_card_season_wardrobe', theme: 3, type: 'card', difficulty: 1,
      fn: function (H, ansSlot) {
        var sc = H.pick(POOLS.seasonalClothes);
        var st = H.pick(POOLS.students);
        var items3 = H.sample(sc.items, 3);
        if (H.int(2) === 0) {
          var p1 = packOptions(H, sc.season, POOLS.seasonalClothes.filter(function (x) { return x !== sc; }).map(function (o) { return o.season; }), false, ansSlot);
          return {
            theme: 3, subTopic: 'Seasons & Clothing Choices', type: 'card', difficulty: 1,
            isNegativeRoot: false, fixedOrder: false,
            conceptKey: 't3sc:pos:' + sc.season + ':' + items3.slice().sort().join(','),
            visual: {
              kind: 'card', subkind: 'fact_card', badge: 'OUTFIT CARD', title: st.name + '’s Outfit Today',
              rows: [['Weather', sc.weather], ['Clothes', items3.join(', ')], ['Plan', sc.activity]]
            },
            stem: 'According to the outfit card above, which season is it?',
            options: p1.options, answer: p1.answer,
            explanationTr: 'Hava (' + sc.weather + '), kıyafetler ve plan “' + sc.season + '” mevsimini gösterir.'
          };
        }
        var bad = H.pick(sc.unsuitable);
        var p2 = packOptions(H, bad, items3, false, ansSlot);
        return {
          theme: 3, subTopic: 'Inappropriate Clothing for the Season', type: 'card', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't3sc:neg:' + sc.season + ':' + bad,
          visual: {
            kind: 'card', subkind: 'fact_card', badge: 'WEATHER CARD', title: st.name + '’s ' + sc.season + ' Day',
            rows: [['Season', sc.season], ['Weather', 'It is ' + sc.weather + '.'], ['Plan', st.name + ' wants to ' + sc.activity + '.']]
          },
          stem: 'According to the card above, which item should ' + st.name + ' NOT wear today?',
          options: p2.options, answer: p2.answer,
          explanationTr: 'Hava “' + sc.weather + '” olduğu için “' + bad + '” uygun değildir. Diğer üçü bu havaya uygundur.'
        };
      }
    });

    B.push({
      id: 't3_speakers_guess_who', theme: 3, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var hairs = H.sample(POOLS.hairs, 4);
        // Saçlar her zaman farklıdır; boy ve göz tekrar edebilir. Bu yüzden ipucu tek kişiye uyar.
        var apps = hairs.map(function (h) { return { hair: h, eyes: H.pick(POOLS.eyes), height: H.pick(['tall', 'short', 'of medium height']) }; });
        var tIdx = H.int(4), t = apps[tIdx], p = H.pron(kids[tIdx]);
        var packed = packOptions(H, kids[tIdx].name, kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }), false, ansSlot);
        return {
          theme: 3, subTopic: 'Describing People (“Guess Who”)', type: 'speakers', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't3gw:' + t.hair + ':' + t.eyes,
          visual: { kind: 'speakers4', items: kids.map(function (k, i) { return { name: k.name, text: 'I am ' + apps[i].height + '. I have got ' + apps[i].hair + ' and ' + apps[i].eyes + '.' }; }) },
          stem: '“This student is ' + t.height + '. ' + p.subj + ' has got ' + t.hair + ' and ' + t.eyes + '.” Who is this student?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Boy, saç ve göz ipuçlarının üçü birden yalnızca ' + kids[tIdx].name + ' adlı öğrenciye uyar.'
        };
      }
    });

    B.push({
      id: 't3_poster_tag_possessive', theme: 3, type: 'poster', difficulty: 3,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students), p = H.pron(st), mode = H.int(5);
        var s, a, d, r, k;
        var v = H.pick([['wears a cap', 'wear a cap'], ['reads a book every evening', 'read a book every evening'], ['goes jogging on Sundays', 'go jogging on Sundays'], ['listens to music at home', 'listen to music at home'], ['gets up early', 'get up early']]);
        if (mode === 0) {
          s = st.name + ' ' + v[0] + ', ---- ' + p.subjLow + '?'; a = 'doesn’t'; d = ['don’t', 'isn’t', 'does'];
          r = 'Cümle olumlu ve öznesi tekil (' + p.subj + '). Bu yüzden sonuna “doesn’t ' + p.subjLow + '?” gelir.';
        } else if (mode === 1) {
          s = st.name + ' doesn’t ' + v[1] + ', ---- ' + p.subjLow + '?'; a = 'does'; d = ['doesn’t', 'do', 'is'];
          r = 'Cümle olumsuz (“doesn’t”). Bu yüzden sonuna olumlu “does ' + p.subjLow + '?” gelir.';
        } else if (mode === 2) {
          s = 'They ' + v[1] + ', ---- they?'; a = 'don’t'; d = ['doesn’t', 'aren’t', 'do'];
          r = 'Cümle olumlu ve öznesi “They”. Bu yüzden sonuna “don’t they?” gelir.';
        } else if (mode === 3) {
          s = 'You don’t ' + v[1] + ', ---- you?'; a = 'do'; d = ['don’t', 'are', 'does'];
          r = 'Cümle olumsuz (“don’t”). Bu yüzden sonuna olumlu “do you?” gelir.';
        } else {
          var acc = H.pick(['backpack', 'dictionary', 'umbrella', 'watch', 'cap', 'cardigan', 'belt', 'necklace']);
          s = 'A: ---- ' + acc + ' is this on the chair?   B: It is ' + st.name + '’s ' + acc + '.'; a = 'Whose'; d = ['Who', 'Where', 'How often'];
          k = acc; r = 'Bir eşyanın sahibini sorarken “Whose” (Kimin) deriz.';
        }
        var packed = packOptions(H, a, d, false, ansSlot);
        return {
          theme: 3, subTopic: 'Question Tags & Possessives (Whose)', type: 'poster', difficulty: 3,
          isNegativeRoot: false, fixedOrder: false, conceptKey: 't3grm:' + mode + ':' + (k || v[0]),
          visual: { kind: 'poster', badge: 'GRAMMAR BOARD', title: 'COMPLETE THE SENTENCE', bullets: [s], comments: [] },
          stem: 'Which word correctly fills in the blank on the board?',
          options: packed.options, answer: packed.answer, explanationTr: r
        };
      }
    });

    B.push({
      id: 't3_ordering_routine', theme: 3, type: 'ordering', difficulty: 1,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students), p = H.pron(st), he = p.subjLow, his = p.possLow;
        var R = [
          ['First, ' + st.name + ' gets up at quarter past seven.', 'Then, ' + he + ' washes ' + his + ' face and has breakfast.', 'After that, ' + he + ' puts on ' + his + ' school uniform.', 'Finally, ' + he + ' leaves home at half past eight.'],
          [st.name + ' comes back home at half past three.', 'First, ' + he + ' has a short rest and eats some fruit.', 'Next, ' + he + ' does all ' + his + ' homework.', 'Finally, ' + he + ' goes to bed at half past nine.'],
          ['First, ' + st.name + ' takes ' + his + ' trainers out of the bag.', 'Then, ' + he + ' puts on the trainers.', 'After that, ' + he + ' goes jogging in the park for an hour.', 'Finally, ' + he + ' comes back home and has a shower.'],
          ['First, ' + st.name + ' chooses a new jacket in the shop.', 'Then, ' + he + ' tries it on.', 'After that, ' + he + ' pays for it.', 'Finally, ' + he + ' wears it at a friend’s party in the evening.'],
          ['On Saturday, ' + st.name + ' gets up at nine o’clock.', 'At eleven o’clock, ' + he + ' goes shopping with ' + his + ' mum.', 'At half past two, ' + he + ' meets ' + his + ' friends in the park.', 'At eight in the evening, ' + he + ' watches a film at home.'],
          ['First, ' + st.name + ' opens ' + his + ' wardrobe.', 'Then, ' + he + ' finds a costume for the school play.', 'After that, ' + he + ' puts the costume on.', 'Finally, ' + he + ' goes on the stage in the costume.']
        ];
        var idx = H.int(R.length);
        return buildOrderingQuestion(H, {
          theme: 3, subTopic: 'Daily Routine Sequence', difficulty: 1, conceptKey: 't3ord:' + idx + ':' + st.gender,
          stem: 'Read the sentences about ' + st.name + '. Which of the following is the CORRECT order?',
          explanationTr: 'Sıralama sözcükleri (First, Then, After that, Finally) ve saatler doğru sırayı gösterir.'
        }, R[idx], false, ansSlot);
      }
    });

    // =========================================================================
    // THEME 4: FAMILY LIFE
    // =========================================================================
    B.push({
      id: 't4_dial_now_vs_usually', theme: 4, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var two = H.sample(POOLS.students, 2), s1 = two[0], s2 = two[1];
        var fm = H.pick(POOLS.familyMembers), act = H.pick(POOLS.familyActions), he = fm.pron.toLowerCase();
        var mode = H.int(4);
        var turns, correct, dist, tip, key = fm.rel + ':' + act.now;
        if (mode === 0) {
          turns = [{ speaker: s1.name, side: 'left', text: 'What is your ' + fm.rel + ' doing at the moment?' }, { speaker: s2.name, side: 'right', text: '----' }];
          correct = fm.pron + ' is ' + act.now + '.';
          dist = [fm.pron + ' usually ' + act.routine + '.', 'Yes, ' + he + ' does.', 'At half past seven every morning.'];
          tip = '“at the moment” (şu anda) sorulduğu için cevap “is + ...ing” ile kurulur. “usually” her zamanki işleri anlatır.';
        } else if (mode === 1) {
          turns = [{ speaker: s1.name, side: 'left', text: 'What does your ' + fm.rel + ' usually do?' }, { speaker: s2.name, side: 'right', text: '----' }];
          correct = fm.pron + ' usually ' + act.routine + '.';
          dist = [fm.pron + ' is ' + act.now + ' now.', 'No, ' + he + ' isn’t.', 'It is ' + fm.poss.toLowerCase() + ' camera.'];
          tip = '“usually” (genellikle) her zamanki işleri sorar. Bu yüzden geniş zaman kullanılır.';
        } else if (mode === 2) {
          turns = [{ speaker: s1.name, side: 'left', text: 'Your ' + fm.rel + ' is ' + act.now + ' now, ---- ' + he + '?' }, { speaker: s2.name, side: 'right', text: 'Yes, ' + he + ' is!' }];
          correct = 'isn’t'; dist = ['doesn’t', 'aren’t', 'don’t']; key = act.now;
          tip = 'Cümle “is” ile kurulmuş ve olumlu. Bu yüzden sonuna “isn’t ' + he + '?” gelir.';
        } else {
          var it = H.pick(['camera', 'bicycle', 'scooter', 'guitar', 'diary', 'umbrella']);
          var own = H.pick([
            ['It belongs to me', 'mine', ['my', 'me', 'I']],
            ['It belongs to my sister', 'hers', ['her', 'she', 'him']],
            ['It belongs to us', 'ours', ['our', 'us', 'we']],
            ['It belongs to my grandparents', 'theirs', ['their', 'them', 'they']]
          ]);
          turns = [{ speaker: s1.name, side: 'left', text: 'Whose ' + it + ' is this?' }, { speaker: s2.name, side: 'right', text: own[0] + '. It is ----.' }];
          correct = own[1]; dist = own[2]; key = own[1] + ':' + it;
          tip = '“' + own[1] + '” tek başına kullanılır ve arkasından isim gelmez. “' + own[2][0] + '” sözcüğünden sonra ise bir isim gerekir.';
        }
        var packed = packOptions(H, correct, dist, false, ansSlot);
        return {
          theme: 4, subTopic: 'Now or Usually, Tags & Possessive Pronouns', type: 'dialogue', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false, conceptKey: 't4dl:' + mode + ':' + key,
          visual: { kind: 'bubbles', turns: turns },
          stem: 'Which of the following completes the conversation correctly?',
          options: packed.options, answer: packed.answer, explanationTr: tip
        };
      }
    });

    B.push({
      id: 't4_table_family_dyn', theme: 4, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var fms = H.sample(POOLS.familyMembers, 4).map(function (f) { return f.label; });
        var hobs = H.sample([
          'doing origami', 'fishing', 'gardening', 'cycling',
          'playing chess', 'having a barbecue', 'taking photos'
        ], 3);
        return buildDynamicMatrixQuestion(H, {
          theme: 4,
          subTopic: 'Family Hobbies & Free-Time Matrix',
          title: 'FAMILY WEEKEND ACTIVITIES CHART',
          rowHeader: 'Family Member',
          rows: fms,
          cols: hobs,
          verbPos: function (x) { return 'enjoys ' + x; },
          verbPosPlural: function (x) { return 'enjoy ' + x; },
          verbNeg: function (x) { return 'doesn’t enjoy ' + x; }
        }, ansSlot);
      }
    });

    B.push({
      id: 't4_negative_diary', theme: 4, type: 'negative', difficulty: 2,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students);
        var fms = H.sample(POOLS.familyMembers, 3);
        var acts = H.sample(POOLS.familyActions, 3);
        var text = 'Dear Diary,\nToday is Saturday and everyone is busy right now! ' +
          fms[0].label + ' is ' + acts[0].now + '. ' +
          fms[1].label + ' is ' + acts[1].now + '. ' +
          fms[2].label + ' is ' + acts[2].now + '. We always get on well as a family!';
        var unmentionedFm = H.sampleExcept(POOLS.familyMembers, function (f) {
          return fms.some(function (u) { return u.rel === f.rel; });
        }, 1)[0];
        var packed = packOptions(
          H,
          'What is ' + st.name + '’s ' + unmentionedFm.rel + ' doing right now?',
          [
            'What is ' + st.name + '’s ' + fms[0].rel + ' doing now?',
            'Where is ' + st.name + '’s ' + fms[1].rel + ' at the moment?',
            'Who is ' + acts[2].now + '?'
          ],
          false,
          ansSlot
        );
        return {
          theme: 4, subTopic: 'Family Diary Comprehension', type: 'negative', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't4dry:' + unmentionedFm.rel + ':' + acts[0].place + ':' + acts[1].place,
          visual: { kind: 'passage', title: st.name.toUpperCase() + '’S FAMILY DIARY', text: text },
          stem: 'Read the diary entry above. Which question does NOT have an answer in the text?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Günlükte “' + unmentionedFm.rel + '” hakkında bilgi yoktur.'
        };
      }
    });

    B.push({
      id: 't4_speakers_family_tools', theme: 4, type: 'speakers', difficulty: 1,
      fn: function (H, ansSlot) {
        var fms = H.sample(POOLS.familyMembers, 4);
        var acts = H.sample(POOLS.familyActions, 4);
        var items = fms.map(function (f, i) {
          return { name: f.label, text: 'At the moment, I am ' + acts[i].now + '.' };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          fms[tIdx].label,
          fms.filter(function (_, i) { return i !== tIdx; }).map(function (f) { return f.label; }),
          false,
          ansSlot
        );
        return {
          theme: 4, subTopic: 'Family Actions & Places', type: 'speakers', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't4spk:' + fms[tIdx].rel + ':' + acts[tIdx].item,
          visual: { kind: 'speakers4', items: items },
          stem: 'Read the speech bubbles. Who needs “' + acts[tIdx].item + '” right now?',
          options: packed.options, answer: packed.answer,
          explanationTr: fms[tIdx].label + ' şu anda “' + acts[tIdx].now + '” işiyle meşgul. Bu iş için “' + acts[tIdx].item + '” gerekir.'
        };
      }
    });

    B.push({
      id: 't4_card_family_event', theme: 4, type: 'card', difficulty: 2,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students), tm = H.pick(POOLS.times), day = H.pick(['Saturday, 9th May', 'Sunday, 24th May', 'Saturday, 6th June']);
        var evs = [
          { t: 'Family Picnic', act: 'Having a barbecue and playing badminton', pl: 'Grandpa’s Garden' },
          { t: st.name + '’s Birthday Party', act: 'Eating birthday cake, singing, and board games', pl: 'Star Café' },
          { t: 'Family Cycling Tour', act: 'Riding bicycles and taking nature photos', pl: 'Lake Park Trail' }
        ];
        var ev = H.pick(evs);
        var omit = H.int(3);
        var rows, noQ, okQs;
        if (omit === 0) {
          rows = [['Event', ev.t], ['Date', day], ['Place', ev.pl], ['Activities', ev.act]];
          noQ = 'What time does the event start?';
          okQs = ['When is the event?', 'Where is the event?', 'What activities are planned?'];
        } else if (omit === 1) {
          rows = [['Event', ev.t], ['Date', day], ['Time', tm.text], ['Activities', ev.act]];
          noQ = 'Where is the event taking place?';
          okQs = ['What time is the event?', 'Which day is the event?', 'What are they doing at the event?'];
        } else {
          rows = [['Event', ev.t], ['Time', tm.text], ['Place', ev.pl], ['Activities', ev.act]];
          noQ = 'Which day is the event on?';
          okQs = ['Where is the event?', 'What time does it start?', 'What is the event about?'];
        }
        var packed = packOptions(H, noQ, okQs, false, ansSlot);
        return {
          theme: 4, subTopic: 'Family Event Card Reading', type: 'card', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't4ev:' + ev.pl + ':' + omit,
          visual: { kind: 'card', subkind: 'event_card', badge: 'FAMILY EVENT CARD', title: ev.t, rows: rows },
          stem: 'Look at the family invitation card. Which question CANNOT be answered?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Kartta “' + noQ + '” sorusunun cevabı yoktur. Diğer üç cevap kartta yazar.'
        };
      }
    });

    B.push({
      id: 't4_poster_family_clock', theme: 4, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        var fm = H.pick(POOLS.familyMembers), tm = H.pick(POOLS.times), act = H.pick(POOLS.familyActions);
        var others = H.sampleExcept(POOLS.times, function (x) { return x.text === tm.text || x.text === tm.trap; }, 2);
        var packed = packOptions(H, 'At ' + tm.text, ['At ' + tm.trap, 'At ' + others[0].text, 'At ' + others[1].text], false, ansSlot);
        return {
          theme: 4, subTopic: 'Family Members’ Daily Routine Time', type: 'poster', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't4clk:' + fm.rel + ':' + tm.digital,
          visual: { kind: 'clock_svg', h: tm.h, m: tm.m, caption: fm.label + ' ' + act.routine.replace(/ (at|on|every|after|before) .*$/, '') },
          stem: 'Look at the clock above. What time does this family routine happen?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Saat görseli ' + tm.digital + ' (' + tm.text + ') zamanını göstermektedir.'
        };
      }
    });

    B.push({
      id: 't4_ordering_family_call', theme: 4, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var fm1 = H.pick(POOLS.familyMembers), act1 = H.pick(POOLS.familyActions.filter(function (a) { return !/park|forest/.test(a.place); }));
        var act2 = H.sampleExcept(POOLS.familyActions, function (a) { return a.place === act1.place || /park|forest/.test(a.place); }, 1)[0];
        var lines = [
          'Hi! Are you usually free on Sunday afternoons?',
          'Yes, I usually rest, but today my family and I are working together at home.',
          'Really? What are you all doing right now?',
          fm1.label + ' is ' + act1.now + ', and I am ' + act2.now + '.'
        ];
        return buildOrderingQuestion(H, {
          theme: 4, subTopic: 'Routine vs Ongoing Action Dialogue', difficulty: 2,
          conceptKey: 't4ord:' + fm1.rel + ':' + act1.place + ':' + act2.place,
          explanationTr: 'Önce “usually” ile her zamanki durum sorulur. “but today” ile bugün anlatılır. Sonra “right now” sorusu ve cevabı gelir.'
        }, lines, H.int(2) === 1, ansSlot);
      }
    });

    // =========================================================================
    // THEME 5: LIFE IN THE NEIGHBOURHOOD & CITY
    // =========================================================================
    B.push({
      id: 't5_poster_map_svg', theme: 5, type: 'poster', difficulty: 3,
      fn: function (H, ansSlot) {
        var places = H.sample(POOLS.cityPlaces, 6).map(function (p) { return p.place; });
        var qMode = H.int(4);
        var stem, correct, dist, tip;
        if (qMode === 0) {
          stem = 'Look at the neighbourhood map. Which building is BETWEEN the ' + places[0] + ' and the ' + places[2] + '?';
          correct = 'The ' + places[1];
          dist = ['The ' + places[3], 'The ' + places[4], 'The ' + places[5]];
          tip = 'Üst sırada ' + places[0] + ' ile ' + places[2] + ' tam arasında (between) “' + places[1] + '” binası vardır.';
        } else if (qMode === 1) {
          stem = 'Look at the map. The ' + places[4] + ' is NEXT TO the ' + places[5] + ' and OPPOSITE the ----.';
          correct = places[1];
          dist = [places[0], places[2], places[3]];
          tip = 'Alt sıranın ortasındaki ' + places[4] + ', Main Street’in karşı tarafındaki (opposite) “' + places[1] + '” binasına bakmaktadır.';
        } else if (qMode === 2) {
          stem = 'Start at ★ on Rose Street. Go straight ahead and turn RIGHT into Main Street. Pass the ' + places[1] + '. It is on your LEFT, opposite the ' + places[5] + '. Where are you?';
          correct = 'At the ' + places[2];
          dist = ['At the ' + places[0], 'At the ' + places[3], 'At the ' + places[4]];
          tip = 'Rose Street’ten Main Street’e sağa dönüp ' + places[1] + ' geçildiğinde sol tarafta, ' + places[5] + ' karşısında “' + places[2] + '” bulunur.';
        } else {
          stem = 'Start at ★ on Rose Street. Go straight ahead and turn LEFT into Main Street. It is on your LEFT, opposite the ' + places[0] + '. Where are you?';
          correct = 'At the ' + places[3];
          dist = ['At the ' + places[1], 'At the ' + places[2], 'At the ' + places[5]];
          tip = 'Rose Street’ten Main Street’e sola (batıya) döndüğünüzde sol kolunuzda (güneybatı köşede), ' + places[0] + ' karşısında “' + places[3] + '” yer alır.';
        }
        var packed = packOptions(H, correct, dist, false, ansSlot);
        return {
          theme: 5, subTopic: 'City Map, Prepositions & Directions', type: 'poster', difficulty: 3,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't5map:' + qMode + ':' + places.slice(0, 3).join(','),
          visual: { kind: 'map_svg', topRow: [places[0], places[1], places[2]], bottomRow: [places[3], places[4], places[5]] },
          stem: stem,
          options: packed.options, answer: packed.answer, explanationTr: tip
        };
      }
    });

    B.push({
      id: 't5_dial_comparative_city', theme: 5, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var s1 = H.pick(POOLS.students), s2 = H.sampleExcept(POOLS.students, function (x) { return x.name === s1.name; }, 1)[0];
        var useComp = H.int(2) === 0;
        if (useComp) {
          var cmp = H.pick(POOLS.comparatives);
          var packed1 = packOptions(
            H,
            cmp.a + ' is ' + cmp.adjPos + ' ' + cmp.b + '.',
            [
              cmp.a + ' is ' + cmp.adjOpp + ' ' + cmp.b + '.',
              cmp.b.charAt(0).toUpperCase() + cmp.b.slice(1) + ' is ' + cmp.adjPos + ' ' + (cmp.keepCase ? cmp.a : cmp.a.charAt(0).toLowerCase() + cmp.a.slice(1)) + '.',
              'They are exactly the same.'
            ],
            false,
            ansSlot
          );
          return {
            theme: 5, subTopic: 'Comparative Adjectives', type: 'dialogue', difficulty: 2,
            isNegativeRoot: false, fixedOrder: false,
            conceptKey: 't5cmp:' + cmp.a,
            visual: {
              kind: 'bubbles',
              turns: [
                { speaker: s1.name, side: 'left', text: cmp.fact + ' How can we compare them?' },
                { speaker: s2.name, side: 'right', text: '----' }
              ]
            },
            stem: 'Which comparative sentence completes the dialogue correctly?',
            options: packed1.options, answer: packed1.answer,
            explanationTr: 'Verilen bilgiye göre doğru karşılaştırma cümlesi: “' + cmp.a + ' is ' + cmp.adjPos + ' ' + cmp.b + '.”'
          };
        } else {
          var cp = H.pick(POOLS.cityPlaces);
          var others = H.sampleExcept(POOLS.cityPlaces, function (x) { return x.place === cp.place; }, 3);
          var packed2 = packOptions(H, 'At the ' + cp.place, others.map(function (o) { return 'At the ' + o.place; }), false, ansSlot);
          return {
            theme: 5, subTopic: 'Places & Activities in Town', type: 'dialogue', difficulty: 1,
            isNegativeRoot: false, fixedOrder: false,
            conceptKey: 't5plc:' + cp.place,
            visual: {
              kind: 'bubbles',
              turns: [
                { speaker: s1.name, side: 'left', text: 'Where is your sister this afternoon?' },
                { speaker: s2.name, side: 'right', text: '----. She wants to ' + cp.purpose + '.' }
              ]
            },
            stem: 'Which place completes ' + s2.name + '’s answer?',
            options: packed2.options, answer: packed2.answer,
            explanationTr: '“' + cp.purpose + '” için gidilen mekân “' + cp.place + '” seçeneğidir.'
          };
        }
      }
    });

    B.push({
      id: 't5_table_neighbourhood_dyn', theme: 5, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var hoods = ['Green Park District', 'Old Castle Town', 'Harbour Coast', 'Sunny Hill'];
        var places = H.sample(['an art gallery', 'an amusement park', 'a cinema', 'a public library', 'a museum'], 3);
        return buildDynamicMatrixQuestion(H, {
          theme: 5,
          subTopic: 'There is / There are in Neighbourhoods',
          title: 'PLACES IN FOUR NEIGHBOURHOODS',
          rowHeader: 'Neighbourhood',
          rows: hoods,
          cols: places,
          verbPos: function (x) { return 'has ' + x; },
          verbPosPlural: function (x) { return 'have ' + x; },
          verbNeg: function (x) { return 'doesn’t have ' + x; }
        }, ansSlot);
      }
    });

    B.push({
      id: 't5_card_house_profile', theme: 5, type: 'card', difficulty: 2,
      fn: function (H, ansSlot) {
        var ht = H.pick(POOLS.houseTypes), rf = H.pick(POOLS.roomsAndFurniture);
        var pls = H.sample(POOLS.cityPlaces, 2), cp = pls[0].place, near = pls[1].place;
        var one = rf.items[0], two = rf.items[1];
        var T = ['It is opposite the ' + cp + '.', 'There is a ' + one + ' in the ' + rf.room + '.', 'It is next to the ' + near + '.', 'The favourite room is the ' + rf.room + '.'];
        var F = ['It is far away from the ' + cp + '.', 'There isn’t a ' + one + ' in the ' + rf.room + '.', 'It is far away from the ' + near + '.', 'Nobody likes the ' + rf.room + '.'];
        var neg = H.int(2) === 1, i = H.int(4);
        // Doğru şık i. bilgidir; çeldiriciler diğer üç bilginin tersidir (ya da kendisi).
        var packed = packOptions(H, neg ? F[i] : T[i], (neg ? T : F).filter(function (_, k) { return k !== i; }), false, ansSlot);
        return {
          theme: 5, subTopic: 'Home & Neighbourhood Card', type: 'card', difficulty: 2,
          isNegativeRoot: neg, fixedOrder: false,
          conceptKey: 't5crd:' + ht.type + ':' + rf.room + ':' + i + (neg ? 'N' : 'P'),
          visual: {
            kind: 'card', subkind: 'fact_card', badge: 'MY HOME CARD', title: ht.type.toUpperCase(),
            rows: [['Style', ht.adj], ['Favourite Room', rf.room], ['In This Room', withArt(one) + ' and ' + (/s$/.test(two) ? two : withArt(two))], ['Opposite', 'the ' + cp], ['Next to', 'the ' + near]]
          },
          stem: neg ? 'According to the home card above, which of the following is NOT correct?' : 'According to the home card above, which of the following is CORRECT?',
          options: packed.options, answer: packed.answer,
          explanationTr: neg ? '“' + F[i] + '” cümlesi karttaki bilgiyle çelişir.' : 'Karta uyan tek cümle “' + T[i] + '” cümlesidir.'
        };
      }
    });

    B.push({
      id: 't5_speakers_places_rules', theme: 5, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var cps = H.sample(POOLS.cityPlaces, 4);
        var items = kids.map(function (k, i) {
          return { name: k.name, text: 'I am here to ' + cps[i].purpose + '. Rule: “' + cps[i].rule + '.”' };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          kids[tIdx].name,
          kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }),
          false,
          ansSlot
        );
        return {
          theme: 5, subTopic: 'City Places & Public Rules', type: 'speakers', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't5spk:' + cps[tIdx].place,
          visual: { kind: 'speakers4', items: items },
          stem: 'Read the clues above. Who is at the “' + cps[tIdx].place + '” right now?',
          options: packed.options, answer: packed.answer,
          explanationTr: '“' + cps[tIdx].purpose + '” ve “' + cps[tIdx].rule + '” ipuçları “' + cps[tIdx].place + '” için uygundur. Bunları söyleyen kişi: ' + kids[tIdx].name + '.'
        };
      }
    });

    B.push({
      id: 't5_ordering_directions', theme: 5, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var cp1 = H.pick(POOLS.cityPlaces), cp2 = H.sampleExcept(POOLS.cityPlaces, function (x) { return x.place === cp1.place; }, 1)[0];
        var street = H.pick(['King Street', 'Daisy Avenue', 'Oak Road', 'Harbour Street']);
        var lines = [
          'Excuse me, is there ' + withArt(cp1.place) + ' near here?',
          'Yes, there is one on ' + street + '.',
          'Great! How can I get there?',
          'Walk straight ahead and turn right; it’s next to the ' + cp2.place + '.'
        ];
        return buildOrderingQuestion(H, {
          theme: 5, subTopic: 'Asking for Directions Sequence', difficulty: 2,
          conceptKey: 't5ord:' + cp1.place + ':' + street,
          explanationTr: 'Yakında mekân var mı sorusu (“Is there...?”) ile başlar, var olduğu söylenir, nasıl gidileceği (“How can I get there?”) sorulur ve yol tarifi verilir.'
        }, lines, false, ansSlot);
      }
    });

    // =========================================================================
    // THEME 6: LIFE IN THE WORLD (FOOD, QUANTITIES & RESTAURANT)
    // =========================================================================
    B.push({
      id: 't6_card_menu_dynamic', theme: 6, type: 'card', difficulty: 3,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students), p = H.pron(st);
        var M = {
          mains: [{ n: 'Grilled Fish', fish: 1 }, { n: 'Meatballs', meat: 1 }, { n: 'Mushroom Risotto' }, { n: 'Tuna Salad', fish: 1 }],
          desserts: [{ n: 'Cheesecake', sugar: 1 }, { n: 'Churros', sugar: 1 }, { n: 'Sugar-free Ice Cream' }],
          drinks: [{ n: 'Lemonade' }, { n: 'Fizzy Cola', fizzy: 1 }, { n: 'Water' }]
        };
        var price = {};
        [['mains', 7, 6], ['desserts', 3, 4], ['drinks', 1, 3]].forEach(function (g) {
          M[g[0]].forEach(function (x) { price[x.n] = g[1] + H.int(g[2]); });
        });
        var rule = H.pick([
          { k: 'fish+fizzy', no: ['fish', 'fizzy'], t: p.subj + ' doesn’t like fish or fizzy drinks.', tr: 'balık ve gazlı içecek' },
          { k: 'meat+sugar', no: ['meat', 'sugar'], t: p.subj + ' doesn’t eat meatballs or desserts with sugar.', tr: 'köfte ve şekerli tatlı' },
          { k: 'fish+sugar', no: ['fish', 'sugar'], t: p.subj + ' doesn’t like fish or desserts with sugar.', tr: 'balık ve şekerli tatlı' },
          { k: 'meat+fizzy', no: ['meat', 'fizzy'], t: p.subj + ' doesn’t eat meatballs or drink fizzy drinks.', tr: 'köfte ve gazlı içecek' }
        ]);
        var budget = 14 + H.int(5), good = [], over = [], taboo = [];
        M.mains.forEach(function (a) { M.desserts.forEach(function (b) { M.drinks.forEach(function (c) {
          var parts = [a, b, c], total = price[a.n] + price[b.n] + price[c.n];
          var broken = rule.no.some(function (t) { return parts.some(function (x) { return x[t]; }); });
          var o = { text: a.n + ' + ' + b.n + ' + ' + c.n, total: total, sum: '$' + price[a.n] + ' + $' + price[b.n] + ' + $' + price[c.n] + ' = $' + total };
          if (broken) { if (total <= budget) taboo.push(o); } else if (total <= budget) good.push(o); else over.push(o);
        }); }); });
        if (!good.length || !over.length || taboo.length < 2) return null;
        var ok = H.pick(good);
        var bad = [H.pick(over)].concat(H.sample(taboo, 2));
        var packed = packOptions(H, ok.text, bad.map(function (o) { return o.text; }), false, ansSlot);
        function line(g) { return M[g].map(function (x) { return x.n + ' ($' + price[x.n] + ')'; }).join('  |  '); }
        return {
          theme: 6, subTopic: 'Restaurant Menu & Budget', type: 'card', difficulty: 3,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't6menu:' + rule.k + ':' + ok.text,
          visual: { kind: 'card', subkind: 'menu_card', badge: 'WORLD FOOD RESTAURANT', title: 'LUNCH MENU', rows: [['Main Courses', line('mains')], ['Desserts', line('desserts')], ['Drinks', line('drinks')]] },
          stem: st.name + ' has got $' + budget + '. ' + rule.t + ' Which order is suitable for ' + st.name + '?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Önce ' + rule.tr + ' olan şıkları eleriz. Kalanlardan $' + budget + ' bütçeye uyan: ' + ok.sum + '. Elenen pahalı menü: ' + bad[0].sum + '.'
        };
      }
    });

    B.push({
      id: 't6_dial_waiter_quantifiers', theme: 6, type: 'dialogue', difficulty: 1,
      fn: function (H, ansSlot) {
        var st = H.pick(POOLS.students);
        var mode = H.int(3);
        var turns, correct, dist, tip, cKey;
        if (mode === 0) {
          var dish = H.pick(POOLS.worldDishes);
          turns = [
            { speaker: 'Waiter', side: 'left', text: 'Welcome! ----?' },
            { speaker: st.name, side: 'right', text: 'Yes, please. I’d like ' + dish.dish.toLowerCase() + ' as my ' + dish.course + '.' }
          ];
          correct = 'May I take your order';
          dist = ['How much flour is in the bowl', 'Where is the science lab', 'Whose backpack is this'];
          cKey = 't6dl:ord:' + dish.dish;
          tip = 'Restoranda garson sipariş alırken “May I take your order?” kalıbını kullanır.';
        } else if (mode === 1) {
          var cf = H.pick(POOLS.foods.countable);
          turns = [
            { speaker: 'Mum', side: 'left', text: 'Let’s look at the food in the kitchen. ---- ' + cf.name + ' do we have?' },
            { speaker: st.name, side: 'right', text: 'We have six ' + cf.name + '.' }
          ];
          correct = 'How many';
          dist = ['How much', 'How old', 'Where'];
          cKey = 't6dl:hmany:' + cf.name;
          tip = '“' + cf.name + '” sayılabilen çoğul bir isim olduğu için miktar sorusu “How many” ile kurulur.';
        } else {
          var uf = H.pick(POOLS.foods.uncountable);
          turns = [
            { speaker: 'Chef', side: 'left', text: '---- ' + uf.name + ' is there on the kitchen table?' },
            { speaker: st.name, side: 'right', text: 'There is ' + uf.container + '.' }
          ];
          correct = 'How much';
          dist = ['How many', 'Who', 'When'];
          cKey = 't6dl:hmuch:' + uf.name;
          tip = '“' + uf.name + '” sayılamayan (uncountable) bir gıda olduğu için “How much” ile sorulur.';
        }
        var packed = packOptions(H, correct, dist, false, ansSlot);
        return {
          theme: 6, subTopic: 'Restaurant Orders & How many/How much', type: 'dialogue', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false, conceptKey: cKey,
          visual: { kind: 'bubbles', turns: turns },
          stem: 'Which expression completes the conversation above?',
          options: packed.options, answer: packed.answer, explanationTr: tip
        };
      }
    });

    B.push({
      id: 't6_table_food_dyn', theme: 6, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4).map(function (s) { return s.name; });
        var dishes = H.sample(POOLS.worldDishes, 3).map(function (d) { return d.dish.toLowerCase(); });
        return buildDynamicMatrixQuestion(H, {
          theme: 6,
          subTopic: 'World Dishes Preferences Table',
          title: 'FOOD FESTIVAL TASTING CHART',
          rowHeader: 'Customer',
          rows: kids,
          cols: dishes,
          verbPos: function (x) { return 'likes ' + x; },
          verbPosPlural: function (x) { return 'like ' + x; },
          verbNeg: function (x) { return 'dislikes ' + x; }
        }, ansSlot);
      }
    });

    B.push({
      id: 't6_ordering_recipe_rest', theme: 6, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var ch = H.pick([
          { k: 'omelette', t: 'VEGETABLE OMELETTE', s: ['First, wash and cut the tomatoes and the peppers.', 'Second, mix three eggs in a bowl and add the vegetables.', 'Next, pour the mixture into a hot pan and cook it for three minutes.', 'Finally, put the omelette on a plate and serve it hot.'] },
          { k: 'lentil', t: 'LENTIL SOUP', s: ['First, wash a cup of red lentils.', 'Second, put the lentils, an onion and some water into a pot.', 'Then, boil them for twenty minutes.', 'Finally, sprinkle some mint on the soup and serve it.'] },
          { k: 'pancake', t: 'PANCAKES', s: ['First, mix the flour, the milk and the eggs in a bowl.', 'Then, heat some butter in a pan.', 'Next, pour some of the mixture into the hot pan and fry both sides.', 'Finally, put some jam on the pancakes and eat them.'] },
          { k: 'fruit', t: 'FRUIT SALAD', s: ['First, wash all the fruit.', 'Second, peel the bananas and the oranges.', 'Then, slice all the fruit and put it into a big bowl.', 'Finally, add some lemon juice, mix the salad and serve it cold.'] },
          { k: 'lemonade', t: 'HOMEMADE LEMONADE', s: ['First, cut the lemons.', 'Second, squeeze the lemons and pour the juice into a jug.', 'Then, add cold water and a tablespoon of sugar to the juice.', 'Finally, stir it and pour it into the glasses.'] },
          { k: 'meatball', t: 'GRILLED MEATBALLS', s: ['First, cut the onion into very small pieces.', 'Second, mix the onion with the beef and some salt.', 'Next, make small balls with the mixture.', 'Finally, grill the meatballs and serve them with salad.'] },
          { k: 'order', t: 'AT THE RESTAURANT', s: ['Good evening! Can I see the menu, please?', 'Of course, here you are. Are you ready to order now?', 'Yes, I’d like grilled meatballs and a green salad, please.', 'Great! And what would you like to drink with your meatballs?'] },
          { k: 'book', t: 'ON THE PHONE', s: ['Hello, Blue Fish Restaurant. How can I help you?', 'Hi! I’d like to book a table for tonight, please.', 'Sure. How many people are you?', 'We are four people. Thank you!'] },
          { k: 'pay', t: 'AFTER DINNER', s: ['Excuse me, how much is our meal?', 'It is thirty dollars.', 'OK. Can I pay by card?', 'Yes, of course. The card machine is here.'] },
          { k: 'shop', t: 'BEFORE COOKING', s: ['Let’s make a cheesecake! What do we need?', 'We need cheese, eggs, sugar and biscuits.', 'OK. How many eggs do we need?', 'We need three. I’ll take them out of the fridge.'] }
        ]);
        return buildOrderingQuestion(H, {
          theme: 6, subTopic: 'Recipes & Restaurant Dialogues', difficulty: 2, title: ch.t, conceptKey: 't6ord:' + ch.k,
          stem: 'Read the sentences above. Which of the following is the CORRECT order?',
          explanationTr: /^First/.test(ch.s[0]) ? 'Tarifte “First” ile başlarız, “Finally” ile bitiririz. Aradaki adımlarda malzemenin durumuna bakarız.' : 'Her cevap kendinden önceki soruya uyar. Soru ve cevapları eşleştirince sıra ortaya çıkar.'
        }, ch.s, H.int(2) === 1, ansSlot);
      }
    });

    B.push({
      id: 't6_speakers_dishes', theme: 6, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var dishes = H.sample(POOLS.worldDishes, 4);
        var items = kids.map(function (k, i) {
          return {
            name: k.name,
            text: 'I am making a dish from ' + dishes[i].country + '. I use ' + list3(dishes[i].ingredients) + '. Then I ' + dishes[i].verb + '.'
          };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          kids[tIdx].name,
          kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }),
          false,
          ansSlot
        );
        return {
          theme: 6, subTopic: 'World Cuisines & Ingredients', type: 'speakers', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't6spk:' + dishes[tIdx].dish,
          visual: { kind: 'speakers4', items: items },
          stem: 'Read the students’ recipes. Who is preparing “' + dishes[tIdx].dish + '”?',
          options: packed.options, answer: packed.answer,
          explanationTr: dishes[tIdx].ingredients.slice(0, 3).join(', ') + ' ile yapılan yemek “' + dishes[tIdx].dish + '” olur. Bunu anlatan kişi: ' + kids[tIdx].name + '.'
        };
      }
    });

    // =========================================================================
    // THEME 7: LIFE IN NATURE
    // =========================================================================
    B.push({
      id: 't7_card_animal_fact', theme: 7, type: 'card', difficulty: 1,
      fn: function (H, ansSlot) {
        var an = H.pick(POOLS.animals);
        var others = H.sampleExcept(POOLS.animals, function (x) { return x.name === an.name; }, 3);
        var rows = [
          ['Class', an.type],
          ['Habitat', an.habitat],
          ['Body Features', an.body],
          ['Ability', 'Can ' + an.can + '; can’t ' + an.cant]
        ];
        var packed = packOptions(H, an.name, others.map(function (o) { return o.name; }), false, ansSlot);
        return {
          theme: 7, subTopic: 'Wild Animals Fact File', type: 'card', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't7an:' + an.name,
          visual: { kind: 'card', subkind: 'fact_card', badge: 'NATURE FACT CARD', title: 'GUESS THE WILD ANIMAL', rows: rows },
          stem: 'Read the fact card above. Which wild animal does it describe?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Sınıfı (' + an.type + '), yaşam alanı (' + an.habitat + ') ve yetenekleri verilen hayvan “' + an.name + '” seçeneğidir.'
        };
      }
    });

    B.push({
      id: 't7_table_animals_dyn', theme: 7, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var four = H.sample(POOLS.animals, 4);
        var T = [], F = [];
        function overlap(a, b) { return ['savanna', 'forest', 'ocean', 'coast', 'mountain', 'river', 'jungle', 'flower', 'desert'].some(function (w) { return a.habitat.indexOf(w) >= 0 && b.habitat.indexOf(w) >= 0; }); }
        four.forEach(function (x) {
          var nm = 'The ' + x.name.toLowerCase();
          T.push([nm + ' is ' + withArt(x.type) + '.', x], [nm + ' lives ' + x.lives + '.', x], [nm + ' eats ' + x.diet + '.', x]);
          four.forEach(function (y) {
            if (y.type !== x.type) F.push([nm + ' is ' + withArt(y.type) + '.', x]);
            if (!overlap(x, y)) F.push([nm + ' lives ' + y.lives + '.', x]);
          });
        });
        var neg = H.int(2) === 1;
        if (!F.length) return null;
        var ok = H.pick(neg ? F : T);
        var packed = packOptions(H, ok[0], H.shuffle(neg ? T : F).map(function (s) { return s[0]; }), false, ansSlot);
        return {
          theme: 7, subTopic: 'Animal Types, Habitats & Food Table', type: 'table', difficulty: 2,
          isNegativeRoot: neg, fixedOrder: false, conceptKey: 't7tbl:' + ok[0],
          visual: { kind: 'table', title: 'WILD ANIMALS', headers: ['Animal', 'Type', 'Habitat', 'Food'], rows: four.map(function (a) { return [a.name, a.type, a.habitat, a.diet]; }) },
          stem: 'According to the table above, which of the following is ' + (neg ? 'NOT correct?' : 'CORRECT?'),
          options: packed.options, answer: packed.answer,
          explanationTr: 'Tabloda “' + ok[1].name + '” satırı: ' + ok[1].type + ', ' + ok[1].habitat + ', ' + ok[1].diet + '. ' + (neg ? 'Bu şık satırdaki bilgiye uymaz.' : 'Bu şık satırdaki bilgiye uyar.')
        };
      }
    });

    B.push({
      id: 't7_dial_wildlife', theme: 7, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var an = H.pick(POOLS.animals), st = H.pick(POOLS.students);
        var pairs = [
          { k: 'type', q: 'What kind of animal is ' + withArt(an.name.toLowerCase()), a: 'It is ' + withArt(an.type) + '.' },
          { k: 'hab', q: 'Where can we find it in nature', a: 'It lives ' + an.lives + '.' },
          { k: 'can', q: 'What can it do very well', a: 'It can ' + an.can + '.' },
          { k: 'diet', q: 'What does it usually eat', a: 'It feeds on ' + an.diet + '.' },
          { k: 'price', q: 'How much is a cinema ticket in your city', a: 'It is five dollars.' }
        ];
        var used = H.sample(pairs.slice(0, 4), 3);
        var odd = pairs[4];
        var rem = pairs.slice(0, 4).filter(function (p) { return used.indexOf(p) < 0; })[0];
        var oddChoice = H.int(2) === 0 ? rem : odd;
        var packed = packOptions(H, oddChoice.q + '?', used.map(function (u) { return u.q + '?'; }), false, ansSlot);
        return {
          theme: 7, subTopic: 'Wildlife Interview Dialogue', type: 'dialogue', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't7dl:' + an.name + ':' + oddChoice.k,
          visual: {
            kind: 'bubbles',
            turns: [
              { speaker: st.name, side: 'left', text: '(1) ----?' },
              { speaker: 'Biologist', side: 'right', text: used[0].a },
              { speaker: st.name, side: 'left', text: '(2) ----?' },
              { speaker: 'Biologist', side: 'right', text: used[1].a },
              { speaker: st.name, side: 'left', text: '(3) ----?' },
              { speaker: 'Biologist', side: 'right', text: used[2].a }
            ]
          },
          stem: 'Which question does ' + st.name + ' NOT ask the biologist?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Biyoloğun verdiği 3 yanıtta “' + oddChoice.q + '?” sorusunun karşılığı yoktur.'
        };
      }
    });

    B.push({
      id: 't7_speakers_superlative', theme: 7, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var ans4 = H.sample(POOLS.animals, 4);
        var items = kids.map(function (k, i) {
          return { name: k.name, text: 'My favourite wild animal is ' + ans4[i].superlative + '. It has ' + ans4[i].body + '.' };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          kids[tIdx].name,
          kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }),
          false,
          ansSlot
        );
        return {
          theme: 7, subTopic: 'Superlative Adjectives & Wildlife', type: 'speakers', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't7spk:' + ans4[tIdx].name,
          visual: { kind: 'speakers4', items: items },
          stem: 'Read the students’ clues. Who is talking about the “' + ans4[tIdx].name + '”?',
          options: packed.options, answer: packed.answer,
          explanationTr: '“' + ans4[tIdx].superlative + '” ve “' + ans4[tIdx].body + '” özellikleri “' + ans4[tIdx].name + '” hayvanını anlatır (' + kids[tIdx].name + ').'
        };
      }
    });

    B.push({
      id: 't7_poster_nature_rules', theme: 7, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        var nr = H.sample(POOLS.natureRules, 5), kids = H.sample(POOLS.students, 4);
        var bad = H.pick([
          'We can throw empty plastic bottles into the river.', 'Let’s light a big fire near the dry trees!',
          'It is fun to run after wild birds.', 'We can leave our rubbish on the beach.',
          'Let’s give some chips to the monkeys!', 'We can cut down all the trees here.'
        ]);
        var comments = H.shuffle([0, 1, 2].map(function (i) { return { name: kids[i].name, text: nr[i].must }; }).concat([{ name: kids[3].name, text: bad }]));
        var packed = packOptions(H, kids[3].name, [kids[0].name, kids[1].name, kids[2].name], false, ansSlot);
        return {
          theme: 7, subTopic: 'Nature Protection Poster (Must / Mustn’t)', type: 'poster', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false, conceptKey: 't7pst:' + bad + nr[3].must,
          visual: { kind: 'poster', badge: 'NATIONAL PARK', title: 'PROTECT NATURE', bullets: ['✓ ' + nr[3].must, '✗ ' + nr[4].mustnt], comments: comments },
          stem: 'Which student’s idea is BAD for nature?',
          options: packed.options, answer: packed.answer,
          explanationTr: kids[3].name + ' doğaya zarar veren bir davranış öneriyor. Diğer üç öğrenci doğayı koruyor.'
        };
      }
    });

    B.push({
      id: 't7_ordering_wildlife', theme: 7, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var an = H.pick(POOLS.animals);
        var lines = [
          'What are you watching on TV right now?',
          'A nature documentary about ' + an.plural.toLowerCase() + '!',
          'Cool! Where do they live and what can they do?',
          'They live ' + an.lives + ', and they can ' + an.can.replace(' its ', ' their ').replace(' its ', ' their ') + '.'
        ];
        return buildOrderingQuestion(H, {
          theme: 7, subTopic: 'Wildlife Documentary Dialogue', difficulty: 2,
          conceptKey: 't7ord:' + an.name,
          explanationTr: 'Ne izliyorsun sorusuyla başlar, hayvan belgeseli yanıtıyla devam eder, yaşam alanı/yetenek sorusu ve cevabıyla biter.'
        }, lines, H.int(2) === 1, ansSlot);
      }
    });

    // =========================================================================
    // THEME 8: LIFE IN THE UNIVERSE & FUTURE (PLANET EARTH & HOLIDAY PLANS)
    // =========================================================================
    B.push({
      id: 't8_dial_going_to', theme: 8, type: 'dialogue', difficulty: 2,
      fn: function (H, ansSlot) {
        var s1 = H.pick(POOLS.students), s2 = H.sampleExcept(POOLS.students, function (x) { return x.name === s1.name; }, 1)[0];
        var dst = H.pick(POOLS.destinations);
        var timeWhen = H.pick(['next Monday', 'in July', 'this summer', 'next weekend']);
        var pairs = [
          { k: 'where', q: 'Where are you going to go on holiday', a: 'We are going to go to ' + dst.place + '.' },
          { k: 'when', q: 'When are you going to travel there', a: 'We are going to leave ' + timeWhen + '.' },
          { k: 'what', q: 'What are you going to do there', a: 'I’m going to ' + dst.activity + '.' },
          { k: 'pack', q: 'What are you going to pack in your bag', a: 'I’m going to take ' + dst.need + '.' }
        ];
        var sh = H.shuffle(pairs);
        var used = sh.slice(0, 3), odd = sh[3];
        var packed = packOptions(H, odd.q + '?', used.map(function (u) { return u.q + '?'; }), false, ansSlot);
        return {
          theme: 8, subTopic: 'Future Plans (Be Going To)', type: 'dialogue', difficulty: 2,
          isNegativeRoot: true, fixedOrder: false,
          conceptKey: 't8dl:' + dst.place + ':' + odd.k,
          visual: {
            kind: 'bubbles',
            turns: [
              { speaker: s1.name, side: 'left', text: '(1) ----?' },
              { speaker: s2.name, side: 'right', text: used[0].a },
              { speaker: s1.name, side: 'left', text: '(2) ----?' },
              { speaker: s2.name, side: 'right', text: used[1].a },
              { speaker: s1.name, side: 'left', text: '(3) ----?' },
              { speaker: s2.name, side: 'right', text: used[2].a }
            ]
          },
          stem: 'Which question does ' + s1.name + ' NOT ask ' + s2.name + '?',
          options: packed.options, answer: packed.answer,
          explanationTr: 'Üç cevabı sorularla eşleştiririz. “' + odd.q + '?” sorusunun cevabı konuşmada yoktur.'
        };
      }
    });

    B.push({
      id: 't8_table_holiday_survey_dyn', theme: 8, type: 'table', difficulty: 2,
      fn: function (H, ansSlot) {
        var types = H.sample(['seaside holiday', 'camping holiday', 'sightseeing holiday', 'adventure holiday', 'winter holiday'], 4);
        var counts = H.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 4);
        var o = [0, 1, 2, 3].sort(function (a, b) { return counts[b] - counts[a]; }); // en çoktan en aza
        function A(i) { var s = withArt(types[o[i]]); return s.charAt(0).toUpperCase() + s.slice(1); }
        var T = [A(0) + ' is the most popular choice.', A(0) + ' is more popular than ' + withArt(types[o[1]]) + '.', A(1) + ' is more popular than ' + withArt(types[o[3]]) + '.', counts[o[3]] + ' students want ' + withArt(types[o[3]]) + '.', A(2) + ' is less popular than ' + withArt(types[o[0]]) + '.'];
        var F = [A(3) + ' is the most popular choice.', A(1) + ' is more popular than ' + withArt(types[o[0]]) + '.', A(3) + ' is more popular than ' + withArt(types[o[1]]) + '.', 'Nobody wants ' + withArt(types[o[3]]) + '.', A(0) + ' is less popular than ' + withArt(types[o[2]]) + '.'];
        var neg = H.int(2) === 1, i = H.int(5);
        var packed = packOptions(H, (neg ? F : T)[i], H.shuffle((neg ? T : F).filter(function (_, k) { return k !== i; })), false, ansSlot);
        return {
          theme: 8, subTopic: 'Holiday Survey', type: 'table', difficulty: 2,
          isNegativeRoot: neg, fixedOrder: false, conceptKey: 't8srv:' + types[o[0]] + ':' + types[o[3]] + ':' + i + (neg ? 'N' : 'P'),
          visual: { kind: 'table', title: 'SUMMER AND WINTER HOLIDAY SURVEY', headers: ['Holiday', 'Number of Students'], rows: types.map(function (t, k) { return [t, String(counts[k])]; }) },
          stem: 'According to the survey above, which of the following is ' + (neg ? 'NOT correct?' : 'CORRECT?'),
          options: packed.options, answer: packed.answer,
          explanationTr: 'Çoktan aza sıralama: ' + o.map(function (k) { return types[k] + ' (' + counts[k] + ')'; }).join(', ') + '.'
        };
      }
    });

    B.push({
      id: 't8_card_boarding_brochure', theme: 8, type: 'card', difficulty: 1,
      fn: function (H, ansSlot) {
        var dst = H.pick(POOLS.destinations), st = H.pick(POOLS.students);
        // Çeldirici yalnızca başka bir tatile özgü eşya olabilir (gear); benzer tatiller (clash) elenir.
        var others = H.sampleExcept(POOLS.destinations, function (x) { return x === dst || !x.gear || x.place === dst.clash; }, 3);
        var packed = packOptions(H, dst.need, others.map(function (o) { return o.need; }), false, ansSlot);
        return {
          theme: 8, subTopic: 'Holiday Card & Packing List', type: 'card', difficulty: 1,
          isNegativeRoot: false, fixedOrder: false, conceptKey: 't8tkt:' + dst.place + ':' + others.map(function (o) { return o.place; }).sort().join(','),
          visual: { kind: 'card', subkind: 'ticket_card', badge: 'HOLIDAY CARD', title: st.name + '’s Trip to ' + dst.place, rows: [['Nature', dst.feature], ['Holiday', dst.type], ['Plan', dst.activity]] },
          stem: 'Look at ' + st.name + '’s holiday card above. What does ' + H.pron(st).subjLow + ' need to pack for this plan?',
          options: packed.options, answer: packed.answer,
          explanationTr: '“' + dst.activity + '” planı için gerekli eşyalar “' + dst.need + '” şıkkındadır.'
        };
      }
    });

    B.push({
      id: 't8_speakers_holiday_match', theme: 8, type: 'speakers', difficulty: 2,
      fn: function (H, ansSlot) {
        var kids = H.sample(POOLS.students, 4);
        var dsts = H.sample(POOLS.destinations, 4);
        var items = kids.map(function (k, i) {
          return { name: k.name, text: 'I’m packing ' + dsts[i].need + ' because I’m going to ' + dsts[i].activity + '.' };
        });
        var tIdx = H.int(4);
        var packed = packOptions(
          H,
          kids[tIdx].name,
          kids.filter(function (_, i) { return i !== tIdx; }).map(function (k) { return k.name; }),
          false,
          ansSlot
        );
        return {
          theme: 8, subTopic: 'Destinations & Future Plans', type: 'speakers', difficulty: 2,
          isNegativeRoot: false, fixedOrder: false,
          conceptKey: 't8spk:' + dsts[tIdx].place,
          visual: { kind: 'speakers4', items: items },
          stem: 'According to the students’ plans, who is going to go to “' + dsts[tIdx].place + '”?',
          options: packed.options, answer: packed.answer,
          explanationTr: '“' + dsts[tIdx].activity + '” planı “' + dsts[tIdx].place + '” için uygundur. Bunu söyleyen kişi: ' + kids[tIdx].name + '.'
        };
      }
    });

    B.push({
      id: 't8_ordering_holiday', theme: 8, type: 'ordering', difficulty: 2,
      fn: function (H, ansSlot) {
        var dst = H.pick(POOLS.destinations);
        var lines = [
          'Summer holiday is coming! Where are you going to go?',
          'We are going to go to ' + dst.place + ' for ' + withArt(dst.type) + '.',
          'Sounds exciting! What are you going to do there?',
          'We are going to ' + dst.activity + '!'
        ];
        return buildOrderingQuestion(H, {
          theme: 8, subTopic: 'Future Holiday Dialogue Ordering', difficulty: 2,
          conceptKey: 't8ord:' + dst.place,
          explanationTr: 'Nereye gideceksin sorusuyla başlar, tatil yeri söylenir, orada ne yapacaksınız sorusu ve etkinlik yanıtıyla biter.'
        }, lines, false, ansSlot);
      }
    });

    B.push({
      id: 't5_poster_city_rules', theme: 5, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        return posterWho(H, 5, 'Public Places Poster', H.pick([
          { key: 'museum', title: 'CITY MUSEUM', badge: 'VISITOR RULES', rules: ['✗ Don’t take photos.', '✗ Don’t touch the old objects.', '✓ Talk quietly.'], valid: ['We can’t use our cameras here.', 'We mustn’t touch anything in the museum.', 'We must speak quietly in the halls.'] },
          { key: 'cinema', title: 'STAR CINEMA', badge: 'CINEMA RULES', rules: ['✓ Turn off your phone.', '✗ Don’t talk during the film.', '✓ Show your ticket at the door.'], valid: ['We can’t use our phones during the film.', 'We must be quiet and watch the film.', 'We need a ticket at the door.'] },
          { key: 'fun', title: 'HAPPY AMUSEMENT PARK', badge: 'SAFETY FIRST', rules: ['✓ Fasten your belt on the roller coaster.', '✓ Wait in line.', '✗ Don’t stand up during the ride.'], valid: ['We must fasten our belts.', 'We must wait for our turn in the line.', 'We must sit down on the roller coaster.'] },
          { key: 'eco', title: 'GREEN STREET', badge: 'OUR NEIGHBOURHOOD', rules: ['✓ Use the recycling bins.', '✓ Ride your bicycle to school.', '✗ Don’t make noise at night.'], valid: ['We put plastic bottles in the recycling bins.', 'We can cycle to school every day.', 'We must be quiet at night.'] }
        ]), ['We must boil the eggs for ten minutes.', 'We must bring a dictionary to the English lesson.', 'We mustn’t swim near the sharks.'], ansSlot);
      }
    });
    B.push({
      id: 't6_poster_food', theme: 6, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        return posterWho(H, 6, 'Food & Kitchen Poster', H.pick([
          { key: 'kitchen', title: 'SAFE KITCHEN', badge: 'KITCHEN RULES', rules: ['✓ Wash your hands before cooking.', '✗ Don’t touch the hot oven.', '✓ Be careful with knives.'], valid: ['My hands must be clean before I cook.', 'The oven is very hot, so I mustn’t touch it.', 'A knife can cut our fingers. We must be careful.'] },
          { key: 'healthy', title: 'EAT HEALTHY!', badge: 'HEALTHY FOOD', rules: ['✓ Eat fruit and vegetables every day.', '✓ Drink a lot of water.', '✗ Don’t eat too much sugar.'], valid: ['I eat an apple and some salad every day.', 'I drink eight glasses of water a day.', 'I don’t eat sweets every day.'] },
          { key: 'festival', title: 'WORLD FOOD FESTIVAL', badge: 'THIS SUNDAY', rules: ['✓ Taste dishes from ten countries.', '✓ Learn new recipes from famous chefs.', '✓ Pay in cash or by card.'], valid: ['I want to try dishes from different countries.', 'I’d like to learn a new recipe from a chef.', 'I haven’t got any cash, but I can use my card.'] },
          { key: 'table', title: 'AT THE TABLE', badge: 'RESTAURANT MANNERS', rules: ['✓ Say “please” and “thank you” to the waiter.', '✗ Don’t talk with food in your mouth.', '✓ Book a table before you come.'], valid: ['We must be polite to the waiter.', 'We mustn’t speak when we are eating.', 'We must call the restaurant and book a table.'] }
        ]), ['We must wear a helmet on a scooter.', 'We must watch wild animals from a safe distance.', 'We must return our library books on time.'], ansSlot);
      }
    });
    B.push({
      id: 't8_poster_travel', theme: 8, type: 'poster', difficulty: 2,
      fn: function (H, ansSlot) {
        return posterWho(H, 8, 'Holiday Poster', H.pick([
          { key: 'beach', title: 'SUNNY BEACH', badge: 'BEACH RULES', rules: ['✓ Use sunscreen.', '✗ Don’t swim after 8 p.m.', '✓ Keep the beach clean.'], valid: ['I’m going to put on my sunscreen.', 'We can’t swim here at night.', 'I’m going to put my rubbish in the bin.'] },
          { key: 'camp', title: 'FOREST CAMP', badge: 'CAMPING HOLIDAY', rules: ['✓ Bring your own tent.', '✓ Watch the stars at night.', '✗ Don’t light a fire.'], valid: ['I’m going to pack my tent.', 'I’m going to look at the sky at night.', 'We mustn’t light a fire in the forest.'] },
          { key: 'reef', title: 'CORAL REEF TOUR', badge: 'ADVENTURE HOLIDAY', rules: ['✓ Go scuba diving with a guide.', '✗ Don’t touch the coral reefs.', '✓ See colourful fish.'], valid: ['I’m going to dive with a guide.', 'We mustn’t touch the reefs.', 'I’m going to see a lot of fish with different colours.'] },
          { key: 'desert', title: 'DESERT TOUR', badge: 'ADVENTURE HOLIDAY', rules: ['✓ Ride a camel.', '✓ Bring a lot of water.', '✓ Watch the sky at night.'], valid: ['I’m going to ride a camel for the first time.', 'It is very hot, so I’m going to take three bottles of water.', 'I’m going to watch the stars in the desert.'] },
          { key: 'city', title: 'CITY BUS TOUR', badge: 'SIGHTSEEING HOLIDAY', rules: ['✓ Visit three museums in one day.', '✓ Climb up the old tower.', '✓ Walk on the famous bridge.'], valid: ['I’m going to visit the museums.', 'I’m going to enjoy the view from the top of the tower.', 'I’m going to take a photo on the bridge.'] }
        ]), ['I must finish my maths homework.', 'I’m going to buy a new pencil case for school.', 'My aunt is cooking lentil soup now.'], ansSlot);
      }
    });

    // Boşluk doldurmalı olumsuz kök: üç cümlenin boşluğu şıklardan gelir, dördüncü şık açıkta kalır.
    [
      { th: 2, sub: 'School Subjects Cloze', title: 'OUR LESSONS', pool: POOLS.subjects, w: function (x) { return x.name; }, s: function (x) { return 'I love ---- because I like ' + x.activity + '.'; } },
      { th: 3, sub: 'Personality Cloze', title: 'MY FRIENDS', pool: POOLS.personalities, w: function (x) { return x.adj; }, s: function (x) { return 'My ---- friend ' + x.clue + '.'; } },
      { th: 4, sub: 'Family Members Cloze', title: 'WHO IS WHO IN THE FAMILY?', pool: POOLS.familyMembers.filter(function (x) { return x.rel !== 'mother' && x.rel !== 'father'; }), w: function (x) { return x.rel; }, s: function (x) { return 'Your ---- is ' + x.def + '.'; } },
      { th: 5, sub: 'Places in the City Cloze', title: 'IN OUR CITY', pool: POOLS.cityPlaces, w: function (x) { return x.place; }, s: function (x) { return 'We go to the ---- to ' + x.purpose + '.'; } },
      { th: 6, sub: 'World Dishes Cloze', title: 'WHAT IS IN IT?', pool: POOLS.worldDishes, w: function (x) { return x.dish; }, s: function (x) { return '---- : a ' + x.course + ' with ' + list3(x.ingredients) + '.'; } },
      { th: 7, sub: 'Wild Animals Cloze', title: 'WILD ANIMALS', pool: POOLS.animals, w: function (x) { return x.name.toLowerCase(); }, s: function (x) { return 'The ---- has got ' + x.body + '.'; } },
      { th: 8, sub: 'Holiday Plans Cloze', title: 'OUR HOLIDAY PLANS', pool: POOLS.destinations, w: function (x) { return x.place; }, s: function (x) { return 'We are going to go to ---- to ' + x.activity + '.'; } }
    ].forEach(function (c) {
      B.push({
        id: 't' + c.th + '_negative_cloze', theme: c.th, type: 'negative', difficulty: 2,
        fn: function (H, ansSlot) {
          var four = H.sample(c.pool, 4), extra = four[3], used = four.slice(0, 3);
          var packed = packOptions(H, c.w(extra), used.map(c.w), false, ansSlot);
          return {
            theme: c.th, subTopic: c.sub, type: 'negative', difficulty: 2, isNegativeRoot: true, fixedOrder: false,
            conceptKey: 'cloze:' + c.th + ':' + c.w(extra) + ':' + used.map(c.w).sort().join(','),
            visual: { kind: 'passage', title: c.title, text: used.map(function (u) { return '• ' + c.s(u); }).join('\n') },
            stem: 'Which of the following does NOT complete any of the blanks above?',
            options: packed.options, answer: packed.answer,
            explanationTr: 'Boşluklara sırasıyla “' + used.map(c.w).join('”, “') + '” gelir. “' + c.w(extra) + '” açıkta kalır.'
          };
        }
      });
    });

    // =========================================================================
    // SOCIAL LANGUAGE BLUEPRINT ACROSS ALL 8 THEMES
    // =========================================================================
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (th) {
      var pool = POOLS.socialItems.filter(function (x) { return x.theme === th; });
      B.push({
        id: 't' + th + '_social_situational', theme: th, type: 'social', difficulty: 2,
        fn: function (H, ansSlot) {
          var item = H.pick(pool);
          var packed = packOptions(H, item.expr, H.sample(POOLS.socialNeutral[th], 3), false, ansSlot);
          return {
            theme: th, subTopic: 'Social Language & Everyday Expressions', type: 'social', difficulty: 2,
            isNegativeRoot: false, fixedOrder: false, conceptKey: 'soc:' + th + ':' + item.group,
            visual: { kind: 'situation', badge: 'EVERYDAY ENGLISH', text: item.situation },
            stem: 'Read the situation above. Which sentence is the best thing to say?',
            options: packed.options, answer: packed.answer, explanationTr: item.tip
          };
        }
      });
      // Ters yön: ifade verilir, kullanıldığı durum sorulur.
      B.push({
        id: 't' + th + '_social_when', theme: th, type: 'social', difficulty: 2,
        fn: function (H, ansSlot) {
          var item = H.pick(pool);
          var dist = H.sample(pool.filter(function (x) { return x.group !== item.group; }), 3).map(function (x) { return x.when; });
          var packed = packOptions(H, item.when, dist, false, ansSlot);
          return {
            theme: th, subTopic: 'Social Language & Everyday Expressions', type: 'social', difficulty: 2,
            isNegativeRoot: false, fixedOrder: false, conceptKey: 'socw:' + th + ':' + item.group,
            visual: { kind: 'situation', badge: 'EVERYDAY ENGLISH', text: '“' + item.expr + '”' },
            stem: 'When do we say the sentence above?',
            options: packed.options, answer: packed.answer, explanationTr: item.tip
          };
        }
      });
    });

    // =========================================================================
    // SÖYLEŞİ, UYMAYAN CEVAP VE ORTAK İLGİ (8 tema, tamamı özgün metin)
    // =========================================================================
    // f: [soru, cevap(c), yalnız söyleşide]. Bir temadaki cevap yalnız kendi sorusuna uyar.
    var CLOCK = ['six o’clock', 'half past six', 'seven o’clock', 'half past seven', 'eight o’clock', 'half past eight'];
    // “P.E.” cümle sonunda çift nokta doğurur.
    var LESSONS = POOLS.subjects.map(function (x) { return x.name; }).filter(function (n) { return n !== 'P.E.'; });
    var TALKS = {
      1: { host: 'Reporter', f: [
        ['Where are you from?', function (c) { return 'I’m from ' + c.home.country + '.'; }],
        ['Which languages can you speak?', function (c) { return 'I can speak ' + c.home.langs.join(' and ') + '.'; }],
        ['Which school club are you in?', function (c) { return 'I’m in the ' + c.H.pick(POOLS.schoolClubs).club + '.'; }],
        ['How old are you?', function (c) { return 'I’m ' + c.H.pick(['nine', 'ten', 'eleven', 'twelve']) + ' years old.'; }],
        ['What is your favourite place at school?', function (c) { return 'I love the ' + c.H.pick(['science lab', 'library', 'gym', 'canteen', 'sports field']) + '.'; }]
      ] },
      2: { host: 'Reporter', f: [
        ['What is your favourite lesson?', function (c) { return 'My favourite is ' + c.H.pick(LESSONS) + '.'; }],
        ['What time does your first lesson start?', function (c) { return 'It starts at ' + c.H.pick(['eight o’clock', 'half past eight', 'nine o’clock', 'quarter past nine']) + '.'; }],
        ['What is there in your pencil case?', function (c) { var x = c.H.sample(['a ruler', 'an eraser', 'a pencil sharpener', 'a crayon', 'a board marker'], 2); return 'There is ' + x[0] + ' and ' + x[1] + '.'; }],
        ['Which day is your English exam?', function (c) { return 'It’s on ' + c.H.pick(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']) + '.'; }],
        ['How many students are there in your class?', function (c) { return 'There are ' + c.H.pick(['eighteen', 'twenty', 'twenty-four', 'twenty-six', 'thirty']) + ' students.'; }]
      ] },
      3: { host: 'Reporter', f: [
        ['What time do you get up?', function (c) { return 'I get up at ' + c.H.pick(CLOCK) + '.'; }],
        ['What does your best friend look like?', function (c) { return c.pal.subj + ' is ' + c.H.pick(['tall', 'short']) + ' and ' + c.pal.subjLow + ' has got ' + c.H.pick(POOLS.hairs) + '.'; }],
        ['What is your best friend like?', function (c) { return c.pal.subj + ' is very ' + c.H.pick(['honest', 'brave', 'kind', 'funny', 'helpful', 'patient']) + '.'; }],
        ['How often do you play basketball?', function (c) { return 'I play it ' + c.H.pick(['every day', 'once a week', 'twice a week', 'three times a month']) + '.'; }],
        ['What do you wear in winter?', function (c) { var x = c.H.sample(['a thick coat', 'gloves', 'boots', 'a woollen scarf', 'a warm jumper'], 2); return 'I wear ' + x[0] + ' and ' + x[1] + '.'; }]
      ] },
      4: { host: 'Reporter', f: [
        ['What is your mother doing now?', function (c) { return 'She is ' + c.H.pick(POOLS.familyActions).now + '.'; }],
        ['What does your father do at the weekend?', function (c) { return 'He usually ' + c.H.pick(['washes the car', 'goes fishing', 'cooks for the family', 'plays chess with me', 'works in the garden']) + '.'; }],
        ['How many cousins have you got?', function (c) { return 'I’ve got ' + c.H.pick(['two', 'three', 'five', 'six', 'eight']) + ' cousins.'; }],
        ['How old is your grandmother?', function (c) { return 'She is ' + c.H.pick(['sixty', 'sixty-five', 'seventy', 'seventy-two', 'eighty']) + ' years old.'; }],
        ['What time do you have dinner?', function (c) { return 'We have it at ' + c.H.pick(CLOCK) + '.'; }],
        ['Whose guitar is this?', function (c) { return 'It’s my ' + c.H.pick(['brother', 'sister', 'uncle', 'aunt', 'cousin']) + '’s guitar.'; }]
      ] },
      5: { host: 'Visitor', f: [
        ['What kind of house do you live in?', function (c) { return 'I live in ' + c.H.pick(['a caravan', 'a tiny house', 'a farmhouse', 'a modern flat', 'a two-storey house']) + '.'; }],
        ['What is there in your bedroom?', function (c) { var x = c.H.sample(['a bed', 'a wardrobe', 'a desk', 'a bookshelf', 'a reading lamp'], 2); return 'There is ' + x[0] + ' and ' + x[1] + '.'; }],
        ['How can I get to the bus station?', function (c) { return c.H.pick(['Go straight ahead and turn left.', 'Turn right at the bakery.', 'Go past the park and turn right.', 'Walk along this street and turn left.']); }],
        ['Which place do you like in your city?', function (c) { return 'I like the ' + c.H.pick(['library', 'cinema', 'museum', 'art gallery', 'amusement park']) + '.'; }],
        ['How much is a bus ticket here?', function (c) { return 'It’s ' + c.H.pick(['15', '20', '25', '30']) + ' TL.'; }]
      ] },
      6: { host: 'Chef', f: [
        ['What do you have for breakfast?', function (c) { return 'I have ' + list3(c.H.sample(['cheese', 'olives', 'eggs', 'honey', 'tomatoes', 'bread'], 3)) + '.'; }],
        ['What is your favourite dessert?', function (c) { return 'My favourite is ' + c.H.pick(['cheesecake', 'ice cream', 'rice pudding', 'chocolate cake']) + '.'; }],
        ['How do you cook potatoes?', function (c) { return c.H.pick(['I boil them in water.', 'I fry them in hot oil.', 'I bake them in the oven.', 'I grill them with some butter.']); }],
        ['Which country’s food do you like?', function (c) { return 'I like ' + c.H.pick(['Italian', 'Turkish', 'Spanish', 'Japanese', 'French']) + ' food.'; }],
        ['How much water do you drink every day?', function (c) { return 'I drink ' + c.H.pick(['one litre', 'two litres', 'five glasses', 'six glasses', 'eight glasses']) + '.'; }]
      ] },
      7: { host: 'Reporter', f: [
        ['What is your favourite animal?', function (c) { return 'It’s the ' + c.animal.name.toLowerCase() + '.'; }],
        ['Where does your favourite animal live?', function (c) { return 'It lives ' + c.animal.lives + '.'; }],
        ['What does your favourite animal eat?', function (c) { return 'It eats ' + c.animal.diet + '.'; }],
        ['What has your favourite animal got?', function (c) { return 'It has got ' + c.animal.body + '.'; }],
        ['What can your favourite animal do?', function (c) { return 'It can ' + c.animal.can + '.'; }]
      ] },
      8: { host: 'Reporter', f: [
        ['Where are you going to go?', function (c) { return 'I’m going to go to ' + c.trip.place + '.'; }],
        ['What are you going to do there?', function (c) { return 'I’m going to ' + c.trip.activity + '.'; }, true],
        ['What are you going to pack?', function (c) { return 'I’m going to pack ' + c.trip.need + '.'; }],
        ['How are you going to travel?', function (c) { return 'We’re going to travel by ' + c.H.pick(['plane', 'train', 'bus', 'car']) + '.'; }],
        ['Who are you going to go with?', function (c) { return 'I’m going to go with my ' + c.H.pick(['parents', 'cousins', 'uncle', 'grandparents', 'friends']) + '.'; }],
        ['When are you going to go?', function (c) { return 'We’re going to go in ' + c.H.pick(['May', 'June', 'July', 'August']) + '.'; }]
      ] }
    };
    function talkContext(H) {
      return { H: H, home: H.pick(POOLS.countries), pal: H.pron(H.pick(POOLS.students)), animal: H.pick(POOLS.animals), trip: H.pick(POOLS.destinations) };
    }
    var COMMON = {
      1: { say: 'I enjoy', ask: 'join the same school club', items: POOLS.schoolClubs.map(function (x) { return x.verbIng.replace(/drawing and |coding and | and recycling/, ''); }) },
      2: { say: 'My favourite lessons are', ask: 'study for the same lesson together', items: LESSONS },
      3: { say: 'In my free time I like', ask: 'do the same activity together', items: ['reading comics', 'riding a bike', 'baking biscuits', 'playing tennis', 'drawing cartoons', 'flying a kite', 'singing songs', 'skating'] },
      4: { say: 'At the weekend my family loves', ask: 'plan the same family activity', items: ['having a picnic', 'playing board games', 'going fishing', 'watching films', 'working in the garden', 'visiting relatives', 'cooking together', 'going camping'] },
      5: { say: 'Today I want to go to', ask: 'go to the same place together', items: POOLS.cityPlaces.map(function (x) { return 'the ' + x.place; }) },
      6: { say: 'I want to eat', ask: 'share the same food', items: ['lentil soup', 'grilled fish', 'risotto', 'meatballs', 'tuna salad', 'cheesecake', 'churros', 'pancakes'] },
      7: { say: 'I want to learn about', ask: 'prepare a poster about the same animal', items: POOLS.animals.map(function (x) { return x.plural.toLowerCase(); }) },
      8: { say: 'On holiday I’m going to', ask: 'do the same holiday activity', items: ['go skiing', 'swim in the sea', 'visit old castles', 'sleep in a tent', 'take a boat trip', 'go scuba diving', 'climb a mountain', 'try local food'] }
    };
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (th) {
      var T = TALKS[th], C = COMMON[th];
      B.push({
        id: 't' + th + '_interview_not_asked', theme: th, type: 'dialogue', difficulty: 3,
        fn: function (H, ansSlot) {
          var c = talkContext(H), f = H.sample(T.f, 4), kid = th === 1 ? personFrom(H, c.home) : H.pick(POOLS.students), turns = [];
          var asked = T.f.filter(function (x) { return f.indexOf(x) >= 0 && x !== f[3]; }); // doğal sıra korunur
          var said = asked.map(function (x) { return x[1](c); });
          said.forEach(function (a) { turns.push({ speaker: T.host, side: 'left', text: '----' }, { speaker: kid.name, side: 'right', text: a }); });
          var packed = packOptions(H, f[3][0], asked.map(function (x) { return x[0]; }), false, ansSlot);
          return {
            theme: th, subTopic: 'Interview Questions', type: 'dialogue', difficulty: 3, isNegativeRoot: true, fixedOrder: false,
            conceptKey: 'talk:' + th + ':' + f[3][0] + said.join(''),
            visual: { kind: 'bubbles', turns: turns },
            stem: 'Read ' + kid.name + '’s answers. Which question does the ' + T.host.toLowerCase() + ' NOT ask?',
            options: packed.options, answer: packed.answer,
            explanationTr: 'Verilen cevapların sorusu sırasıyla: “' + asked.map(function (x) { return x[0]; }).join('”, “') + '” Konuşmada “' + f[3][0] + '” sorusunun cevabı yok.'
          };
        }
      });
      B.push({
        id: 't' + th + '_speakers_wrong_reply', theme: th, type: 'speakers', difficulty: 2,
        fn: function (H, ansSlot) {
          var two = H.sample(T.f.filter(function (x) { return !x[2]; }), 2), good = [], i, a;
          for (i = 0; i < 40 && good.length < 3; i++) { a = two[0][1](talkContext(H)); if (good.indexOf(a) < 0) good.push(a); }
          var odd = two[1][1](talkContext(H)), kids = H.sample(POOLS.students, 4).map(function (k) { return k.name; });
          var packed = packOptions(H, kids[3], good.length < 3 ? [] : kids.slice(0, 3), false, ansSlot);
          return {
            theme: th, subTopic: 'Questions & Suitable Answers', type: 'speakers', difficulty: 2, isNegativeRoot: true, fixedOrder: false,
            conceptKey: 'reply:' + th + ':' + two[0][0] + odd,
            visual: { kind: 'speakers4', items: H.shuffle(kids.map(function (k, n) { return { name: k, text: n < 3 ? good[n] : odd }; })) },
            stem: 'The teacher asks: “' + two[0][0] + '” Who does NOT answer this question?',
            options: packed.options, answer: packed.answer,
            explanationTr: kids[3] + ' “' + two[1][0] + '” sorusuna uygun bir cevap veriyor. Diğer üç öğrenci sorulan soruyu cevaplıyor.'
          };
        }
      });
      B.push({
        id: 't' + th + '_speakers_common', theme: th, type: 'speakers', difficulty: 2,
        fn: function (H, ansSlot) {
          var it = H.sample(C.items, 7), kids = H.sample(POOLS.students, 4).map(function (k) { return k.name; });
          var likes = [[it[0], it[1]], [it[0], it[2]], [it[3], it[4]], [it[5], it[6]]].map(H.shuffle);
          var show = H.shuffle([0, 1, 2, 3]);
          function pair(a, b) { return show.indexOf(a) < show.indexOf(b) ? kids[a] + ' and ' + kids[b] : kids[b] + ' and ' + kids[a]; }
          var packed = packOptions(H, pair(0, 1), H.shuffle([pair(0, 2), pair(0, 3), pair(1, 2), pair(1, 3), pair(2, 3)]), false, ansSlot);
          return {
            theme: th, subTopic: 'Common Interests', type: 'speakers', difficulty: 2, isNegativeRoot: false, fixedOrder: false,
            conceptKey: 'common:' + th + ':' + it[0],
            visual: { kind: 'speakers4', items: show.map(function (k) { return { name: kids[k], text: C.say + ' ' + likes[k].join(' and ') + '.' }; }) },
            stem: 'Which two students can ' + C.ask + '?',
            options: packed.options, answer: packed.answer,
            explanationTr: 'Ortak olan tek şey “' + it[0] + '”. Bunu söyleyen iki öğrenci: ' + kids[0] + ' ve ' + kids[1] + '.'
          };
        }
      });
    });

    return B;
  }

  var ALL_BLUEPRINTS = getBlueprints();

  function fingerprintQuestion(q) {
    var visText = JSON.stringify(q.visual || {});
    var optsSorted = (q.options || []).slice().sort().join('|');
    return q.theme + '::' + q.type + '::' + q.stem + '::' + visText + '::' + optsSorted;
  }

  function validateQuestion(q) {
    if (!q || !q.stem || !Array.isArray(q.options) || q.options.length !== 4) return false;
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) return false;
    var seen = {};
    for (var i = 0; i < 4; i++) {
      var t = String(q.options[i] || '').trim();
      if (!t || t === 'undefined' || t.indexOf('undefined') >= 0 || t.indexOf('null') >= 0) return false;
      var low = t.toLowerCase();
      if (seen[low]) return false;
      seen[low] = 1;
    }
    if (q.stem.indexOf('undefined') >= 0 || q.stem.indexOf('null') >= 0) return false;
    if (!q.visual || !q.visual.kind) return false;
    var visJson = JSON.stringify(q.visual);
    if (visJson.indexOf('"undefined"') >= 0) return false;
    if (!q.explanationTr) return false;
    return true;
  }

  function createGenerator(seed) {
    var rng = mulberry32(typeof seed === 'number' ? seed : (Date.now() & 0xffffffff));
    var H = makeHelpers(rng);
    var seenFingerprints = {};
    var conceptCounts = {};
    var seq = 1;

    function registerExisting(questions) {
      (questions || []).forEach(function (q) {
        seenFingerprints[fingerprintQuestion(q)] = 1;
        if (q.conceptKey) {
          conceptCounts[q.conceptKey] = (conceptCounts[q.conceptKey] || 0) + 1;
        }
      });
    }

    function generateBatch(opts) {
      opts = opts || {};
      var themes = Array.isArray(opts.themes) && opts.themes.length
        ? opts.themes.map(Number)
        : (opts.theme ? [Number(opts.theme)] : [1, 2, 3, 4, 5, 6, 7, 8]);
      var types = Array.isArray(opts.types) && opts.types.length ? opts.types : null;
      var difficulty = opts.difficulty ? Number(opts.difficulty) : null;
      var negativeMode = opts.negativeMode || 'balanced';
      var count = Math.max(1, Number(opts.count) || 10);
      var idPrefix = opts.idPrefix || 'gen5';
      var maxPerConcept = opts.maxPerConcept || 2;

      var candidates = ALL_BLUEPRINTS.filter(function (bp) {
        if (themes.indexOf(bp.theme) < 0) return false;
        if (types && types.indexOf(bp.type) < 0) return false;
        return true;
      });
      if (!candidates.length) return [];

      candidates = H.shuffle(candidates); // az soru istenince de tema ve tipler karışsın
      var out = [];
      var maxAttempts = count * 120;
      var attempts = 0;
      var slots = []; // her 4 soruda A, B, C, D birer kez, karışık sırayla

      while (out.length < count && attempts < maxAttempts) {
        attempts++;
        var bp = attempts <= candidates.length * 4
          ? candidates[attempts % candidates.length]
          : H.pick(candidates);
        if (!slots.length) slots = H.shuffle([0, 1, 2, 3]);
        var q = bp.fn(H, slots[0]);
        if (!validateQuestion(q)) continue;
        if (difficulty && q.difficulty !== difficulty) continue;
        if (negativeMode === 'only_negative' && !q.isNegativeRoot) continue;
        if (negativeMode === 'only_positive' && q.isNegativeRoot) continue;

        var cKey = q.conceptKey || (bp.id + ':' + q.options[q.answer]);
        var capLimit = attempts < maxAttempts * 0.55 ? 1 : (attempts < maxAttempts * 0.85 ? maxPerConcept : maxPerConcept + 2);
        if ((conceptCounts[cKey] || 0) >= capLimit) continue;

        var fp = fingerprintQuestion(q);
        if (seenFingerprints[fp]) continue;
        seenFingerprints[fp] = 1;
        conceptCounts[cKey] = (conceptCounts[cKey] || 0) + 1;

        q.id = idPrefix + '-u' + q.theme + '-' + String(seq++).padStart(4, '0');
        q.themeTitleEn = THEME_TITLES[q.theme].en;
        q.themeTitleTr = THEME_TITLES[q.theme].tr;
        q.typeLabelTr = TYPE_LABELS[q.type] || q.type;
        q.blueprintId = bp.id;
        out.push(q);
        slots.shift();
      }
      return out;
    }

    return {
      generateBatch: generateBatch,
      registerExisting: registerExisting,
      fingerprintQuestion: fingerprintQuestion,
      validateQuestion: validateQuestion
    };
  }

  return {
    THEME_TITLES: THEME_TITLES,
    TYPE_LABELS: TYPE_LABELS,
    BLUEPRINT_COUNT: ALL_BLUEPRINTS.length,
    CURR_CATS: CURR_CATS,
    CAT_CLASH: CAT_CLASH,
    createGenerator: createGenerator,
    hashStr: hashStr
  };
});
