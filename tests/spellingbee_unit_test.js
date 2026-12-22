// Spelling Bee motoru: DOM'suz birim testleri (node tests/spellingbee_unit_test.js)
const fs = require('fs'), path = require('path'), assert = require('assert');
const SB = require('../spellingbee.js');
const t = (name, fn) => { fn(); console.log('ok -', name); };

// Gerçek veri tabanı
const ctx = {};
new Function('ctx', fs.readFileSync(path.join(__dirname, '..', 'words-data.js'), 'utf8') + '\nctx.W = WORDS_DATA;')(ctx);
const W = ctx.W;
const word = en => W.find(w => w.en === en);

t('listeler: yalnız tek kelimeler, tekilleştirilmiş', () => {
  for (const l of SB.LISTS) {
    const pool = SB.buildPool(W, l.id);
    assert.ok(pool.length > 100, l.id + ' çok küçük: ' + pool.length);
    assert.ok(pool.every(w => /^[a-z]{3,16}$/.test(w.en)));
    assert.strictEqual(new Set(pool.map(w => w.en)).size, pool.length);
  }
  assert.ok(SB.buildPool(W, 'oxford-A1').every(w => w.cefr === 'A1'));
  assert.deepStrictEqual(SB.buildPool(W, 'yok'), []);
});

t('tekrar listesi havuzu kimliklerle kurulur', () => {
  const pool = SB.buildPool(W, 'review', ['coach', 'night', 'olmayan']);
  assert.deepStrictEqual(pool.map(w => w.en).sort(), ['coach', 'night']);
});

t('oturum seçimi: önce hiç doğru yazılmamışlar', () => {
  const pool = SB.buildPool(W, 'maarif').slice(0, 20);
  const mastered = new Set(pool.slice(0, 15).map(w => w.en));
  const picked = SB.pickSession(pool, 5, { mastered, rng: () => 0.5 });
  assert.strictEqual(picked.length, 5);
  assert.ok(picked.every(w => !mastered.has(w.en)));
});

t('sesli heceleme: harf adları', () => {
  assert.strictEqual(SB.parseSpokenSpelling('see ay tee', 'cat').letters, 'cat');
  assert.strictEqual(SB.parseSpokenSpelling('C A T', 'cat').letters, 'cat');
  assert.strictEqual(SB.parseSpokenSpelling('c-a-t', 'cat').letters, 'cat');
  assert.strictEqual(SB.parseSpokenSpelling('why E S', 'yes').letters, 'yes');
  assert.strictEqual(SB.parseSpokenSpelling('B are E A D', 'bread').letters, 'bread');
  assert.strictEqual(SB.parseSpokenSpelling('double u A T E R', 'water').letters, 'water');
  assert.strictEqual(SB.parseSpokenSpelling('B A double L', 'ball').letters, 'ball');
  assert.strictEqual(SB.parseSpokenSpelling('Q you E E N', 'queen').letters, 'queen');
});

t('sesli heceleme: yarışma kuralı "kelime – harfler – kelime"', () => {
  const r = SB.parseSpokenSpelling('cat C A T cat', 'cat');
  assert.strictEqual(r.kind, 'letters');
  assert.strictEqual(r.letters, 'cat');
  assert.strictEqual(r.heard, 'C-A-T');
});

t('sesli heceleme: yalnız kelime söylenirse heceleme sayılmaz', () => {
  assert.strictEqual(SB.parseSpokenSpelling('cat', 'cat').kind, 'word');
  assert.strictEqual(SB.parseSpokenSpelling('', 'cat').kind, 'empty');
  assert.strictEqual(SB.parseSpokenSpelling('um the', 'cat').kind, 'empty');
});

t('alternatifler: ilk sıradaki esas, harf dizisi kelimeye tercih edilir', () => {
  const best = SB.bestSpokenSpelling(['cat', 'C A T'], 'cat');
  assert.strictEqual(best.kind, 'letters');
  assert.strictEqual(best.letters, 'cat');
  assert.strictEqual(SB.bestSpokenSpelling(['cat'], 'cat').kind, 'word');
});

