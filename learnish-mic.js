/*!
 * LearnishMic — çevrimdışı, tekrar tekrar güvenle çalışan mikrofon dinleme modülü
 * ---------------------------------------------------------------------------
 * Motor : Vosk (Kaldi) WebAssembly — tüm tanıma tarayıcının içinde, ağsız çalışır.
 * Model : vosk-model-small-en-us-0.15 (~40 MB .tar.gz). Bir kez kurulur, IndexedDB'de kalır.
 *
 * "İlk tıklamada çalışıp ikincide bozulma" sorununa karşı tasarım ilkeleri:
 *   1. Model (ağır kısım) uygulama boyunca BİR kez yüklenir; her dinleme için YENİ,
 *      hafif bir tanıyıcı (recognizer) açılır ve dinleme bitince mutlaka kapatılır.
 *   2. Her tıklama yeni bir "oturum" kimliği alır. Eski oturumdan geç gelen hiçbir
 *      olay (ses parçası, sonuç, zamanlayıcı) yeni oturumu etkileyemez.
 *   3. Mikrofon akışı her oturumda yeniden açılır ve sonunda tüm izleri (track) durdurulur;
 *      AudioContext ise tek tanedir, kapatılmaz, yalnızca askıya alınır / sürdürülür.
 *   4. Açık bir durum makinesi vardır: idle → starting → listening → finishing → idle.
 *      Hangi hata olursa olsun "finally" temizliği durumu idle'a döndürür; takılı kalmaz.
 *   5. Bekçi zamanlayıcılar: en uzun dinleme süresi ve son sonucu bekleme süresi sınırlıdır.
 *   6. Sessizlik algılama (VAD): öğrenci konuşup susunca dinleme kendiliğinden biter.
 *
 * Bağımlılık: vendor/vosk-learnish.js (window.Vosk). Başka kütüphane yok.
 */
