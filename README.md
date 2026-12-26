# 🌟 Learnish • Çevrimdışı İngilizce Kelime ve Gramer Platformu

**Learnish**, Türk öğrenciler için hazırlanmış; hesap, reklam ve sunucu gerektirmeyen, tamamen tarayıcıda çalışan bir İngilizce çalışma uygulamasıdır. **11.000 benzersiz kelime ve kalıp**, MEB Maarif müfredatına bağlı **gramer bölümü** ve cihaz içinde çalışan **Mentor** ile gelir.

---

## 🏛️ Öğrenme Rotaları

| Rota | İçerik |
|------|--------|
| **🎓 MEB Maarif Modeli** | 817 müfredat kelimesi (5. sınıf için 8 tema, 82 günlük paket). Müfredat 1–12. sınıf için tanımlıdır; uygulamada sınıf seçilebilir. |
| **🎯 YDS & YÖKDİL** | 8.170 akademik kelime ve kalıp (2020–2026 ÖSYM sınavları): edatlı fiiller, phrasal verbs, eşdizimler, bağlaçlar ve cloze (cümle tamamlama) testleri. |
| **🌍 The Oxford 5000** | 5.888 kelime, A1–C1 CEFR seviyeleri ve IPA okunuşları. |

> Bir kelime birden fazla rotada geçebildiği için rota toplamları 11.000'den büyüktür; havuz tekilleştirilmiştir.

## 📚 Bölümler

Kontrol Merkezi, Günün Çalışması, Flashcard, Quiz & Test, Kelime Havuzu, Defterler, İstatistik, **Gramer** (5. ve 6. sınıf; 61 konu, 310 alıştırma), **Soru Bankası** (2. ve 3. sınıf: her birinde 6 temada 300 resimli Türkçe soru; 4. sınıf: 10 ünitede 47 kazanıma bağlı 400 soru; 5. sınıf: 8 temada 3.034, 10 ünitede 300, 2–4. sınıf tekrarında 30, 32 dilbilgisi başlığında 1.088 özgün soru; soru sayısı 1–100 arasında elle yazılabilir; A4 sınav kâğıdı ve cevap anahtarı PDF olarak kaydedilebilir), **Spelling Bee** (dinle, klavyeyle ya da sesle harf harf hecele; harf–ses eşlemesi ve tekrar listesi) ve **Mentor** (çevrimdışı Türkçe koç). İlerleme `localStorage`'da tutulur; dışa/içe aktarılabilir. Telaffuz dinleme (TTS) için tarayıcının Web Speech API'si, telaffuz tanıma için çevrimdışı Vosk motoru (`learnish-mic.js`, `vendor/vosk-learnish.js`; model kurulumu için `models/README.md`) kullanılır.

---

## 📁 Klasör Mimarisi

```
learnish/
├── index.html                      -> Ana uygulama
├── app.css / app.js                -> Tasarım sistemi ve uygulama motoru
├── words-data.js                   -> 11.000 kelimelik birleşik veri tabanı
├── curriculum-data.js              -> 1–12. sınıf MEB müfredatı ve ünite sınıflandırıcı
├── grammar-data.js / grammar.js    -> Gramer konuları, alıştırmalar ve DOM'suz gramer motoru
├── sorubankasi-data.js / sorubankasi-data-grammar.js / sorubankasi-data-2.js / sorubankasi-data-3.js / sorubankasi-data-4.js -> Özgün soru havuzu, dilbilgisi ve 2–4. sınıf soruları (scripts/soru_uretici/build.js üretir, elle düzenlenmez)
├── sorubankasi.js                 -> DOM'suz soru bankası motoru
├── spellingbee.js                  -> Spelling Bee motoru + arayüzü (mikrofon: app.js ortak konuşma motoru)
├── mentor.js                       -> Çevrimdışı Mentor motoru
├── build.py                        -> Veri derleyici ve tek dosya paketleyici
├── Learnish_Tek_Dosya_Web_App.html -> İnternetsiz çalışan tek dosya sürümü (build.py üretir)
├── manifest.json / service-worker.js -> PWA yapılandırması (önbellek sürümünü build.py damgalar)
├── assets/, favicon.png, icon-*.png, logo.svg -> Görseller
├── data/                           -> YDS örnek cümle katmanları (yds_examples*.json)
├── belgeler/                       -> Derleme için JSON kaynakları (ham PDF/Word/Excel yalnızca yerelde)
├── scripts/                        -> Veri hazırlama, doğrulama ve erişilebilirlik araçları
├── tests/                          -> Birim ve uçtan uca testler
├── PRODUCT.md / DESIGN.md          -> Ürün tanımı ve tasarım sistemi
├── Uygulamayı_Başlat.command       -> macOS: yerel sunucu (telefonla aynı Wi-Fi'da test)
└── GitHuba_Gonder.command          -> macOS: paketle, commit'le, main'e gönder (Vercel yayınlar)
```

---

## 🚀 Hızlı Başlangıç

* **Bilgisayarda:** `index.html` veya `Learnish_Tek_Dosya_Web_App.html` dosyasına çift tıklayın.
* **Telefonda:** `Uygulamayı_Başlat.command` dosyasını çalıştırın; ekrandaki yerel IP adresini telefon tarayıcısında açıp **"Ana Ekrana Ekle"** deyin. (http üzerinde mikrofon çalışmaz; konuşma özelliği için https adresini kullanın.)

## 🛠️ Geliştirme

Bağımlılık ve paket yöneticisi yoktur; Python 3 ve Node.js yeterlidir.

```bash
python3 build.py --bundle   # tek dosya sürümünü yeniden üretir, önbellek sürümünü damgalar
python3 build.py --check    # tek dosya sürümü kaynaklarla senkron mu? (uyumsuzsa çıkış kodu 1)
python3 build.py --all      # tam veri tabanı derlemesi (ham kaynak belgeler gerekir)

node scripts/soru_uretici/build.js   # soru havuzunu yeniden üretir; sonra build.py --bundle

node tests/sorubankasi_unit_test.js
node tests/sorubankasi_ui_smoke.js
node tests/spellingbee_unit_test.js
node tests/grammar_unit_test.js
node tests/mentor_unit_test.js
node tests/e2e_test_runner.js
```

Kaynak dosyaları (`app.js`, `app.css`, `index.html`, `*-data.js`) değiştirdikten sonra `python3 build.py --bundle` çalıştırmayı unutmayın; aksi halde tek dosya sürümü eski kalır.

## 🌐 Yayın

`main` dalına gönderilen her değişiklik Vercel tarafından otomatik yayınlanır. Güvenlik başlıkları ve önbellek kuralları `vercel.json` içindedir; yayına girmeyen dosyalar `.vercelignore` ile belirlenir.
