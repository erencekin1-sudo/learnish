# Gramer Ekranları Görsel Yenileme (Kısa Tasarım)

Tarih: 2026-12-06 · Dal: `claude/grammar-ui-refresh` · Durum: onaylandı (2026-12-06)
Bağlam: `2026-12-05-grammar-section-design.md` (gramer bölümü), `DESIGN.md` (görsel otorite)

## Amaç ve neden

Gramer bölümü (5. sınıf, 29 yapı, 8 ünite) çalışıyor ama ekranları sade 1px kenarlıklı kutulardan ibaret; uygulamanın geri kalanının imza dilini (Hero Card, bento-metrik, ikon tutucu, kırmızı CTA) kullanmıyor. İstek: **hem görsel olarak zengin hem pratikte kullanımı kolay** bir arayüz. Öğrenci listeye bakınca nerede olduğunu, neye çalışacağını hemen görmeli; alıştırmada doğru/yanlışı renk görmeden de anlamalı.

## Hedefler

1. **Liste ekranı — üstte genel ilerleme kartı** (Hero Card dili, 40px radius): ikon tutucu, "Gramer · 5. Sınıf", `X/29 pekişti` + ince ilerleme çubuğu, kırmızı **"Devam et: <yapı adı>"** CTA'sı.
2. **Yapı kartları — 3 parçalı halka**: `consecutiveCorrect` (0–3) kadar dolu segment; `mastered` ise halka tam dolu + ✓ ve "Pekişti" etiketi. Hiç denenmemişse "Yeni" etiketi. Kartlar Secondary Feed Item dilinde (24px radius, sage/30 kenarlık, 44px+ dokunma hedefi).
3. **Ders ekranı**: başlıkta yapının halkası ve durumu; açıklama okunaklı gövde metni; örnekler 16px radius iç kartlar (EN kalın, TR soluk); "Alıştır" mobilde tam genişlik kırmızı CTA.
4. **Alıştırma ekranı**: soru sayacının yanında segmentli ilerleme çubuğu (3–5 soru); şıklar 44px+ yüksek, doğru şıkta **✓**, yanlış seçilen şıkta **✗** simgesi + metin dışı ikinci ipucu (kenarlık kalınlığı); geri bildirim kutusu da simgeyle başlar ("Doğru!" / "Yanlış — doğrusu: …").
5. **Özet ekranı**: büyük halka/skor, `justMastered` durumunda kısa kutlama animasyonu (yalnız dolma, `prefers-reduced-motion`'da animasyon yok).
6. Açık/koyu tema, AA kontrast, klavye ile tam kullanım ve mevcut odak yönetimi (`focusGrammarPracticeEl`) korunur.

## Hedef dışı

- Ünite başına bento özet (ünite 8'de tek yapı var; ince/boş görünür — bu yüzden B'nin budanmış hali seçildi).
- Örnek cümlelere telaffuz (TTS) düğmesi, yeni soru tipleri, Mentor bağlantısı, istatistik kartı.
- Gramer motoru (`grammar.js`) ve veri (`grammar-data.js`) değişikliği; ilerleme modeli aynen kalır.
- Yeni nav sekmesi, yeni renk/radius/yazı tipi token'ı.

## Anti-hedefler

- Rengin tek bilgi taşıyıcı olması (renk körü öğrenci doğru/yanlışı ayırt edemezse başarısızlık).
- Yanlış cevapta halkanın "boşalma" animasyonuyla cezalandırıcı his.
- `DESIGN.md` paletinin dışına çıkmak (kırmızı yalnız CTA/kritik; saf siyah yok).
- Mevcut e2e/birim testlerinin kırılması.

## Kısıtlar

- Palet `#171e19 / #ca0013 / #b7c6c2 / #eeebe3`, radius 40/24/16/pill, Nunito — mevcut `--dp-*` token'ları üzerinden; yeni sabit renk yok.
- Saf JS (ES2017), bağımlılık yok; yalnız `app.js` gramer render fonksiyonları ve `app.css` `.gv-*` bloğu değişir. `touch-action: manipulation` (b118966) korunur ve yeni dokunulabilir öğelere de uygulanır.
- Bitince `python3 build.py --bundle && python3 build.py --check` (tek dosya + önbellek sürümü).

## Yaklaşımlar

- **A — Bento entegrasyonu:** mevcut Feed Item/pill bileşenleri birebir. En düşük risk ama ara ilerleme yalnız metin ("1/3"), görsel zenginlik isteğini zayıf karşılar.
- **B — Öğrenme rotası (tam):** ünite başına bento-metrik özet + halka + ilerleme çubuğu + ✓/✗. Ünite büyüklükleri 1–7 arasında değiştiği için küçük ünitelerde özet boş kalır.
- **C — Sade + erişilebilirlik:** yeni dekorasyon yok; 44px hedefler, status-chip/pedagogy-badge, sabit ilerleme başlığı. Kullanımı kolay ama "görsel zengin" isteğini karşılamaz.

**Seçilen: B'nin budanmış hali** — ünite başına özet yerine tek genel ilerleme kartı; halka, ilerleme çubuğu ve ✓/✗ korunur; C'nin erişilebilirlik kuralları (44px, renk dışı ipucu) dahil. Kullanıcı seçti.

## Claude'un kararları (gözden geçir)

1. **Halka dürüst sayar:** `consecutiveCorrect` değerini gösterir; yanlış cevapta sıfırlanırsa halka boş görünür ama **boşalma animasyonu yok** (yalnız dolma animasyonlu). `mastered` bir kez `true` olduysa halka sayaçtan bağımsız hep tam dolu.
2. **"Devam et" hedefi:** listede sırayla ilk "yarım kalmış" (0 < consecutiveCorrect, pekişmemiş) yapı; yoksa ilk pekişmemiş yapı; hepsi pekiştiyse CTA "Tümü pekişti 🎉" mesajına dönüşür ve buton gizlenir.
3. **"Yeni" etiketi:** `attempts === 0` olan yapılarda.
4. **Halka uygulaması:** satır içi SVG (3 yay segmenti) — `aria-hidden`, durumun metin karşılığı kartta görünür ("1/3", "Pekişti", "Yeni") ve kartın erişilebilir adına dahil.

## Kurucuya bırakılanlar

- Tam boşluk/yerleşim ölçüleri, ikon seçimi (mevcut `renderIcon` seti), animasyon süreleri (DESIGN.md'deki 0.25s eğrisi içinde).
- Yeni görsel durumlar için e2e test kapsamı (ör. "Yeni"/"1/3"/"Pekişti" etiketleri, ✓/✗ simgeleri, Devam et hedefi seçimi).