t('Vosk sözlüğü: harfler, harf adları, komutlar ve hedef kelime', () => {
  const g = SB.speechGrammar('cat');
  for (const w of ['a', 'z', 'double', 'definition', 'sentence', 'repeat', 'cat']) assert.ok(g.includes(w), w);
  // Eş sesli takma adlar çift harfleri birleştiriyordu: sözlükte yalnız tek harfler
  for (const w of ['see', 'bee', 'ee', 'owe', 'aitch']) assert.ok(!g.includes(w), w);
  // Sözlükteki her sözcük çözümleyicide bir harfe, komuta ya da dolguya karşılık gelir
  for (const w of g) {
    const p = SB.parseSpokenSpelling(w, 'cat');
    assert.ok(p.kind !== 'empty' || SB.parseCommand(w) || ['double', 'capital', 'of', 'please', 'type'].includes(w), w);
  }
});

t('sesli komutlar', () => {
  assert.strictEqual(SB.parseCommand('Can I have the definition please'), 'definition');
  assert.strictEqual(SB.parseCommand('use it in a sentence'), 'sentence');
  assert.strictEqual(SB.parseCommand('part of speech'), 'pos');
  assert.strictEqual(SB.parseCommand('could you repeat'), 'repeat');
  assert.strictEqual(SB.parseCommand('C A T'), null);
});

t('karşılaştırma: doğru / yanlış harf / eksik / fazla', () => {
  assert.strictEqual(SB.checkSpelling('Cat', 'cat').correct, true);
  const r = SB.checkSpelling('recieve', 'receive');
  assert.strictEqual(r.correct, false);
  assert.ok(r.errors >= 1);
  const miss = SB.diffSpelling('wter', 'water');
  assert.deepStrictEqual(miss.map(o => o.type), ['ok', 'missing', 'ok', 'ok', 'ok']);
  const extra = SB.diffSpelling('beautifull', 'beautiful');
  assert.strictEqual(extra.filter(o => o.type === 'extra').length, 1);
  assert.strictEqual(SB.checkSpelling('', 'cat').correct, false);
});

t('IPA: ilk okunuş, notlar ve (r) atılır', () => {
  assert.strictEqual(SB.primaryIpa('/ˈɑːnsə(r)  ; US ˈæn- /'), 'ˈɑːnsə');
  assert.deepStrictEqual(SB.ipaVariants('/frəm  strong form frɒm  ; US also frʌm  /'), ['frəm', 'frʌm']);
  assert.deepStrictEqual(SB.tokenizeIpa('/kəʊtʃ/').map(t => t.p), ['k', 'əʊ', 'tʃ']);
  assert.strictEqual(SB.tokenizeIpa('/ˈteɪbl/')[0].stress, 'primary');
});

t('harf–ses eşlemesi: örnek kelimeler', () => {
  const show = en => SB.alignGraphemes(en, word(en).phonetic).pairs.map(p => p.g + '=' + p.p.join('')).join(' ');
  assert.strictEqual(show('night'), 'n=n igh=aɪ t=t');
  assert.strictEqual(show('coach'), 'c=k oa=əʊ ch=tʃ');
  assert.strictEqual(show('station'), 's=s t=t a=eɪ tion=ʃn');
  assert.ok(/^kn=n/.test(show('knowledge')));
  // Her harf tam bir kez kullanılır
  const a = SB.alignGraphemes('photograph', word('photograph').phonetic);
  assert.strictEqual(a.pairs.map(p => p.g).join(''), 'photograph');
});

t('harf–ses eşlemesi: okunuşu olan kelimelerin %98+ güvenilir hizalanır', () => {
  const ws = W.filter(w => SB.isSpellable(w) && SB.tokenizeIpa(w.phonetic).length);
  const ok = ws.filter(w => SB.alignGraphemes(w.en, w.phonetic).ok).length;
  assert.ok(ok / ws.length > 0.98, `${ok}/${ws.length}`);
});

t('okunuşsuz kelime: harf öbekleri', () => {
  assert.deepStrictEqual(SB.chunkGraphemes('night'), ['n', 'igh', 't']);
  assert.deepStrictEqual(SB.chunkGraphemes('ship'), ['sh', 'i', 'p']);
  assert.strictEqual(SB.alignGraphemes('night', '').ok, false);
});

