# 6. Sınıf Gramer Modülü (Tasarım)

Tarih: 2026-12-08 · Dal: `claude/grammar-grade6` · Durum: onay bekliyor
Bağlam: `2026-12-08-grammar-grade5-lesson-depth-design.md` (veri sözleşmesi ve ders ekranı — aynen
kullanılacak), `DESIGN.md`, `curriculum-data.js`, `İNGİLİZCE (2-8. SINIF) TASLAK YILLIK ÇERÇEVE
PLAN.xlsx` (ŞÖK), `belgeler/els_english_grammer.pdf`, `Grammar and Voc. Destination C1-C2.pdf` (yön)

## Amaç ve neden

5. sınıfın 31 yapısı bitti. Modülde **6. sınıfa ait tek kayıt yok**: bu tur hem 30 dersi hem de
alıştırma bankasını sıfırdan yazıyor.

Öğretmenin tarifi: sınıf ilerledikçe cümleler uzuyor, edat kullanımı artıyor, bağlaçlar devreye
giriyor ve konular birbirine sarmalanıyor. Varış noktası Destination C1-C2 düzeyi — orada alıştırma
artık tek cümlede değil, bir okuma parçasının içinde geçiyor ve yakın anlamlılar arasında ayrım
isteniyor. 6. sınıf o merdivenin ilk basamağı: aynı konular, bir tık daha karmaşık, ama hâlâ 6. sınıf
öğrenme çıktılarının içinde.

## Ölçülen zorluk basamağı

ŞÖK Excel'inin kendi örnek cümleleri (5. sınıf 16 cümle, 6. sınıf 68 cümle):

| Ölçü | 5. sınıf | 6. sınıf | Bizim 6. sınıf hedefimiz |
|------|----------|----------|--------------------------|
| Ortalama cümle uzunluğu | 6,5 kelime | 8,8 kelime | 8–14 kelime |
| Bağlaç içeren cümle oranı | %6 | %19 | her derste en az 1 cümle |
| Cümle başına edat | 0,5 | 1,5 | ortalama ≥ 1,2 |

Excel'in 6. sınıf kelime başlığı zaten "Target Vocabulary in Use **(with revisional vocabulary)**"
diyor: MEB'in kendisi tekrar üzerine inşa ediyor. Örnek: 5. sınıf `She is from Türkiye.` yazarken,
6. sınıf `I brush my teeth every morning, but today I am brushing them after breakfast.` diyor —
aynı iki zaman, tek cümlede karşı karşıya.

## Hedefler

1. **30 yapı, 8 ünite.** Kapsam `CURRICULUM_DATA['6'].units[].functions` alanından:
   U1 geniş zaman · sıklık zarfları · nesne zamirleri (3) ·
   U2 şimdiki zaman · şimdiki/geniş ayrımı · her ikisinin soru ekleri · iyelik sıfatları · zarf sırası ·
   how often (6) ·
   U3 have/has got · whose · karşılaştırma ve en üstünlük (3) ·
   U4 gelecek için şimdiki zaman · gelecek için geniş zaman · when/while · which · dönüşlü zamirler (5) ·
   U5 geçmiş zaman (was/were) · why-when · gerund ve mastar · geçmiş zaman soru ekleri (to be) ·
   edatlar (5) ·
   U6 geçmiş zamanın kullanımı · düzenli fiillerde soru ekleri (2) ·
   U7 geçmiş zaman · düzensiz fiillerde soru ekleri · must ve have to (3) ·
   U8 be going to · will (tahmin) · gelecek zaman soru ekleri (3).
2. **Veri sözleşmesi aynı.** 5. sınıfta kullanılan alanlar birebir: `explanationTr`, `formTable`,
   `usageTr`, 6 `examples`, `pitfallTr`. Yeni alan yok, ders ekranı değişmiyor.
3. **Alıştırma bankası.** Yapı başına 5 çoktan seçmeli soru (~150), 5. sınıftaki şema ve stil.
4. **Zorluk basamağı ölçülür.** Yukarıdaki üç hedef yazarken uygulanır.
5. **Seviye raporu.** `scripts/grammar_vocab_report.js` genişler: sınıf başına ortalama cümle
   uzunluğu, bağlaçlı cümle oranı, cümle başına edat ve havuz dışı kelimeler. 7–8. sınıfta aynı
   cetvel kullanılacak.
