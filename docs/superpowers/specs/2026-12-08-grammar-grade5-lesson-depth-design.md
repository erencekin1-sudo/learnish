# 5. Sınıf Gramer Anlatımını Derinleştirme (Tasarım)

Tarih: 2026-12-08 · Dal: `claude/grammar-grade5-content` (açılacak) · Durum: onay bekliyor
Bağlam: `2026-12-06-grammar-ui-refresh-design.md` (ekran dili), `DESIGN.md` (görsel otorite),
`grammar-data.js` (içerik), `curriculum-data.js` (ünite kelime havuzu),
`belgeler/els_english_grammer.pdf` (kural kaynağı), `belgeler/grammar_candidates_meb.json` (MEB konu listesi)

## Amaç ve neden

5. sınıf gramer modülünde **kapsam tam**: MEB yıllık planından gelen 31 yapı, 8 ünite, her birinin
5 çoktan seçmeli alıştırması var. Eksik olan **anlatım**. Ders ekranı tek paragraf (130–290 karakter)
artı 3 örnekten ibaret. Öğretmenin tespiti: *anlatım sığ*. Öğrenci kalıbı (olumlu / olumsuz / soru)
göremiyor, kuralı nerede kullanacağını bilmiyor ve o yapıda en sık yapılan hataya karşı uyarılmıyor.

Kaynak olarak *ELS English Grammar Inside and Out* (Nesibe Sevgi Öndeş, 2004, 717 sayfa, YDS/KPDS
odaklı, Türkçe anlatımlı) `belgeler/` klasörüne kondu. Kitap 5. sınıfın 31 konusunun tamamını
kapsıyor; ama yetişkin sınav kitabı olduğu için cümleleri ve egzersizleri A1'in çok üstünde.

## Hedefler

1. **Bölümlü ders ekranı.** Her yapı için: *Ne işe yarar* (1–2 cümle) · *Kalıp* tablosu ·
   *Kullanım* (2–4 madde) · *Örnekler* (6) · *Dikkat* (sık yapılan hata). Tek sayfa, tek kaydırma.
2. **Veri sözleşmesi büyür, şekil bozulmaz.** `GRAMMAR_POINTS`'e üç opsiyonel alan: `formTable`,
   `usageTr`, `pitfallTr`. `explanationTr` kısa "ne işe yarar" metni olarak yeniden yazılır.
   `examples` 3 → 6 çıkar.
3. **Kural doğruluğu ELS'ten.** Her yapı için kitabın ilgili bölümü okunur, kural oradan doğrulanır.
   Kitabın metni uygulamaya **kopyalanmaz**; anlatım 5. sınıf Türkçesiyle yeniden yazılır.
4. **Örnekler ünite bağlamından.** İngilizce cümleler o ünitenin
   `CURRICULUM_DATA['5'].units[n].targetVocab` kelimeleriyle ve temel işlev sözcükleriyle kurulur
   (ünite 1 → kulüpler/okul, ünite 7 → vahşi hayvanlar…). Böylece gramer, kelime modülüyle aynı
   dünyayı konuşur.
5. **Görünüm mevcut dile oturur.** Yeni bloklar `.gv-lesson` içinde; `--dp-*` token'ları, açık/koyu
   tema, AA kontrast, 375px'te yatay taşma yok, 44px+ dokunma hedefleri ve mevcut odak yönetimi korunur.
6. **Geriye dönük güvenli.** Yeni alanları olmayan bir yapı (6–12. sınıflar, ileride) bugünkü
   görünümüyle çalışmaya devam eder: her blok yalnız verisi varsa basılır.

## Hedef dışı

- Alıştırma bankası: konu başına 5 soru aynen kalır; yeni soru tipi (boşluk doldurma, sıralama) yok.
- Adım adım / çok kartlı ders akışı ve beraberindeki yeni durum yönetimi (B yaklaşımı, elendi).
- 6–12. sınıf içeriği. Bu tur yalnız 5. sınıf; sonraki turlar sınıf sınıf.
- Kitabın 717 sayfasının tümünün metne dökülmesi. Yalnız gereken bölümler okunur.
- Örneklere TTS, Mentor bağlantısı, istatistik kartı.
- `grammar.js` ilerleme modeli (3 üst üste doğru → pekişti) değişmez.

## Anti-hedefler

- **Yetişkin dilinin 5. sınıf ekranına sızması**: uzun cümle, dilbilim jargonu, A2 üstü kelime.
  Teknik olarak doğru ama çocuğun okumadığı bir anlatım, bu işin başarısızlığıdır.
- **Kitap metninin birebir kopyalanması** (telif).
- Ders ekranının kaydırması bitmeyen bir metin duvarına dönüşmesi: bölüm başlıkları taranabilir kalmalı.
- Kalıp tablosunun mobilde yatay kaydırmaya mahkûm olması.
- Rengin tek bilgi taşıyıcısı olması ("Dikkat" kutusu ikonla da işaretlenir).