t('tanım ve cümle kelimeyi ele vermez', () => {
  assert.strictEqual(SB.maskWord('Making a cake is easy. I make cakes.', 'make'), '_____ a cake is easy. I _____ cakes.');
  assert.strictEqual(SB.maskWord('The coaches arrived.', 'coach'), 'The _____ arrived.');
  assert.strictEqual(SB.maskWord('She is happier now.', 'happy'), 'She is _____ now.');
  assert.strictEqual(SB.sentenceFor({ example: '2020 YDS/1 · S.55 parça' }), '');
  assert.strictEqual(SB.sentenceFor({ example: 'the head/assistant coach' }), 'the head or assistant coach');
});

t('Copilot incelemesi: kısa sessiz -e ve -y kelimeleri de maskelenir, ilgisiz önekler değil', () => {
  assert.strictEqual(SB.maskWord('Using a pen. The bus is used.', 'use'), '_____ a pen. The bus is _____.');
  assert.strictEqual(SB.maskWord('The flies are here. A flight.', 'fly'), 'The _____ are here. A flight.');
  assert.strictEqual(SB.maskWord('I like making cakes.', 'make'), 'I like _____ cakes.');
});

t('Copilot incelemesi: harf adı olan hedeflerde baştaki harf korunur', () => {
  assert.strictEqual(SB.parseSpokenSpelling('bee ee ee', 'bee').letters, 'bee');
  assert.strictEqual(SB.parseSpokenSpelling('tea ee ay', 'tea').letters, 'tea');
  assert.strictEqual(SB.parseSpokenSpelling('bee b e e bee', 'bee').letters, 'bee');
  assert.strictEqual(SB.parseSpokenSpelling('cat c a t cat', 'cat').letters, 'cat');
});

t('Copilot incelemesi: komut sözcüğü olan kelimenin hecelenmesi komut sayılmaz', () => {
  assert.strictEqual(SB.parseCommand('again a g a i n again', 'again'), null);
  assert.strictEqual(SB.parseSpokenSpelling('again a g a i n again', 'again').letters, 'again');
  assert.strictEqual(SB.parseCommand('can you repeat', 'cat'), 'repeat');
  assert.strictEqual(SB.parseCommand('definition please', 'cat'), 'definition');
});

t('Copilot incelemesi: vurgu hece çekirdeğine kadar yayılır', () => {
  const marks = SB.alignGraphemes('table', '/ˈteɪbl/').pairs.map(p => !!p.stress);
  assert.deepStrictEqual(marks, [true, true, false, false]);
});

t('Copilot incelemesi: arayüz yanıtı ele vermez, ses zamanlayıcısı ve odak korunur', () => {
  const ui = fs.readFileSync(path.join(__dirname, '..', 'spellingbee.js'), 'utf8');
  assert.doesNotMatch(ui, /kelimesini doğru söylediniz/);
  assert.doesNotMatch(ui, /target\[0\]\.toUpperCase\(\)/);
  assert.match(ui, /clearTimeout\(_sayTimer\)/);
  assert.match(ui, /function focusSelector\(node\)/);
  assert.match(ui, /id === 'review'\) \{\s*\n\s*\/\/ Tekrar listesi boşaldı/);
});

t('sözcük türü: İngilizce ve Türkçe etiket', () => {
  assert.deepStrictEqual(SB.partOfSpeech({ pos: 'sıfat' }), { en: 'adjective', tr: 'sıfat' });
  assert.deepStrictEqual(SB.partOfSpeech({ pos: '', desc: 'Fiil (Verb)' }), { en: 'verb', tr: 'fiil' });
  assert.strictEqual(SB.partOfSpeech({ pos: 'kalıp' }), null);
});

t('harf harf okuma metni', () => {
  assert.strictEqual(SB.letterSpeech('cat'), 'C. A. T.');
});

t('depo: yanlış → tekrar listesi; art arda 2 doğru → listeden çıkar', () => {
  const mem = {};
  const st = SB.createStore({ get: k => (k in mem ? mem[k] : null), set: (k, v) => { mem[k] = v; } });
  const w = { en: 'receive' };
  assert.strictEqual(st.recordResult(w, false, 'recieve').inReview, true);
  assert.deepStrictEqual(st.reviewIds(), ['receive']);
  assert.strictEqual(st.review().receive.last, 'recieve');
  assert.strictEqual(st.recordResult(w, true).inReview, true);
  assert.strictEqual(st.recordResult(w, true).inReview, false);
  assert.deepStrictEqual(st.reviewIds(), []);
  const s = st.stats();
  assert.strictEqual(s.words, 3); assert.strictEqual(s.correct, 2);
  assert.deepStrictEqual(s.mastered, ['receive']);
});

