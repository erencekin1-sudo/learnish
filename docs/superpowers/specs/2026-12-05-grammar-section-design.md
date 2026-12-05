# Gramer Bölümü (Tasarım)

Tarih: 2026-12-05 · Durum: taslak (onay bekliyor)

## 1. Amaç ve neden

Learnish şu an yalnızca kelime öğretiyor. Bu iş, uygulamaya üçüncü büyük bölüm olarak bir **gramer çalışması** ekliyor: Maarif tarafında (2.–12. sınıf MEB müfredatı) çocuklara, YDS/YÖKDİL tarafında yetişkin sınav adaylarına, **farklı şekillerde**. Kullanıcının sözleriyle: "Bunun için çığır açmalı" — bu, uygulamanın üçüncü büyük yeteneği, Mentor 2.0'ın (ayrı onaylı proje) yanına eklenen ikinci büyük yetenek.

Bu iş iki aşamalı: **(1) bu planda mimari + Maarif 5. sınıf içeriği**, **(2) sonraki aşamada** 6./9./10. sınıf içeriği ve kullanıcının vereceği kaynakça kitaptan YDS/YÖKDİL içeriği. Bu belge yalnızca (1)'i kapsar; (2) ayrı bir içerik işidir, bu planın hedef dışı bölümünde.

## 2. Hedefler

- Ana sayfanın "Hızlı Erişim" ızgarasına yeni bir **"Gramer"** kutucuğu (mevcut 9 kutucuğun yanına: Günlük, Kartlar, Quiz, Tekrar, Hatalar, Defterler, Sözlük, Telaffuz, PDF).
- Yeni bir ekran (`#view-grammar`), nav çubuğunda **yeni bir sekme olmadan** (bkz. §5, Yaklaşım A neden elendi).
- Ekran, aktif modüle (maarif/yds) göre farklı davranır:
  - **Maarif:** aktif sınıfın (yalnızca 5, 6, 9, 10 — bkz. §3) gramer yapıları, MEB temasına göre gruplu bir liste. Bir yapıya dokunulunca: başlık, Türkçe açıklama, 2–3 örnek cümle, "Alıştır" düğmesi.
  - **YDS/YÖKDİL:** aynı ekran, aynı akış; ama bu planda içerik yok (bkz. §3), dürüst bir "hazırlanıyor" boş durumu gösterilir.
- "Alıştır" düğmesi, o gramer yapısı için 3–5 soruluk bir pratik oturumu açar: cümle + boşluk/seçim, çoktan seçmeli şıklar, anında doğru/yanlış geri bildirimi ve kısa açıklama.
- Gramer ilerlemesi kalıcı olarak saklanır: her yapı için deneme/doğru sayısı ve "pekişti" durumu (3 üst üste doğru). Kendi ayrı deposu vardır (bkz. §6 — kelime SRS/Hata Defteri ile karıştırılmaz).
- Maarif 5. sınıfın tüm gramer yapıları (müfredat verisinden çıkan ham liste, bkz. §7) gerçek içerikle (Türkçe açıklama + örnek + alıştırma soruları) doldurulur.
- Gramer kalıcı veri dışa/içe aktarmaya (`exportProgress`/`importProgress`) ve "ilerlemeyi sıfırla"ya dahil edilir.
- Tek dosya sürümü ve çevrimdışı çalışma korunur: yeni veri dosyası `build.py` ile pakete girer, hiçbir ağ isteği yok.

## 3. Hedef dışı

- **6., 9., 10. sınıf gramer içeriği.** Mimari ve şablon bu sınıfları da destekleyecek şekilde kurulur (müfredat verisinde bu sınıflarda da "Use of X" yapıları var, bkz. §7), ama gerçek Türkçe açıklama/örnek/alıştırma yazımı bu planın dışında — aynı şablonla hemen ardından gelecek bir sonraki iş.
- **YDS/YÖKDİL gramer içeriği.** Kullanıcı kaynakça bir kitap verecek; bu iş o kitap gelmeden içerik yazmıyor. Ekran ve motor YDS için de çalışır ama liste boştur.
- **2., 3., 4., 7., 8., 11., 12. sınıflar.** Müfredat verisinde bu sınıflarda kullanılabilir gramer yapısı adı yok (bkz. §7); ileride (kaynak bulununca) eklenebilir.
- **Mentor entegrasyonu.** Mentor 2.0 projesi zaten büyük ve onaylı; gramer ona şimdilik bağlanmıyor. Mentor'un gramer anlatması/sorması ayrı bir iş.
- **İstatistik ekranına gramer kartı.** Gelecekte eklenebilir, bu planda yok.
- **Yeni nav sekmesi.** Bilerek yapılmıyor (bkz. §5).
- **Gramer için SM-2 tarzı aralıklı tekrar.** Bilerek yapılmıyor (bkz. §6, basit ustalık takibi tercih edildi).

