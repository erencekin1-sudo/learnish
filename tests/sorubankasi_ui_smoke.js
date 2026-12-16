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
t('dilbilgisi bölümü ve onaysız soru anahtarı', () => {
  assert.match(app, /SORUBANKASI_DATA_GRAMMAR/);
  assert.match(app, /Dilbilgisi konuları/);
  assert.match(app, /Onaysız soruları da göster/);
  assert.match(app, /showUnreviewed/);
});
t('sorubankasi dışına geçince sayaç durur', () => {
  assert.match(app, /viewName !== 'sorubankasi'\) \{ clearInterval\(_sb\.timer\); _sb\.timer = null; \}/);
});