(function (global) {
  'use strict';

  var DEFAULTS = {
    modelUrl: './models/vosk-model-small-en-us-0.15.tar.gz', // sunucuda bu yolda durursa otomatik kurulur
    modelKey: 'learnish-en-small-015',  // IndexedDB önbellek anahtarı (sürüm değişirse değiştirin)
    maxListenMs: 7000,      // tek dinlemenin üst sınırı
    silenceMs: 1100,        // konuşmadan sonra bu kadar sessizlik → otomatik bitir
    noSpeechMs: 4500,       // hiç konuşma gelmezse bu süre sonunda bitir
    speechRms: 0.015,       // konuşma eşiği (0–1 arası RMS)
    finalTimeoutMs: 3000,   // son sonucu bekleme üst sınırı
    modelLoadTimeoutMs: 600000, // yavaş mobil bağlantıda ~40 MB indirme + açma için geniş pay
    matchThreshold: 0.75,   // beklenen kelime ile benzerlik eşiği
    logLevel: -1
  };

  var STORAGE_FLAG = 'learnishMic.installed.';

  // ---------------------------------------------------------------- yardımcılar
  function normalize(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function levenshtein(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, prev = new Array(n + 1), cur = new Array(n + 1), i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function similarity(a, b) {
    if (!a || !b) return 0;
    return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
  }
  /** Tanınan metni beklenen kelime/ifade ile karşılaştırır. */
  function scoreAgainst(text, expected, threshold) {
    var t = normalize(text), e = normalize(expected);
    if (!e) return { match: null, score: null };
    if (!t) return { match: false, score: 0 };
    var best = similarity(t, e);
    var words = t.split(' '), ew = e.split(' ').length, i;
    for (i = 0; i + ew <= words.length; i++) {       // metin içindeki her pencereyi dene
      best = Math.max(best, similarity(words.slice(i, i + ew).join(' '), e));
    }
    best = Math.round(best * 100) / 100;
    return { match: best >= threshold, score: best };
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function micError(err) {
    var name = err && err.name;
    var msg = {
      NotAllowedError: 'Mikrofon izni verilmedi. Adres çubuğundaki kilit simgesinden izin verin.',
      SecurityError: 'Mikrofon yalnızca https:// veya localhost üzerinden açılabilir.',
      NotFoundError: 'Bu cihazda mikrofon bulunamadı.',
      NotReadableError: 'Mikrofon başka bir uygulama tarafından kullanılıyor.',
      OverconstrainedError: 'Mikrofon istenen ayarları desteklemiyor.'
    }[name];
    var e = new Error(msg || ('Mikrofon açılamadı: ' + (err && err.message || err)));
    e.code = name || 'MicError';
    return e;
  }

  // Ses parçalarını ana iş parçacığına taşıyan küçük AudioWorklet (blob olarak; ayrı dosya gerekmez)
  var WORKLET_SRC =
    "class LearnishTap extends AudioWorkletProcessor{" +
    "constructor(){super();this.buf=new Float32Array(2048);this.n=0;}" +
    "process(inputs){const ch=inputs[0]&&inputs[0][0];if(ch){for(let i=0;i<ch.length;i++){this.buf[this.n++]=ch[i];" +
    "if(this.n===this.buf.length){this.port.postMessage(this.buf,[this.buf.buffer]);this.buf=new Float32Array(2048);this.n=0;}}}return true;}}" +
    "registerProcessor('learnish-tap',LearnishTap);";

  // ---------------------------------------------------------------- IndexedDB (kurulum bayrağı yedeği)
  function lsGet(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, v); } catch (e) { /* yok say */ } }
  function lsDel(k) { try { global.localStorage.removeItem(k); } catch (e) { /* yok say */ } }

  // ---------------------------------------------------------------- ana sınıf
  function LearnishMic(options) {
    this.opts = Object.assign({}, DEFAULTS, options || {});
    this.state = 'idle';
    this._listeners = {};
    this._seq = 0;
    this._session = null;
    this._model = null;
    this._modelPromise = null;
    this._ctx = null;
    this._workletPromise = null;
    var self = this;
    this._onHidden = function () { if (document.hidden && self._session) self.cancel(); };
    if (global.document) document.addEventListener('visibilitychange', this._onHidden);
  }

  LearnishMic.scoreAgainst = scoreAgainst;
  LearnishMic.normalize = normalize;

  LearnishMic.prototype.on = function (type, fn) {
    (this._listeners[type] = this._listeners[type] || []).push(fn);
    return this;
  };
  LearnishMic.prototype.off = function (type, fn) {
    var a = this._listeners[type]; if (!a) return this;
    this._listeners[type] = a.filter(function (f) { return f !== fn; });
    return this;
  };
  LearnishMic.prototype._emit = function (type, detail) {
    (this._listeners[type] || []).slice().forEach(function (fn) {
      try { fn(detail); } catch (e) { console.error('[LearnishMic] dinleyici hatası', e); }
    });
  };
  LearnishMic.prototype._setState = function (s, extra) {
    if (this.state === s) return;
    this.state = s;
    this._emit('state', Object.assign({ state: s }, extra || {}));
  };

  /** Desteklenen ortam mı? */
  LearnishMic.isSupported = function () {
    return !!(global.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia &&
      (global.AudioContext || global.webkitAudioContext) && global.WebAssembly && global.Worker && global.indexedDB);
  };

  /** Model daha önce kuruldu mu? (hızlı ipucu; asıl doğrulama yüklemede yapılır) */
  LearnishMic.prototype.isInstalled = function () {
    return lsGet(STORAGE_FLAG + this.opts.modelKey) === '1';
  };

  // ------------------------------------------------ model yükleme (tek sefer, hata olursa tekrar denenebilir)
  LearnishMic.prototype._loadModelFrom = function (url) {
    var opts = this.opts, Vosk = global.Vosk;
    if (!Vosk || !Vosk.Model) return Promise.reject(new Error('vosk-learnish.js yüklenmemiş.'));
    var keyed = url + '#' + opts.modelKey;        // yamalı Vosk, önbellek anahtarını #'dan sonrasından alır
    return new Promise(function (resolve, reject) {
      var model, done = false;
      var timer = setTimeout(function () { fail(new Error('Model yükleme zaman aşımına uğradı.')); }, opts.modelLoadTimeoutMs);
      function fail(err) {
        if (done) return; done = true; clearTimeout(timer);
        try { model && model.terminate(); } catch (e) { /* yok say */ }
        reject(err);
      }
      try { model = new Vosk.Model(keyed, opts.logLevel); } catch (e) { fail(e); return; }
      model.on('load', function (m) {
        if (done) return;
        if (m.result) { done = true; clearTimeout(timer); resolve(model); }
        else fail(new Error('Model yüklenemedi.'));
      });
      model.on('error', function (m) { fail(new Error('Model hatası: ' + (m && m.error || 'bilinmiyor'))); });
    });
  };

  /**
   * Modeli hazırlar. Sıra: (1) IndexedDB önbelleği, (2) sunucudaki modelUrl.
   * Hiçbiri yoksa e.code === 'MODEL_MISSING' hatası verir → arayüz dosya seçtirmeli (installFromFile).
   */
  LearnishMic.prototype.ensureModel = function () {
    var self = this;
    if (this._model) return Promise.resolve(this._model);
    if (this._modelPromise) return this._modelPromise;
    this._emit('model', { phase: 'loading' });
    this._modelPromise = this._loadModelFrom(this.opts.modelUrl).then(function (model) {
      self._model = model;
      lsSet(STORAGE_FLAG + self.opts.modelKey, '1');
      self._emit('model', { phase: 'ready' });
      return model;
    }, function (err) {
      self._modelPromise = null;                    // başarısız yükleme kilit bırakmaz; sonra tekrar denenebilir
      lsDel(STORAGE_FLAG + self.opts.modelKey);
      // Dosya gerçekten yoksa (404 ya da tek dosya sürümü file://) seçtirmek gerekir; diğer hatalar
      // (bağlantı, zaman aşımı, bellek) geçicidir ve yeniden denenir — kullanıcıya dosya seçtirilmez.
      var msg = String((err && err.message) || err || '');
      var missing = /status: 404/.test(msg) || (global.location && global.location.protocol === 'file:');
      var e = new Error(missing ? 'Çevrimdışı konuşma modeli bulunamadı. Model dosyasını (.tar.gz) bir kez seçin.'
                                : 'Konuşma modeli yüklenemedi: ' + msg);
      e.code = missing ? 'MODEL_MISSING' : 'MODEL_LOAD_FAILED'; e.cause = err;
      self._emit('model', { phase: 'missing', error: e });
      throw e;
    });
    return this._modelPromise;
  };

  /** Kullanıcının seçtiği vosk-model-*.tar.gz dosyasını kurar; sonrası tamamen çevrimdışı. */
  LearnishMic.prototype.installFromFile = function (file) {
    var self = this;
    if (!file) return Promise.reject(new Error('Dosya seçilmedi.'));
    if (this._model) return Promise.resolve(this._model);
    var url = URL.createObjectURL(file);
    this._emit('model', { phase: 'installing' });
    this._modelPromise = this._loadModelFrom(url).then(function (model) {
      self._model = model;
      lsSet(STORAGE_FLAG + self.opts.modelKey, '1');
      self._emit('model', { phase: 'ready' });
      return model;
    }, function (err) {
      self._modelPromise = null;
      self._emit('model', { phase: 'missing', error: err });
      throw err;
    }).finally(function () { URL.revokeObjectURL(url); });
    return this._modelPromise;
  };

  // ------------------------------------------------ ses altyapısı (tek AudioContext, kapatılmaz)
  LearnishMic.prototype._audioContext = function () {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!this._ctx || this._ctx.state === 'closed') {
      this._ctx = new AC();
      this._workletPromise = null;
    }
    return this._ctx;
  };
  LearnishMic.prototype._ensureWorklet = function (ctx) {
    if (!ctx.audioWorklet || typeof AudioWorkletNode === 'undefined') return Promise.resolve(false);
    if (!this._workletPromise) {
      var self = this;
      var url = URL.createObjectURL(new Blob([WORKLET_SRC], { type: 'application/javascript' }));
      this._workletPromise = ctx.audioWorklet.addModule(url)
        .then(function () { return true; }, function () { self._workletPromise = null; return false; })
        .finally(function () { URL.revokeObjectURL(url); });
    }
    return this._workletPromise;
  };

  // ------------------------------------------------ dinleme
  /**
   * Bir kez dinler ve sonucu döndürür.
   * @param {{expected?: string, grammar?: string[]|boolean}} [o]
   *   expected: beklenen kelime/ifade (puanlama için)
   *   grammar : true → yalnızca expected + [unk]; dizi → verilen kelimeler + [unk]
   * @returns {Promise<{text:string, expected:string|null, match:boolean|null, score:number|null,
   *                    words:Array, reason:string, durationMs:number}>}
   */
  LearnishMic.prototype.listen = function (o) {
    o = o || {};
    // Zaten dinliyorsa: ikinci tıklama "durdur" anlamına gelir, yeni oturum açılmaz.
    if (this._session) {
      if (this.state === 'listening') this.stop();
      return this._session.promise;
    }
    var self = this, opts = this.opts;
    var id = ++this._seq;
    var s = { id: id, reason: null, chunks: 0, texts: [], words: [], startedAt: 0 };
    this._session = s;
    this._setState('starting');

    // AudioContext'i kullanıcı hareketinin içinde (ilk await'ten önce) sürdür — iOS/Safari için şart.
    var ctx = this._audioContext();
    var resumeP = ctx.state === 'suspended' ? ctx.resume().catch(function () {}) : Promise.resolve();

    s.promise = (async function () {
      var stream = null, source = null, node = null, sink = null, recognizer = null, timers = [];
      function current() { return self._session === s && s.id === id; }
      try {
        var model = await self.ensureModel();
        if (!current()) throw abortErr();
        await resumeP;
        var useWorklet = await self._ensureWorklet(ctx);
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
          });
        } catch (err) { throw micError(err); }
        if (!current()) throw abortErr();

        // Her oturuma yeni tanıyıcı
        var grammar = null;
        if (o.grammar === true && o.expected) grammar = [normalize(o.expected), '[unk]'];
        else if (Array.isArray(o.grammar) && o.grammar.length) grammar = o.grammar.map(normalize).concat('[unk]');
        recognizer = grammar ? new model.KaldiRecognizer(ctx.sampleRate, JSON.stringify(grammar))
                             : new model.KaldiRecognizer(ctx.sampleRate);
        try { recognizer.setWords(true); } catch (e) { /* eski sürümler */ }

        var finalWaiter = null;
        recognizer.on('result', function (m) {
          if (!current()) return;
          var r = m.result || {};
          if (r.text) { s.texts.push(r.text); }
          if (r.result) { s.words = s.words.concat(r.result); }
          if (finalWaiter) finalWaiter.poke();
        });
        recognizer.on('partialresult', function (m) {
          if (!current() || !m.result || !m.result.partial) return;
          self._emit('partial', { text: m.result.partial });
        });

        // Ses yakalama + sessizlik algılama
        var sr = ctx.sampleRate, heardSpeechAt = 0, lastSpeechAt = 0;
        var finishResolve;
        var finished = new Promise(function (r) { finishResolve = r; });
        s.finish = function (reason) { if (!s.reason) { s.reason = reason; finishResolve(); } };

        function onChunk(buf) {
          if (!current() || s.reason) return;
          s.chunks++;
          try { recognizer.acceptWaveformFloat(buf, sr); } catch (e) { s.finish('error'); return; }
          var sum = 0; for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          var rms = Math.sqrt(sum / buf.length), now = performance.now();
          self._emit('level', { rms: rms });
          if (rms >= opts.speechRms) { if (!heardSpeechAt) heardSpeechAt = now; lastSpeechAt = now; }
          if (heardSpeechAt && now - lastSpeechAt > opts.silenceMs) s.finish('silence');
          else if (!heardSpeechAt && now - s.startedAt > opts.noSpeechMs) s.finish('no-speech');
        }

        source = ctx.createMediaStreamSource(stream);
        if (useWorklet) {
          node = new AudioWorkletNode(ctx, 'learnish-tap', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1 });
          node.port.onmessage = function (ev) { onChunk(ev.data); };
        } else {
          node = ctx.createScriptProcessor(4096, 1, 1);
          node.onaudioprocess = function (ev) { onChunk(new Float32Array(ev.inputBuffer.getChannelData(0))); };
        }
        sink = ctx.createGain(); sink.gain.value = 0;  // grafiği "çekmek" için; hoparlöre ses gitmez
        source.connect(node); node.connect(sink); sink.connect(ctx.destination);

        s.startedAt = performance.now();
        self._setState('listening');
        timers.push(setTimeout(function () { s.finish('max-time'); }, opts.maxListenMs));
        // izin anında geri alınırsa / cihaz çıkarılırsa
        stream.getAudioTracks().forEach(function (t) { t.onended = function () { s.finish('track-ended'); }; });

        await finished;
        if (!current()) throw abortErr();
        self._setState('finishing');

        // Mikrofonu hemen bırak, sonra son sonucu al
        teardownAudio();
        if (s.reason !== 'cancel') {
          finalWaiter = quietWaiter(160, opts.finalTimeoutMs);
          recognizer.retrieveFinalResult();
          await finalWaiter.promise;
        }
        if (s.reason === 'cancel') throw abortErr();

        var text = s.texts.join(' ').replace(/\s+/g, ' ').trim();
        var sc = scoreAgainst(text, o.expected, opts.matchThreshold);
        var result = {
          text: text, expected: o.expected || null, match: sc.match, score: sc.score,
          words: s.words, reason: s.reason, durationMs: Math.round(performance.now() - s.startedAt)
        };
        self._emit('result', result);
        return result;
      } catch (err) {
        if (err && err.code !== 'ABORTED') self._emit('error', err);
        throw err;
      } finally {
        timers.forEach(clearTimeout);
        teardownAudio();
        if (recognizer) { try { recognizer.remove(); } catch (e) { /* yok say */ } }
        if (self._session === s) self._session = null;
        if (!self._session) {
          if (ctx.state === 'running') ctx.suspend().catch(function () {});
          self._setState('idle');
        }
      }

      function teardownAudio() {
        if (node) { try { node.port && (node.port.onmessage = null); node.onaudioprocess = null; node.disconnect(); } catch (e) {} node = null; }
        if (source) { try { source.disconnect(); } catch (e) {} source = null; }
        if (sink) { try { sink.disconnect(); } catch (e) {} sink = null; }
        if (stream) { stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); }); stream = null; }
      }
    })();
    return s.promise;
  };

  function abortErr() { var e = new Error('Dinleme iptal edildi.'); e.code = 'ABORTED'; return e; }

  // Son sonuçlar art arda gelebilir; 'quietMs' boyunca yeni sonuç gelmeyince ya da üst sınırda biter.
  function quietWaiter(quietMs, maxMs) {
    var resolve, t1, t2;
    var p = new Promise(function (r) { resolve = r; });
    function done() { clearTimeout(t1); clearTimeout(t2); resolve(); }
    t2 = setTimeout(done, maxMs);
    return { promise: p, poke: function () { clearTimeout(t1); t1 = setTimeout(done, quietMs); } };
  }

  /** Dinlemeyi şimdi bitirir ve o ana kadar duyulanı sonuç olarak döndürür. */
  LearnishMic.prototype.stop = function () {
    var s = this._session;
    if (!s) return;
    if (s.finish) s.finish('user-stop');
    else this.cancel();                 // henüz dinlemeye başlamadıysa durdurmak = iptal
  };

  /** Dinlemeyi sonuç üretmeden iptal eder (sayfa gizlenince de otomatik çağrılır). */
  LearnishMic.prototype.cancel = function () {
    var s = this._session;
    if (!s) return;
    if (s.finish) s.finish('cancel');
    else { this._session = null; this._setState('idle'); }   // başlatma aşamasındaysa
  };

  /** Tek düğme için: dinlemiyorsa başlatır, dinliyorsa durdurur. */
  LearnishMic.prototype.toggle = function (o) {
    if (this._session) { this.stop(); return this._session ? this._session.promise : Promise.resolve(null); }
    return this.listen(o);
  };

  LearnishMic.prototype.dispose = function () {
    this.cancel();
    if (global.document) document.removeEventListener('visibilitychange', this._onHidden);
    try { this._model && this._model.terminate(); } catch (e) {}
    this._model = null; this._modelPromise = null;
    if (this._ctx) { this._ctx.close().catch(function () {}); this._ctx = null; }
  };

  global.LearnishMic = LearnishMic;
})(typeof window !== 'undefined' ? window : this);
