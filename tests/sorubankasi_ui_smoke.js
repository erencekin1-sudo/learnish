// Soru Bankası arayüz entegrasyonu: dosya üzerinde basit denetimler (jsdom yok).
const fs = require('fs'), path = require('path'), assert = require('assert');
const rd = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const app = rd('app.js'), html = rd('index.html'), sw = rd('service-worker.js'), build = rd('build.py');
const t = (name, fn) => { fn(); console.log('ok -', name); };

t("validViews 'sorubankasi' içerir", () => assert.match(app, /const validViews = \[[^\]]*'sorubankasi'/));
t('index.html: veri + motor app.js öncesinde', () => {
  const i = n => html.indexOf('<script src="' + n);
  assert.ok(i('sorubankasi-data.js') > 0 && i('sorubankasi.js') > i('sorubankasi-data.js') && i('app.js') > i('sorubankasi.js'));
  assert.match(html, /<section id="view-sorubankasi" class="view-section"/);
});
t('service-worker iki JS dosyasını önbellekler, görseller çalışma anında', () => {
  assert.match(sw, /'\.\/sorubankasi-data\.js'/); assert.match(sw, /'\.\/sorubankasi\.js'/);
  assert.match(sw, /\/assets\/sb\//); assert.doesNotMatch(sw, /'\.\/assets\/sb\/hiz5/);
});
t('build.py iki JS dosyasını tek dosyaya gömer ve sürüm damgalar', () => {
  assert.match(build, /sorubankasi-data\.js/); assert.match(build, /sorubankasi\\\.js/);
  assert.match(build, /assets = \[[^\]]*'sorubankasi\.js'/);
});
t('yürütme: switchView ve render bağlı', () => {
  assert.match(app, /viewName === 'sorubankasi'\) renderSoruBankasiView\(\)/);
});
t('dilbilgisi verisi: index, SW ve tek dosya', () => {
  const i = n => html.indexOf('<script src="' + n);
  assert.ok(i('sorubankasi-data-grammar.js') > 0 && i('sorubankasi.js') > i('sorubankasi-data-grammar.js'));
  assert.match(sw, /'\.\/sorubankasi-data-grammar\.js'/);
  assert.match(build, /sorubankasi-data-grammar\.js/);
});
t('dilbilgisi bölümü var, onaysız soru anahtarı yok', () => {
  assert.match(app, /SORUBANKASI_DATA_GRAMMAR/);
  assert.match(app, /\['grammar', 'Dilbilgisi'\]/);
  assert.doesNotMatch(app, /Onaysız soruları da göster|showUnreviewed|sbSetUnreviewed/);
});
t('elle yazılan soru sayısı: test ve kâğıt geçersiz sayıyla başlamaz', () => {
  assert.equal((app.match(/count = sbNeedCount\(\)/g) || []).length, 2);
  assert.match(app, /id="sb-custom" type="text" inputmode="numeric"/);
});
t('görsel önbelleği sabit adlı ve activate temizliğinden muaf', () => {
  assert.match(sw, /const SB_IMG_CACHE = 'learnish-sb-img-v1'/);
  assert.match(sw, /caches\.open\(SB_IMG_CACHE\)/);
  assert.match(sw, /key !== CACHE_NAME && key !== SB_IMG_CACHE/);
});
t('soru anahtarları modal açıkken yok sayılır', () => {
  assert.match(app, /_sb\.screen !== 'q' \|\| isAnyModalOpen\(\)/);
});
t('sorubankasi dışına geçince sayaç durur', () => {
  assert.match(app, /viewName !== 'sorubankasi'\) \{ clearInterval\(_sb\.timer\); _sb\.timer = null; \}/);
});
t('2, 3 ve 4. sınıf bankası: index, SW, tek dosya; ayrı kayıt anahtarı', () => {
  const i = n => html.indexOf('<script src="' + n);
  for (const g of [2, 3, 4]) {
    const f = `sorubankasi-data-${g}.js`;
    assert.ok(i(f) > 0 && i('sorubankasi.js') > i(f)); assert.ok(sw.includes(`'./${f}'`) && build.includes(`'${f}'`));
    assert.match(app, new RegExp(`g${g}: \\{ id: 'g${g}', grade: ${g}, suffix: '_${g}', small: true`));
  }
  assert.match(app, /SB_BANKS\['g' \+ getActiveGrade\(\)\] \|\| SB_BANKS\.main/);
  assert.match(app, /lsGet\(k \+ bank\.suffix, null\)/);
});
