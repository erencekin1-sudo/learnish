# Mentor 2.0 — Çevrimdışı Akıllı Mentor (Tasarım)

Tarih: 2026-12-04 · Durum: taslak (onay bekliyor) · kurucu kontrolü yapıldı

## 1. Amaç ve neden

Learnish'in ana motivasyonu **tamamen çevrimdışı çalışmak** (statik site + internetsiz tek dosya sürümü; CSP `connect-src 'self'`). Bugünkü Mentor (app.js içinde `Buddy` IIFE, ~450 satır) kurallı bir köşe yardımcısı: tanıtım turu, ekran başına bir ipucu, iki kutlama (`dailyDone`, `quizPass`), ~25 sabit komutluk anahtar kelime eşleştirmeli komut paneli ve ilerlemeye göre 4 öneri çipi. Kendi cevabı yok, öğrenciyi tanımıyor.

Hedef: Mentor'u, **internete ve yapay zekâ modeline hiç ihtiyaç duymadan**, cihazdaki veriden beslenen dört rollü bir yardımcıya dönüştürmek. Kaynak: 11.000 kelimelik `WORDS_DATA` (tr, IPA, tanım, örnek, CEFR, POS, tema, `ydsStats` sıklık, `ydsExample` soru künyesi) + kullanıcının localStorage'daki SRS, yanlış, defter ve istatistik verisi.

Bu, üç aşamalı yol haritasının 1. adımı: **(1) Mentor → (2) Gramer bölümü → (3) Nihai tasarım.** Görsel cila 3. adımda yapılacak; bu işte Mentor'un yüzeyleri mevcut tasarım diliyle (DESIGN.md, `lb-*` sınıfları) yapılır, ama beyin görünümden ayrı tutulur ki 3. adımda yalnızca görünüm değişsin.

## 2. Hedefler

Mentor dört rolü birlikte üstlenir:

### 2.1 Koç (A)
- **Bugünün planı:** Panel açıldığında en üstte kısa bir plan: tekrar zamanı gelen sayısı, yeni kelime sayısı, aktif yanlış sayısı ve tahmini süre (ör. "Bugün ~12 dk: 5 tekrar · 10 yeni · 3 yanlış"). Her kalemin "Başlat" eylemi var ve var olan APP fonksiyonlarını çağırır (`startSRSDueQuiz`, `goToTodayMEBDay`/`startDailyFlashcards`, `startMistakeQuiz`).
- **Zayıf nokta tespiti:** Aktif yanlışları ve son 7 günün cevaplarını kelime niteliklerine göre gruplar (POS, CEFR, tema/kategori; YDS'de `cat` içindeki tür: "YDS & YÖKDİL (Phrasal Verbs)" gibi). Hata oranı belirgin yüksek grup varsa bir cümleyle söyler ve o gruptan çalışma önerir.
- **Haftalık karne:** Son 7 gün: çalışılan gün sayısı, cevaplanan/doğru, yeni öğrenilen, kurtarılan yanlış, en çok zorlanılan grup. Panelde bir sekme/bölüm olarak açılır.

### 2.2 Öğretmen (B)
- Bir kelime sorulduğunda ("threshold ne demek", "abandon", "threshold'u öğret") panelde **kelime kartı**: en, tr, IPA, telaffuz düğmesi (mevcut `speakWord`), tanım, örnek cümle; YDS kelimesinde "YDS'de N kez çıktı · M sınavda" (`ydsStats`; bkz. §9.7) ve örnek soru künyeleri (`ydsExample`); kullanıcının bu kelimedeki durumu (yeni / öğreniyor / usta / yanlışlarda).
- **Mini test:** Kartın altında "Beni sına" → balon/panel içinde 3 soruluk hızlı test (ör. anlam seçimi, ters yön, boşluk doldurma örnek cümleden). Çeldiriciler aynı modül + aynı POS + yakın CEFR'den seçilir. Sonuçlar normal akışa yazılır (`recordMistake` / `recordMistakeSuccess`, SRS) ki Mentor'daki çalışma da ilerlemeye sayılsın.
- Kelime defterlerine ekle / favori eylemleri kartta (var olan fonksiyonlarla).

### 2.3 Konuşma (C)
- Mevcut token eşleştirmenin yerine **niyet çözümleyici**: Türkçe gündelik cümleden niyet + parametre çıkarır. Kapsam (ilk sürüm):
  - `define` — "X ne demek", "X anlamı", "X nedir", tek kelime yazımı, "X'i öğret"
  - `quiz_word` — "X'i sor/test et"
  - `plan` — "bugün ne çalışayım", "ne yapmalıyım", "plan"
  - `report` — "nasıl gidiyorum", "karnem", "bu hafta"
  - `weak` — "nerede zorlanıyorum", "zayıf olduğum"
  - `list` — "YDS'de en çok çıkan fiiller", "B2 isimler", "tema 3 kelimeleri" (filtre: modül, POS, CEFR, tema, sıralama: YDS sıklığı) → sonuç listesi, her satır kelime kartına açılır
  - `navigate` / `action` — mevcut 25 komutun tamamı (geri uyumlu)
  - `howto` — mevcut "rehber" komutları
- Türkçe ekleri (X'i, X'in, X'u, X'ı…), büyük/küçük harf ve Türkçe karakterleri tolere eder (mevcut `normalize` genişletilir). Yazım hatası için kelime aramada basit yakın eşleşme (ör. tek harf farkı) ve "Bunu mu demek istedin: …".
- Anlamadığında dürüst geri dönüş + 3–4 öneri (bugünkü davranışın devamı).
- Cevap metinleri şablondan, veriden üretilir; yeni içerik yazımı (kelime başına metin) yok.

### 2.4 Anında müdahale (D)
- **Köşede bekler:** Uygulama açılışında plan otomatik açılmaz. Köşedeki Mentor rozetinde, yapılacak iş varsa küçük sayı/işaret görünür (bugünkü `lb-ping` mekanizması genişletilir).
- **Test sırasında:** Aynı test oturumunda üst üste 3 yanlış → köşede kısa, eylemsiz, kendiliğinden kaybolan balon (ör. "Hata yapmak doğal. Soruyu bir kez daha dikkatle oku."). Testi durdurmaz, odağı çalmaz, düğme içermez. Oturum başına en fazla 2 kez; aralarında doğru cevap gelmeden tekrarlanmaz.
- **Test bitince:** Sonuç ekranından sonra Mentor konuşur: bu testte zorlanılan grup + somut sonraki adım (ör. "Yanlış yaptığın 4 kelimeyi kartlarla tekrar edelim mi?"). Bugünkü `quizPass` kutlaması bunun içine katılır (başarılı testte kutlama + öneri).
- **Seri ve eşikler:** Dün çalışılmış, bugün henüz çalışılmamışsa ve gün ilerlemişse (ör. 18:00 sonrası) uygulama açıldığında köşe işareti + panelde hatırlatma. Eşik kutlamaları: 10/50/100/500 öğrenilen kelime, 7/30 günlük seri, ilk kurtarılan yanlış. Her biri bir kez.
- Kart çalışmasında ve testte Mentor kendiliğinden panel açmaz; yalnızca yukarıdaki kısa balonlar.

### 2.5 Seviyeye göre dil
Ton aktif modülden belirlenir (cihazı genelde tek kişi kullanıyor; ayrı profil/yaş sorusu yok):
- **maarif:** çocuk dili; kısa cümle, bol cesaret; "CEFR", "%", "POS" gibi terimler yok; karnede sayılar yerine yıldız/rozet; zayıf nokta "temalar"la anlatılır ("Okul eşyaları kelimelerinde biraz daha çalışalım").
- **yds:** yetişkin, net, verili; yüzdeler, YDS sıklığı ve soru künyesi öne çıkar.
- **oxford:** ikisi arası, sade ve samimi; CEFR seviyesi kullanılabilir.

Her mesaj şablonu üç tonda yazılır (`{maarif, yds, oxford}`); bir ton eksikse `oxford` tonuna düşer.

## 3. Hedef dışı

- İnternet gerektiren her şey (bulut LLM, uzak API, analitik).
- Cihaz içi dil modeli (WebLLM / transformers.js): >1 GB indirme, WebGPU şartı; okul tabletleri ve telefonlar için uygun değil.
- Gramer içeriği (ayrı proje, 2. adım).
- Nihai görsel tasarım (3. adım). Bu işte yüzeyler çalışır ve DESIGN.md'ye uyar, ama cila sonraya.
- Telaffuz koçundaki konuşma tanıma: Chrome'da `webkitSpeechRecognition` sunucuya gider, yani çevrimdışı ilkesiyle çelişiyor. Bu işte **çözülmüyor**, ayrı not olarak kalıyor. Mentor telaffuz koçunu açmaya devam eder.
- Kelime başına yeni metin içerik yazımı veya veri dosyalarının (words-data.js) değiştirilmesi.
- Önceden hesaplanmış bilgi katmanı (karışan kelime çiftleri, eş anlam kümeleri). Bu "Seçenek 3", gerekirse sonra eklenecek.

## 4. Anti-hedefler (çalışsa bile başarısızlık sayılır)

- Mentor'un test ya da kart çalışmasını bölmesi, odağı çalması, tıklama gerektiren bir şey göstermesi.
- Çocuğa (maarif) teknik/istatistik dili göstermesi.
- Açılışta kendiliğinden panel/plan açması.
- Herhangi bir ağ isteği atması veya tek dosya sürümünde çalışmaması.
- Mentor'daki çalışmanın (mini test) ilerlemeye sayılmaması ya da ilerlemeyi bozması.
- Var olmayan bir APP fonksiyonuna bağlanan komut (bugünkü kural sürer).

## 5. Kısıtlar

- Saf istemci tarafı, bağımlılıksız JS (projede derleyici/paketleyici yok). ES2017 düzeyi, mevcut kod stiline uygun.
- Tek dosya sürümü: `build.py` yeni `mentor.js`'i de satır içine almalı; senkron/geçerlilik kontrolleri (`app.js` gibi) `mentor.js` için de eklenmeli; önbellek hash'i (`?v=`) ve `service-worker.js` önbellek listesi/sürümü güncellenmeli.
- Erişilebilirlik: mevcut combobox/listbox ARIA düzeni korunur; anlık balonlar `aria-live="polite"`; klavye ile tam kullanım; `prefers-reduced-motion`; açık ve koyu tema; AA kontrast.
- Performans: 11.000 kelime üzerinde arama/gruplama, panel açılışında hissedilir gecikme yaratmamalı (indeksler bir kez, tembel kurulur).
- Depolama: yeni localStorage anahtarları `mk_mentor_*` önekli; ilerleme dışa/içe aktarma (`exportProgress`/`importProgress`) ve "ilerlemeyi sıfırla" bunları kapsamalı. `SCHEMA_VERSION` geçişi gerekiyorsa eklenir.

## 6. Yaklaşımlar

1. **Mevcut `Buddy` bloğunu app.js içinde büyütmek.** En hızlı başlangıç, paketlemeye dokunulmaz. Ama blok 2.000+ satıra çıkar, 9.000+ satırlık app.js daha da şişer, beyin mantığı ayrı test edilemez.
2. **Ayrı `mentor.js` (seçilen).** Beyin kendi dosyasında: niyet çözümleyici, koç (plan/zayıf nokta/karne), öğretmen (kelime kartı + mini test üretimi), müdahale kuralları, ton şablonları. app.js olayları bildirir ve DOM'u çizer. build.py'ye 4. script eklenir. Beyin DOM'suz olduğu için Node testleriyle sınanır; 3. adımda yalnızca görünüm değişir.
3. **Ayrı dosya + build sırasında önceden hesaplanmış bilgi** (karışan çiftler, eş anlam kümeleri, sıklık sıralamaları). Daha zengin cevap; ama veri dosyası büyür, build karmaşıklaşır. İleride 2'nin üstüne eklenebilir.

**Seçim: 2.** Gerekçe: test edilebilirlik ve tasarım adımında beynin dokunulmadan kalması; 3 gerektiğinde üstüne eklenebilir.

## 7. Mimari (kararlaştırılan kısım)

- **`mentor.js`** (yeni, `app.js`'ten önce yüklenir): saf mantık, DOM'a dokunmaz. Girdi olarak sözlük verisi ve kullanıcı verisinin bir anlık görüntüsünü/erişimcilerini alır; çıktı olarak düz nesneler (mesaj metni, eylem kimlikleri, kart verisi, soru listesi) döner. Hem tarayıcıda (`window.MENTOR`) hem Node'da (`module.exports`) kullanılabilir.
- **app.js `Buddy`**: görünüm katmanı olarak kalır; `mentor.js`'ten gelen nesneleri çizer, eylem kimliklerini var olan APP fonksiyonlarına eşler, olayları beyne bildirir:
  - `answer` (kelime id, doğru/yanlış, bağlam: quiz modu / flashcard / mentor) — mevcut `recordMistake`/`recordMistakeSuccess` çağrı noktalarından
  - `quizEnd` (oturum özeti), `dayDone`, `view` (ekran değişimi), `appOpen`
- **Mentor olay günlüğü** (`mk_mentor_log`): karne, son-7-gün zayıf nokta ve seri için gün bazlı özet tutulur (gün → cevaplanan/doğru, yanlış kelime id'leri, öğrenilen sayısı, çalışıldı mı). Mevcut `activityLog` 8 kayıtla sınırlı ve metin tabanlı olduğu için yeterli değil. Saklama sınırı: son 60 gün.
- **Tek seferlik bayraklar** (`mk_mentor_flags`): eşik kutlamaları, günlük hatırlatma gösterildi mi vb.

## 8. Kurucuya bırakılanlar

- Niyet çözümleyicinin iç yapısı (kural tablosu, kalıplar), eşik değerleri ("belirgin yüksek hata oranı" tanımı, minimum örneklem).
- Mini test soru tiplerinin tam seçimi ve çeldirici algoritmasının ayrıntısı (yukarıdaki kısıtlar içinde).
- Panel içi düzen (plan / karne / kelime kartı / sonuç listesi nasıl yerleşir) — DESIGN.md'ye uyarak, sade; nihai görünüm 3. adımda.
- Ton şablonlarının metinleri (yukarıdaki ilkelerle).
- Test kapsamı: `tests/e2e_test_runner.js` düzenine uygun yeni testler (niyet çözümleme örnek cümleleri, plan hesabı, karne, müdahale kuralları, tek dosya paketinde mentor.js varlığı).

## 9. Kurucu kontrolünden sonra verilen kararlar (Claude'un kararları — gözden geçir)

1. **Mini test ve ilerleme.** 3 soru aynı kelime hakkındadır (farklı soru tipleriyle). Testin tamamı **tek bir tekrar** sayılır ve genel sonuca göre puanlanır: 3/3 doğruysa SRS'te bir doğru tekrar, en az bir yanlış varsa bir yanlış (`recordMistake`). Hiç çalışılmamış bir kelime, yalnızca bakılıp test edildi diye `learned` kümesine girmez. SRS'e "öğreniyor" olarak girer, yanlışsa yanlışlara da eklenir. Böylece Mentor'daki çalışma ilerlemeye sayılır ama ilerlemeyi şişirmez.
2. **Eşik kutlamaları.** Ölçü, aktif modülün havuzundaki `learned` sayısıdır (ton da modüle bağlı olduğu için). Sayı azalıp yeniden aynı eşiği geçse bile her eşik modül başına yalnızca bir kez kutlanır (`mk_mentor_flags`). Hâlihazırda ilerlemesi olan kullanıcılarda ilk çalıştırmada geçilmiş eşikler sessizce "kutlandı" olarak işaretlenir, yalnızca bundan sonraki eşikler kutlanır.
3. **"Tema" anlamı.** Maarif'te zayıf nokta gruplaması `cat` (ör. "Okuldaki Yerler") ile yapılır. "tema 3 kelimeleri" sorgusu ise öğrencinin ana sayfada gördüğü "Tema N"ye, yani seçili sınıfın müfredat ünitesine eşlenir. app.js bu havuzu ve ünite bilgisini beyne bir erişimci olarak verir; Node testlerinde bu erişimci sahte veriyle doldurulur. Oxford'da gruplama CEFR + POS ile, YDS'de `cat` (kalıp türü) + POS ile yapılır. Oxford ve YDS'de "tema N" sorgusu desteklenmez, Mentor kibarca seviye/tür önerir.
4. **Hangi cevaplar sayılır.**
   - Mentor günlüğüne, zayıf noktaya ve karneye giren cevaplar: tüm quiz modları (konuşma quiz'i dahil, çalıştığı yerde) ve Mentor mini testi.
   - Defter seviye atlama testi yalnızca "çalışılan gün" ve karne sayılarına girer. SRS ve yanlışlardan yalıtımı bugünkü gibi korunur.
   - Kart çalışmasındaki "bilmiyorum" öz değerlendirmeleri günü "çalışıldı" sayar ama zayıf nokta hesabına doğru/yanlış olarak girmez.
   - "Üst üste 3 yanlış" balonu yalnızca quiz oturumlarında çıkar.
5. **Çalışılan gün ve geçmiş.**
   - Çalışılan gün: o gün en az bir soru cevaplanmış, bir kart değerlendirilmiş ya da bir kelime "öğrendim" işaretlenmiş olması.
   - İlk çalıştırmada `mk_mentor_log` geçmişi, `srs.lastReview` ve `mistakes.lastWrongDate` tarihlerinden kısmen yeniden kurulur. Yalnızca gün bilgisi alınır, ayrıntılı sayılar alınmaz.
   - Ana sayfadaki haftalık şerit bu günlüğe bağlanır, böylece Mentor'un serisiyle ana sayfa çelişmez. app.js'te bunun için bırakılmış bir not zaten var.
6. **Mevcut Mentor davranışları.**
   - İlk girişteki tek seferlik karşılama/tur korunur. Bu bir tanıtım, "plan" değil.
   - Quiz ve kart ekranlarındaki ilk kez ipucu balonları düğmesiz hale gelir ve kendiliğinden kaybolur.
   - `quizPass` kutlaması "test bitince konuşma"nın içine katılır.
   - `dailyDone` kutlaması çalışma bittikten sonra çıktığı için kalır.
7. **YDS sıklığı (plan aşamasında güncellendi).** `ydsStats` 6 sayıdan oluşuyor ve 7.362 kaydın tamamında 1. sayı, 2–5. sayıların toplamına eşit. Son sayı en fazla 12 (2020–2026 arası sınav sayısı). Buna göre 1. sayı toplam çıkış sayısı, 6. sayı ise kelimenin çıktığı sınav sayısı olarak okunur: "YDS'de N kez çıktı · M sınavda". `ydsExample` içindeki künyeler yalnızca örnek (en fazla 4 tane) olduğu için sayıma kullanılmaz, kartta "örnek sorular" olarak gösterilir. `ydsStats` geçersizse (6 sayı yoksa ya da toplam tutmuyorsa) sayı gösterilmez, yalnızca künyeler gösterilir. `list` niyetindeki "en çok çıkan" sıralaması 1. sayıya dayanır.