6. **Sınıf seçici ilk kez gerçek veriyle görünür.** `grammarCurrentGrade()` zaten `STATE.selectedGrade`
   ile uyumlu (rota 6. sınıfsa gramer de 6. sınıf açılır) ve `.gv-grade-switcher` hazır — ama bugüne
   kadar iki sınıfla hiç çizilmedi. Tarayıcıda doğrulanır.

## Hedef dışı

- Ders ekranı, veri sözleşmesi, yeni alan, yeni soru tipi.
- 7–12. sınıf içeriği.
- Destination C1-C2'nin OCR'lanması: 314 sayfa taranmış, metin katmanı yok. Yalnız yön kaynağı.
- 5. sınıf içeriğine dokunmak (ortak konular 6. sınıf için ayrı kayıt olarak yazılır).
- `grammar.js` ilerleme modeli ve `build.py`.

## Anti-hedefler

- **5. sınıf dersinin kopyası.** Konuların yarısı tekrar; aynı cümlelerle yazılırsa sarmalın tamamı
  çöker ve 6. sınıf öğrencisi geçen yılki dersi okur.
- **Zorluğu "daha zor kelime" sanmak.** Ölçü cümlenin yapısı: uzunluk, bağlaç, edat. Kelime havuzu
  MEB'in verdiğiyle sınırlı kalır.
- **A2'yi aşmak.** Perfect tense, edilgen çatı, sıfat cümlecikleri 6. sınıf çıktılarında yok; "daha
  zor olsun" diye eklenmez.
- Kitap metninin birebir kopyalanması (telif).

## Kısıtlar

- Kapsam kaynağı `CURRICULUM_DATA['6'].units[].functions`'tır. `belgeler/grammar_candidates_meb.json`
  6. sınıf için 30 yapıdan yalnız 2'sini yakalamış; **kullanılmayacak**.
- id şeması: `GRAMMAR_POINTS` 601–630, `GRAMMAR_ITEMS` 60101…63005 (5. sınıftaki kalıbın aynısı).
- Serbest kelime havuzu: o ünitenin `targetVocab`'ı + 6. sınıfın tüm üniteleri + **5. sınıfın tamamı**
  (müfredat "revisional" diyor) + işlev sözcükleri.
- ELS kapsamı bu sefer iyi: geçmiş zaman 1-9/1-10, gerund/mastar 6-1…6-13, edatlar 11-1…11-4,
  must/have to 2-6/2-7, will ve going to 1-26/1-27, soru ekleri 5-23, dönüşlü zamirler 9-18.
  Karşılığı zayıf olanlar: `whose`, `which`, `how often` — bunlar genel dilbilgisiyle yazılır ve
  eşleme tablosunda işaretlenir.
- Test koşucusunun mock DOM kısıtları aynı: doğrulamalar HTML dizgisi üzerinde.
- Düz tarayıcı JS, `build.py --bundle` ile paket ve `?v=` damgası yenilenir.
- Yeni üç alan `escapeHtml`'den geçer; `explanationTr` ve `examples` escape'siz kalır, içerik ham
  `<` `>` içermez.

## Yaklaşımlar

**A — Ölçülür kural. (seçilen)** Zorluk basamağı üç sayıyla tanımlanır ve seviye raporu betiği
sapmayı gösterir. Betik zaten var, üstüne üç ölçü eklemek küçük iş; karşılığında 7–8. sınıfta
"biraz daha zor yazdım" demek yerine aynı cetvele bakılır.

**B — Yalnız yazım kılavuzu.** Kural tasarım belgesinde kalır, kontrol öğretmenin okumasına düşer.
En az iş, ama sonraki sınıflarda elde ölçü kalmıyor. Elendi.

**C — Karşılaştırma satırı.** Ortak konuların kalıp tablosuna "5. sınıfta böyleydi, 6. sınıfta şöyle"
satırı eklenir. Sarmal öğrenciye görünür olur; ama uygulamayı 5. sınıfta kullanmamış çocuk için
anlamsız bir satır ve tabloyu uzatıyor. Elendi.

