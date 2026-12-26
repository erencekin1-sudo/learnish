/* İlkokul bankalarının ortak üreteci: kısa satırları resimli, Türkçe, 3 şıklı sorulara çevirir (grade2.js, grade3.js kullanır).
 *
 * Sözlük (LEX): kelime|Türkçesi|resim|küme      resim: emoji, #renk ya da @çizim (sorubankasi.js ART)
 * Soru satırları; ilk şık doğrudur, 3 şık olur:
 *   r|doğru|yanlış|yanlış                       resmi gör, İngilizcesini seç
 *   b|doğru|yanlış|yanlış                       İngilizcesini oku, resmi seç
 *   a|doğru|yanlış|yanlış                       İngilizce -> Türkçe        e: Türkçe -> İngilizce
 *   g|resim|soru|doğru|yanlış|yanlış|açıklama   resme bakıp bulma
 *   d|resim|soru|doğru|yanlış|yanlış|açıklama   günlük durum
 *   f|soru|doğru|yanlış|yanlış|açıklama         farklı olan
 *   c|resim|doğru|yanlış|yanlış|açıklama        resme uygun cümle
 * Resim alanı: ":kelime" ya da "emoji~Türkçesi"; "=" ile altına yazı eklenir, " + " ile çoğalır.
 * Şık: ":kelime" yalnız resim, "+kelime" resim ve İngilizcesi, başka her şey düz yazı.
 * Resim tek doğru şık bırakmalıdır (tea/coffee, canteen/lunch hall aynı soruda olmaz); soru eklerken bunu koru. */
'use strict';
const G = require('./js/generator-engine.js');

let lex = {};
// Sonraki sözlük öncekinin üzerine yazabilir; aynı sözlükte bir kelime iki kez olamaz.
function loadLex(texts) {
  lex = {};
  for (const text of texts) {
    const seen = new Set();
    for (const line of text.trim().split('\n')) {
      const [key, tr, art, set] = line.split('|');
      if (seen.has(key)) throw new Error('sözlükte iki kez: ' + key);
      seen.add(key);
      lex[key] = { en: key.replace(/ \(.*/, ''), tr, art, set };
    }
  }
}
const word = k => { if (!lex[k]) throw new Error('sözlükte yok: ' + k); return lex[k]; };
const drawn = k => { const w = word(k); if (!w.art) throw new Error('resmi yok: ' + k); return w; };
const cap = (s, lang) => s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);

const picture = spec => !spec ? null : {
  kind: 'picture', items: spec.split(' + ').map(part => {
    const [head, label] = part.split('=');
    const [art, alt] = head[0] === ':' ? [drawn(head.slice(1)).art, drawn(head.slice(1)).tr] : head.split('~');
    if (!alt) throw new Error('resmin Türkçesi yok: ' + part);
    return label ? { art, alt, label } : { art, alt };
  })
};
const option = s => s[0] === ':' ? { text: drawn(s.slice(1)).tr, art: drawn(s.slice(1)).art }
  : s[0] === '+' ? { text: drawn(s.slice(1)).en, art: drawn(s.slice(1)).art, named: true } : { text: s };

const ASK = {
  topluluk: 'Bu resmin İngilizcesi hangisi?', kişi: 'Bu kişinin İngilizcesi hangisi?', aile: 'Bu aile üyesinin İngilizcesi hangisi?', yer: 'Bu yerin İngilizcesi hangisi?', eşya: 'Bu eşyanın İngilizcesi hangisi?',
  renk: 'Bu rengin İngilizcesi hangisi?', vücut: 'Vücudun bu parçasının İngilizcesi hangisi?', giysi: 'Bu giysinin İngilizcesi hangisi?', hayvan: 'Bu hayvanın İngilizcesi hangisi?',
  görünüş: 'Okla gösterilen kişi nasıl?', parça: 'Resimde gösterilen parçanın İngilizcesi hangisi?', yiyecek: 'Bu yiyeceğin İngilizcesi hangisi?', içecek: 'Bu içeceğin İngilizcesi hangisi?',
  ders: 'Bu dersin İngilizcesi hangisi?', mevsim: 'Bu mevsimin İngilizcesi hangisi?', hava: 'Resimde hava nasıl?', duygu: 'Resimdeki kişi nasıl?', iş: 'Resimdeki işin İngilizcesi hangisi?', bitki: 'Bu bitkinin İngilizcesi hangisi?'
};
const TYPES = { picture: 'Resimden kelime', find: 'Kelimeden resme', meaning: 'Anlamını bul', daily: 'Günlük durumlar', odd: 'Farklı olan', sentence: 'Resme uygun cümle' };
const TAG = { r: 'picture', b: 'find', g: 'find', a: 'meaning', e: 'meaning', d: 'daily', f: 'odd', c: 'sentence' };

function read(line) {
  const [tag, ...f] = line.split('|');
  if (!TAG[tag]) throw new Error('bilinmeyen satır: ' + line);
  if ('rbae'.includes(tag)) {
    if (f.length !== 3) throw new Error('3 şık yok: ' + line);
    const w = word(f[0]), explain = `“${cap(w.en, 'en')}”, “${w.tr}” demektir.`;
    if (tag === 'r') { if (!ASK[w.set]) throw new Error('soru kalıbı yok: ' + line); return { visual: picture(':' + f[0]), stem: ASK[w.set], options: f.map(k => ({ text: word(k).en })), explain }; }
    if (tag === 'b') return { visual: null, stem: `Hangisi **${w.en}**?`, options: f.map(k => option(':' + k)), explain };
    if (tag === 'a') return { visual: null, stem: `**${w.en}** ne demek?`, options: f.map(k => ({ text: word(k).tr })), explain };
    return { visual: null, stem: `“${cap(w.tr, 'tr')}” İngilizce nasıl söylenir?`, options: f.map(k => ({ text: word(k).en })), explain };
  }
  if (tag === 'c') f.splice(1, 0, 'Resme uygun cümle hangisi?');
  if (tag === 'f') f.unshift('');
  if (f.length !== 6 || f.slice(1).some(x => !x)) throw new Error('alan sayısı yanlış: ' + line);
  return { visual: picture(f[0]), stem: f[1], options: f.slice(2, 5).map(option), explain: f[5] };
}

function buildBank({ grade, lexicons, themes }) {
  loadLex(lexicons);
  const questions = [], ids = new Set();
  for (const [t, text] of Object.entries(themes)) for (const line of text.trim().split('\n')) {
    const tag = line[0], { visual, stem, options, explain } = read(line), [ok, ...no] = options, i = questions.length;
    if (new Set(options.map(o => o.text)).size !== 3 || new Set(options.map(o => o.art || o.text)).size !== 3) throw new Error('3 farklı şık yok: ' + line);
    const id = `m${grade}-t${t}-${G.hashStr(line).toString(36)}`;
    if (ids.has(id)) throw new Error('kimlik çakıştı: ' + line);
    ids.add(id);
    // Doğru şıkkın yeri A/B/C arasında dengeli döner ama düz sıra izlemez.
    const answer = (i + Math.floor(i / 3) * 2) % 3, rest = G.hashStr(line) % 2 ? no : no.slice().reverse();
    rest.splice(answer, 0, ok);
    questions.push({ id, source: 'maarif' + grade, lang: 'tr', theme: +t, type: TAG[tag], tpl: tag, level: 1, stem, visual, options: rest, answer, explain, fixedOrder: true });
  }
  return { types: TYPES, questions };
}
module.exports = { buildBank };