t('depo: bozuk kayıt çökertmez', () => {
  const st = SB.createStore({ get: () => '{bozuk', set: () => {} });
  assert.deepStrictEqual(st.review(), {});
  assert.strictEqual(st.stats().words, 0);
});

t('oturum: sıra, seri ve özet', () => {
  const s = SB.createSession([{ en: 'cat' }, { en: 'dog' }, { en: 'sun' }], 'maarif');
  assert.strictEqual(s.answer('cat').correct, true); s.next();
  assert.strictEqual(s.answer('dgo').correct, false); s.next();
  assert.strictEqual(s.answer('sun').correct, true);
  assert.strictEqual(s.next(), false);
  assert.ok(s.done());
  const sum = s.summary();
  assert.strictEqual(sum.total, 3); assert.strictEqual(sum.correct, 2); assert.strictEqual(sum.bestStreak, 1);
  assert.strictEqual(sum.items[1].attempt, 'dgo');
});

// ---- Uygulama entegrasyonu (dosya denetimleri; jsdom yok)
const rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const app = rd('app.js'), html = rd('index.html'), sw = rd('service-worker.js'), build = rd('build.py');
t("entegrasyon: rota, görünüm, betik sırası, SW ve tek dosya", () => {
  assert.match(app, /const validViews = \[[^\]]*'spellingbee'/);
  assert.match(app, /viewName === 'spellingbee' && window\.SPELLINGBEE_UI\) window\.SPELLINGBEE_UI\.render\(\)/);
  assert.match(app, /viewName !== 'spellingbee' && window\.SPELLINGBEE_UI\) window\.SPELLINGBEE_UI\.onLeave\(\)/);
  assert.match(html, /<section id="view-spellingbee" class="view-section"/);
  const i = n => html.indexOf('<script src="' + n);
  assert.ok(i('words-data.js') > 0 && i('spellingbee.js') > i('words-data.js') && i('app.js') > i('spellingbee.js'));
  assert.match(sw, /'\.\/spellingbee\.js'/);
  assert.match(build, /assets = \[[^\]]*'spellingbee\.js'/);
  assert.match(rd('Learnish_Tek_Dosya_Web_App.html'), /window\.SPELLINGBEE_UI = /);
});
t('entegrasyon: mikrofon yalnız ortak motor üzerinden (kendi tanıyıcısı yok)', () => {
  const spb = rd('spellingbee.js');
  assert.doesNotMatch(spb, /new\s+(webkit)?SpeechRecognition|getUserMedia/);
  assert.match(app, /speech: \{\s*\n\s*start: \(opts\) => startSpeechSession\(opts\)/);
  assert.match(app, /mic\.listen\(Array\.isArray\(opts\.grammar\)/);
});
t('entegrasyon: yedekleme ve sıfırlama spb_* anahtarlarını kapsar', () => {
  assert.match(app, /spellingBeeReview: readJSONKey\('spb_review'\)/);
  assert.match(app, /\['spb_review', ud\.spellingBeeReview\]/);
  assert.ok((app.match(/'spb_review', 'spb_stats'\]/g) || []).length >= 2);
});

// ---- Mikrofon modeli: canlı sitede kendiliğinden yüklenmeli
t('CSP Vosk motorunun çalışmasına izin verir (unsafe-eval), aksi halde model hiç yüklenmez', () => {
  const vercel = JSON.parse(rd('vercel.json'));
  const csp = vercel.headers.flatMap(h => h.headers).find(h => h.key === 'Content-Security-Policy').value;
  assert.match(csp, /script-src [^;]*'unsafe-eval'/);
  assert.match(csp, /worker-src [^;]*blob:/);
});
t('model arka planda önceden hazırlanır; bağlantı hatası "dosya seç" demez', () => {
  assert.match(app, /function preloadSpeechModel\(\)/);
  assert.match(app, /requestIdleCallback\(preloadSpeechModel/);
  assert.match(app, /if \(c === 'MODEL_LOAD_FAILED'\) return 'model-failed';/);
  const mic = rd('learnish-mic.js');
  assert.match(mic, /e\.code = missing \? 'MODEL_MISSING' : 'MODEL_LOAD_FAILED'/);
  assert.match(mic, /modelLoadTimeoutMs: 600000/);
});
