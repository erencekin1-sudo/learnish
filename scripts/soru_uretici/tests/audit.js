/* Bağımsız denetçi: soruyu motorun iddiasına bakmadan görseldeki veriden yeniden çözer.
 * auditQuestion(q) -> hata metinleri dizisi (boşsa soru temiz). */
'use strict';
const G = require('../js/generator-engine.js');
const KINDS = ['bubbles', 'table', 'card', 'poster', 'passage', 'numbered_lines', 'speakers4', 'clock_svg', 'map_svg', 'situation'];
const lc = s => s.toLowerCase();
const HOURS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const MIN = { 5: 'five', 10: 'ten', 15: 'quarter', 20: 'twenty', 25: 'twenty-five' };

function clockText(h, m) {
  if (m === 0) return HOURS[h % 12] + ' o’clock';
  if (m === 30) return 'half past ' + HOURS[h % 12];
  return m < 30 ? `${MIN[m]} past ${HOURS[h % 12]}` : `${MIN[60 - m]} to ${HOURS[(h + 1) % 12]}`;
}

// Her çözücü, her şık için "bu şık sorunun istediği şık mı?" sorusunu yanıtlar.
function matrix(q) {
  const [, ...cols] = q.visual.headers, rows = q.visual.rows;
  const clean = s => lc(s).replace(/^(the|a|an) /, '');
  const truth = opt => {
    const o = lc(opt).replace(/\.$/, '');
    const hit = cols.map((c, i) => o.includes(clean(c)) ? i : -1).filter(i => i >= 0);
    if (!hit.length) throw new Error('sütun bulunamadı: ' + opt);
    const count = rows.filter(r => r[hit[0] + 1] === '✔').length;
    if (o.startsWith('three of them')) return count === 3;
    if (o.startsWith('none of them')) return count === 0;
    if (o.startsWith('only one of them')) return count === 1;
    if (o.startsWith('all of them')) return count === 4;
    const row = rows.find(r => o.startsWith(lc(r[0]) + ' '));
    const neg = /doesn’t|dislikes/.test(o);
    return hit.every(i => (row[i + 1] === '✔') !== neg);
  };
  return opt => truth(opt) !== q.isNegativeRoot;
}
function animals(q) {
  const P = require('../js/domain-pools.js');
  return opt => {
    const row = q.visual.rows.find(r => lc(opt).startsWith('the ' + lc(r[0]) + ' '));
    let ok;
    if (/ is an? /.test(opt)) ok = opt.endsWith(' ' + row[1] + '.');
    else if (/ lives /.test(opt)) ok = opt.includes(' lives ' + P.animals.find(a => a.name === row[0]).lives + '.');
    else ok = opt.endsWith('eats ' + row[3] + '.');
    return ok !== q.isNegativeRoot;
  };
}
function survey(q) {
  const n = Object.fromEntries(q.visual.rows.map(r => [r[0], +r[1]]));
  return opt => {
    const o = lc(opt), t = Object.keys(n).filter(k => o.includes(k)).sort((a, b) => o.indexOf(a) - o.indexOf(b));
    let ok;
    if (/most popular/.test(o)) ok = n[t[0]] === Math.max(...Object.values(n));
    else if (/more popular/.test(o)) ok = n[t[0]] > n[t[1]];
    else if (/less popular/.test(o)) ok = n[t[0]] < n[t[1]];
    else if (/^nobody/.test(o)) ok = n[t[0]] === 0;
    else ok = n[t[0]] === parseInt(o, 10);
    return ok !== q.isNegativeRoot;
  };
}
function map(q) {
  const T = q.visual.topRow, B = q.visual.bottomRow, s = q.stem;
  const strip = o => o.replace(/^(At the|The) /, '');
  const opp = p => T.includes(p) ? B[T.indexOf(p)] : T[B.indexOf(p)];
  let want;
  let m;
  if ((m = /BETWEEN the (.+) and the (.+)\?/.exec(s))) want = T[(T.indexOf(m[1]) + T.indexOf(m[2])) / 2];
  else if ((m = /The (.+) is NEXT TO/.exec(s))) want = opp(m[1]);
  else {
    m = /opposite the (.+?)\. Where/.exec(s); want = opp(m[1]);
    // Rose Street alttan, soldaki iki bina arasından gelir: sağa dönünce sol = üst sıra, sola dönünce sol = alt sıra.
    if (/turn RIGHT/.test(s) ? !T.includes(want) : !B.includes(want)) throw new Error('yön tutarsız');
  }
  return o => strip(o) === want;
}
function menu(q) {
  const price = {};
  q.visual.rows.forEach(r => r[1].split('  |  ').forEach(x => { const m = /(.+) \(\$(\d+)\)/.exec(x); price[m[1]] = +m[2]; }));
  const budget = +/has got \$(\d+)/.exec(q.stem)[1];
  const no = [];
  if (/fish/.test(q.stem)) no.push('Fish', 'Tuna');
  if (/meatballs/.test(q.stem)) no.push('Meatballs');
  if (/fizzy/.test(q.stem)) no.push('Fizzy');
  if (/with sugar/.test(q.stem)) no.push('Cheesecake', 'Churros');
  return o => !no.some(w => o.includes(w)) && o.split(' + ').reduce((s, x) => s + price[x], 0) <= budget;
}
function noInfo(q) {
  // Soru -> karttaki hangi satır yanıtlar
  const need = [
    [/^(How old|age$)/, 'Age'], [/^(Where is \S+ from|country$)/, 'Country'], [/^(Which school club|school club$)/, 'School Club'], [/^(Which languages|languages$)/, 'Languages'],
    [/^Who (teaches|is the)/, 'Teacher'], [/^(What time)/, 'Time'], [/(need|objects|materials)/, 'Materials'], [/^Where is the lesson/, 'Classroom'],
    [/^Where is the event/, 'Place'], [/^What (activities|are they|is the event)/, 'Activities'], [/^(Which day|When)/, 'Day|Date']
  ];
  const have = q.visual.rows.map(r => r[0]);
  return o => { const n = need.find(x => x[0].test(o)); if (!n) throw new Error('eşlenmeyen soru: ' + o); return !n[1].split('|').some(f => have.includes(f)); };
}
function cats(q) {
  const all = G.CURR_CATS[q.theme], inCat = (w, t) => all.find(c => c.enTitle === t).items.some(i => lc(i.en) === lc(w));
  if (/_wordbox_odd$/.test(q.blueprintId)) {
    const t = /title “(.+?)”/.exec(q.stem)[1];
    return o => !inCat(o, t);
  }
  if (/_game_points_card$/.test(q.blueprintId)) {
    const t = /about “(.+?)”/.exec(q.stem)[1], p = +/gets (\d+) points/.exec(q.stem)[1];
    const n = q.visual.rows.filter(r => inCat(r[1], t)).length;
    return o => o === n * p + ' points';
  }
  const [a, b] = q.visual.headers;
  return o => {
    const [x, y] = o.split(' — ');
    const rows = q.visual.rows.map(r => [r[0] === x ? y : r[0], r[1] === y ? x : r[1]]);
    return rows.every(r => inCat(r[0], a) && !inCat(r[0], b) && inCat(r[1], b) && !inCat(r[1], a));
  };
}