## 4. Anti-hedefler

- Yeni ekranın nav çubuğuna bir sekme eklemesi (masaüstünde 7 sekmenin tek satıra sığması hedefiyle çakışır, `docs/onizleme/PROMPT.md`).
- Gramer pratik sonuçlarının kelime Hata Defteri'ne (`STATE.userData.mistakes`) veya kelime SRS'ine (`STATE.userData.srs`) yazılması — id çakışması riski (bkz. §6).
- YDS tarafında, kitap gelmeden uydurma/genel bilgiden gramer içeriği yazılıp sonra atılması.
- 6./9./10. sınıf için eksik ya da yarım içerik; ya tam doldurulur ya da bu planda hiç gösterilmez (sınıf seçicide sadece 5, 6, 9, 10 görünür; onlardan 6/9/10 bu planda içeriksiz kalacağı için ekranda **yalnızca 5. sınıf** aktif olur — bkz. §7).
- Ağ isteği, harici kaynak.

## 5. Yaklaşımlar (kullanıcıyla netleşti)

1. **Ayrı "Gramer" sekmesi.** En görünür ama 8. sekme olur (tek-satır hedefiyle çakışır) ve ilerleme/SRS sıfırdan yazılmalı.
2. **Mevcut ekranlara gömülü, ayrı ekran yok.** En az kod ama gramerin kendi "ders" alanı olmaz, öğrenci kuralı önce öğrenemeden soruyla karşılaşır.
3. **Hibrit (seçildi).** Kendi ekranı var (ders + örnek), pratik sorularını kavramsal olarak quiz deneyimine benzeyen ayrı bir motor üretir. 8. sekme açmadan, Ana Sayfa'nın hızlı erişim ızgarasından ulaşılır.

Seçim: **3.** Gerekçe: hem öğretici hem mevcut görsel dile uygun, nav çubuğuna dokunmuyor.