Seçim: **A** (öğretmenin kararı, 2026-12-08).

## Ortak konularda 6. sınıf farkı

Konunun yarısı 5. sınıfta da var. Fark cümlenin yapısında kurulur, kuralın kendisinde değil:

| Konu | 5. sınıf cümlesi | 6. sınıf cümlesi |
|------|------------------|------------------|
| Geniş zaman | `The shop opens at nine.` | `Our class leader always greets the teachers before the lesson starts.` |
| Soru ekleri | `You like books, don't you?` | `They study in the library every day after school, don't they?` |
| Karşılaştırma | `The castle is older than the mosque.` | `My cousin is more hardworking than her sister, but she is the quietest person in the family.` |

Kural: 6. sınıf cümlesi ya bir yan cümle, ya ikinci bir edat öbeği, ya da bir zarf taşır.

## Builder'a bırakılanlar

- 30 yapı için ELS bölüm eşleme tablosu (`belgeler/els_section_index.json` hazır).
- Ünite sırası ve commit bölütleme; ünite 1–2 bitince öğretmene gösterilir (9 yapı, en zorları orada:
  şimdiki/geniş ayrımı, iki tür soru eki, zarf sırası).
- Soru üretim stili: 5. sınıftaki dağılım (3 boşluk doldurma + 1 Türkçe→İngilizce + 1 kavram sorusu).
- Hangi ortak konuda hangi uzantının kullanılacağı (yan cümle mi, edat öbeği mi, zarf mı).

## Doğrulama

- `tests/grammar_unit_test.js`: 601–630 için veri sözleşmesi (5. sınıftaki testin kapsamı genişler),
  6. sınıf toplam 30 yapı, id'ler tekil, her yapının 5 sorusu, her soruda tek doğru şık.
- Seviye raporu: 6. sınıf ortalaması hedef aralıkta mı — **rapor, test değil**; eşik kırmızıya düşerse
  cümleler sadeleştirilir ya da uzatılır.
- `tests/e2e_test_runner.js`: iki sınıf varken sınıf seçici basılır, tıklayınca liste o sınıfın
  ünitelerine geçer, 5. sınıf ilerlemesi bozulmaz.
- `python3 build.py --check` + tam takım + tarayıcıda 375/800/1280px, açık ve koyu tema.
- İçeriğin kendisi: öğretmenin okuması. Testler alan doluluğunu doğrular; ölçüleri rapor gösterir,
  pedagojik isabeti ikisi de doğrulamaz.

## Öğretmenin yazım kuralları (2026-12-08, ünite 1-2 sonrası)

Öğretmen ünite 1-2'yi gördükten sonra yazım kurallarını yazılı olarak verdi. 6. sınıf için
geçerli olanlar:

- **Cümle:** 8–14 kelime, bileşik ve bağlı cümleler; `when`, `while`, `because` ile zaman ve
  neden-sonuç ilişkisi. (Hedef bant 8–12'den 8–14'e açıldı.)
- **Anlatım dili işlevsel ve karşılaştırmalı:** ders yalnız "nasıl kurulur"u değil, **"ne zaman
  hangisi seçilir"**i söyler. `explanationTr` bu mantığı taşır (ör. planlanan gelecek için
  `be going to`, anlık tahmin için `will`).
- **Bağlam:** MEB ünite teması izin verdiği ölçüde yakın çevreden çıkıp dünya kültürleri, doğa ve
  küresel sorunlara taşınır. Ünite 1-2'nin teması MEB'de okul ve sınıf olduğu için orada
  değişiklik yok; ünite 5-8'de uygulanır.
- **Zaman kapsamı:** geçmiş–şimdi–gelecek üçgeni aktif; `question tags` tüm zamanlarla.

**Kapsam çatışması ve kararı.** Kurallar 5. sınıfa geçmiş/gelecek zaman, superlative ve iki zamanın
kıyasını sokmamayı söylüyor; ŞÖK yıllık planının 5. sınıf sayfası ise bu üçünü açıkça istiyor
(`Use of "Be Going to Future Tense" for plans`, `Use of Comparative and Superlative Adjectives`,
`Present Progressive Tense vs Present Simple Tense`). Öğretmenin kararı: **kapsamda MEB planı
geçerli**; kurallar yazım üslubu için bağlayıcı, kapsam için değil. 5. sınıfın `518`, `530` ve `531`
kayıtlarına dokunulmaz.

