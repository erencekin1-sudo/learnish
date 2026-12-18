/**
 * Learnish — Spelling Bee modülü
 *
 * 1. bölüm (SPELLINGBEE): DOM'suz motor. Node testleri doğrudan yükler.
 *    - Kelime listeleri (5. Sınıf Maarif, Oxford A1–C1, YDS/YÖKDİL, Tekrar listesi)
 *    - Sesli harf harf heceleme çözümleyici ("see ay tee" → "cat")
 *    - Sesli komutlar (definition / sentence / part of speech / repeat …)
 *    - Harf karşılaştırma (doğru / yanlış / eksik / fazla harfler)
 *    - Harf–ses (grafem–fonem) eşlemesi: kelimenin yazımı IPA seslerine hizalanır
 *    - Kalıcı tekrar listesi ve istatistik (anahtarlar spb_*)
 *
 * 2. bölüm (SPELLINGBEE_UI): arayüz. Mikrofon için uygulamanın ORTAK konuşma tanıma
 *    motorunu (window.APP.speech → app.js startSpeechSession) kullanır; kendi tanıyıcısını
 *    açmaz. Böylece motordaki mikrofon düzeltmeleri bu modüle de kendiliğinden yansır.
 */
(function (root) {
  'use strict';

  // ==========================================================================
  // KELİME LİSTELERİ
  // ==========================================================================
  const LISTS = [
    { id: 'maarif', label: '5. Sınıf Maarif', short: 'Maarif', test: w => w.isMaarif },
    { id: 'oxford-A1', label: 'Oxford A1', short: 'A1', test: w => w.isOxford && w.cefr === 'A1' },
    { id: 'oxford-A2', label: 'Oxford A2', short: 'A2', test: w => w.isOxford && w.cefr === 'A2' },
    { id: 'oxford-B1', label: 'Oxford B1', short: 'B1', test: w => w.isOxford && w.cefr === 'B1' },
    { id: 'oxford-B2', label: 'Oxford B2', short: 'B2', test: w => w.isOxford && w.cefr === 'B2' },
    { id: 'oxford-C1', label: 'Oxford C1', short: 'C1', test: w => w.isOxford && w.cefr === 'C1' },
    { id: 'yds', label: 'YDS / YÖKDİL', short: 'YDS', test: w => w.isYds }
  ];

  /** Hecelemeye uygun tek kelime mi? (kalıplar, öbekler, kısaltmalar elenir) */
  function isSpellable(w) {
    if (!w || typeof w.en !== 'string') return false;
    const en = w.en.trim();
    return /^[a-z]{3,16}$/.test(en);
  }

  /** listId için tekilleştirilmiş kelime havuzu */
  function buildPool(words, listId, reviewIds) {
    const seen = new Set();
    const out = [];
    let test;
    if (listId === 'review') {
      const ids = new Set(reviewIds || []);
      test = w => ids.has(w.en.trim().toLowerCase());
    } else {
      const list = LISTS.find(l => l.id === listId);
      if (!list) return [];
      test = list.test;
    }
    (words || []).forEach(w => {
      if (!isSpellable(w) || !test(w)) return;
      const key = w.en.trim().toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(w);
    });
    return out;
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    const r = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * Oturum kelimeleri: önce daha önce doğru yazılmamış kelimeler, sonra diğerleri.
   * mastered: Set(en) — en az bir kez doğru yazılmışlar.
   */
  function pickSession(pool, count, opts) {
    const o = opts || {};
    const mastered = o.mastered || new Set();
    const fresh = shuffle(pool.filter(w => !mastered.has(w.en.toLowerCase())), o.rng);
    const rest = shuffle(pool.filter(w => mastered.has(w.en.toLowerCase())), o.rng);
    return fresh.concat(rest).slice(0, Math.max(1, count || 10));
  }

  // ==========================================================================
  // SÖZCÜK TÜRÜ, TANIM, ÖRNEK CÜMLE (kelimeyi ele vermeden)
  // ==========================================================================
  const POS_LABELS = {
    noun: ['noun', 'isim'], isim: ['noun', 'isim'],
    verb: ['verb', 'fiil'], fiil: ['verb', 'fiil'], 'linking verb': ['verb', 'fiil'], 'modal verb': ['modal verb', 'yardımcı fiil'],
    adjective: ['adjective', 'sıfat'], 'sıfat': ['adjective', 'sıfat'],
    adverb: ['adverb', 'zarf'], zarf: ['adverb', 'zarf'],
    preposition: ['preposition', 'edat'], edat: ['preposition', 'edat'],
    conjunction: ['conjunction', 'bağlaç'], 'bağlaç': ['conjunction', 'bağlaç'],
    pronoun: ['pronoun', 'zamir'], determiner: ['determiner', 'belirleyici'],
    exclamation: ['exclamation', 'ünlem'], number: ['number', 'sayı'], 'ordinal number': ['ordinal number', 'sıra sayısı']
  };

  function partOfSpeech(w) {
    const raw = String((w && w.pos) || '').trim().toLowerCase();
    const hit = POS_LABELS[raw];
    if (hit) return { en: hit[0], tr: hit[1] };
    // desc alanından tahmin: "İsim (Noun) / Fiil (Verb)"
    const m = String((w && w.desc) || '').match(/\((Noun|Verb|Adjective|Adverb|Preposition|Conjunction|Pronoun)\)/i);
    if (m) {
      const k = m[1].toLowerCase();
      return { en: POS_LABELS[k][0], tr: POS_LABELS[k][1] };
    }
    return null;
  }

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /** Metinde hedef kelimeyi (ve çekimli hallerini) gizler: "a cheap flight" → "a _____ flight" */
  function maskWord(text, word) {
    if (!text || !word) return text || '';
    const w = word.toLowerCase();
    // Kelimenin kendisi ve onunla başlayan çekimler (cat → cats, use → used)
    const parts = [escapeRe(w) + '[a-z]*'];
    // Sessiz -e ve -y düşen çekimler: yalnız bilinen eklerle, kısa kelimelerde de
    // (use → using, make → making, happy → happier); "us" gibi ilgisiz öneklere dokunmaz
    if (/e$/.test(w) && w.length > 2) parts.push(escapeRe(w.slice(0, -1)) + '(?:ing|ings|ed|er|ers|est|able|ation|ations)\\b');
    if (/[^aeiou]y$/.test(w)) parts.push(escapeRe(w.slice(0, -1)) + 'i(?:es|ed|er|ers|est|ly|ness|ful)\\b');
    const re = new RegExp('\\b(?:' + parts.join('|') + ')', 'gi');
    return String(text).replace(re, '_____');
  }

  function isCitation(s) {
    if (!s) return true;
    return /·|\bS\.\d|\b(YDS|YÖKDİL|YOKDIL|YDT|KPDS|ÜDS)\b/i.test(s);
  }

  /** Sesli okunacak ve ekranda (maskeli) gösterilecek cümle */
  function sentenceFor(w) {
    const ex = String((w && w.example) || '').replace(/^["“”]|["“”]$/g, '').trim();
    if (!ex || isCitation(ex)) return '';
    // "the assistant manager/director" gibi kısa kalıpları okunur hale getir
    return ex.replace(/\s*\/\s*/g, ' or ');
  }

  function definitionFor(w) {
    const d = String((w && w.definition) || '').trim();
    return d && !isCitation(d) ? d : '';
  }

  // ==========================================================================
  // SESLİ HECELEME ÇÖZÜMLEYİCİ
  // Tanıyıcı harf adlarını çoğu zaman sözcük olarak yazar: "see", "are", "why", "double u".
  // ==========================================================================
  const LETTER_NAMES = {
    a: 'a', ay: 'a', eh: 'a', hey: 'a',
    b: 'b', be: 'b', bee: 'b', bea: 'b',
    c: 'c', see: 'c', sea: 'c', si: 'c', cee: 'c',
    d: 'd', dee: 'd', di: 'd',
    e: 'e', ee: 'e',
    f: 'f', ef: 'f', eff: 'f',
    g: 'g', gee: 'g', ji: 'g', jee: 'g',
    h: 'h', aitch: 'h', haitch: 'h', age: 'h', each: 'h',
    i: 'i', eye: 'i', aye: 'i',
    j: 'j', jay: 'j',
    k: 'k', kay: 'k', okay: 'k', ok: 'k', 'k.': 'k', cay: 'k',
    l: 'l', el: 'l', ell: 'l', elle: 'l',
    m: 'm', em: 'm', emm: 'm',
    n: 'n', en: 'n',
    o: 'o', oh: 'o', owe: 'o',
    p: 'p', pee: 'p', pea: 'p',
    q: 'q', queue: 'q', cue: 'q', kew: 'q', que: 'q',
    r: 'r', are: 'r', ar: 'r', our: 'r',
    s: 's', es: 's', ess: 's',
    t: 't', tea: 't', tee: 't', ti: 't',
    u: 'u', you: 'u', yu: 'u', ewe: 'u',
    v: 'v', vee: 'v', vi: 'v',
    w: 'w',
    x: 'x', ex: 'x',
    y: 'y', why: 'y', wye: 'y',
    z: 'z', zed: 'z', zee: 'z'
  };
  // Heceleme sırasında söylenen ama harf olmayan dolgu sözcükleri
  const FILLERS = new Set(['the', 'letter', 'letters', 'capital', 'small', 'lowercase', 'uppercase', 'uh', 'um', 'erm', 'hmm',
    'spell', 'spelled', 'spelt', 'spelling', 'it', "it's", 'its', 'is', 'and', 'then', 'that', 'word', 'my', 'answer', 'okay so', 'so']);
  const NUMBER_DOUBLE = { double: 2, triple: 3 };

  const COMMANDS = [
    { id: 'definition', re: /\b(definition|define|meaning|what does it mean|anlam[ıi]?|tan[ıi]m)\b/i },
    { id: 'sentence', re: /\b(sentence|example|use it in|c[üu]mle|[öo]rnek)\b/i },
    { id: 'pos', re: /\b(part of speech|word type|what type|which type|t[üu]r[üu]?)\b/i },
    { id: 'turkish', re: /\b(turkish|t[üu]rk[çc]e)\b/i },
    { id: 'repeat', re: /\b(repeat|again|say it|pardon|one more time|tekrar)\b/i }
  ];

  /**
   * Çevrimdışı tanıyıcı (Vosk) için dar sözlük: 26 harf, "double", komut sözcükleri ve hedef
   * kelime. Modelin sözlüğünde "c" zaten "see" diye okunur; "see/ee/owe" gibi eş sesli takma
   * adlar eklemek çift harfleri tek sözcükte birleştiriyordu (canlı sitede sentetik sesle denendi:
   * takma adlarla "bee ee ee", yalnız harflerle "b e e").
   */
  function speechGrammar(target) {
    const words = new Set('abcdefghijklmnopqrstuvwxyz'.split(''));
    ['double', 'definition', 'define', 'meaning', 'sentence', 'example', 'part', 'of', 'speech', 'type',
      'repeat', 'again', 'please', 'turkish', 'capital'].forEach(w => words.add(w));
    const t = String(target || '').toLowerCase();
    if (/^[a-z]+$/.test(t)) words.add(t);
    return Array.from(words);
  }

  function tokenizeSpeech(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[.,!?;:"()\-–—_/\\]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  }

  const isLetterToken = t => /^[a-z]$/.test(t) || Object.prototype.hasOwnProperty.call(LETTER_NAMES, t);

  /**
   * "can I have the definition please" → 'definition'; heceleme ise null.
   * Hedef kelimenin kendisi (ör. "again a g a i n again") komut sayılmaz.
   */
  function parseCommand(text, target) {
    const tgt = String(target || '').toLowerCase();
    const tokens = tokenizeSpeech(text).filter(t => t !== tgt);
    if (!tokens.length || tokens.length > 8) return null;
    const letterCount = tokens.filter(isLetterToken).length;
    if (letterCount >= 3 && letterCount >= tokens.length * 0.6) return null;
    const joined = tokens.join(' ');
    for (const c of COMMANDS) if (c.re.test(joined)) return c.id;
    return null;
  }

  /**
   * Söylenen metni harf dizisine çevirir.
   * Dönüş: { letters: 'cat', kind: 'letters' | 'word' | 'empty', heard: 'C-A-T' }
   *  - 'word': yalnızca kelimenin kendisi duyuldu (heceleme yok)
   */
  function parseSpokenSpelling(text, target) {
    const tgt = String(target || '').toLowerCase();
    let tokens = tokenizeSpeech(text);
    if (!tokens.length) return { letters: '', kind: 'empty', heard: '' };

    // Yarışma kuralı: "cat — c a t — cat". Baştaki/sondaki kelimenin kendisini at.
    if (tokens.length === 1 && tokens[0] === tgt && tgt.length > 1) {
      return { letters: '', kind: 'word', heard: tokens[0] };
    }
    const raw = tokens.slice();
    while (tokens.length > 1 && tokens[0] === tgt && tgt.length > 1) tokens.shift();
    while (tokens.length > 1 && tokens[tokens.length - 1] === tgt && tgt.length > 1) tokens.pop();

    let letters = lettersFromTokens(tokens);
    // Hedef aynı zamanda bir harf adıysa ("bee", "tea", "you") baştaki/sondaki sözcük
    // kelimenin kendisi değil, ilk/son harf olabilir: "bee ee ee" → B-E-E. İki yorumdan
    // uzunluğu hedefe uyan seçilir.
    if (raw.length !== tokens.length && LETTER_NAMES[tgt]) {
      const all = lettersFromTokens(raw);
      if (all.length === tgt.length && letters.length !== tgt.length) letters = all;
    }
    if (!letters) return { letters: '', kind: 'empty', heard: tokens.join(' ') };
    return { letters, kind: 'letters', heard: letters.toUpperCase().split('').join('-') };
  }

  function lettersFromTokens(tokens) {
    let letters = '';
    let repeat = 1;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (NUMBER_DOUBLE[t]) {
        // "double u" = w; "double l" = ll
        const next = tokens[i + 1];
        if (t === 'double' && (next === 'u' || next === 'you' || next === 'yu')) { letters += 'w'; i++; continue; }
        repeat = NUMBER_DOUBLE[t];
        continue;
      }
      if (t === 'doubleu' || t === 'doubleyou') { letters += 'w'; continue; }
      if (FILLERS.has(t)) continue;
      const mapped = LETTER_NAMES[t];
      if (mapped) {
        letters += mapped.repeat(repeat);
      } else if (/^[a-z]+$/.test(t)) {
        // Tanıyıcı ardışık harfleri birleştirmiş olabilir ("c a t" → "cat")
        letters += t.repeat(repeat);
      }
      repeat = 1;
    }
    return letters;
  }

  /** Tanıyıcının alternatiflerinden en iyi heceleme yorumunu seçer. */
  function bestSpokenSpelling(alternatives, target) {
    const tgt = String(target || '').toLowerCase();
    let best = null;
    (alternatives || []).forEach((alt, rank) => {
      const p = parseSpokenSpelling(alt, tgt);
      if (p.kind !== 'letters') {
        if (!best) best = Object.assign({ rank, score: -1 }, p);
        return;
      }
      // İlk sıradaki alternatif esas; diğeri ancak hedefe belirgin şekilde daha yakınsa seçilir
      const score = similarity(p.letters, tgt) - rank * 0.02;
      if (!best || best.kind !== 'letters' || score > best.score) best = Object.assign({ rank, score }, p);
    });
    return best || { letters: '', kind: 'empty', heard: '', rank: 0, score: -1 };
  }

  // ==========================================================================
  // HARF KARŞILAŞTIRMA
  // ==========================================================================
  function normalizeTyped(s) {
    return String(s || '').toLowerCase().replace(/[^a-z]/g, '');
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  function similarity(a, b) {
    const len = Math.max(a.length, b.length);
    return len ? 1 - levenshtein(a, b) / len : 1;
  }

  /**
   * Harf harf hizalama. Her öğe:
   *  { type: 'ok', ch } | { type: 'sub', ch, got } | { type: 'missing', ch } | { type: 'extra', got }
   */
  function diffSpelling(attempt, target) {
    const a = normalizeTyped(attempt), b = normalizeTyped(target);
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    const ops = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
        ops.push(a[i - 1] === b[j - 1] ? { type: 'ok', ch: b[j - 1] } : { type: 'sub', ch: b[j - 1], got: a[i - 1] });
        i--; j--;
      } else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) {
        ops.push({ type: 'missing', ch: b[j - 1] });
        j--;
      } else {
        ops.push({ type: 'extra', got: a[i - 1] });
        i--;
      }
    }
    return ops.reverse();
  }

  function checkSpelling(attempt, target) {
    const a = normalizeTyped(attempt), b = normalizeTyped(target);
    const ops = diffSpelling(a, b);
    const errors = ops.filter(o => o.type !== 'ok').length;
    return { correct: a === b && a.length > 0, attempt: a, target: b, ops, errors };
  }

  // ==========================================================================
  // HARF–SES (GRAFEM–FONEM) EŞLEMESİ
  // ==========================================================================
  const IPA_MULTI = ['tʃ', 'dʒ', 'eɪ', 'aɪ', 'ɔɪ', 'əʊ', 'oʊ', 'aʊ', 'ɪə', 'eə', 'ʊə', 'iː', 'ɑː', 'ɔː', 'uː', 'ɜː'];
  const IPA_NORMALIZE = { 'ɡ': 'g', 'ɹ': 'r', 'ɚ': 'ə', 'ɝ': 'ɜː', 'ʧ': 'tʃ', 'ʤ': 'dʒ', 'ɫ': 'l', 'ᵻ': 'ɪ', 'ɐ': 'ʌ', 'ʳ': '' };
  const VOWEL_CHARS = /[aeiouæɑɒɔəɜɪʊʌ]/;

  /** "/ˈɑːnsə(r)  ; US ˈæn- /" → "ˈɑːnsə" (ilk okunuş, İngiliz) */
  function primaryIpa(raw) {
    return ipaVariants(raw)[0] || '';
  }

  /** Tüm okunuş seçenekleri: "/ˈmedsn ; ˈmedɪsn/" → ['ˈmedsn', 'ˈmedɪsn']. "strong form", "US" gibi notlar atılır. */
  function ipaVariants(raw) {
    return String(raw || '')
      .replace(/\(r\)/g, '').replace(/[()/]/g, ' ')
      .split(/[;,]/)
      .map(part => (part.trim().split(/\s+/).find(t => !/^(US|BrE|NAmE|also|strong|weak|form|before|vowels|consonants)$/i.test(t)) || ''))
      .map(t => t.replace(/[ɡɹɚɝʧʤɫᵻɐʳ]/g, c => IPA_NORMALIZE[c]))
      // "-trest-" gibi kısmi varyantlar tam okunuş değildir
      .filter(t => t && !/^-|-$/.test(t));
  }

  /** IPA'yı fonemlere böler; vurgu işaretini bir sonraki foneme bağlar. */
  function tokenizeIpa(raw) {
    const s = primaryIpa(raw);
    const out = [];
    let stress = null;
    for (let i = 0; i < s.length;) {
      const ch = s[i];
      if (ch === 'ˈ') { stress = 'primary'; i++; continue; }
      if (ch === 'ˌ') { stress = 'secondary'; i++; continue; }
      if (/[\s.\-‿ˑ]/.test(ch)) { i++; continue; }
      let tok = IPA_MULTI.find(m => s.startsWith(m, i));
      if (!tok) {
        tok = ch;
        if (s[i + 1] === 'ː') tok += 'ː';
      }
      i += tok.length;
      out.push(stress ? { p: tok, stress } : { p: tok });
      stress = null;
    }
    return out;
  }

  const isVowelPhoneme = p => VOWEL_CHARS.test(p);

  // Harf öbeği → olası ses(ler). Boşlukla ayrılan çoklu ses, '' = sessiz harf.
  const G2P = {
    // ünsüzler
    b: ['b'], bb: ['b'], c: ['k', 's', 'ʃ'], cc: ['k', 'k s'], ck: ['k'], ch: ['tʃ', 'k', 'ʃ'], tch: ['tʃ'],
    d: ['d', 't', 'dʒ'], dd: ['d'], dg: ['dʒ'], dge: ['dʒ'], f: ['f'], ff: ['f'],
    g: ['g', 'dʒ', 'ʒ'], gg: ['g'], gh: ['g', 'f', ''], gn: ['n'], gu: ['g', 'g w'], h: ['h', ''],
    j: ['dʒ'], k: ['k'], kn: ['n'], l: ['l', 'ə l'], ll: ['l'], le: ['ə l', 'l'],
    m: ['m', 'ə m'], mm: ['m'], mb: ['m'], mn: ['m'], n: ['n', 'ŋ', 'ə n'], nn: ['n'], ng: ['ŋ', 'ŋ g'], nk: ['ŋ k'],
    p: ['p'], pp: ['p'], ph: ['f'], ps: ['s'], q: ['k'], qu: ['k w', 'k'],
    r: ['r', ''], rr: ['r'], rh: ['r'], s: ['s', 'z', 'ʃ', 'ʒ'], ss: ['s', 'ʃ', 'z'], sh: ['ʃ'], sc: ['s', 's k'],
    sci: ['ʃ'], si: ['ʒ', 'ʃ'], sion: ['ʃ ə n', 'ʒ ə n', 'ʃ n', 'ʒ n'],
    t: ['t', 'ʃ', 'tʃ', 'd'], tt: ['t'], th: ['θ', 'ð', 't'], ti: ['ʃ'], ain: ['ə n', 'n', 'ɪ n', 'eɪ n'], ion: ['ə n', 'n', 'j ə n', 'i ə n'], tion: ['ʃ ə n', 'ʃ n', 'tʃ ə n'],
    ture: ['tʃ ə', 'tʃ ə r', 'tʃ ʊə'], ci: ['ʃ'], cian: ['ʃ ə n', 'ʃ n'],
    v: ['v'], w: ['w', ''], wh: ['w', 'h'], wr: ['r'], x: ['k s', 'g z', 'z', 'k ʃ'],
    y: ['j', 'i', 'aɪ', 'ɪ', 'iː'], z: ['z', 's'], zz: ['z'],
    // tek ünlüler
    a: ['æ', 'eɪ', 'ɑː', 'ə', 'ɒ', 'ɔː', 'ɪ', 'e', 'eə', 'i'],
    e: ['e', 'iː', 'ə', 'ɪ', 'i', ''],
    i: ['ɪ', 'aɪ', 'iː', 'ə', 'i', 'j', 'aɪ ə'],
    o: ['ɒ', 'əʊ', 'oʊ', 'ʌ', 'ə', 'uː', 'ɔː', 'ʊ', 'ɑː', 'w ʌ'],
    u: ['ʌ', 'uː', 'ʊ', 'j uː', 'j ʊ', 'j u', 'u', 'ə', 'w', 'ɪ', 'e', 'j ə', 'i'],
    // ünlü öbekleri
    ee: ['iː', 'i'], ea: ['iː', 'e', 'eɪ', 'ɪə', 'i'], ai: ['eɪ', 'e', 'ə', 'eə'], ay: ['eɪ', 'i'],
    oa: ['əʊ', 'oʊ', 'ɔː'], oo: ['uː', 'ʊ', 'ʌ'], ou: ['aʊ', 'ʌ', 'uː', 'ə', 'əʊ', 'ʊ', 'ɔː'],
    ow: ['aʊ', 'əʊ', 'oʊ'], oi: ['ɔɪ'], oy: ['ɔɪ'], au: ['ɔː', 'ɒ', 'ɑː'], aw: ['ɔː'],
    ew: ['uː', 'j uː', 'j u'], ue: ['uː', 'j uː', 'j u', ''], ie: ['iː', 'aɪ', 'i', 'aɪ ə'], ei: ['eɪ', 'iː', 'aɪ'], ey: ['eɪ', 'iː', 'i'],
    ui: ['uː', 'ɪ'], oe: ['əʊ', 'uː'], eu: ['j uː', 'uː'], eau: ['əʊ', 'j uː'],
    igh: ['aɪ'], eigh: ['eɪ'], ough: ['ɔː', 'ʌ f', 'əʊ', 'aʊ', 'uː', 'ɒ f', 'ə'], augh: ['ɔː', 'ɑː f'],
    // r'li ünlüler (İngiliz okunuşunda r okunmaz)
    ar: ['ɑː', 'ɔː', 'ə'], er: ['ɜː', 'ə'], ir: ['ɜː', 'aɪ ə'], ur: ['ɜː', 'ə', 'ʊə'], or: ['ɔː', 'ə', 'ɜː'],
    ear: ['ɪə', 'ɜː', 'eə'], eer: ['ɪə'], air: ['eə'], are: ['eə'], ere: ['ɪə', 'eə', 'ə'], ore: ['ɔː'],
    our: ['ɔː', 'aʊ ə', 'ə', 'ʊə'], ure: ['ʊə', 'ə', 'j ʊə', 'ɔː']
  };
  const G2P_KEYS_BY_LEN = [4, 3, 2, 1].map(len => Object.keys(G2P).filter(k => k.length === len));
  const G2P_SPLIT = {};
  Object.keys(G2P).forEach(k => { G2P_SPLIT[k] = G2P[k].map(o => (o ? o.split(' ') : [])); });

  /**
   * Yazımı fonemlere hizalar.
   * Dönüş: { ok: bool, pairs: [{ g, p: [..], stress, guess }], phonemes: [..] }
   *  ok=false → güvenilir eşleme bulunamadı (arayüz harf ve sesleri ayrı satırda gösterir)
   */
  function alignGraphemes(word, ipaRaw) {
    const variants = ipaVariants(ipaRaw);
    let first = null;
    for (const v of variants) {
      const r = alignOne(word, v);
      if (r.ok) return r;
      if (!first) first = r;
    }
    return first || { ok: false, pairs: [], phonemes: [] };
  }

  function alignOne(word, ipa) {
    const w = normalizeTyped(word);
    const toks = tokenizeIpa(ipa);
    const P = toks.map(t => t.p);
    if (!w || !P.length) return { ok: false, pairs: [], phonemes: toks };
    const m = w.length, n = P.length;
    const INF = 1e9;
    const cost = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(INF));
    const back = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(null));
    cost[0][0] = 0;
    const relax = (i, j, ni, nj, c, step) => {
      if (ni > m || nj > n) return;
      const v = cost[i][j] + c;
      if (v < cost[ni][nj]) { cost[ni][nj] = v; back[ni][nj] = Object.assign({ i, j }, step); }
    };
    for (let i = 0; i <= m; i++) {
      for (let j = 0; j <= n; j++) {
        if (cost[i][j] >= INF) continue;
        // bilinen harf öbekleri
        for (const keys of G2P_KEYS_BY_LEN) {
          for (const g of keys) {
            if (!w.startsWith(g, i)) continue;
            for (const opt of G2P_SPLIT[g]) {
              if (opt.length) {
                let match = true;
                for (let k = 0; k < opt.length; k++) if (P[j + k] !== opt[k]) { match = false; break; }
                if (match) relax(i, j, i + g.length, j + opt.length, 1, { g, n: opt.length, guess: false });
              } else {
                relax(i, j, i + g.length, j, 1.6, { g, n: 0, guess: false });
              }
            }
          }
        }
        // yedek: aynı sınıftan tek harf–tek ses, sessiz harf, harfsiz ses
        if (i < m && j < n) {
          const letterVowel = /[aeiouy]/.test(w[i]);
          if (letterVowel === isVowelPhoneme(P[j]) || w[i] === 'y') relax(i, j, i + 1, j + 1, 4, { g: w[i], n: 1, guess: true });
        }
        if (i < m) relax(i, j, i + 1, j, 6, { g: w[i], n: 0, guess: true });
        if (j < n) relax(i, j, i, j + 1, 6, { g: '', n: 1, guess: true });
      }
    }
    if (cost[m][n] >= INF) return { ok: false, pairs: [], phonemes: toks };
    const pairs = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      const b = back[i][j];
      if (!b) break;
      const slice = toks.slice(b.j, b.j + b.n);
      pairs.push({ g: b.g, p: slice.map(t => t.p), stress: (slice.find(t => t.stress) || {}).stress || null, guess: b.guess });
      i = b.i; j = b.j;
    }
    pairs.reverse();
    // Vurgu işareti hecenin ilk sesine bağlıdır; ünlüye (hece çekirdeğine) kadar yay:
    // table /ˈteɪbl/ → t ve a birlikte vurgulu
    for (let k = 0; k < pairs.length; k++) {
      if (!pairs[k].stress) continue;
      for (let q = k; q < pairs.length; q++) {
        pairs[q].stress = pairs[q].stress || pairs[k].stress;
        if (pairs[q].p.some(isVowelPhoneme)) { k = q; break; }
      }
    }
    const guesses = pairs.filter(p => p.guess).length;
    return { ok: guesses <= 1, pairs, phonemes: toks };
  }

  /** Okunuşu olmayan kelimeler için yalnız harf öbekleri ("night" → n · igh · t) */
  function chunkGraphemes(word) {
    const w = normalizeTyped(word);
    const out = [];
    for (let i = 0; i < w.length;) {
      let g = null;
      for (const keys of G2P_KEYS_BY_LEN) {
        g = keys.find(k => k.length > 1 && w.startsWith(k, i) && !/^(le|ture|tion|sion|cian|are|ere|ore|ure)$/.test(k));
        if (g) break;
      }
      g = g || w[i];
      out.push(g);
      i += g.length;
    }
    return out;
  }

  /** TTS için harf harf okuma: "cat" → "C. A. T." (büyük harf çoğu seste harf adıyla okunur) */
  function letterSpeech(word) {
    return normalizeTyped(word).toUpperCase().split('').join('. ') + '.';
  }

  // ==========================================================================
  // KALICI DEPO: tekrar listesi + istatistik
  // store: { get(key) → string|null, set(key, string) }
  // ==========================================================================
  const KEYS = { review: 'spb_review', stats: 'spb_stats', settings: 'spb_settings' };

  function createStore(store) {
    const read = (k, fb) => {
      try {
        const v = store.get(k);
        if (v === null || v === undefined) return fb;
        const parsed = JSON.parse(v);
        return parsed && typeof parsed === 'object' ? parsed : fb;
      } catch (e) { return fb; }
    };
    const write = (k, v) => { try { store.set(k, JSON.stringify(v)); } catch (e) {} };

    function review() { return read(KEYS.review, {}); }
    function stats() {
      const s = read(KEYS.stats, {});
      return {
        words: s.words || 0, correct: s.correct || 0, bestStreak: s.bestStreak || 0,
        mastered: Array.isArray(s.mastered) ? s.mastered : [], sessions: Array.isArray(s.sessions) ? s.sessions : []
      };
    }

    /** Bir kelimenin sonucu. Tekrar listesindeki kelime art arda 2 kez doğru yazılınca listeden çıkar. */
    function recordResult(word, correct, attempt) {
      const key = normalizeTyped(word.en);
      const r = review();
      const s = stats();
      s.words += 1;
      if (correct) {
        s.correct += 1;
        if (!s.mastered.includes(key)) s.mastered.push(key);
        if (r[key]) {
          r[key].streak = (r[key].streak || 0) + 1;
          if (r[key].streak >= 2) delete r[key];
        }
      } else {
        const prev = r[key] || { misses: 0 };
        r[key] = { misses: prev.misses + 1, streak: 0, last: attempt || '', at: Date.now() };
      }
      if (s.mastered.length > 20000) s.mastered = s.mastered.slice(-20000);
      write(KEYS.review, r);
      write(KEYS.stats, s);
      return { inReview: !!r[key], review: r[key] || null };
    }

    function recordSession(summary) {
      const s = stats();
      s.bestStreak = Math.max(s.bestStreak, summary.bestStreak || 0);
      s.sessions.push({ at: Date.now(), list: summary.list, total: summary.total, correct: summary.correct });
      if (s.sessions.length > 30) s.sessions = s.sessions.slice(-30);
      write(KEYS.stats, s);
    }

    function removeFromReview(en) {
      const r = review();
      delete r[normalizeTyped(en)];
      write(KEYS.review, r);
    }

    function settings() { return read(KEYS.settings, {}); }
    function saveSettings(patch) { write(KEYS.settings, Object.assign(settings(), patch)); }

    return { review, reviewIds: () => Object.keys(review()), stats, recordResult, recordSession, removeFromReview, settings, saveSettings };
  }

  /** Oturum: kelimeler, sıra, sonuçlar. Arayüz durumundan bağımsız. */
  function createSession(words, listId) {
    const items = words.map(w => ({ word: w, result: null }));
    let index = 0, streak = 0, bestStreak = 0;
    return {
      listId,
      get index() { return index; },
      get total() { return items.length; },
      current() { return items[index] || null; },
      answer(attempt) {
        const it = items[index];
        if (!it || it.result) return it ? it.result : null;
        it.result = checkSpelling(attempt, it.word.en);
        streak = it.result.correct ? streak + 1 : 0;
        bestStreak = Math.max(bestStreak, streak);
        return it.result;
      },
      next() { if (index < items.length) index++; return index < items.length; },
      done() { return index >= items.length; },
      summary() {
        const answered = items.filter(i => i.result);
        return {
          list: listId, total: answered.length, correct: answered.filter(i => i.result.correct).length,
          bestStreak, items: answered.map(i => ({ en: i.word.en, correct: i.result.correct, attempt: i.result.attempt }))
        };
      }
    };
  }

  const API = {
    LISTS, KEYS, isSpellable, buildPool, pickSession, shuffle,
    partOfSpeech, maskWord, sentenceFor, definitionFor,
    speechGrammar, tokenizeSpeech, parseCommand, parseSpokenSpelling, bestSpokenSpelling,
    normalizeTyped, levenshtein, similarity, diffSpelling, checkSpelling,
    primaryIpa, ipaVariants, tokenizeIpa, alignGraphemes, chunkGraphemes, letterSpeech,
    createStore, createSession
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.SPELLINGBEE = API;
})(typeof window !== 'undefined' ? window : globalThis);