## Kısıtlar

- Düz tarayıcı JS (ES2017), derleyici yok. `grammar-data.js` hem global yazar hem `module.exports` verir.
- Test koşucusunun mock DOM'u iç içe işaretlemeyi, `data-*`/`aria-*` ve bileşik seçicileri çözemez →
  e2e doğrulamaları HTML dizgisi üzerinde yapılır.
- `tests/grammar_unit_test.js` şu an `examples.length` için 2–3 aralığını zorluyor. 6'ya çıkarken bu
  iki test güncellenir (kapsam: çağıranlar + testler).
- ELS PDF'i taranmış ve OCR'lı (`PASTTENSE`, `MUSTNT` gibi bozulmalar var). Kural ayrıntıları göz
  kontrolünden geçer; OCR çıktısına körü körüne güvenilmez.
- `build.py --bundle` ile tek dosya, `?v=` damgası ve service-worker önbelleği yenilenir.
- `point.explanationTr` ders ekranında **escape edilmeden** basılıyor (mevcut davranış); içerikte
  ham `<` `>` kullanılmaz.

## Yaklaşımlar

**A — Zenginleştirilmiş tek sayfa ders. (seçilen)** Bugünkü tek paragraf yerine bölümlü, tek
kaydırmalık ders. Veri tarafında üç yeni alan, görünümde yeni bloklar; yeni durum makinesi yok.
Telefonda okuyan bir 5. sınıf için tıklaya tıklaya ilerlemekten iyi; öğretmen de konuyu bir bakışta
tarayabiliyor. En küçük tam çözüm.

**B — Adım adım ders.** Aynı içerik 3 karta bölünür, "İleri" ile geçilir, dersin içinde ikinci bir
ilerleme çubuğu olur. Daha fazla arayüz ve durum yönetimi; konuyu taramak için tıklamak gerekiyor.
Elendi.

**C — "Daha fazla" katmanı.** Bugünkü paragraf kalır, derin içerik açılır panelde durur. En az iş,
ama ilk ekran hâlâ sığ — yani şikâyet edilen şey yerinde kalıyor. Elendi.

Seçim: **A** (öğretmenin kararı, 2026-12-08).

## Veri sözleşmesi

```js
{
  id: 503, module: 'maarif', grade: 5, unitNum: 1,
  unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
  titleEn: 'To Be Present',
  titleTr: '"To Be" Fiili (am / is / are)',

  // "Ne işe yarar": 1–2 kısa cümle. Kuralın tamamını anlatmaz, niye var onu söyler.
  explanationTr: 'Birinin kim olduğunu, nerede olduğunu ya da nasıl olduğunu söylerken kullanılır.',

  // Kalıp tablosu. Tek şekil 31 konunun hepsine yetiyor: 2–3 sütun, 2–6 satır.
  // Olumsuz/soru için ayrı alan yok; onlar da normal satır.
  formTable: {
    head: ['Kişi', 'Kalıp', 'Örnek'],
    rows: [
      ['I',               'am',                       'I am in the science club.'],
      ['he / she / it',   'is',                       'She is from Türkiye.'],
      ['you / we / they', 'are',                      'They are in the lab.'],
      ['Olumsuz',         "am not / isn't / aren't",  "He isn't in the sports field."],
      ['Soru',            'Am / Is / Are + kişi …?',  'Are you in the art club?']
    ]
  },

  // Kullanım: nerede işe yarar, her maddede kısa bir örnek.
  usageTr: [
    { use: 'Kimlik ve meslek',  example: 'She is a secretary.' },
    { use: 'Yer bildirmek',     example: 'The coach is in the sports field.' },
    { use: 'Durum bildirmek',   example: 'I am tired.' }
  ],

  examples: [ /* 6 adet { en, tr } */ ],

  // Dikkat: o yapıda sınıfta en sık görülen hata, yanlış → doğru biçiminde.
  pitfallTr: '"I am go to school" denmez. am/is/are yanına ikinci bir fiil almaz: "I go to school." ya da "I am happy."'
}
```

Üç alan da opsiyonel: olmayan blok basılmaz.

## Görünüm

`renderGrammarLessonHtml` sırası:

```
← Listeye Dön
◕  "To Be" Fiili (am / is / are)                    1/3

Birinin kim olduğunu, nerede ve nasıl olduğunu söylerken kullanılır.

KALIP
  Kişi             Kalıp                      Örnek
  I                am                         I am in the science club.
  he / she / it    is                         She is from Türkiye.
  you / we / they  are                        They are in the lab.
  Olumsuz          am not / isn't / aren't    He isn't in the sports field.
  Soru             Am / Is / Are + kişi …?    Are you in the art club?

KULLANIM
 • Kimlik ve meslek    She is a secretary.
 • Yer bildirmek       The coach is in the sports field.
 • Durum bildirmek     I am tired.

ÖRNEKLER   (6 adet, EN kalın + TR soluk — bugünkü örnek kartları)

⚠ DİKKAT
"I am go to school" denmez. am/is/are yanına ikinci bir fiil almaz.

[⚡ Alıştır]
```