Bu seçimin üstüne, kodu inceledikten sonra iki alt karar (Claude'un çağrısı):
- **Pratik motoru ayrı yazılır, mevcut quiz motoruna eklenmez.** Mevcut YDS "Cümle Tamamlama" modu kelime testi (boşluğa hangi kelime gelir), gramer testi değil (boşluğa hangi yapı/çekim gelir). `pickDistractors`/`handleQuizAnswer` kelime nesnesine sıkı bağlı (`app.js:8329` civarı, Mentor 2.0'ın birleşmesinden sonraki satır numarası). Görsel dil (kart, buton stilleri) aynı kalır, kod ayrı.
- **İlerleme kaydı ayrı depoda.** `recordMistake`/`calculateSRS` kelime id'si bekliyor (`app.js:2106`, `app.js:2754`); gramer yapı id'leri aynı sayı uzayını paylaşırsa çakışabilir. Gramer kendi `mk_grammar_progress` anahtarında tutulur.

## 6. İlerleme modeli

- Depolama: `mk_grammar_progress` → `{ [grammarPointId]: { attempts, correct, consecutiveCorrect, mastered:boolean, lastSeen:'YYYY-MM-DD' } }`.
- Ustalık kuralı: bir pratik oturumunda bir soruya doğru cevap `consecutiveCorrect++`; yanlış cevap `consecutiveCorrect = 0`. `consecutiveCorrect >= 3` olunca `mastered = true`. (SM-2 hesaplaması yok — gramer kalıp sayısı kelimeden çok daha az ve iş "ezber" değil "kavrama"; ekstra bir aralıklı-tekrar matematiği kurmak bu aşamada gereksiz karmaşıklık.)
- `exportProgress`/`handleImportFile`/`resetProgress` bu anahtarı da kapsar (Mentor planındaki `mk_mentor_log`/`mk_mentor_flags` ile aynı desen).

## 7. Veri: ne var, ne yazılacak

Müfredat verisi (`curriculum-data.js`) her ünitenin `functions` alanında `"-Use of <isim>: <amaç>."` biçiminde cümleler içeriyor. İncelemenin sonucu:

| Sınıf | Ünite sayısı | "Use of X" cümle sayısı | Düzenli ayrıştırılabilen |
|---|---|---|---|
| 5 | 8 | 31 | 29 |
| 6 | 8 | 2 | 2 |
| 9 | 8 | 15 | 12 |
| 10 | 8 | 40 | 39 |

(2, 3, 4, 7, 8, 11, 12. sınıflarda bu kalıp hiç yok ya da anlamlı sayıda değil — bu yüzden hedef dışı.)

Bu alan yalnızca **İngilizce isim + amaç cümlesi** veriyor (ör. "Use of the Simple Present Tense: Asking preferences about activities"). Türkçe açıklama, örnek cümle ve alıştırma sorusu **yok** — bunlar yazılacak.

İki adımlı üretim:
1. **Otomatik çıkarım** (build.py'ye eklenecek bir adım): `curriculum-data.js`'teki 5/6/9/10. sınıf ünitelerinin `functions` alanından ham liste çıkarılır → `belgeler/grammar_candidates_meb.json` (grade, unitNum, unitTitleTr, rawTitle, rawPurpose). Bu, 2, 3, 4, 7, 8, 11, 12. sınıflar ve YDS için **boş** kalır (kaynak yok).
2. **El yazımı zenginleştirme**: Bu ham listenin üstüne, her kayıt için Türkçe başlık, Türkçe açıklama, 2–3 örnek cümle (mümkünse o ünitenin kendi hedef kelimelerinden, `words-data.js`'teki `example` alanlarıyla tutarlı) ve 3–5 alıştırma sorusu eklenir. Bu plan, bu zenginleştirmeyi **yalnızca 5. sınıfın 29 kalemi için** yapar.

Nihai veri dosyası `grammar-data.js` (yeni, `words-data.js`/`curriculum-data.js` ile aynı katmanda):

```
GrammarPoint   = { id, module:'maarif'|'yds', grade?, unitNum?, unitTitleTr?, titleEn, titleTr, explanationTr, examples:[{en,tr}] }
GrammarItem    = { id, grammarPointId, prompt, blankSentence?, options:[{text, correct:boolean}], explanationTr }
```

`module:'yds'` için şimdilik hiç kayıt yok; ekran bunu "YDS/YÖKDİL gramer içeriği hazırlanıyor" boş durumuyla karşılar.

## 8. Ekran akışı (metin taslağı)

```
[Ana Sayfa → Hızlı Erişim] "Gramer" kutucuğu → #view-grammar

Maarif, 5. sınıf aktifken:
  ─────────────────────────────
  GRAMER · 5. SINIF
  ─────────────────────────────
  TEMA 1 · Okul Yaşamı            (ünite başlığı, müfredat verisinden)
    ▸ Simple Present Tense — Tercih sorma         [pekişti ✓ | 2/3]
    ▸ Mustn't & Can't — Yasak/zorunluluk           [yeni]
    ▸ To Be (şimdiki zaman) — Durum/kimlik         [yeni]
    ...
  TEMA 2 · Sınıf Yaşamı
    ▸ There is / There are — Varlık belirtme        [yeni]
    ...

Bir yapıya dokununca:
  ─────────────────────────────
  Simple Present Tense
  "Tercihleri sormak ve ifade etmek için kullanılır."
  Örnekler:
    - Do you like playing football? (Futbol oynamayı sever misin?)
    - She doesn't like spicy food. (O baharatlı yemek sevmez.)
  [ Alıştır → ]

Alıştır sonrası (3 soru):
  Soru 2/3: "____ you like reading books?"
  ( ) Does   ( ) Do   ( ) Are   ( ) Is
  → Doğru! "Do" kullanılır çünkü özne "you".

Modül YDS iken:
  ─────────────────────────────
  GRAMER · YDS & YÖKDİL
  ─────────────────────────────
  Bu bölümün içeriği hazırlanıyor. Yakında burada olacak.
```

## 9. Kısıtlar

- Saf istemci tarafı JS, bağımlılıksız, mevcut kod stiline uygun (ES2017).
- Tek dosya sürümü: `build.py`'nin `bundle_single_file`, `check_bundle_sync` ve `stamp_asset_versions` fonksiyonlarına `grammar-data.js` eklenmeli (Mentor planındaki `mentor.js` ekleme deseninin aynısı).
- `service-worker.js`'nin `ASSETS_TO_CACHE` listesine `./grammar-data.js` eklenmeli.
- Erişilebilirlik: mevcut quiz ekranındaki gibi klavye ile tam kullanım, `aria-live` geri bildirim, `prefers-reduced-motion`, açık/koyu tema, AA kontrast.
- `switchView('grammar')` nav çubuğunda hiçbir butonu aktif etmez (mevcut `executeSwitchView` davranışı, `app.js:8067` civarı, `data-view="grammar"` olan bir `.nav-btn` olmadığı için zaten sorunsuz çalışır) — bu kabul edilebilir, ekrana nav'dan değil Ana Sayfa kutucuğundan girilir.
- Mevcut e2e testleri (Mentor 2.0'ın eklediği testler dahil, şu an `app.js` 10.069 satır) geçmeye devam eder.

## 10. Kurucuya bırakılanlar

- Gramer listesi ekranının tam CSS/yerleşim ayrıntıları (DESIGN.md'ye uyarak; nihai görsel cila ayrı adımda).
- Alıştırma soru tiplerinin tam karışımı (boşluk doldurma / çoktan seçmeli çekim / doğru-yanlış) — yukarıdaki kısıtlar içinde.
- 5. sınıfın 29 gramer yapısı için yazılacak Türkçe açıklama ve örnek cümlelerin tam metni (bu belgenin ilkelerine uygun: çocuk dili, MEB temasına uygun örnekler).
- Test kapsamı: yeni `grammar.js` (ya da app.js içine eklenecek bölüm) için birim testleri, e2e testleri.

## 11. Kurucu kontrolünden sonra verilen kararlar (Claude'un kararları — gözden geçir)

1. **Sınıf seçici global değil, yerel.** Gramer ekranındaki sınıf seçici mevcut `switchGrade()` (`app.js:3691`) fonksiyonunu **çağırmaz** — o fonksiyon `STATE.selectedGrade`'i, `STATE.activeModule`'ü, `STATE.currentDay`'i değiştirip Günlük/Quiz ekranlarını da sessizce başka bir sınıfa taşır. Gramer ekranı kendi yerel durumunu (`STATE.grammarViewGrade`) tutar: ekran açılırken `STATE.selectedGrade` değeri `{5,6,9,10}` içindeyse ondan başlar, değilse 5'ten (tek içerikli sınıf) başlar. Burada sınıf değiştirmek yalnızca Gramer ekranının kendi listesini değiştirir; ana uygulamanın sınıfını etkilemez. Böylece bir öğrenci 5. sınıfta günlük çalışırken Gramer'den "9. sınıfa göz atsa" bile Günlük/Quiz ekranları 5. sınıfta kalır.
2. **"Pekişti" sayacı oturumlar arası sürer, yalnızca yanlış cevapla sıfırlanır.** `consecutiveCorrect`, bir pratik oturumuna özel değildir: doğru cevapta artar, yanlış cevapta sıfırlanır, oturum bitse/başlasa da değeri saklanır. Yani öğrenci bugün 2 doğru yapıp çıksa, iki gün sonra tekrar açıp 1 doğru yapsa yapı "pekişti" sayılır — aradaki tek koşul, hiçbir yanlış cevabın araya girmemiş olmasıdır. Bu bilerek böyle: gramer "ezber" değil "kavrama" işi, aynı oturumda 3 soru zorunluluğu yapay bir kısıt olurdu.
3. **Oxford ve "Tüm Kütüphane" modüllerinde Gramer, YDS'nin boş durumunu paylaşır.** Aktif modül `oxford` veya `all` olduğunda Gramer ekranı/kutucuğu YDS ile aynı "İçerik hazırlanıyor" boş durumunu gösterir (Oxford 5000 saf kelime dağarcığı, gramer eşlemesi hiç yok; `all` tek bir sınıf/taksonomiye bağlı değil). Ana sayfanın modül-başlık eşlemesiyle (`app.js:8097` civarındaki `modTitles` nesnesi) aynı desende, ayrı bir dallanma mantığı icat edilmez.