/* ==========================================================================
 * SPELLINGBEE_UI — arayüz (yalnız tarayıcıda)
 * app.js görünüm değişiminde render()/onLeave() çağırır; mikrofon ve TTS için
 * window.APP.speech (ortak tanıma motoru) ve window.APP.speakWord kullanılır.
 * ========================================================================== */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const SB = window.SPELLINGBEE;

  const ICON = {
    speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    hex: '<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M12 8v8"/><path d="M8.5 10 12 8l3.5 2"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    erase: '<path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/>',
    letters: '<path d="M4 20 9 4l5 16"/><path d="M6 14h6"/><path d="M15 12h5"/><path d="M15 17h5"/>'
  };
  const icon = (n, s = 18) => `<svg class="ui-icon" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const PHASE_TEXT = {
    preparing: 'Mikrofon hazırlanıyor…',
    model: 'Konuşma modeli hazırlanıyor (yalnız ilk kullanımda, biraz sürebilir)…',
    permission: 'Tarayıcının mikrofon izin penceresini onaylayın',
    listening: 'Dinliyorum — harfleri tek tek söyleyin',
    speech: 'Sesiniz algılandı, devam edin…',
    processing: 'Harfler çözümleniyor…'
  };
  const HELP_LABEL = { definition: 'Tanım', sentence: 'Cümle', pos: 'Sözcük türü', turkish: 'Türkçe anlamı', repeat: 'Tekrar' };

  const U = {
    screen: 'start', listId: null, count: 10, session: null,
    revealed: {}, typed: '', result: null, align: null, reviewNote: '',
    listening: false, phase: '', interim: '', micMsg: '', micErr: false,
    summary: null, keysBound: false, focus: null
  };

  const app = () => window.APP || {};
  const words = () => (typeof WORDS_DATA !== 'undefined' ? WORDS_DATA : (window.WORDS_DATA || []));
  let _store = null;
  function store() {
    if (!_store) {
      _store = SB.createStore({
        get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
      });
    }
    return _store;
  }
  function container() { return document.getElementById('view-spellingbee'); }
  function announce(msg) {
    const el = document.getElementById('sr-live');
    if (!el) return;
    el.textContent = '';
    setTimeout(() => { el.textContent = msg; }, 30);
  }
  function accent() {
    const st = app().getState ? app().getState() : null;
    return (st && st.settings && st.settings.accent) || 'en-GB';
  }
  function defaultList() {
    const st = app().getState ? app().getState() : null;
    const mod = st && st.activeModule;
    if (mod === 'yds') return 'yds';
    if (mod === 'oxford' || mod === 'all') return 'oxford-A1';
    return 'maarif';
  }
  function speechBridge() { return app().speech || null; }

  // ------------------------------------------------------------------ ses (TTS)
  function say(text, rate) {
    if (!text) return;
    if (!rate && app().speakWord) { app().speakWord(text); return; }
    // Yavaş okuma / harf harf okuma: ayarlardaki hızdan bağımsız
    if (!('speechSynthesis' in window)) { if (app().speakWord) app().speakWord(text); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = accent();
      u.rate = rate;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const v = voices.find(x => x.lang && x.lang.toLowerCase() === u.lang.toLowerCase()) || voices.find(x => x.lang && x.lang.toLowerCase().startsWith('en'));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  let _sayTimer = null;
  function stopAudio() {
    clearTimeout(_sayTimer);
    _sayTimer = null;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  // ------------------------------------------------------------------ oturum
  function current() { return U.session && U.session.current(); }

  function start(listId) {
    let id = listId || U.listId || defaultList();
    let pool = SB.buildPool(words(), id, store().reviewIds());
    if (!pool.length && id === 'review') {
      // Tekrar listesi boşaldı: normal listeye dön ve bu seçimi kaydet
      id = defaultList();
      pool = SB.buildPool(words(), id);
    }
    if (!pool.length) return;
    U.listId = id;
    store().saveSettings({ listId: id, count: U.count });
    const mastered = new Set(store().stats().mastered);
    const picked = SB.pickSession(pool, U.count, { mastered: id === 'review' ? new Set() : mastered });
    U.session = SB.createSession(picked, id);
    U.screen = 'word';
    U.summary = null;
    resetWordState();
    render();
    sayCurrentWord();
  }

  function resetWordState() {
    U.revealed = {}; U.typed = ''; U.result = null; U.align = null; U.reviewNote = '';
    U.phase = ''; U.interim = ''; U.micMsg = ''; U.micErr = false;
    U.focus = '#spb-input';
  }

  function sayCurrentWord() {
    const it = current();
    if (!it) return;
    clearTimeout(_sayTimer);
    _sayTimer = setTimeout(() => {
      _sayTimer = null;
      // Bu arada oturum, kelime ya da görünüm değiştiyse ya da dinleme başladıysa okuma
      const st = app().getState ? app().getState() : null;
      if (current() !== it || it.result || U.listening || (st && st.currentView !== 'spellingbee')) return;
      say(it.word.en);
    }, 250);
  }

  function help(kind) {
    const it = current();
    if (!it) return;
    const w = it.word;
    if (kind !== 'repeat') U.revealed[kind] = true;
    if (kind === 'repeat') say(w.en);
    else if (kind === 'definition') say(SB.definitionFor(w) || w.en);
    else if (kind === 'sentence') say(SB.sentenceFor(w) || w.en);
    else if (kind === 'pos') { const p = SB.partOfSpeech(w); if (p) say(p.en); }
    renderKeepInput();
  }

  function submit() {
    const it = current();
    if (!it || it.result) return;
    const val = SB.normalizeTyped(U.typed);
    if (!val) {
      U.micMsg = 'Önce harfleri yazın ya da mikrofonla söyleyin.';
      U.micErr = true;
      renderKeepInput();
      return;
    }
    cancelListening();
    const res = U.session.answer(val);
    U.result = res;
    U.align = SB.alignGraphemes(it.word.en, it.word.phonetic);
    const rec = store().recordResult(it.word, res.correct, res.attempt);
    if (!res.correct) U.reviewNote = 'Tekrar listene eklendi.';
    else if (U.listId === 'review' && !rec.inReview) U.reviewNote = 'Art arda iki kez doğru: tekrar listesinden çıktı.';
    else if (U.listId === 'review') U.reviewNote = 'Bir kez daha doğru yazarsan tekrar listesinden çıkar.';
    U.focus = '#spb-next';
    announce(res.correct ? 'Doğru!' : `Yanlış. Doğru yazılış: ${it.word.en.toUpperCase().split('').join(' ')}`);
    render();
    if (typeof app().playSound === 'function') app().playSound(res.correct ? 'correct' : 'wrong');
  }

  function next() {
    if (!U.session) return;
    stopAudio();
    if (U.session.next()) {
      resetWordState();
      render();
      sayCurrentWord();
    } else {
      finish();
    }
  }

  function finish() {
    cancelListening();
    stopAudio();
    if (U.session) {
      const s = U.session.summary();
      if (s.total) store().recordSession(s);
      U.summary = s;
    }
    U.session = null;
    U.screen = 'summary';
    U.focus = '#spb-sum-h';
    render();
  }

  function home() {
    cancelListening();
    stopAudio();
    U.session = null;
    U.screen = 'start';
    render();
  }

  // ------------------------------------------------------------------ mikrofon
  function cancelListening() {
    if (U.listening) {
      const sp = speechBridge();
      if (sp && sp.cancel) sp.cancel();
    }
    U.listening = false;
  }

  function toggleMic() {
    const sp = speechBridge();
    const it = current();
    if (!it || it.result) return;
    if (!sp || !sp.start) {
      U.micMsg = 'Konuşma tanıma bu sürümde kullanılamıyor. Harfleri klavyeyle yazabilirsiniz.';
      U.micErr = true;
      renderKeepInput();
      return;
    }
    if (U.listening) { sp.stop(); return; }
    stopAudio();
    U.listening = true; U.phase = 'preparing'; U.interim = ''; U.micMsg = ''; U.micErr = false;
    renderKeepInput();
    const target = it.word.en;
    sp.start({
      lang: accent(),
      grammar: SB.speechGrammar(target),
      onPhase: (p) => { U.phase = p; updateMicUi(); },
      onLevel: (lvl) => { const bars = document.getElementById('spb-wave'); if (bars && sp.renderLevelBars) sp.renderLevelBars(bars, lvl); },
      onInterim: (t) => { U.interim = t || ''; updateMicUi(); },
      onError: (code, msg) => { U.micMsg = msg; U.micErr = true; updateMicUi(); },
      onEnd: (alts) => {
        U.listening = false; U.phase = ''; U.interim = '';
        if (current() && current().word.en === target && !current().result) handleSpoken(alts || [], target);
        renderKeepInput();
      }
    });
  }

  function handleSpoken(alts, target) {
    if (!alts.length) return; // hata mesajı onError ile geldi
    const cmd = SB.parseCommand(alts[0], target);
    if (cmd) {
      const w = current().word;
      const available = cmd === 'repeat' || (cmd === 'definition' && SB.definitionFor(w)) || (cmd === 'sentence' && SB.sentenceFor(w)) ||
        (cmd === 'pos' && SB.partOfSpeech(w)) || (cmd === 'turkish' && w.tr);
      U.micMsg = available ? `İstek anlaşıldı: ${HELP_LABEL[cmd]}` : `Bu kelime için “${HELP_LABEL[cmd]}” bilgisi yok. Kelimeyi tekrar dinleyebilirsiniz.`;
      U.micErr = !available;
      if (available) help(cmd); else say(w.en);
      return;
    }
    const best = SB.bestSpokenSpelling(alts, target);
    if (best.kind === 'word') {
      const sameWord = best.heard === target.toLowerCase();
      U.micMsg = sameWord
        ? 'Kelimeyi doğru söylediniz. Şimdi harfleri aralarında kısa duraklarla tek tek söyleyin.'
        : `“${best.heard}” duyuldu. Harfleri aralarında kısa duraklarla tek tek söyleyin.`;
      U.micErr = !sameWord;
      return;
    }
    if (best.kind !== 'letters') {
      U.micMsg = `Harf anlaşılamadı (“${alts[0]}”). Tekrar deneyin ya da klavyeyle yazın.`;
      U.micErr = true;
      return;
    }
    U.typed = SB.normalizeTyped(U.typed + best.letters);
    U.micMsg = `Duyulan harfler: ${best.heard}. Eksik varsa mikrofona tekrar dokunun; hazırsanız “Kontrol et”.`;
    U.micErr = false;
  }

  function updateMicUi() {
    const st = document.getElementById('spb-mic-status');
    const btn = document.getElementById('spb-mic');
    if (btn) {
      btn.classList.toggle('is-listening', U.listening);
      btn.setAttribute('aria-pressed', String(U.listening));
      const lbl = btn.querySelector('.spb-mic-label');
      if (lbl) lbl.textContent = U.listening ? 'Bitir' : 'Sesle hecele';
    }
    const wave = document.getElementById('spb-wave');
    if (wave) {
      wave.classList.toggle('active', U.listening);
      if (!U.listening) { const sp = speechBridge(); if (sp && sp.resetLevelBars) sp.resetLevelBars(wave); }
    }
    if (st) {
      const text = U.listening
        ? (PHASE_TEXT[U.phase] || PHASE_TEXT.listening) + (U.interim ? ` · “${U.interim}”` : '')
        : U.micMsg;
      st.textContent = text || '';
      st.classList.toggle('is-error', !U.listening && U.micErr);
    }
  }

  // ------------------------------------------------------------------ çizim
  function render() {
    const el = container();
    if (!el) return;
    bindKeys();
    if (!SB) { el.innerHTML = ''; return; }
    if (U.listId === null) {
      const s = store().settings();
      U.listId = s.listId || defaultList();
      if ([5, 10, 20].includes(s.count)) U.count = s.count;
    }
    if (U.listId === 'review' && !store().reviewIds().length) {
      U.listId = defaultList();
      store().saveSettings({ listId: U.listId });
    }
    if (U.screen === 'word' && !current()) U.screen = 'start';
    if (U.screen === 'word') el.innerHTML = wordHtml();
    else if (U.screen === 'summary' && U.summary) el.innerHTML = summaryHtml();
    else { U.screen = 'start'; el.innerHTML = startHtml(); }
    updateMicUi();
    const f = U.focus; U.focus = null;
    const target = f && el.querySelector(f);
    if (target) {
      // Sonuç ve özet ekranında yeni içeriğe kaydır; yerinde yeniden çizimde kaydırma
      target.focus({ preventScroll: f !== '#spb-next' && f !== '#spb-sum-h' });
      if (f === '#spb-input' && target.setSelectionRange) { const n = target.value.length; target.setSelectionRange(n, n); }
    }
  }

  /** Yazılan harfleri koruyarak yeniden çiz (mikrofon sonucu, yardım açma) */
  function renderKeepInput() {
    const el = container();
    const active = document.activeElement;
    if (!U.focus && el && active && el.contains(active)) U.focus = focusSelector(active);
    render();
  }

  /** Yeniden çizimden sonra aynı denetimi bulmak için seçici (klavye odağı kaybolmasın) */
  function focusSelector(node) {
    if (node.id) return '#' + node.id;
    const act = node.getAttribute && node.getAttribute('data-spb');
    if (!act) return null;
    let sel = `[data-spb="${act}"]`;
    ['data-kind', 'data-id', 'data-n'].forEach(a => { const v = node.getAttribute(a); if (v) sel += `[${a}="${v}"]`; });
    return sel;
  }

  function startHtml() {
    const reviewIds = store().reviewIds();
    const stats = store().stats();
    const all = words();
    const chip = (id, label, n) => {
      const sel = U.listId === id;
      return `<button type="button" class="gv-point-card sb-theme spb-list${sel ? ' is-selected' : ''}" aria-pressed="${sel}" ${n ? '' : 'disabled'} data-spb="list" data-id="${id}">
        <span class="gv-point-text"><span class="gv-point-title">${esc(label)}</span><span class="gv-status gv-status-new">${n.toLocaleString('tr-TR')} kelime</span></span>
        <span class="sb-theme-mark" aria-hidden="true">${sel ? icon('check') : ''}</span></button>`;
    };
    const lists = SB.LISTS.map(l => chip(l.id, l.label, SB.buildPool(all, l.id).length)).join('');
    const reviewChip = chip('review', 'Tekrar listem', SB.buildPool(all, 'review', reviewIds).length);
    const countChip = (n) => `<button type="button" class="gv-grade-btn${U.count === n ? ' active' : ''}" aria-pressed="${U.count === n}" data-spb="count" data-n="${n}">${n} kelime</button>`;
    const sp = speechBridge();
    const envProblem = sp && sp.environmentProblem ? sp.environmentProblem() : 'unsupported';
    const micNote = envProblem
      ? `<p class="spb-note">${icon('mic', 16)} <span>Bu tarayıcıda sesle heceleme kullanılamıyor; harfleri klavyeyle yazabilirsiniz. ${envProblem === 'insecure' ? '(Mikrofon yalnızca https adreslerinde açılır.)' : '(Chrome, Edge veya Safari önerilir.)'}</span></p>`
      : `<p class="spb-note">${icon('mic', 16)} <span>Harfleri klavyeyle yazabilir ya da mikrofona tek tek, aralarında kısa duraklarla söyleyebilirsiniz: “C… A… T…”. Çift harflerde “double O” deyin. Mikrofona “definition”, “sentence”, “part of speech” veya “repeat” diyerek yardım isteyebilirsiniz.</span></p>`;
    const accuracy = stats.words ? Math.round(stats.correct / stats.words * 100) : 0;
    const hist = stats.sessions.slice(-5).reverse();
    const listLabel = (id) => id === 'review' ? 'Tekrar listem' : ((SB.LISTS.find(l => l.id === id) || {}).label || id);
    return `
      <div class="gv-list spb-start">
        <div class="gv-hero">
          <div class="gv-hero-icon">${icon('letters', 32)}</div>
          <h2 class="gv-hero-title">Spelling Bee</h2>
          <p class="gv-hero-count">Kelimeyi dinle, harf harf hecele. ${stats.words ? `<strong>${stats.correct}/${stats.words}</strong> doğru (%${accuracy}) · en iyi seri <strong>${stats.bestStreak}</strong>` : 'İlk yarışmana hazır mısın?'}</p>
          ${reviewIds.length ? `<button type="button" class="gv-continue-btn" data-spb="start" data-id="review">Tekrar listemi çalış (${reviewIds.length})</button>` : ''}
        </div>
        <div>
          <h3 class="gv-unit-title" id="spb-list-h">Kelime listesi</h3>
          <div class="gv-point-grid" role="group" aria-labelledby="spb-list-h">${lists}${reviewIds.length ? reviewChip : ''}</div>
        </div>
        <div>
          <h3 class="gv-unit-title" id="spb-count-h">Kaç kelime?</h3>
          <div class="gv-grade-switcher" role="group" aria-labelledby="spb-count-h">${[5, 10, 20].map(countChip).join('')}</div>
        </div>
        ${micNote}
        <div><button type="button" class="gv-practice-btn" data-spb="start">Başla</button></div>
        ${hist.length ? `<div><h3 class="gv-unit-title">Son yarışmalar</h3><ul class="sb-history">${hist.map(h => `<li><span>${new Date(h.at).toLocaleDateString('tr-TR')}</span><span>${esc(listLabel(h.list))}</span><strong>${h.correct}/${h.total}</strong></li>`).join('')}</ul></div>` : ''}
      </div>`;
  }

  function tilesHtml(letters, cls) {
    return letters.map(ch => `<span class="spb-tile${cls ? ' ' + cls : ''}">${esc(ch.toUpperCase())}</span>`).join('');
  }

  function wordHtml() {
    const it = current();
    const w = it.word;
    const pos = U.session.index + 1, total = U.session.total;
    const def = SB.definitionFor(w), sent = SB.sentenceFor(w), ps = SB.partOfSpeech(w);
    const res = U.result;
    const helpBtn = (kind, label, available) => `<button type="button" class="spb-help-btn${U.revealed[kind] ? ' is-on' : ''}" data-spb="help" data-kind="${kind}" ${available ? '' : 'disabled'}>${esc(label)}</button>`;
    const revealed = [];
    if (U.revealed.definition && def) revealed.push(`<div class="spb-clue"><span class="spb-clue-k">Definition</span><span>${esc(res ? def : SB.maskWord(def, w.en))}</span></div>`);
    if (U.revealed.sentence && sent) revealed.push(`<div class="spb-clue"><span class="spb-clue-k">Sentence</span><span>${esc(res ? sent : SB.maskWord(sent, w.en))}</span></div>`);
    if (U.revealed.pos && ps) revealed.push(`<div class="spb-clue"><span class="spb-clue-k">Part of speech</span><span>${esc(ps.en)} <span class="spb-muted">(${esc(ps.tr)})</span></span></div>`);
    if ((U.revealed.turkish || res) && w.tr) revealed.push(`<div class="spb-clue"><span class="spb-clue-k">Türkçe</span><span>${esc(String(w.tr).split(';').slice(0, 3).join('; '))}</span></div>`);

    const typedLetters = SB.normalizeTyped(U.typed).split('').filter(Boolean);
    const spellArea = res ? resultHtml(w, res) : `
        <div class="spb-board" aria-hidden="true" id="spb-board">${typedLetters.length ? tilesHtml(typedLetters) : '<span class="spb-board-empty">Harfler burada görünecek</span>'}</div>
        <div class="spb-input-row">
          <label class="sr-only" for="spb-input">Kelimenin yazılışı</label>
          <input id="spb-input" class="spb-input" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="24" value="${esc(U.typed)}" placeholder="Harfleri yazın…" aria-describedby="spb-mic-status">
          <button type="button" class="spb-icon-btn" data-spb="clear" aria-label="Harfleri temizle" title="Temizle">${icon('erase')}</button>
        </div>
        <div class="spb-mic-row">
          <button type="button" id="spb-mic" class="spb-mic-btn" data-spb="mic" aria-pressed="false">${icon('mic', 20)}<span class="spb-mic-label">Sesle hecele</span></button>
          <div class="coach-waveform spb-wave" id="spb-wave" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7].map(i => `<span class="wave-bar bar-${i}"></span>`).join('')}</div>
        </div>
        <p class="spb-mic-status" id="spb-mic-status" role="status" aria-live="polite"></p>
        <div class="sb-actions"><button type="button" class="gv-practice-btn" data-spb="check">Kontrol et</button></div>`;

    return `
      <div class="gv-practice spb-word">
        <div class="gv-practice-top">
          <p class="gv-practice-progress"><span class="gv-practice-name" id="spb-pos" tabindex="-1">Kelime ${pos}/${total}</span></p>
          <div class="gv-steps" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<span class="gv-step${i < pos - 1 ? ' is-done' : i === pos - 1 ? ' is-current' : ''}"></span>`).join('')}</div>
        </div>
        <div class="spb-listen">
          <button type="button" class="spb-say-btn" data-spb="say" aria-label="Kelimeyi dinle">${icon('speaker', 30)}</button>
          <div class="spb-listen-text">
            <strong>Kelimeyi dinle</strong>
            <span>${res ? esc(w.en) : 'Dinle, sonra harf harf hecele.'}</span>
            <button type="button" class="spb-link-btn" data-spb="slow">Yavaş dinle</button>
          </div>
        </div>
        <div class="spb-help" role="group" aria-label="Yardım iste">
          ${helpBtn('definition', 'Tanım', !!def)}
          ${helpBtn('sentence', 'Cümle', !!sent)}
          ${helpBtn('pos', 'Sözcük türü', !!ps)}
          ${helpBtn('turkish', 'Türkçe anlamı', !!w.tr)}
        </div>
        ${revealed.length ? `<div class="spb-clues">${revealed.join('')}</div>` : ''}
        ${spellArea}
        <div class="sb-actions spb-foot"><button type="button" class="gv-back-btn sb-finish" data-spb="finish">Yarışmayı bitir</button></div>
      </div>`;
  }

  function resultHtml(w, res) {
    const mine = res.ops.filter(o => o.type !== 'missing').map(o => {
      const cls = o.type === 'ok' ? 'is-ok' : o.type === 'sub' ? 'is-bad' : 'is-extra';
      return `<span class="spb-tile ${cls}" title="${o.type === 'sub' ? 'olması gereken: ' + esc(o.ch.toUpperCase()) : o.type === 'extra' ? 'fazla harf' : ''}">${esc((o.got || o.ch).toUpperCase())}</span>`;
    }).join('');
    const right = res.ops.filter(o => o.type !== 'extra').map(o => {
      const cls = o.type === 'ok' ? 'is-ok' : 'is-fix';
      return `<span class="spb-tile ${cls}">${esc(o.ch.toUpperCase())}</span>`;
    }).join('');
    const a = U.align;
    const ipa = SB.primaryIpa(w.phonetic);
    let phon;
    if (a && a.ok && a.pairs.length) {
      phon = `<div class="spb-phon" role="table" aria-label="Harf ve ses eşlemesi">
        <div class="spb-phon-row" role="row">${a.pairs.map(p => `<span class="spb-phon-cell${p.stress === 'primary' ? ' is-stress' : ''}" role="cell"><span class="spb-g">${esc(p.g)}</span><span class="spb-p">${p.p.length ? '/' + esc(p.p.join('')) + '/' : '<em>sessiz</em>'}</span></span>`).join('')}</div>
      </div>
      <p class="spb-muted spb-phon-note">Üstte harfler, altta okunuşları. Vurgulu hece çerçeveli. ${ipa ? `IPA: /${esc(ipa)}/` : ''}</p>`;
    } else {
      const chunks = SB.chunkGraphemes(w.en);
      const toks = SB.tokenizeIpa(w.phonetic).map(t => (t.stress === 'primary' ? 'ˈ' : '') + t.p);
      phon = `<div class="spb-phon"><div class="spb-phon-row">${chunks.map(g => `<span class="spb-phon-cell"><span class="spb-g">${esc(g)}</span></span>`).join('')}</div></div>
      ${toks.length ? `<p class="spb-muted spb-phon-note">Sesler: ${toks.map(t => '/' + esc(t) + '/').join(' · ')}</p>` : '<p class="spb-muted spb-phon-note">Bu kelimenin okunuş (IPA) bilgisi veri tabanında yok; harf öbekleri gösteriliyor.</p>'}`;
    }
    const last = U.session.index + 1 >= U.session.total;
    return `
      <div class="gv-feedback-explanation${res.correct ? ' gv-feedback-correct' : ''} spb-verdict" role="status">
        <p class="gv-feedback-title">${res.correct ? 'Doğru! ' + icon('check') : 'Olmadı — doğru yazılışı inceleyelim'}</p>
        ${U.reviewNote ? `<p class="spb-muted">${esc(U.reviewNote)}</p>` : ''}
      </div>
      ${res.correct ? '' : `<div class="spb-compare"><span class="spb-compare-k">Senin yazdığın</span><div class="spb-board">${mine || '<span class="spb-board-empty">—</span>'}</div></div>`}
      <div class="spb-compare"><span class="spb-compare-k">Doğru yazılış</span><div class="spb-board">${right}</div></div>
      <div class="spb-compare"><span class="spb-compare-k">Harfler ve sesler</span>${phon}</div>
      <div class="sb-actions">
        <button type="button" class="gv-grade-btn" data-spb="say">${icon('speaker', 16)} Kelimeyi dinle</button>
        <button type="button" class="gv-grade-btn" data-spb="spell">${icon('letters', 16)} Harf harf dinle</button>
        <button type="button" class="gv-practice-btn" id="spb-next" data-spb="next">${last ? 'Sonuçları gör' : 'Sonraki kelime'}</button>
      </div>`;
  }

  function summaryHtml() {
    const s = U.summary;
    const reviewIds = store().reviewIds();
    const rows = s.items.map((it, i) => `<li class="sb-row ${it.correct ? 'ok' : 'no'}"><span>${i + 1}. ${esc(it.en)}</span><span>${it.correct ? '✓ doğru' : `✗ “${esc(it.attempt)}”`}</span></li>`).join('');
    const missed = s.items.filter(i => !i.correct).length;
    return `
      <div class="gv-practice sb-summary spb-summary">
        <h2 class="gv-hero-title" id="spb-sum-h" tabindex="-1">Yarışma bitti</h2>
        ${s.total ? `
          <p class="gv-hero-count"><strong>${s.correct}/${s.total}</strong> kelime doğru · en uzun seri <strong>${s.bestStreak}</strong></p>
          <ul class="sb-rows">${rows}</ul>
          ${missed ? `<p class="spb-muted">Yanlış yazılan ${missed} kelime tekrar listene kaydedildi. Bir kelime art arda iki kez doğru yazılınca listeden çıkar.</p>` : ''}
        ` : '<p>Henüz kelime hecelenmedi.</p>'}
        <div class="sb-actions">
          ${reviewIds.length ? `<button type="button" class="gv-continue-btn" data-spb="start" data-id="review">Tekrar listemi çalış (${reviewIds.length})</button>` : ''}
          <button type="button" class="gv-practice-btn" data-spb="start">Yeni yarışma</button>
          <button type="button" class="gv-grade-btn" data-spb="home">Listeler</button>
        </div>
      </div>`;
  }

  // ------------------------------------------------------------------ olaylar
  function onClick(e) {
    const btn = e.target.closest('[data-spb]');
    if (!btn || !container() || !container().contains(btn) || btn.disabled) return;
    const act = btn.getAttribute('data-spb');
    const it = current();
    switch (act) {
      case 'list': U.listId = btn.getAttribute('data-id'); store().saveSettings({ listId: U.listId }); U.focus = `[data-id="${U.listId}"]`; render(); break;
      case 'count': U.count = Number(btn.getAttribute('data-n')) || 10; store().saveSettings({ count: U.count }); U.focus = `[data-n="${U.count}"]`; render(); break;
      case 'start': start(btn.getAttribute('data-id')); break;
      case 'home': home(); break;
      case 'say': if (it) say(it.word.en); break;
      case 'slow': if (it) say(it.word.en, 0.55); break;
      case 'spell': if (it) say(SB.letterSpeech(it.word.en), 0.7); break;
      case 'help': help(btn.getAttribute('data-kind')); break;
      case 'clear': U.typed = ''; U.micMsg = ''; U.focus = '#spb-input'; render(); break;
      case 'mic': toggleMic(); break;
      case 'check': submit(); break;
      case 'next': next(); break;
      case 'finish': finish(); break;
    }
  }

  function onInput(e) {
    if (e.target.id !== 'spb-input') return;
    const clean = SB.normalizeTyped(e.target.value);
    U.typed = clean;
    const board = document.getElementById('spb-board');
    if (board) board.innerHTML = clean ? tilesHtml(clean.split('')) : '<span class="spb-board-empty">Harfler burada görünecek</span>';
  }

  function bindKeys() {
    if (U.keysBound) return;
    U.keysBound = true;
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', (e) => {
      const st = app().getState ? app().getState() : null;
      if (!st || st.currentView !== 'spellingbee' || U.screen !== 'word' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target && e.target.id === 'spb-input' && e.key === 'Enter') { e.preventDefault(); submit(); }
    });
  }

  /** Görünümden çıkarken dinlemeyi ve sesi kapat */
  function onLeave() {
    cancelListening();
    stopAudio();
  }

  window.SPELLINGBEE_UI = { render, onLeave, _state: U };
})();