- Bölüm başlıkları `h3`, küçük puntolu, harf aralıklı (mevcut bölüm başlığı dili).
- Kalıp tablosu gerçek `<table>`; başlık hücreleri `<th scope="col">`. Kapsayıcıda yedek olarak
  `overflow-x: auto`, ama hedef 375px'te taşmadan sığmak (kısa hücre metni, küçük punto).
- "Dikkat" kutusu: ikon + metin; rengin yanında ikon ve başlık da taşıyıcı.
- Örnek listesi ve "Alıştır" CTA'sı bugünkü haliyle kalır.

## Builder'a bırakılanlar

- Her yapının ELS bölümü eşlemesi (ör. `503 → 1-1 THE VERB "BE"`, `526 → 9-2/9-3 COUNTABLE/UNCOUNTABLE`).
  İlk iş bu eşleme tablosunu çıkarmak; kitabın içindekiler bölümü makine okunur.
- Bölüm başlıklarının birebir metni ve ikon seçimi (mevcut `renderIcon` repertuvarından).
- Tablo sütun/satır sayısı konuya göre (bazı konularda 2 sütun yeter: `a / an / the`).
- Çalışma sırası: ünite ünite, 8 parça; her ünite kendi commit'i.
- Ünite kelime havuzu dışına çıkan örnek kelimelerini listeleyen küçük bir yardımcı betik
  (`scripts/`): yazarken göz kontrolü için, test değil.

## Doğrulama

- `tests/grammar_unit_test.js`: 31 yapının hepsinde `formTable.rows.length >= 2`, `usageTr` 2–4 madde,
  `examples.length === 6`, `pitfallTr` dolu; tablo satırlarında sütun sayısı `head` ile tutarlı.
  Mevcut 2–3 örnek sınırı güncellenir.
- `tests/e2e_test_runner.js`: alanları olan bir yapıda beş bölümün de basıldığı; alanları olmayan bir
  yapıda yeni blokların **basılmadığı** (geriye dönük güvenlik).
- `python3 build.py --check` + tam test takımı (e2e + unit) + `--bundle`.
- Tarayıcıda 375 / 800 / 1280px, açık ve koyu temada göz kontrolü; kalıp tablosunun taşmadığı.
- İçeriğin kendisi: öğretmenin okuması. Teknik testler alan doluluğunu doğrular, pedagojik doğruluğu
  doğrulamaz.

## Builder kontrolünde alınan kararlar

Belge bir "bu belgeyle planlayabilir miyim?" kontrolünden geçti. Açık kalan noktalar ve kararlar:

1. **Çalışma ritmi.** Ünite 1 (7 yapı) bitince durulur ve öğretmene gösterilir — dilin tonu, uzunluk,
   tablo biçimi orada onaylanır. Sonra ünite 2–8 kesintisiz yazılır, sonunda tek toplu okuma. Her
   üniteden sonra onay beklemek işi 8 yerde durdurur, gereksiz.
2. **Mevcut 3 örnek ve 5 alıştırma sorusu.** Bugünkü 3 örnek iyi ve ünite kelime havuzuna uygunsa
   kalır, üzerine 3 yeni eklenir; uymayan değiştirilir. `GRAMMAR_ITEMS` soruları **aynen kalır**;
   yalnız yeni anlatımla ya da cevap anahtarıyla çelişen bir soru çıkarsa o soru düzeltilir.
3. **Kelime havuzu kuralı yumuşak.** Serbest: temel işlev sözcükleri + o ünitenin `targetVocab`'ı +
   5. sınıfın diğer ünitelerinin `targetVocab`'ı. Bunun dışına cümle başına en çok bir kelime, o da
   şeffaf/özel ad olmak kaydıyla. Yardımcı betik rapor üretir, testi kırmaz.
4. **Türkçe çeviriler.** İkinci kaynak ya da ana dil kontrolü planlanmıyor; öğretmenin okuması kapsar.
5. **Escape.** Yeni üç alan (`formTable` hücreleri, `usageTr`, `pitfallTr`) `escapeHtml`'den geçer.
   `explanationTr` ve `examples` bugünkü davranışını korur (escape'siz); içerik ham `<`/`>` içermez.
6. **`examples`'ı okuyan başka yer yok.** Yalnız ders ekranı (`app.js:9373`) ve testler; 3 → 6
   değişimi başka bir tüketiciyi etkilemiyor.