**Örnek sayısı.** Kurallar kısa konu anlatımı için 3–4 örnek diyor; ekrandaki ayrı "Örnekler"
bölümü için öğretmenin kararı **6 örnek** olarak kaldı.

## Builder kontrolünde alınan kararlar

Belge "bu belgeyle planlayabilir miyim?" kontrolünden geçti. Açık kalan noktalar ve kararlar:

1. **Üç ölçü testle zorlanmaz, raporla izlenir.** Hiçbiri testi kırmaz. Betik her sınıf için
   ortalama uzunluğu, bağlaçlı cümle oranını ve edat yoğunluğunu basar; ayrıca bağlaçsız dersleri
   tek tek listeler. Eşik tutmazsa cümleler elle düzeltilir. Testler yalnız alan doluluğunu ve
   soru bankasını doğrular.
2. **Ölçüm kuralı betiğin kendi kuralıdır, Excel'inki değil.** Sayılan metin: `examples[].en`
   (ders başına 6, karşılaştırılabilir birim) ve `usageTr[].example`. Sayılmayan: `formTable`
   hücreleri (cümle değil, kalıp parçası) ve alıştırma soruları (içinde boşluk var).
   Bağlaç listesi: and, but, because, so, when, while, if, before, after, although.
   Edat sayımında mastar "to" sayılmaz. Betik 5. sınıfı da aynı kuralla ölçer ve **taban çizgisi
   o ölçüm olur** — Excel'in 6,5 / %6 / 0,5 sayıları yönü verir, cetveli betik kurar. Ortalamanın
   yanında ders başına döküm de basılır, böylece edatlar dersi gibi aykırı bir ders ortalamayı
   gizlemez.
3. **Üst üste binen zaman dersleri şöyle ayrılır.** U5 `was/were` (to be'nin geçmişi), U7 düzenli
   ve düzensiz fiillerin geçmiş biçimi, U6 ise **kullanım**: bitmiş bir işin belirli bir zamana
   bağlanması ve zaman ifadeleri (yesterday, last night, two days ago, in 2019). MEB'in kendi
   tanımı da bunu söylüyor. Geniş/şimdiki zaman U1-U2-U4'te sırayla kural, ayrım ve gelecek
   kullanımı olarak ayrılır.
   U5'te `did` soruları serbesttir: müfredatın kendi örneği (`What did they celebrate last night?`)
   U5'te geçiyor; U6 ve U7 aynı yapıyı derinleştirir.
4. **Kelime havuzu yumuşak kalır**, 5. sınıftaki gibi: cümle başına en çok bir havuz dışı kelime,
   rapor uyarı verir, test kırılmaz. Düzensiz fiillerin geçmiş biçimleri (went, saw, took, made,
   had, was, were…) ve `going to` betiğin işlev sözcüğü listesine eklenir — bunlar havuzdaki
   fiillerin çekimi, betik kendiliğinden türetemiyor.
5. **Mevcut 5. sınıf davranışı korunur.** `grammarCurrentGrade()` değişmez: rota 5. sınıfsa gramer
   5. sınıf açılır. Sınıf seçicinin görünür hâle gelmesi beklenen sonuçtur, hata değil. 5. sınıfın
   31 yapı ve `RICH_POINT_IDS` kontrolleri olduğu gibi kalır, yanlarına 6. sınıf karşılıkları eklenir.
6. **`whose`, `which`, `how often` eşlenmez.** ELS'in 8-5 ve 8-17 bölümleri sıfat cümleciği
   konusudur, A2'nin üstünde; oraya bağlamak yanıltıcı olur. Eşleme tablosunda "kaynak yok" diye
   işaretlenir — 5. sınıftaki yedi yapıya uygulanan muamelenin aynısı.
7. **Ünite 1–2 sonrası duruş gerçek duruştur.** Öğretmenin onayı gelmeden ünite 3–8 yazılmaz.
   Önden taslak çıkarmak, ton geri bildirimi gelince 21 dersi yeniden yazmak demek olurdu.