// Soru -> ona uyan cevabın biçimi. Motorun eşleştirmesinden bağımsız yazıldı.
const REPLY = [
  ['Where are you from', /^I’m from /], ['Which languages', /^I can speak /], ['Which school club', / Club\.$/], ['How old are you', /^I’m \w+ years old/],
  ['What is your favourite place at', /^I love the /], ['What is your favourite lesson', /^My favourite is /], ['What time does your first', /^It starts at /],
  ['What is there in your pencil', /^There is .*(ruler|eraser|sharpener|crayon|marker)/], ['Which day is', /^It’s on \w+day/], ['How many students', /^There are .* students/],
  ['What time do you get up', /^I get up at /], ['look like', /^(He|She) is (tall|short) and/], ['What is your best friend like', /^(He|She) is very /],
  ['How often', /(every day|a week|a month)\.$/], ['wear in winter', /^I wear /], ['What is your mother doing', /^She is \w+ing /], ['What does your father do', /^He usually /],
  ['How many cousins', / cousins\.$/], ['How old is your grandmother', /^She is [\w-]+ years old/], ['have dinner', /^We have it at /], ['Whose guitar', /’s guitar\.$/],
  ['What kind of house', /^I live in /], ['What is there in your bedroom', /^There is .*(bed|wardrobe|desk|bookshelf|lamp)/], ['How can I get', /[Tt]urn (left|right)/],
  ['Which place do you like', /^I like the /], ['How much is a bus', / TL\.$/], ['for breakfast', /^I have /], ['favourite dessert', /^My favourite is /],
  ['How do you cook', /^I (boil|fry|bake|grill) them/], ['Which country’s food', / food\.$/], ['How much water', /^I drink /], ['What is your favourite animal', /^It’s the /],
  ['favourite animal live', /^It lives /], ['favourite animal eat', /^It eats /], ['favourite animal got', /^It has got /], ['favourite animal do', /^It can /],
  ['Where are you going to go', /^I’m going to go to /], ['going to do there', /^I’m going to (?!pack|go to|go with)/], ['going to pack', /^I’m going to pack /],
  ['going to travel', / travel by /], ['going to go with', / go with my /], ['When are you going', / go in (May|June|July|August)/]
];
function fits(question, reply) {
  const r = REPLY.filter(x => question.includes(x[0]));
  if (r.length !== 1) throw new Error('soru eşlenmedi: ' + question);
  return r[0][1].test(reply);
}
function interview(q) {
  const said = q.visual.turns.filter(t => t.text !== '----').map(t => t.text);
  said.forEach(a => { if (q.options.filter(o => fits(o, a)).length !== 1) throw new Error('cevap tek soruya uymuyor: ' + a); });
  return o => !said.some(a => fits(o, a));
}
function wrongReply(q) {
  const asked = /“(.+?)”/.exec(q.stem)[1];
  return o => !fits(asked, q.visual.items.find(x => x.name === o).text);
}
function common(q) {
  const says = Object.fromEntries(q.visual.items.map(x => [x.name, x.text.replace(/\.$/, '').split(' and ')]));
  const lead = q.visual.items.map(x => x.text).reduce((a, b) => { let i = 0; while (a[i] === b[i]) i++; return a.slice(0, i); });
  const set = n => says[n].map((x, i) => i ? x : x.slice(lead.lastIndexOf(' ') + 1)).map(x => x.trim().replace(/^the /, ''));
  return o => { const [a, b] = o.split(' and ').map(set); return a.some(x => b.includes(x)); };
}

