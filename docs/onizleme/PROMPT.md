/impeccable polish Kontrol Merkezi (ana sayfa) — mevcut paleti ve yerleşimi koruyarak görsel kaliteyi bir üst seviyeye taşı

> Başlamadan önce: önizleme dosyaları `gorsel-onizleme` dalında. `git fetch origin gorsel-onizleme` yap ve çalışma dalını bu daldan aç.

## Bağlam
Learnish'in "Sophisticated Playful" dünyası (DESIGN.md) korunacak. Bu bir **refinement**, redesign değil:
- Renkler değişmez: #171e19 kömür, #ca0013 kırmızı (yalnızca ana CTA, rozet, FAB, aktif durum), #b7c6c2 adaçayı, #eeebe3 kağıt zemin, #fff kart. Yeni renk ekleme; mevcut `--dp-*` token'larını kullan.
- Yerleşim sırası değişmez: başlık → üst sekme çubuğu → hero kartı (CTA + 4 metrik) → 8 hızlı erişim → "Aktif Rotanı Seç" rota kartları → mentor balonu; mobilde alt yüzen bar + kırmızı FAB.
- Nunito, 40/24/16px radius'lar, yumuşak gölgeler aynen kalır. Koyu tema (`[data-theme="dark"]`) her değişiklikte çalışmaya devam etmeli.
- Görsel hedef: `docs/onizleme/sonra.html` (statik mock). Önce/sonra karşılaştırması: `docs/onizleme/index.html`. Mock'taki HTML'i kopyalama; aynı etkiyi app.css / app.js içindeki gerçek bileşenlere uygula.

## Yapılacaklar
1. **Sekme çubuğu tek satır:** Masaüstünde 7 sekme tek satıra sığsın ("İstatistik & Analiz" → gerekiyorsa "İstatistik"). Aktif sekmenin kömür hapı sekmeler arasında `transform` ile kayarak geçsin (0.45s, cubic-bezier(.22,1,.36,1)).
2. **Hero kartı boşluğunu doldur:** Sağdaki kesik dekor blob'unu kart içinde kalan organik bir SVG blob ile değiştir. Kartı iki sütuna böl:
   - Sol: ünite rozeti (ör. "Ünite 1 · Hello! · 1. gün", gerçek veriden), büyük rota başlığı, bir cümlelik açıklama, **10 parçalı günlük ilerleme çubuğu** (bugün öğrenilen kelime sayısı, gerçek veriden), kırmızı CTA (ok ikonu yuvarlak içinde, hover'da sağa kayar) ve altında tahmini süre.
   - Sağ: **"Bugünün destesi"** — günün ilk kelimesini gösteren beyaz kart (kelime, IPA, Türkçe anlam, telaffuz butonu mevcut TTS'i çağırır), arkasında hafif dönük iki kart. Hover'da deste yelpaze gibi açılır; sayfa açılışında kartlar bir kez "dağıtılır" (tek animasyon anı). `prefers-reduced-motion`'da animasyon yok.
   - Mobilde deste CTA'nın üstüne, daha kısa yükseklikte gelir.
3. **Metrikler daha bilgilendirici:** "00 GÜN" yerine büyük tabular rakam + küçük birim ("0 gün"). Etiketler cümle düzeninde küçük büyük harf. Günlük seri kutusuna 7 günlük haftalık şerit (P S Ç P C C P, bugün kırmızı çerçeveli, çalışılan günler dolu). Diğer üçüne gerçek veriden bir alt satır ("0 kelime usta seviyede", "İlk tekrar yarın açılır", "Henüz hata yok"). Mobilde 4 alt alta yerine 2×2 ızgara.
4. **Hızlı erişim kutuları:** İkon adaçayı tonlu yuvarlak içinde; hover'da kutu 3px yükselir, yuvarlak kırmızıya döner, ikon beyaz. Mobilde yatay kaydırmalı şerit (scroll-snap).
5. **Rota kartları:** Bölüm başlığının üstündeki kırmızı "ÖĞRENME ROTASI" etiketini kaldır; sağa "3 rota · 9.234 kelime" bilgisini koy. Her kartta kelime sayısı büyük tabular rakamla (815 / 7.387 / 4.886). Aktif kartta kırmızı çerçeve + üst kenara oturan küçük "✓ Aktif" rozeti.
6. **Tarayıcı yüzeyleri:** `::selection` kırmızı zemin/beyaz yazı, `:focus-visible` 3px kırmızı outline, ince kağıt renkli scrollbar, sayısal alanlarda `font-variant-numeric: tabular-nums`. Zemine çok hafif nokta dokusu (kağıt hissi).

## Kurallar
- Kopya/metinleri değiştirme ya da yeni iddia ekleme; yalnızca yukarıda yazılanlar. Emoji ikon yerine mevcut SVG ikon setini kullan.
- Sıfır offset'li renkli glow ekleme (FAB'ın mevcut kırmızı gölgesi hariç). Yan tek kenar çizgisi, gradient yazı yok.
- Kontrast AA (açık ve koyu temada). Tüm etkileşimlerin klavye odağı görünür olsun.
- Bittikten sonra `python3 build.py` ile `Learnish_Tek_Dosya_Web_App.html`'i yeniden üret ve senkron kontrolünü geçir; `service-worker.js` önbellek sürümünü artır.
- 1440×900 ve 390×844'te, açık ve koyu temada ekran görüntüsü alıp kontrol et; taşan metin, kırık ızgara varsa düzelt.
- Değişiklikleri ayrı bir dalda commit'le ve PR aç; main'e doğrudan push etme.