function solverFor(q) {
  const id = q.blueprintId;
  if (/_interview_not_asked$/.test(id)) return interview(q);
  if (/_speakers_wrong_reply$/.test(id)) return wrongReply(q);
  if (/_speakers_common$/.test(id)) return common(q);
  if (/^curr_.*(swap_table|wordbox_odd|points_card)$/.test(id)) return cats(q);
  if (id === 't7_table_animals_dyn') return animals(q);
  if (id === 't8_table_holiday_survey_dyn') return survey(q);
  if (q.visual.kind === 'table' && q.visual.rows[0].includes('✔') || q.visual.kind === 'table' && q.visual.rows[0].includes('✘')) return matrix(q);
  if (q.visual.kind === 'clock_svg') { const t = clockText(q.visual.h, q.visual.m); return o => o.replace(/^(It is|At) /, '').replace(/\.$/, '') === t; }
  if (q.visual.kind === 'map_svg') return map(q);
  if (id === 't6_card_menu_dynamic') return menu(q);
  if (['t1_card_student_id', 't2_card_lesson_reminder', 't4_card_family_event'].includes(id)) return noInfo(q);
  return null;
}

function auditQuestion(q) {
  const e = [], text = [q.stem, JSON.stringify(q.visual), ...q.options].join(' ¦ ');
  if (q.options.length !== 4 || new Set(q.options.map(lc)).size !== 4) e.push('4 farklı şık yok');
  if (!(q.answer >= 0 && q.answer < 4)) e.push('cevap dizini hatalı');
  if (!KINDS.includes(q.visual.kind)) e.push('bilinmeyen görsel: ' + q.visual.kind);
  if (/undefined|\bnull\b|NaN|\[object/.test(text.replace(/"title":null,?/, '') + q.explanationTr)) e.push('boş değer sızmış');
  const art = /\ba (?=[aeiou])(?!u(?:niform|sual|nit)|one|eu)\w+/i.exec(text.replace(/\bA — /g, '')) || /\ban (?=[^aeiou“\s])(?!hour)\w+/i.exec(text);
  if (art) e.push('a/an hatası: ' + art[0]);
  if (/\?\s*\?|\.\.(?!\.)|,,|’s’s/.test(text.replace(/\.\.\./g, ''))) e.push('noktalama hatası');
  if (q.type === 'ordering') {
    const L = Object.fromEntries(q.visual.lines.map(l => [l.badge, l.text]));
    const seqs = q.options.map(o => o.split(' – '));
    if (seqs.some(s => new Set(s).size !== 4 || s.some(b => !L[b]))) e.push('sıralama şıkkı bozuk');
    const s = seqs[q.answer].map(b => L[b]);
    if (s.findIndex(t => /^First,/.test(t)) > 1 || s.findIndex(t => /^Finally,/.test(t)) % 3 !== 0 && s.some(t => /^Finally,/.test(t))) e.push('sıralama mantıksız');
  }
  try {
    const solve = solverFor(q);
    if (solve) {
      const right = q.options.map((o, i) => solve(o) ? i : -1).filter(i => i >= 0);
      if (right.length !== 1) e.push(right.length + ' doğru şık var: ' + right.map(i => q.options[i]).join(' | '));
      else if (right[0] !== q.answer) e.push('cevap anahtarı yanlış');
    }
  } catch (err) { e.push('çözülemedi: ' + err.message); }
  return e;
}
module.exports = { auditQuestion, solverFor };
