/* Otomatik derlenen 5. Sınıf MEB Maarif Modeli Müfredat & Kelime Veritabanı */
(function (root) {
  'use strict';
  var DATA = {
  "grade": 5,
  "curriculum": "MEB Türkiye Yüzyılı Maarif Modeli (TYMM) 5. Sınıf İngilizce",
  "totalVocabularyItems": 1018,
  "totalGrammarPoints": 31,
  "themes": [
    {
      "num": 1,
      "code": "THEME 1",
      "titleEn": "School Life",
      "titleTr": "Okul Yaşamı",
      "subtitleTr": "Okuldaki Kişiler, Yerler, Kulüpler, Kurallar, Ülkeler ve Millî Bayramlar",
      "getInvolvedSync": "Starter Unit & Unit 1: Our World (Hafta 1–7)",
      "keyFunctions": [
        "Asking & stating countries: Where are you from? / I'm from...",
        "School clubs & preferences: Do you like + V-ing?",
        "School places & staff roles: headmaster, coach, library, science lab",
        "School & public prohibitions: must / mustn't / can't",
        "National & religious celebrations and dates"
      ],
      "color": "#1d4ed8"
    },
    {
      "num": 2,
      "code": "THEME 2",
      "titleEn": "Classroom Life",
      "titleTr": "Sınıf Yaşamı",
      "subtitleTr": "Dersler, Haftalık Ders Programı, Saatler, Sınıf Eşyaları ve Sınıf Kuralları",
      "getInvolvedSync": "Unit 2: Family & Classroom Consolidation (Hafta 8–12)",
      "keyFunctions": [
        "School subjects & weekly timetables (on Monday, double Maths)",
        "Telling the time: o'clock, half past, quarter past, quarter to",
        "Classroom objects & needs: What do you need for Art? — Crayons",
        "Classroom rules & imperatives: Raise your hand! / Don't shout!",
        "Numbers 1–100 & There is / There are in the classroom"
      ],
      "color": "#0f766e"
    },
    {
      "num": 3,
      "code": "THEME 3",
      "titleEn": "Personal Life",
      "titleTr": "Kişisel Yaşam",
      "subtitleTr": "Vücudun Bölümleri, Fiziksel Özellikler, Kıyafetler, Mevsimler ve Sıklık Zarfları",
      "getInvolvedSync": "Unit 3: Eat Well & Personal Appearance (Hafta 13–16)",
      "keyFunctions": [
        "Describing physical appearance: tall, slim, curly brown hair (has got)",
        "Personality vs appearance: What is she like? vs What does she look like?",
        "Seasonal clothes & accessories: coat, gloves, flip-flops, sunglasses",
        "Daily habits & frequency adverbs: always, usually, often, sometimes, never",
        "Question tags in Simple Present & possessive adjectives"
      ],
      "color": "#b45309"
    },
    {
      "num": 4,
      "code": "THEME 4",
      "titleEn": "Family Life",
      "titleTr": "Aile Yaşamı",
      "subtitleTr": "Aile Üyeleri, Günlük Rutinler, Aile Hobileri ve Şimdiki Zaman (Now)",
      "getInvolvedSync": "Unit 4: My Time (Hafta 17–20)",
      "keyFunctions": [
        "Family members & relationships: aunt, uncle, cousin, grandparents",
        "Present Progressive (happening now): What is your father doing now?",
        "Contrasting daily routines (usually) vs actions right now (today / at the moment)",
        "Family hobbies & weekend activities: having a barbecue, gardening, cycling",
        "Possessive pronouns (mine, yours) & Question tags (isn't she?)"
      ],
      "color": "#be123c"
    },
    {
      "num": 5,
      "code": "THEME 5",
      "titleEn": "Life in the Neighbourhood & City",
      "titleTr": "Mahalle ve Şehir Hayatı",
      "subtitleTr": "Şehirdeki Mekânlar, Yön Tarifi, Ev Türleri, Odalar, Eşyalar ve Karşılaştırma",
      "getInvolvedSync": "Unit 5: Tech Life & City Spaces (Hafta 21–24)",
      "keyFunctions": [
        "Places in the city & errands: library, market, art gallery, ancient site",
        "Prepositions of place & directions: opposite, next to, between, turn left/right",
        "Types of houses, rooms & furniture: skyscraper, caravan, tiny house, armchair",
        "Comparative adjectives: bigger than, more comfortable than, better than",
        "There is / There are in the house and neighbourhood"
      ],
      "color": "#6d28d9"
    },
    {
      "num": 6,
      "code": "THEME 6",
      "titleEn": "Life in the World",
      "titleTr": "Dünyada Yaşam ve Kültür",
      "subtitleTr": "Yiyecekler, Dünya Mutfağı, Restoranda Sipariş, Miktarlar ve Mutfak Eylemleri",
      "getInvolvedSync": "Unit 6: The World is Art & World Cuisines (Hafta 25–28)",
      "keyFunctions": [
        "Ordering in a restaurant: May I take your order? / What would you like as dessert?",
        "Countable & uncountable food items: How many apples vs How much flour",
        "Quantities & containers: a glass of, a bowl of, a packet of, a tablespoon of",
        "Recipes, ingredients & cooking verbs: boil, fry, grill, chop, mix, bake",
        "World dishes & healthy vs unhealthy food choices"
      ],
      "color": "#0369a1"
    },
    {
      "num": 7,
      "code": "THEME 7",
      "titleEn": "Life in Nature",
      "titleTr": "Doğada Yaşam",
      "subtitleTr": "Vahşi Hayvanlar, Hayvan Türleri, Yaşam Alanları (Habitats), Yetenekler ve Koruma",
      "getInvolvedSync": "Unit 7: Famous Lives & Nature/Wildlife (Hafta 29–32)",
      "keyFunctions": [
        "Animal classes & body parts: mammal, reptile, bird, insect; feather, flipper, tusk, fur",
        "Habitats: ocean, jungle/forest, desert, savanna, river, coast, mountain",
        "Animal abilities with Can / Can't: Eagles can fly high, penguins can't fly",
        "Nature protection obligations with Must / Mustn't",
        "Comparative & Superlative adjectives: Cheetahs are the fastest land animals"
      ],
      "color": "#15803d"
    },
    {
      "num": 8,
      "code": "THEME 8",
      "titleEn": "Life in the Universe & Future",
      "titleTr": "Evren, Doğa ve Gelecek Planları",
      "subtitleTr": "Dünya ve Doğal Oluşumlar, Tatil Türleri, Turistik Yerler ve Gelecek Planları (Going to)",
      "getInvolvedSync": "Unit 8: From A to B & General Review (Hafta 33–36)",
      "keyFunctions": [
        "Natural geographical features: canyon, desert, island, coral reef, valley, waterfall",
        "Holiday types & equipment: camping, sightseeing, beach holiday; tent, sunscreen, swimsuit",
        "Future holiday plans with Be Going To: What/Where/When/Why are you going to...?",
        "Tourist attractions & activities: visit a museum, go scuba diving, build a sandcastle",
        "Describing destinations: peaceful, exciting, giant, ancient, famous"
      ],
      "color": "#4338ca"
    }
  ],
  "vocabularyByTheme": {
    "1": {
      "People at School (Okuldaki Kişiler)": [
        {
          "en": "art teacher",
          "tr": "resim öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "assistant",
          "tr": "yardımcı personel",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "assistant to the headmaster",
          "tr": "müdür yardımcısı",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "classmate",
          "tr": "sınıf arkadaşı",
          "kind": "Kişi"
        },
        {
          "en": "cleaner",
          "tr": "hizmetli / temizlik görevlisi",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "coach",
          "tr": "antrenör",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "computer teacher",
          "tr": "bilgisayar öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "English teacher",
          "tr": "İngilizce öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "headmaster",
          "tr": "müdür (erkek)",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "headmistress",
          "tr": "müdür (kadın)",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "librarian",
          "tr": "kütüphaneci",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "music teacher",
          "tr": "müzik öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "P.E. teacher",
          "tr": "beden eğitimi öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "principal",
          "tr": "okul müdürü",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "school nurse",
          "tr": "okul hemşiresi",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "science teacher",
          "tr": "fen bilimleri öğretmeni",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "secretary",
          "tr": "sekreter",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "security guard",
          "tr": "güvenlik görevlisi",
          "kind": "Meslek / Kişi"
        },
        {
          "en": "student",
          "tr": "öğrenci",
          "kind": "Kişi"
        },
        {
          "en": "teacher",
          "tr": "öğretmen",
          "kind": "Meslek / Kişi"
        }
      ],
      "Places at School (Okuldaki Yerler)": [
        {
          "en": "administration department",
          "tr": "idari bölüm",
          "kind": "Yer / Mekân"
        },
        {
          "en": "canteen",
          "tr": "kantin",
          "kind": "Yer / Mekân"
        },
        {
          "en": "classroom",
          "tr": "sınıf",
          "kind": "Yer / Mekân"
        },
        {
          "en": "conference hall",
          "tr": "konferans salonu",
          "kind": "Yer / Mekân"
        },
        {
          "en": "corridor",
          "tr": "koridor",
          "kind": "Yer / Mekân"
        },
        {
          "en": "department",
          "tr": "bölüm",
          "kind": "Yer / Mekân"
        },
        {
          "en": "garden",
          "tr": "bahçe",
          "kind": "Yer / Mekân"
        },
        {
          "en": "gate",
          "tr": "giriş kapısı",
          "kind": "Yer / Nesne"
        },
        {
          "en": "gym",
          "tr": "spor salonu",
          "kind": "Yer / Mekân"
        },
        {
          "en": "lab / science lab",
          "tr": "fen laboratuvarı",
          "kind": "Yer / Mekân"
        },
        {
          "en": "library",
          "tr": "kütüphane",
          "kind": "Yer / Mekân"
        },
        {
          "en": "lunch hall / lunchroom",
          "tr": "yemekhane",
          "kind": "Yer / Mekân"
        },
        {
          "en": "noticeboard",
          "tr": "duyuru panosu",
          "kind": "Eşya / Nesne"
        },
        {
          "en": "playground",
          "tr": "oyun alanı / bahçesi",
          "kind": "Yer / Mekân"
        },
        {
          "en": "sports field",
          "tr": "spor sahası",
          "kind": "Yer / Mekân"
        },
        {
          "en": "teachers' room",
          "tr": "öğretmenler odası",
          "kind": "Yer / Mekân"
        }
      ],
      "School Clubs (Okul Kulüpleri)": [
        {
          "en": "art club",
          "tr": "resim / sanat kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "ballet club",
          "tr": "bale kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "chess club",
          "tr": "satranç kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "drama club",
          "tr": "tiyatro kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "environment club",
          "tr": "çevre kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "film club",
          "tr": "film / sinema kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "folk-dance club",
          "tr": "halk oyunları kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "math(s) club",
          "tr": "matematik kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "music club",
          "tr": "müzik kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "origami club",
          "tr": "origami kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "science club",
          "tr": "fen / bilim kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "sports club",
          "tr": "spor kulübü",
          "kind": "Kulüp"
        },
        {
          "en": "technology club",
          "tr": "teknoloji kulübü",
          "kind": "Kulüp"
        }
      ],
      "Countries (Ülkeler)": [
        {
          "en": "Argentina",
          "tr": "Arjantin",
          "kind": "Ülke"
        },
        {
          "en": "Australia",
          "tr": "Avustralya",
          "kind": "Ülke"
        },
        {
          "en": "Azerbaijan",
          "tr": "Azerbaycan",
          "kind": "Ülke"
        },
        {
          "en": "Brazil",
          "tr": "Brezilya",
          "kind": "Ülke"
        },
        {
          "en": "Canada",
          "tr": "Kanada",
          "kind": "Ülke"
        },
        {
          "en": "China",
          "tr": "Çin",
          "kind": "Ülke"
        },
        {
          "en": "Egypt",
          "tr": "Mısır",
          "kind": "Ülke"
        },
        {
          "en": "England",
          "tr": "İngiltere",
          "kind": "Ülke"
        },
        {
          "en": "France",
          "tr": "Fransa",
          "kind": "Ülke"
        },
        {
          "en": "Germany",
          "tr": "Almanya",
          "kind": "Ülke"
        },
        {
          "en": "Greece",
          "tr": "Yunanistan",
          "kind": "Ülke"
        },
        {
          "en": "Italy",
          "tr": "İtalya",
          "kind": "Ülke"
        },
        {
          "en": "Japan",
          "tr": "Japonya",
          "kind": "Ülke"
        },
        {
          "en": "Kazakhstan",
          "tr": "Kazakistan",
          "kind": "Ülke"
        },
        {
          "en": "Kyrgyzstan",
          "tr": "Kırgızistan",
          "kind": "Ülke"
        },
        {
          "en": "Mexico",
          "tr": "Meksika",
          "kind": "Ülke"
        },
        {
          "en": "Russia",
          "tr": "Rusya",
          "kind": "Ülke"
        },
        {
          "en": "Scotland",
          "tr": "İskoçya",
          "kind": "Ülke"
        },
        {
          "en": "Singapore",
          "tr": "Singapur",
          "kind": "Ülke"
        },
        {
          "en": "South Africa",
          "tr": "Güney Afrika",
          "kind": "Ülke"
        },
        {
          "en": "South Korea",
          "tr": "Güney Kore",
          "kind": "Ülke"
        },
        {
          "en": "Spain",
          "tr": "İspanya",
          "kind": "Ülke"
        },
        {
          "en": "Thailand",
          "tr": "Tayland",
          "kind": "Ülke"
        },
        {
          "en": "The Turkish Republic of Northern Cyprus",
          "tr": "Kuzey Kıbrıs Türk Cumhuriyeti",
          "kind": "Ülke"
        },
        {
          "en": "The United Kingdom (UK) (England, Scotland, Northern Ireland, Wales)",
          "tr": "Birleşik Krallık (İngiltere, İskoçya, Kuzey İrlanda, Galler)",
          "kind": "Ülke"
        },
        {
          "en": "The United States of America (USA)",
          "tr": "Amerika Birleşik Devletleri (ABD)",
          "kind": "Ülke"
        },
        {
          "en": "Turkmenistan",
          "tr": "Türkmenistan",
          "kind": "Ülke"
        },
        {
          "en": "Türkiye",
          "tr": "Türkiye",
          "kind": "Ülke"
        },
        {
          "en": "Uzbekistan",
          "tr": "Özbekistan",
          "kind": "Ülke"
        }
      ],
      "School Rules (Okul Kuralları)": [
        {
          "en": "Be on time.",
          "tr": "Zamanında gel.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Be quiet.",
          "tr": "Sessiz ol.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Clean the board.",
          "tr": "Tahtayı temizle.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Do your homework.",
          "tr": "Ödevini yap.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Follow / Obey the rules.",
          "tr": "Kurallara uy.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Keep common areas clean.",
          "tr": "Ortak alanları temiz tut!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Keep your classroom clean.",
          "tr": "Sınıfını temiz tut!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Line up.",
          "tr": "Sıraya gir.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Listen to the teacher.",
          "tr": "Öğretmeni dinle.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Play safe.",
          "tr": "Dikkatli / güvenli oyna!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Raise your hand.",
          "tr": "Elini kaldır.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Respect your friends.",
          "tr": "Arkadaşlarına saygı göster.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Wear your uniform / Wear your school uniform.",
          "tr": "Okul üniformanı giy.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Work in groups.",
          "tr": "Grup çalışması yap.",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Don't be late.",
          "tr": "Geç kalma.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't be late for lessons and activities.",
          "tr": "Derslere ve aktivitelere geç kalma!",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't be rude.",
          "tr": "Kaba olma.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't eat in class.",
          "tr": "Sınıfta yemek yeme.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't fight.",
          "tr": "Kavga etme.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't make noise / Don't make a noise.",
          "tr": "Gürültü yapma.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't run in the classroom.",
          "tr": "Sınıfta koşma!",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't run in the corridors.",
          "tr": "Koridorda koşma.",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't shout.",
          "tr": "Bağırma.",
          "kind": "Kural / Yasak"
        }
      ],
      "National & Religious Days (Bayramlar)": [
        {
          "en": "15 July Democracy and National Unity Day",
          "tr": "15 Temmuz Demokrasi ve Millî Birlik Günü",
          "kind": "Millî Bayram / Gün"
        },
        {
          "en": "Commemoration of Atatürk, Youth and Sports Day (19 May)",
          "tr": "19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı",
          "kind": "Millî Bayram"
        },
        {
          "en": "National Sovereignty and Children's Day (23 April)",
          "tr": "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı",
          "kind": "Millî Bayram"
        },
        {
          "en": "Republic Day (29 October)",
          "tr": "29 Ekim Cumhuriyet Bayramı",
          "kind": "Millî Bayram"
        },
        {
          "en": "Victory Day (30 August)",
          "tr": "30 Ağustos Zafer Bayramı",
          "kind": "Millî Bayram"
        },
        {
          "en": "Eid al-Fitr",
          "tr": "Ramazan Bayramı",
          "kind": "Dinî Bayram"
        },
        {
          "en": "Eid al-Adha",
          "tr": "Kurban Bayramı",
          "kind": "Dinî Bayram"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "Where is she from? — She is from Türkiye.",
          "tr": "O nereli? — O Türkiyeli.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What is your favourite school club? — It is environment club.",
          "tr": "En sevdiğin okul kulübü ne? — Çevre kulübü.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Do you like playing the guitar? — Yes, I do.",
          "tr": "Gitar çalmayı sever misin? — Evet, severim.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Where is the coach? — He is in the sports field.",
          "tr": "Antrenör nerede? — O, spor alanında.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What can't you do in Singapore? — I can't chew gum in public.",
          "tr": "Singapur'da ne yapamazsın? — Halka açık yerlerde sakız çiğneyemem.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What are the rules in your school? — I must wear my uniform.",
          "tr": "Okulundaki kurallar ne? — Üniformamı giymeliyim.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "2": {
      "Days of the Week (Haftanın Günleri)": [
        {
          "en": "Monday",
          "tr": "Pazartesi",
          "kind": "Zaman"
        },
        {
          "en": "Tuesday",
          "tr": "Salı",
          "kind": "Zaman"
        },
        {
          "en": "Wednesday",
          "tr": "Çarşamba",
          "kind": "Zaman"
        },
        {
          "en": "Thursday",
          "tr": "Perşembe",
          "kind": "Zaman"
        },
        {
          "en": "Friday",
          "tr": "Cuma",
          "kind": "Zaman"
        },
        {
          "en": "Saturday",
          "tr": "Cumartesi",
          "kind": "Zaman"
        },
        {
          "en": "Sunday",
          "tr": "Pazar",
          "kind": "Zaman"
        }
      ],
      "School Subjects (Okul Dersleri)": [
        {
          "en": "Art",
          "tr": "Görsel Sanatlar / Resim",
          "kind": "Ders"
        },
        {
          "en": "Drama",
          "tr": "Drama / Tiyatro",
          "kind": "Ders"
        },
        {
          "en": "Elective Lesson",
          "tr": "Seçmeli Ders",
          "kind": "Ders"
        },
        {
          "en": "English",
          "tr": "İngilizce",
          "kind": "Ders"
        },
        {
          "en": "Foreign Language",
          "tr": "Yabancı Dil",
          "kind": "Ders"
        },
        {
          "en": "IT (Information Technology)",
          "tr": "Bilişim Teknolojileri",
          "kind": "Ders"
        },
        {
          "en": "Maths / Math",
          "tr": "Matematik",
          "kind": "Ders"
        },
        {
          "en": "Music",
          "tr": "Müzik",
          "kind": "Ders"
        },
        {
          "en": "P.E. (Physical Education)",
          "tr": "Beden Eğitimi",
          "kind": "Ders"
        },
        {
          "en": "Religion and Morals",
          "tr": "Din Kültürü ve Ahlak Bilgisi",
          "kind": "Ders"
        },
        {
          "en": "Science",
          "tr": "Fen Bilimleri / Fen Bilgisi",
          "kind": "Ders"
        },
        {
          "en": "Social Studies",
          "tr": "Sosyal Bilgiler",
          "kind": "Ders"
        },
        {
          "en": "Turkish",
          "tr": "Türkçe",
          "kind": "Ders"
        }
      ],
      "Timetables (Ders Programı & Zaman)": [
        {
          "en": "afternoon",
          "tr": "öğleden sonra",
          "kind": "Zaman"
        },
        {
          "en": "break",
          "tr": "teneffüs / ara",
          "kind": "Kavram"
        },
        {
          "en": "day",
          "tr": "gün",
          "kind": "Zaman"
        },
        {
          "en": "finish",
          "tr": "bitirmek / bitmek",
          "kind": "Fiil"
        },
        {
          "en": "lunch",
          "tr": "öğle yemeği",
          "kind": "Öğün"
        },
        {
          "en": "lunch break",
          "tr": "öğle arası / tatili",
          "kind": "Zaman"
        },
        {
          "en": "morning",
          "tr": "sabah",
          "kind": "Zaman"
        },
        {
          "en": "noon",
          "tr": "öğle vakti",
          "kind": "Zaman"
        },
        {
          "en": "start",
          "tr": "başlamak",
          "kind": "Fiil"
        },
        {
          "en": "timetable",
          "tr": "ders programı",
          "kind": "Kavram"
        },
        {
          "en": "week",
          "tr": "hafta",
          "kind": "Zaman"
        },
        {
          "en": "weekday",
          "tr": "hafta içi günü",
          "kind": "Zaman"
        },
        {
          "en": "weekend",
          "tr": "hafta sonu",
          "kind": "Zaman"
        }
      ],
      "Numbers 1-100 (Sayılar)": [
        {
          "en": "one (1)",
          "tr": "bir",
          "kind": "Sayı"
        },
        {
          "en": "two (2)",
          "tr": "iki",
          "kind": "Sayı"
        },
        {
          "en": "three (3)",
          "tr": "üç",
          "kind": "Sayı"
        },
        {
          "en": "four (4)",
          "tr": "dört",
          "kind": "Sayı"
        },
        {
          "en": "five (5)",
          "tr": "beş",
          "kind": "Sayı"
        },
        {
          "en": "six (6)",
          "tr": "altı",
          "kind": "Sayı"
        },
        {
          "en": "seven (7)",
          "tr": "yedi",
          "kind": "Sayı"
        },
        {
          "en": "eight (8)",
          "tr": "sekiz",
          "kind": "Sayı"
        },
        {
          "en": "nine (9)",
          "tr": "dokuz",
          "kind": "Sayı"
        },
        {
          "en": "ten (10)",
          "tr": "on",
          "kind": "Sayı"
        },
        {
          "en": "eleven (11)",
          "tr": "on bir",
          "kind": "Sayı"
        },
        {
          "en": "twelve (12)",
          "tr": "on iki",
          "kind": "Sayı"
        },
        {
          "en": "thirteen (13)",
          "tr": "on üç",
          "kind": "Sayı"
        },
        {
          "en": "fourteen (14)",
          "tr": "on dört",
          "kind": "Sayı"
        },
        {
          "en": "fifteen (15)",
          "tr": "on beş",
          "kind": "Sayı"
        },
        {
          "en": "sixteen (16)",
          "tr": "on altı",
          "kind": "Sayı"
        },
        {
          "en": "seventeen (17)",
          "tr": "on yedi",
          "kind": "Sayı"
        },
        {
          "en": "eighteen (18)",
          "tr": "on sekiz",
          "kind": "Sayı"
        },
        {
          "en": "nineteen (19)",
          "tr": "on dokuz",
          "kind": "Sayı"
        },
        {
          "en": "twenty (20)",
          "tr": "yirmi",
          "kind": "Sayı"
        },
        {
          "en": "twenty-one (21)",
          "tr": "yirmi bir",
          "kind": "Sayı"
        },
        {
          "en": "thirty (30)",
          "tr": "otuz",
          "kind": "Sayı"
        },
        {
          "en": "forty (40)",
          "tr": "kırk",
          "kind": "Sayı"
        },
        {
          "en": "fifty (50)",
          "tr": "elli",
          "kind": "Sayı"
        },
        {
          "en": "sixty (60)",
          "tr": "altmış",
          "kind": "Sayı"
        },
        {
          "en": "seventy (70)",
          "tr": "yetmiş",
          "kind": "Sayı"
        },
        {
          "en": "eighty (80)",
          "tr": "seksen",
          "kind": "Sayı"
        },
        {
          "en": "ninety (90)",
          "tr": "doksan",
          "kind": "Sayı"
        },
        {
          "en": "ninety-five (95)",
          "tr": "doksan beş",
          "kind": "Sayı"
        },
        {
          "en": "one hundred (100)",
          "tr": "yüz",
          "kind": "Sayı"
        }
      ],
      "Classroom Objects (Sınıf Eşyaları)": [
        {
          "en": "board marker",
          "tr": "tahta kalemi",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "bookcase",
          "tr": "kitaplık",
          "kind": "Eşya / Mobilya"
        },
        {
          "en": "bookshelf",
          "tr": "kitap rafı",
          "kind": "Eşya / Mobilya"
        },
        {
          "en": "crayon",
          "tr": "pastel boya / boya kalemi",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "desk",
          "tr": "sıra / çalışma masası",
          "kind": "Eşya / Mobilya"
        },
        {
          "en": "dictionary",
          "tr": "sözlük",
          "kind": "Eşya / Kitap"
        },
        {
          "en": "eraser / rubber",
          "tr": "silgi",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "glue",
          "tr": "yapıştırıcı",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "notebook",
          "tr": "defter",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "pen",
          "tr": "tükenmez kalem",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "pencil",
          "tr": "kurşun kalem",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "pencil case",
          "tr": "kalem kutusu",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "poster",
          "tr": "afiş / poster",
          "kind": "Eşya"
        },
        {
          "en": "rubbish bin",
          "tr": "çöp kutusu",
          "kind": "Eşya"
        },
        {
          "en": "ruler",
          "tr": "cetvel",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "school bag",
          "tr": "okul çantası",
          "kind": "Eşya"
        },
        {
          "en": "school material",
          "tr": "ders malzemesi",
          "kind": "Kavram"
        },
        {
          "en": "scissors",
          "tr": "makas",
          "kind": "Eşya / Kırtasiye"
        },
        {
          "en": "seat",
          "tr": "sıra / sandalye / oturacak yer",
          "kind": "Eşya / Mobilya"
        },
        {
          "en": "sheet",
          "tr": "sayfa / kâğıt",
          "kind": "Eşya"
        },
        {
          "en": "smart board",
          "tr": "akıllı tahta",
          "kind": "Eşya / Teknoloji"
        }
      ],
      "In the Classroom (Sınıf İçi Eylemler)": [
        {
          "en": "attention",
          "tr": "dikkat",
          "kind": "İsim"
        },
        {
          "en": "borrow",
          "tr": "ödünç almak",
          "kind": "Fiil"
        },
        {
          "en": "bring",
          "tr": "getirmek",
          "kind": "Fiil"
        },
        {
          "en": "careful",
          "tr": "dikkatli",
          "kind": "Sıfat"
        },
        {
          "en": "carefully",
          "tr": "dikkatlice",
          "kind": "Zarf"
        },
        {
          "en": "cut the class",
          "tr": "dersten kaçmak / asmak",
          "kind": "Deyim / Eylem"
        },
        {
          "en": "follow",
          "tr": "takip etmek / uymak",
          "kind": "Fiil"
        },
        {
          "en": "forget",
          "tr": "unutmak",
          "kind": "Fiil"
        },
        {
          "en": "give a hand",
          "tr": "yardım etmek",
          "kind": "Deyim / Kalıp"
        },
        {
          "en": "hang",
          "tr": "asmak",
          "kind": "Fiil"
        },
        {
          "en": "hold on",
          "tr": "beklemek / tutmak",
          "kind": "Fiil"
        },
        {
          "en": "leave",
          "tr": "ayrılmak / terk etmek",
          "kind": "Fiil"
        },
        {
          "en": "lend",
          "tr": "ödünç vermek",
          "kind": "Fiil"
        },
        {
          "en": "loudly",
          "tr": "yüksek sesle",
          "kind": "Zarf"
        },
        {
          "en": "(no) running",
          "tr": "koşmak (yok / yasak)",
          "kind": "Uyarı / Yasak"
        },
        {
          "en": "quietly",
          "tr": "sessizce / alçak sesle",
          "kind": "Zarf"
        },
        {
          "en": "raise a hand",
          "tr": "el kaldırmak",
          "kind": "Eylem"
        },
        {
          "en": "rubbish",
          "tr": "çöp",
          "kind": "İsim"
        },
        {
          "en": "share",
          "tr": "paylaşmak",
          "kind": "Fiil"
        },
        {
          "en": "shout",
          "tr": "bağırmak",
          "kind": "Fiil"
        },
        {
          "en": "show respect",
          "tr": "saygı göstermek",
          "kind": "Eylem / Davranış"
        },
        {
          "en": "slowly",
          "tr": "yavaşça",
          "kind": "Zarf"
        },
        {
          "en": "smile",
          "tr": "gülümsemek",
          "kind": "Fiil"
        },
        {
          "en": "tidy (up)",
          "tr": "toparlamak / düzenlemek",
          "kind": "Fiil"
        }
      ],
      "Telling Time (Saatler & Zaman Kalıpları)": [
        {
          "en": "a minute",
          "tr": "bir dakika",
          "kind": "Zaman"
        },
        {
          "en": "half past",
          "tr": "buçuk",
          "kind": "Zaman Kalıbı"
        },
        {
          "en": "o'clock",
          "tr": "tam saat (Örn: Saat tam üç)",
          "kind": "Zaman Kalıbı"
        },
        {
          "en": "past",
          "tr": "geçe / geçiyor",
          "kind": "Zaman Kalıbı"
        },
        {
          "en": "quarter",
          "tr": "çeyrek",
          "kind": "Zaman Kalıbı"
        },
        {
          "en": "to",
          "tr": "kala / var",
          "kind": "Zaman Kalıbı"
        },
        {
          "en": "What time is it? / What's the time?",
          "tr": "Saat kaç?",
          "kind": "Soru Kalıbı"
        },
        {
          "en": "It is one o'clock.",
          "tr": "Saat 01:00 / Saat bir.",
          "kind": "Cümle / Saat"
        },
        {
          "en": "It is half past two.",
          "tr": "Saat 02:30 / Saat iki buçuk.",
          "kind": "Cümle / Saat"
        },
        {
          "en": "It is (a) quarter past three.",
          "tr": "Saat 03:15 / Saat üçü çeyrek geçiyor.",
          "kind": "Cümle / Saat"
        },
        {
          "en": "It is (a) quarter to four.",
          "tr": "Saat 03:45 / Saat dörde çeyrek var.",
          "kind": "Cümle / Saat"
        },
        {
          "en": "It is five past six.",
          "tr": "Saat 06:05 / Saat altıyı beş geçiyor.",
          "kind": "Cümle / Saat"
        },
        {
          "en": "It is seven to eight.",
          "tr": "Saat 07:53 / Saat sekize yedi var.",
          "kind": "Cümle / Saat"
        }
      ],
      "Classroom Rules (Sınıf Kuralları)": [
        {
          "en": "Bring your dictionary!",
          "tr": "Sözlüğünü getir!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Follow the rules!",
          "tr": "Kurallara uy!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Listen to your teachers carefully!",
          "tr": "Öğretmenlerini dikkatlice dinle!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Raise your hand to speak!",
          "tr": "Konuşmak için elini kaldır!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Talk quietly!",
          "tr": "Alçak sesle / sessizce konuş!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Tidy up your desk before you leave!",
          "tr": "Ayrılmadan önce sıranı topla!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Walk slowly!",
          "tr": "Yavaşça yürü!",
          "kind": "Kural / Emir Cümlesi"
        },
        {
          "en": "Don't shout at your friends!",
          "tr": "Arkadaşlarına bağırma!",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't skip the lesson!",
          "tr": "Dersi kaçırma / asma!",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't speak loudly!",
          "tr": "Yüksek sesle konuşma!",
          "kind": "Kural / Yasak"
        },
        {
          "en": "Don't throw rubbish on the ground!",
          "tr": "Yere çöp atma!",
          "kind": "Kural / Yasak"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "Make the grade if you want to join the sports club.",
          "tr": "Spor kulübüne katılmak istiyorsan, başarılı olmalısın.",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Give me a hand with this homework.",
          "tr": "Bu ödev için bana yardım et.",
          "kind": "Deyim / İfade"
        },
        {
          "en": "I don't feel all right.",
          "tr": "Kendimi pek iyi hissetmiyorum.",
          "kind": "Kalıp İfade"
        },
        {
          "en": "I'd love to.",
          "tr": "Çok isterim. / Memnuniyetle.",
          "kind": "Kalıp İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "What time does the maths lesson start on Monday? — It starts at half past eight.",
          "tr": "Pazartesi günü matematik dersi saat kaçta başlıyor? — Saat sekiz buçukta başlıyor.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Do they have a maths lesson on Monday? — Yes, they have a maths lesson every Monday.",
          "tr": "Onların pazartesi günü matematik dersi var mı? — Evet, onların her pazartesi matematik dersi var.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "When is the English lesson? — It is on Tuesday and Thursday.",
          "tr": "İngilizce dersi ne zaman? — Salı ve perşembe günü.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Is there a P.E. lesson every Wednesday? — Yes, there is.",
          "tr": "Her çarşamba beden eğitimi dersi var mı? — Evet, var.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "How many lessons are there in a week? — There are seven lessons.",
          "tr": "Haftada kaç ders var? — 7 ders var.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Which lessons are there on Friday? — There are science, drama and music.",
          "tr": "Cuma günü hangi dersler var? — Fen Bilgisi, tiyatro ve müzik dersleri var.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "3": {
      "Body Parts (Vücudun Bölümleri)": [
        {
          "en": "arm",
          "tr": "kol",
          "kind": "Vücut"
        },
        {
          "en": "body",
          "tr": "vücut",
          "kind": "Vücut"
        },
        {
          "en": "ear",
          "tr": "kulak",
          "kind": "Vücut"
        },
        {
          "en": "eye",
          "tr": "göz",
          "kind": "Vücut"
        },
        {
          "en": "face",
          "tr": "yüz",
          "kind": "Vücut"
        },
        {
          "en": "finger",
          "tr": "el parmağı",
          "kind": "Vücut"
        },
        {
          "en": "foot / feet",
          "tr": "ayak / ayaklar",
          "kind": "Vücut"
        },
        {
          "en": "hair",
          "tr": "saç",
          "kind": "Vücut"
        },
        {
          "en": "hand",
          "tr": "el",
          "kind": "Vücut"
        },
        {
          "en": "head",
          "tr": "baş / kafa",
          "kind": "Vücut"
        },
        {
          "en": "knee",
          "tr": "diz",
          "kind": "Vücut"
        },
        {
          "en": "leg",
          "tr": "bacak",
          "kind": "Vücut"
        },
        {
          "en": "mouth",
          "tr": "ağız",
          "kind": "Vücut"
        },
        {
          "en": "neck",
          "tr": "boyun",
          "kind": "Vücut"
        },
        {
          "en": "nose",
          "tr": "burun",
          "kind": "Vücut"
        },
        {
          "en": "tooth / teeth",
          "tr": "diş / dişler",
          "kind": "Vücut"
        }
      ],
      "Physical Features (Fiziksel Özellikler)": [
        {
          "en": "average",
          "tr": "ortalama",
          "kind": "Sıfat"
        },
        {
          "en": "blond hair",
          "tr": "sarı saç",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "curly / curly hair",
          "tr": "kıvırcık / kıvırcık saç",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "dark / dark hair",
          "tr": "koyu / koyu renk saç",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "fat",
          "tr": "şişman",
          "kind": "Sıfat"
        },
        {
          "en": "height",
          "tr": "boy",
          "kind": "İsim"
        },
        {
          "en": "of medium height",
          "tr": "orta boylu",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "of medium weight",
          "tr": "orta kilolu",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "oval / oval face",
          "tr": "oval / oval yüz",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "round",
          "tr": "yuvarlak",
          "kind": "Sıfat"
        },
        {
          "en": "short",
          "tr": "kısa (boy)",
          "kind": "Sıfat"
        },
        {
          "en": "square / square face",
          "tr": "kare / kare yüz",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "straight / straight hair",
          "tr": "düz / düz saç",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "tall",
          "tr": "uzun (boy)",
          "kind": "Sıfat"
        },
        {
          "en": "thin / slim",
          "tr": "zayıf / ince",
          "kind": "Sıfat"
        },
        {
          "en": "wavy / wavy hair",
          "tr": "dalgalı / dalgalı saç",
          "kind": "Fiziksel Özellik"
        },
        {
          "en": "weight",
          "tr": "kilo / ağırlık",
          "kind": "İsim"
        }
      ],
      "Clothes (Kıyafetler)": [
        {
          "en": "boots",
          "tr": "bot",
          "kind": "Giyim"
        },
        {
          "en": "cardigan",
          "tr": "hırka",
          "kind": "Giyim"
        },
        {
          "en": "coat",
          "tr": "mont / kaban",
          "kind": "Giyim"
        },
        {
          "en": "dress",
          "tr": "elbise",
          "kind": "Giyim"
        },
        {
          "en": "gloves",
          "tr": "eldiven",
          "kind": "Giyim"
        },
        {
          "en": "jacket",
          "tr": "ceket",
          "kind": "Giyim"
        },
        {
          "en": "jeans",
          "tr": "kot pantolon",
          "kind": "Giyim"
        },
        {
          "en": "jumper / sweater",
          "tr": "kazak",
          "kind": "Giyim"
        },
        {
          "en": "pants / trousers",
          "tr": "pantolon",
          "kind": "Giyim"
        },
        {
          "en": "raincoat",
          "tr": "yağmurluk",
          "kind": "Giyim"
        },
        {
          "en": "shirt",
          "tr": "gömlek",
          "kind": "Giyim"
        },
        {
          "en": "shoes",
          "tr": "ayakkabı",
          "kind": "Giyim"
        },
        {
          "en": "shorts",
          "tr": "şort",
          "kind": "Giyim"
        },
        {
          "en": "skirt",
          "tr": "etek",
          "kind": "Giyim"
        },
        {
          "en": "socks",
          "tr": "çorap",
          "kind": "Giyim"
        },
        {
          "en": "T-shirt",
          "tr": "tişört",
          "kind": "Giyim"
        }
      ],
      "Accessories (Aksesuarlar)": [
        {
          "en": "backpack",
          "tr": "sırt çantası",
          "kind": "Aksesuar"
        },
        {
          "en": "bag",
          "tr": "çanta",
          "kind": "Aksesuar"
        },
        {
          "en": "belt",
          "tr": "kemer",
          "kind": "Aksesuar"
        },
        {
          "en": "bow",
          "tr": "kurdele / papyon",
          "kind": "Aksesuar"
        },
        {
          "en": "cap",
          "tr": "kep şapka",
          "kind": "Aksesuar"
        },
        {
          "en": "earring",
          "tr": "küpe",
          "kind": "Aksesuar"
        },
        {
          "en": "glasses",
          "tr": "gözlük",
          "kind": "Aksesuar"
        },
        {
          "en": "handbag",
          "tr": "el çantası",
          "kind": "Aksesuar"
        },
        {
          "en": "hat",
          "tr": "şapka",
          "kind": "Aksesuar"
        },
        {
          "en": "headscarf",
          "tr": "başörtüsü / eşarp",
          "kind": "Aksesuar"
        },
        {
          "en": "necklace",
          "tr": "kolye",
          "kind": "Aksesuar"
        },
        {
          "en": "ring",
          "tr": "yüzük",
          "kind": "Aksesuar"
        },
        {
          "en": "scarf",
          "tr": "atkı",
          "kind": "Aksesuar"
        },
        {
          "en": "sunglasses",
          "tr": "güneş gözlüğü",
          "kind": "Aksesuar"
        },
        {
          "en": "umbrella",
          "tr": "şemsiye",
          "kind": "Aksesuar"
        },
        {
          "en": "watch",
          "tr": "kol saati",
          "kind": "Aksesuar"
        }
      ],
      "Words About Clothes (Kıyafetlerle İlgili Sözcükler)": [
        {
          "en": "casual / daily",
          "tr": "günlük",
          "kind": "Sıfat"
        },
        {
          "en": "clothing",
          "tr": "giyim / giyecek",
          "kind": "İsim"
        },
        {
          "en": "comfortable",
          "tr": "rahat",
          "kind": "Sıfat"
        },
        {
          "en": "cool",
          "tr": "havalı",
          "kind": "Sıfat"
        },
        {
          "en": "costume",
          "tr": "kostüm",
          "kind": "İsim"
        },
        {
          "en": "cotton",
          "tr": "pamuk / pamuklu",
          "kind": "Materyal"
        },
        {
          "en": "create",
          "tr": "ortaya çıkarmak / yaratmak",
          "kind": "Fiil"
        },
        {
          "en": "different",
          "tr": "farklı",
          "kind": "Sıfat"
        },
        {
          "en": "fancy",
          "tr": "süslü / gösterişli",
          "kind": "Sıfat"
        },
        {
          "en": "fashion",
          "tr": "moda",
          "kind": "İsim"
        },
        {
          "en": "great / perfect",
          "tr": "harika / mükemmel",
          "kind": "Sıfat"
        },
        {
          "en": "loose",
          "tr": "bol (kıyafet)",
          "kind": "Sıfat"
        },
        {
          "en": "old-fashioned",
          "tr": "eski moda",
          "kind": "Sıfat"
        },
        {
          "en": "ordinary",
          "tr": "sıradan",
          "kind": "Sıfat"
        },
        {
          "en": "outfit",
          "tr": "kıyafet takımı / kombin",
          "kind": "İsim"
        },
        {
          "en": "own",
          "tr": "sahip olmak",
          "kind": "Fiil"
        },
        {
          "en": "silk",
          "tr": "ipek / ipekten",
          "kind": "Materyal"
        },
        {
          "en": "stylish",
          "tr": "şık",
          "kind": "Sıfat"
        },
        {
          "en": "thick",
          "tr": "kalın",
          "kind": "Sıfat"
        },
        {
          "en": "thin",
          "tr": "ince",
          "kind": "Sıfat"
        },
        {
          "en": "trendy",
          "tr": "modaya uygun / popüler",
          "kind": "Sıfat"
        },
        {
          "en": "try on",
          "tr": "kıyafet denemek",
          "kind": "Fiil"
        },
        {
          "en": "wear / put on",
          "tr": "giymek",
          "kind": "Fiil"
        },
        {
          "en": "wool",
          "tr": "yün / yünlü",
          "kind": "Materyal"
        }
      ],
      "Seasons (Mevsimler)": [
        {
          "en": "Spring",
          "tr": "İlkbahar",
          "kind": "Mevsim"
        },
        {
          "en": "Summer",
          "tr": "Yaz",
          "kind": "Mevsim"
        },
        {
          "en": "Fall / Autumn",
          "tr": "Sonbahar",
          "kind": "Mevsim"
        },
        {
          "en": "Winter",
          "tr": "Kış",
          "kind": "Mevsim"
        }
      ],
      "Frequency Adverbs (Sıklık Zarfları)": [
        {
          "en": "How often...?",
          "tr": "Ne sıklıkla...?",
          "kind": "Soru Kalıbı"
        },
        {
          "en": "always",
          "tr": "her zaman / daima",
          "kind": "Sıklık Zarfı"
        },
        {
          "en": "usually",
          "tr": "genellikle",
          "kind": "Sıklık Zarfı"
        },
        {
          "en": "often",
          "tr": "sık sık",
          "kind": "Sıklık Zarfı"
        },
        {
          "en": "sometimes",
          "tr": "bazen / ara sıra",
          "kind": "Sıklık Zarfı"
        },
        {
          "en": "never",
          "tr": "asla / hiçbir zaman",
          "kind": "Sıklık Zarfı"
        }
      ],
      "Daily Routines & Activities (Günlük Yaşam)": [
        {
          "en": "brush teeth",
          "tr": "diş fırçalamak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "come home / come back home",
          "tr": "eve gelmek / geri dönmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "computer",
          "tr": "bilgisayar",
          "kind": "Nesne"
        },
        {
          "en": "do homework",
          "tr": "ödev yapmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "draw / draw a picture",
          "tr": "resim çizmek",
          "kind": "Aktivite"
        },
        {
          "en": "find",
          "tr": "bulmak",
          "kind": "Fiil"
        },
        {
          "en": "get dressed",
          "tr": "giyinmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "get up",
          "tr": "(yataktan) kalkmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "go hiking / trekking",
          "tr": "doğa yürüyüşü yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "go jogging",
          "tr": "hafif tempolu koşu yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "go out",
          "tr": "dışarı çıkmak",
          "kind": "Aktivite"
        },
        {
          "en": "go shopping",
          "tr": "alışverişe gitmek",
          "kind": "Aktivite"
        },
        {
          "en": "go to bed / sleep",
          "tr": "yatmak / uyumak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "go to school",
          "tr": "okula gitmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have a shower",
          "tr": "duş almak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have breakfast",
          "tr": "kahvaltı yapmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have dinner",
          "tr": "akşam yemeği yemek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have lunch",
          "tr": "öğle yemeği yemek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "listen to music",
          "tr": "müzik dinlemek",
          "kind": "Aktivite"
        },
        {
          "en": "magazine",
          "tr": "dergi",
          "kind": "Nesne"
        },
        {
          "en": "meet friends",
          "tr": "arkadaşlarla buluşmak",
          "kind": "Aktivite"
        },
        {
          "en": "play video games",
          "tr": "video oyunu oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "read a book",
          "tr": "kitap okumak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "smile",
          "tr": "gülümsemek",
          "kind": "Fiil"
        },
        {
          "en": "travel",
          "tr": "seyahat etmek",
          "kind": "Fiil"
        },
        {
          "en": "video game",
          "tr": "video oyunu",
          "kind": "Nesne"
        },
        {
          "en": "wash face",
          "tr": "yüz yıkamak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "watch / watch TV",
          "tr": "izlemek / televizyon izlemek",
          "kind": "Aktivite"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "I'll pop round to see you later!",
          "tr": "Sonra seni görmeye geleceğim / uğrayacağım!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Don't make fun of people!",
          "tr": "İnsanlarla dalga geçme!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Let's sort out the problem!",
          "tr": "Haydi sorunu çözelim / halledelim!",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Phrases (Önemli Kelime Grupları)": [
        {
          "en": "choose the game characters",
          "tr": "oyun karakterlerini seçmek",
          "kind": "Kalıp"
        },
        {
          "en": "go for a walk",
          "tr": "yürüyüşe çıkmak",
          "kind": "Kalıp"
        },
        {
          "en": "go to the park",
          "tr": "parka gitmek",
          "kind": "Kalıp"
        },
        {
          "en": "make materials",
          "tr": "malzeme yapmak / üretmek",
          "kind": "Kalıp"
        },
        {
          "en": "read a magazine",
          "tr": "dergi okumak",
          "kind": "Kalıp"
        },
        {
          "en": "read a map",
          "tr": "harita okumak",
          "kind": "Kalıp"
        },
        {
          "en": "spend money",
          "tr": "para harcamak",
          "kind": "Kalıp"
        },
        {
          "en": "travel around the world",
          "tr": "dünyayı dolaşmak",
          "kind": "Kalıp"
        },
        {
          "en": "watch the stars",
          "tr": "yıldızları seyretmek",
          "kind": "Kalıp"
        },
        {
          "en": "wear casual clothes",
          "tr": "günlük kıyafetler giymek",
          "kind": "Kalıp"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "Where do you listen to music? — At home.",
          "tr": "Nerede müzik dinlersin? — Evde.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Does she wear a coat every winter? — No, she doesn't.",
          "tr": "O her kış mont giyer mi? — Hayır, giymez.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "He reads a book every evening, doesn't he? — Yes, he does.",
          "tr": "O her akşam kitap okur, değil mi? — Evet, okur.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Whose bag is it? — It is my bag.",
          "tr": "O, kimin çantası? — O, benim çantam.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "How often do you travel? — I often travel.",
          "tr": "Ne sıklıkla seyahat edersin? — Sık sık seyahat ederim.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "4": {
      "Family Members (Aile Üyeleri)": [
        {
          "en": "aunt",
          "tr": "teyze / hala",
          "kind": "Aile"
        },
        {
          "en": "brother",
          "tr": "erkek kardeş / abi",
          "kind": "Aile"
        },
        {
          "en": "child / children",
          "tr": "çocuk / çocuklar",
          "kind": "Aile"
        },
        {
          "en": "cousin",
          "tr": "kuzen",
          "kind": "Aile"
        },
        {
          "en": "daughter",
          "tr": "kız evlat",
          "kind": "Aile"
        },
        {
          "en": "father / dad",
          "tr": "baba",
          "kind": "Aile"
        },
        {
          "en": "grandfather / grandpa",
          "tr": "büyükbaba / dede",
          "kind": "Aile"
        },
        {
          "en": "grandmother / grandma",
          "tr": "büyükanne / nine",
          "kind": "Aile"
        },
        {
          "en": "grandparents",
          "tr": "büyükanne ve büyükbaba",
          "kind": "Aile"
        },
        {
          "en": "husband",
          "tr": "eş (erkek / koca)",
          "kind": "Aile"
        },
        {
          "en": "mother / mum",
          "tr": "anne",
          "kind": "Aile"
        },
        {
          "en": "nephew",
          "tr": "yeğen (erkek)",
          "kind": "Aile"
        },
        {
          "en": "niece",
          "tr": "yeğen (kız)",
          "kind": "Aile"
        },
        {
          "en": "parents",
          "tr": "ebeveyn (anne ve baba)",
          "kind": "Aile"
        },
        {
          "en": "sister",
          "tr": "kız kardeş / abla",
          "kind": "Aile"
        },
        {
          "en": "son",
          "tr": "erkek evlat",
          "kind": "Aile"
        },
        {
          "en": "uncle",
          "tr": "amca / dayı",
          "kind": "Aile"
        },
        {
          "en": "wife",
          "tr": "eş (kadın / hanım)",
          "kind": "Aile"
        }
      ],
      "Daily Routine Activities (Günlük Rutinler)": [
        {
          "en": "brush teeth",
          "tr": "diş fırçalamak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "do homework",
          "tr": "ödev yapmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "feed the pet",
          "tr": "evcil hayvanı beslemek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "get dressed",
          "tr": "giyinmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "get up",
          "tr": "(yataktan) kalkmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "go to bed",
          "tr": "yatağa gitmek / yatmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "go to school",
          "tr": "okula gitmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have breakfast",
          "tr": "kahvaltı yapmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have dinner",
          "tr": "akşam yemeği yemek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "have lunch",
          "tr": "öğle yemeği yemek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "help parents",
          "tr": "ebeveyne yardım etmek",
          "kind": "Günlük Rutin"
        },
        {
          "en": "organise",
          "tr": "düzenlemek / organize etmek",
          "kind": "Fiil"
        },
        {
          "en": "play with friends",
          "tr": "arkadaşlarla oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "read a book",
          "tr": "kitap okumak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "relax",
          "tr": "dinlenmek / rahatlamak",
          "kind": "Fiil"
        },
        {
          "en": "sleep",
          "tr": "uyumak",
          "kind": "Fiil"
        },
        {
          "en": "study",
          "tr": "ders çalışmak",
          "kind": "Aktivite"
        },
        {
          "en": "take a shower",
          "tr": "duş almak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "take care of a pet",
          "tr": "bir evcil hayvana bakmak / ilgilenmek",
          "kind": "Aktivite"
        },
        {
          "en": "tidy up the house / room",
          "tr": "evi / odayı toplamak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "wake up",
          "tr": "uyanmak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "wash face",
          "tr": "yüz yıkamak",
          "kind": "Günlük Rutin"
        },
        {
          "en": "write a diary",
          "tr": "günlük yazmak",
          "kind": "Aktivite"
        }
      ],
      "Hobbies & Activities (Hobiler & Aile Etkinlikleri)": [
        {
          "en": "be a member (of...)",
          "tr": "(...ya) üye olmak",
          "kind": "Kalıp"
        },
        {
          "en": "brush the dog",
          "tr": "fırça ile köpeği taramak",
          "kind": "Aktivite"
        },
        {
          "en": "clean the room",
          "tr": "odayı temizlemek",
          "kind": "Aktivite"
        },
        {
          "en": "cook / cooking",
          "tr": "yemek pişirmek",
          "kind": "Aktivite"
        },
        {
          "en": "cycling / go cycling",
          "tr": "bisiklet sürmek",
          "kind": "Aktivite"
        },
        {
          "en": "dancing",
          "tr": "dans etme",
          "kind": "Aktivite"
        },
        {
          "en": "do origami",
          "tr": "origami yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "fishing / go fishing",
          "tr": "balık tutmak",
          "kind": "Aktivite"
        },
        {
          "en": "go camping in the forest",
          "tr": "ormanda kamp yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "go on holiday",
          "tr": "tatile gitmek",
          "kind": "Aktivite"
        },
        {
          "en": "go to a party",
          "tr": "partiye gitmek",
          "kind": "Aktivite"
        },
        {
          "en": "go to the beach",
          "tr": "plaja gitmek",
          "kind": "Aktivite"
        },
        {
          "en": "have a barbecue",
          "tr": "mangal yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "have a hobby",
          "tr": "bir hobiye sahip olmak",
          "kind": "Aktivite"
        },
        {
          "en": "have a party",
          "tr": "parti vermek",
          "kind": "Aktivite"
        },
        {
          "en": "have a picnic",
          "tr": "piknik yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "have fun",
          "tr": "eğlenmek",
          "kind": "Kalıp"
        },
        {
          "en": "join a festival",
          "tr": "festivale katılmak",
          "kind": "Aktivite"
        },
        {
          "en": "make a birthday cake",
          "tr": "doğum günü pastası yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "organize a party/trip/picnic",
          "tr": "parti / gezi / piknik düzenlemek",
          "kind": "Aktivite"
        },
        {
          "en": "pet care",
          "tr": "evcil hayvan bakımı",
          "kind": "Kavram"
        },
        {
          "en": "play a board game",
          "tr": "kutu oyunu oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "play a computer game",
          "tr": "bilgisayar oyunu oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "play football",
          "tr": "futbol oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "play golf",
          "tr": "golf oynamak",
          "kind": "Aktivite"
        },
        {
          "en": "play the guitar",
          "tr": "gitar çalmak",
          "kind": "Aktivite"
        },
        {
          "en": "play the piano",
          "tr": "piyano çalmak",
          "kind": "Aktivite"
        },
        {
          "en": "rest and relax",
          "tr": "dinlenmek ve rahatlamak",
          "kind": "Kalıp"
        },
        {
          "en": "ride a bicycle / bike",
          "tr": "bisiklet sürmek",
          "kind": "Aktivite"
        },
        {
          "en": "ride a scooter",
          "tr": "scooter'a binmek",
          "kind": "Aktivite"
        },
        {
          "en": "sleep in a tent / stay in a tent",
          "tr": "çadırda uyumak / kalmak",
          "kind": "Aktivite"
        },
        {
          "en": "stay at home",
          "tr": "evde kalmak",
          "kind": "Aktivite"
        },
        {
          "en": "swimming",
          "tr": "yüzme",
          "kind": "Aktivite"
        },
        {
          "en": "take a photograph",
          "tr": "fotoğraf çekmek",
          "kind": "Aktivite"
        },
        {
          "en": "tidy up the tent",
          "tr": "çadırı toplamak",
          "kind": "Aktivite"
        },
        {
          "en": "visit a museum",
          "tr": "müze ziyaret etmek",
          "kind": "Aktivite"
        },
        {
          "en": "walk in the forest",
          "tr": "ormanda yürümek",
          "kind": "Aktivite"
        },
        {
          "en": "wash the car",
          "tr": "arabayı yıkamak",
          "kind": "Aktivite"
        }
      ],
      "Other Important Words (Diğer Önemli Kelimeler)": [
        {
          "en": "active",
          "tr": "aktif",
          "kind": "Sıfat"
        },
        {
          "en": "art museum",
          "tr": "sanat müzesi",
          "kind": "Yer"
        },
        {
          "en": "birthday party",
          "tr": "doğum günü partisi",
          "kind": "Kavram"
        },
        {
          "en": "brush",
          "tr": "taramak / fırçalamak",
          "kind": "Fiil"
        },
        {
          "en": "camera",
          "tr": "fotoğraf makinesi",
          "kind": "Eşya"
        },
        {
          "en": "couple",
          "tr": "çift",
          "kind": "İsim"
        },
        {
          "en": "everyday",
          "tr": "günlük, her günkü",
          "kind": "Sıfat"
        },
        {
          "en": "family",
          "tr": "aile",
          "kind": "İsim"
        },
        {
          "en": "flower",
          "tr": "çiçek",
          "kind": "Doğa"
        },
        {
          "en": "focus",
          "tr": "odak / odaklanmak",
          "kind": "İsim / Fiil"
        },
        {
          "en": "get on well",
          "tr": "iyi geçinmek",
          "kind": "Deyim"
        },
        {
          "en": "lend a hand",
          "tr": "yardım eli uzatmak / yardım etmek",
          "kind": "Deyim"
        },
        {
          "en": "nature",
          "tr": "doğa",
          "kind": "İsim"
        },
        {
          "en": "organisation / organization",
          "tr": "düzenleme / organizasyon",
          "kind": "İsim"
        },
        {
          "en": "resting",
          "tr": "dinlenme",
          "kind": "İsim"
        },
        {
          "en": "role / specific role",
          "tr": "rol / belirli, özel rol",
          "kind": "İsim"
        },
        {
          "en": "task",
          "tr": "görev",
          "kind": "İsim"
        },
        {
          "en": "teddy bear",
          "tr": "oyuncak ayı",
          "kind": "Eşya"
        },
        {
          "en": "unusual",
          "tr": "alışılmadık / sıra dışı",
          "kind": "Sıfat"
        },
        {
          "en": "usual",
          "tr": "alışılmış / her zamanki",
          "kind": "Sıfat"
        }
      ],
      "Time Expressions (Zaman İfadeleri)": [
        {
          "en": "now",
          "tr": "şimdi / şu anda",
          "kind": "Zaman Zarfı"
        },
        {
          "en": "right now",
          "tr": "tam şu anda",
          "kind": "Zaman Zarfı"
        },
        {
          "en": "at the moment",
          "tr": "şu anda / şimdi",
          "kind": "Zaman Zarfı"
        },
        {
          "en": "today",
          "tr": "bugün",
          "kind": "Zaman Zarfı"
        },
        {
          "en": "tonight",
          "tr": "bu gece",
          "kind": "Zaman Zarfı"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "Can you lend your father a hand washing the car?",
          "tr": "Arabayı yıkarken babana yardım edebilir misin?",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Let's tidy up the house together!",
          "tr": "Haydi evi birlikte toparlayalım!",
          "kind": "Kalıp İfade"
        },
        {
          "en": "We always get on well as a family.",
          "tr": "Aile olarak her zaman iyi geçiniriz.",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "What is your father doing now? — He is washing the car.",
          "tr": "Baban şu anda ne yapıyor? — O şu an araba yıkıyor.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What does your sister do before breakfast? — She washes her face and brushes her teeth.",
          "tr": "Kız kardeşin kahvaltıdan önce ne yapar? — O yüzünü yıkar ve dişini fırçalar.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Your mother is cooking now, isn't she? — Yes, she is.",
          "tr": "Annen şu anda yemek yapıyor, değil mi? — Evet, yemek yapıyor.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Whose pet is it? — It is mine.",
          "tr": "O, kimin evcil hayvanı? — Benim.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "When are you having a barbecue? — Today.",
          "tr": "Ne zaman mangal yapıyorsunuz? — Bugün.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "5": {
      "Places in Neighbourhood & City (Yerler)": [
        {
          "en": "amusement park",
          "tr": "lunapark / eğlence parkı",
          "kind": "Yer"
        },
        {
          "en": "ancient site",
          "tr": "antik yer / ören yeri",
          "kind": "Yer"
        },
        {
          "en": "art gallery",
          "tr": "sanat / resim galerisi",
          "kind": "Yer"
        },
        {
          "en": "castle",
          "tr": "kale",
          "kind": "Yer"
        },
        {
          "en": "cinema",
          "tr": "sinema",
          "kind": "Yer"
        },
        {
          "en": "coast",
          "tr": "sahil / kıyı",
          "kind": "Yer"
        },
        {
          "en": "corner",
          "tr": "köşe",
          "kind": "Konum"
        },
        {
          "en": "flat / apartment",
          "tr": "apartman dairesi",
          "kind": "Yer"
        },
        {
          "en": "gym",
          "tr": "spor salonu",
          "kind": "Yer"
        },
        {
          "en": "hall",
          "tr": "etkinlik salonu",
          "kind": "Yer"
        },
        {
          "en": "library",
          "tr": "kütüphane",
          "kind": "Yer"
        },
        {
          "en": "mosque",
          "tr": "cami",
          "kind": "Yer"
        },
        {
          "en": "museum",
          "tr": "müze",
          "kind": "Yer"
        },
        {
          "en": "open-air cinema",
          "tr": "açık hava sineması",
          "kind": "Yer"
        },
        {
          "en": "playground",
          "tr": "oyun alanı / parkı",
          "kind": "Yer"
        },
        {
          "en": "school",
          "tr": "okul",
          "kind": "Yer"
        },
        {
          "en": "shoe shop",
          "tr": "ayakkabı dükkanı / mağazası",
          "kind": "Yer"
        },
        {
          "en": "sports centre",
          "tr": "spor merkezi",
          "kind": "Yer"
        },
        {
          "en": "square",
          "tr": "meydan",
          "kind": "Yer"
        },
        {
          "en": "store / shop",
          "tr": "mağaza / dükkan",
          "kind": "Yer"
        },
        {
          "en": "street fair",
          "tr": "sokak panayırı / şenliği",
          "kind": "Yer"
        },
        {
          "en": "tower",
          "tr": "kule",
          "kind": "Yer"
        },
        {
          "en": "town",
          "tr": "kasaba",
          "kind": "Yer"
        },
        {
          "en": "zoo",
          "tr": "hayvanat bahçesi",
          "kind": "Yer"
        }
      ],
      "Types of Houses (Ev Türleri)": [
        {
          "en": "skyscraper",
          "tr": "gökdelen daire",
          "kind": "Ev Türü"
        },
        {
          "en": "caravan",
          "tr": "karavan",
          "kind": "Ev Türü"
        },
        {
          "en": "double-decker bus house",
          "tr": "çift katlı otobüs ev",
          "kind": "Ev Türü"
        },
        {
          "en": "flat",
          "tr": "apartman dairesi",
          "kind": "Ev Türü"
        },
        {
          "en": "regular house",
          "tr": "normal / standart ev",
          "kind": "Ev Türü"
        },
        {
          "en": "tiny house",
          "tr": "küçük ev / mikro ev",
          "kind": "Ev Türü"
        }
      ],
      "Parts of a House (Evin Bölümleri)": [
        {
          "en": "balcony",
          "tr": "balkon",
          "kind": "Ev Bölümü"
        },
        {
          "en": "bathroom",
          "tr": "banyo",
          "kind": "Ev Bölümü"
        },
        {
          "en": "bedroom",
          "tr": "yatak odası",
          "kind": "Ev Bölümü"
        },
        {
          "en": "dining room",
          "tr": "yemek odası",
          "kind": "Ev Bölümü"
        },
        {
          "en": "door",
          "tr": "kapı",
          "kind": "Ev Parçası"
        },
        {
          "en": "floor",
          "tr": "zemin / kat",
          "kind": "Ev Parçası"
        },
        {
          "en": "garage",
          "tr": "garaj",
          "kind": "Ev Bölümü"
        },
        {
          "en": "garden",
          "tr": "bahçe",
          "kind": "Ev Bölümü"
        },
        {
          "en": "ground",
          "tr": "zemin / yer seviyesi",
          "kind": "Kavram"
        },
        {
          "en": "hall / hallway",
          "tr": "antre / koridor",
          "kind": "Ev Bölümü"
        },
        {
          "en": "kitchen",
          "tr": "mutfak",
          "kind": "Ev Bölümü"
        },
        {
          "en": "lift",
          "tr": "asansör",
          "kind": "Ev Parçası"
        },
        {
          "en": "living room / sitting room",
          "tr": "oturma odası",
          "kind": "Ev Bölümü"
        },
        {
          "en": "roof",
          "tr": "çatı",
          "kind": "Ev Parçası"
        },
        {
          "en": "stairs",
          "tr": "merdiven",
          "kind": "Ev Parçası"
        },
        {
          "en": "terrace",
          "tr": "teras",
          "kind": "Ev Bölümü"
        },
        {
          "en": "toilet",
          "tr": "tuvalet",
          "kind": "Ev Bölümü"
        },
        {
          "en": "wall",
          "tr": "duvar",
          "kind": "Ev Parçası"
        },
        {
          "en": "window",
          "tr": "pencere",
          "kind": "Ev Parçası"
        }
      ],
      "Furniture & Items (Mobilyalar & Eşyalar)": [
        {
          "en": "armchair",
          "tr": "koltuk / tekli koltuk",
          "kind": "Mobilya"
        },
        {
          "en": "bed",
          "tr": "yatak",
          "kind": "Mobilya"
        },
        {
          "en": "bookcase",
          "tr": "kitaplık",
          "kind": "Mobilya"
        },
        {
          "en": "chair",
          "tr": "sandalye",
          "kind": "Mobilya"
        },
        {
          "en": "cupboard",
          "tr": "dolap",
          "kind": "Mobilya"
        },
        {
          "en": "furniture",
          "tr": "mobilya",
          "kind": "Genel"
        },
        {
          "en": "lamp",
          "tr": "lamba",
          "kind": "Eşya"
        },
        {
          "en": "pillow",
          "tr": "yastık",
          "kind": "Eşya"
        },
        {
          "en": "shelf",
          "tr": "raf",
          "kind": "Mobilya"
        },
        {
          "en": "sofa",
          "tr": "kanepe",
          "kind": "Mobilya"
        },
        {
          "en": "table",
          "tr": "masa",
          "kind": "Mobilya"
        },
        {
          "en": "wardrobe",
          "tr": "gardırop",
          "kind": "Mobilya"
        }
      ],
      "In the Kitchen (Mutfak Eşyaları & Gereçleri)": [
        {
          "en": "dishwasher",
          "tr": "bulaşık makinesi",
          "kind": "Beyaz Eşya"
        },
        {
          "en": "fork",
          "tr": "çatal",
          "kind": "Gereç"
        },
        {
          "en": "fridge",
          "tr": "buzdolabı",
          "kind": "Beyaz Eşya"
        },
        {
          "en": "kitchen utensils",
          "tr": "mutfak gereçleri",
          "kind": "Genel"
        },
        {
          "en": "knife",
          "tr": "bıçak",
          "kind": "Gereç"
        },
        {
          "en": "oven",
          "tr": "fırın",
          "kind": "Beyaz Eşya"
        },
        {
          "en": "plate",
          "tr": "tabak",
          "kind": "Gereç"
        },
        {
          "en": "spoon",
          "tr": "kaşık",
          "kind": "Gereç"
        }
      ],
      "Verbs & Actions (Fiiller & Eylemler)": [
        {
          "en": "attend / attend an event",
          "tr": "katılmak / bir etkinliğe katılmak",
          "kind": "Fiil"
        },
        {
          "en": "cycle",
          "tr": "bisiklet sürmek",
          "kind": "Fiil"
        },
        {
          "en": "experience",
          "tr": "deneyimlemek / tecrübe etmek",
          "kind": "Fiil"
        },
        {
          "en": "fish",
          "tr": "balık tutmak",
          "kind": "Fiil"
        },
        {
          "en": "guide",
          "tr": "rehberlik etmek",
          "kind": "Fiil"
        },
        {
          "en": "joke",
          "tr": "şaka yapmak",
          "kind": "Fiil"
        },
        {
          "en": "jump",
          "tr": "zıplamak",
          "kind": "Fiil"
        },
        {
          "en": "rent",
          "tr": "kiralamak",
          "kind": "Fiil"
        },
        {
          "en": "repair",
          "tr": "tamir etmek",
          "kind": "Fiil"
        },
        {
          "en": "take a photograph",
          "tr": "fotoğraf çekmek",
          "kind": "Eylem"
        },
        {
          "en": "take a tour",
          "tr": "tura çıkmak",
          "kind": "Eylem"
        },
        {
          "en": "use",
          "tr": "kullanmak",
          "kind": "Fiil"
        }
      ],
      "Adjectives (Sıfatlar)": [
        {
          "en": "ancient",
          "tr": "antik, çok eski",
          "kind": "Sıfat"
        },
        {
          "en": "big",
          "tr": "büyük",
          "kind": "Sıfat"
        },
        {
          "en": "bottom",
          "tr": "alt",
          "kind": "Konum / Sıfat"
        },
        {
          "en": "brand-new",
          "tr": "yepyeni",
          "kind": "Sıfat"
        },
        {
          "en": "bright",
          "tr": "parlak / aydınlık",
          "kind": "Sıfat"
        },
        {
          "en": "cheap",
          "tr": "ucuz",
          "kind": "Sıfat"
        },
        {
          "en": "close",
          "tr": "yakın",
          "kind": "Sıfat"
        },
        {
          "en": "cold",
          "tr": "soğuk",
          "kind": "Sıfat"
        },
        {
          "en": "comfortable",
          "tr": "rahat",
          "kind": "Sıfat"
        },
        {
          "en": "crowded",
          "tr": "kalabalık",
          "kind": "Sıfat"
        },
        {
          "en": "different",
          "tr": "farklı",
          "kind": "Sıfat"
        },
        {
          "en": "eco-friendly",
          "tr": "çevre dostu",
          "kind": "Sıfat"
        },
        {
          "en": "exciting",
          "tr": "heyecan verici",
          "kind": "Sıfat"
        },
        {
          "en": "expensive",
          "tr": "pahalı",
          "kind": "Sıfat"
        },
        {
          "en": "famous",
          "tr": "ünlü",
          "kind": "Sıfat"
        },
        {
          "en": "furnished",
          "tr": "mobilyalı",
          "kind": "Sıfat"
        },
        {
          "en": "glass",
          "tr": "cam / camdan yapılmış",
          "kind": "Materyal / Sıfat"
        },
        {
          "en": "handmade",
          "tr": "el yapımı",
          "kind": "Sıfat"
        },
        {
          "en": "historical",
          "tr": "tarihî",
          "kind": "Sıfat"
        },
        {
          "en": "hot",
          "tr": "sıcak",
          "kind": "Sıfat"
        },
        {
          "en": "light",
          "tr": "aydınlık / hafif",
          "kind": "Sıfat"
        },
        {
          "en": "local",
          "tr": "yerel",
          "kind": "Sıfat"
        },
        {
          "en": "metal",
          "tr": "metal / metalden yapılmış",
          "kind": "Materyal / Sıfat"
        },
        {
          "en": "modern",
          "tr": "modern / çağdaş",
          "kind": "Sıfat"
        },
        {
          "en": "natural",
          "tr": "doğal",
          "kind": "Sıfat"
        },
        {
          "en": "peaceful",
          "tr": "huzurlu / sakin",
          "kind": "Sıfat"
        },
        {
          "en": "plastic",
          "tr": "plastik / plastikten",
          "kind": "Materyal / Sıfat"
        },
        {
          "en": "quiet",
          "tr": "sessiz / sakin",
          "kind": "Sıfat"
        },
        {
          "en": "small",
          "tr": "küçük",
          "kind": "Sıfat"
        },
        {
          "en": "social",
          "tr": "sosyal",
          "kind": "Sıfat"
        },
        {
          "en": "steel",
          "tr": "çelik / çelikten",
          "kind": "Materyal / Sıfat"
        },
        {
          "en": "top",
          "tr": "üst",
          "kind": "Konum / Sıfat"
        },
        {
          "en": "traditional",
          "tr": "geleneksel",
          "kind": "Sıfat"
        },
        {
          "en": "wide",
          "tr": "geniş",
          "kind": "Sıfat"
        },
        {
          "en": "wonderful",
          "tr": "harika",
          "kind": "Sıfat"
        },
        {
          "en": "wooden",
          "tr": "ahşap / tahtadan",
          "kind": "Materyal / Sıfat"
        }
      ],
      "Adverbs (Zarflar)": [
        {
          "en": "best",
          "tr": "en iyi şekilde",
          "kind": "Zarf"
        },
        {
          "en": "easily",
          "tr": "kolayca",
          "kind": "Zarf"
        },
        {
          "en": "inside",
          "tr": "içeri / içeride",
          "kind": "Yer-Yön Zarfı"
        },
        {
          "en": "outside",
          "tr": "dışarı / dışarıda",
          "kind": "Yer-Yön Zarfı"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "Where is the nearest library?",
          "tr": "En yakın kütüphane nerede?",
          "kind": "Soru Kalıbı"
        },
        {
          "en": "Our kitchen is the heart of our house!",
          "tr": "Mutfağımız, evimizin kalbidir!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Our new flat was move-in ready!",
          "tr": "Yeni dairemiz taşınmaya hazırdı!",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Karşılaştırma)": [
        {
          "en": "The sofa is more comfortable than the armchair.",
          "tr": "Kanepe, koltuktan daha rahat.",
          "kind": "Karşılaştırma (Comparative)"
        },
        {
          "en": "This is Anna's bicycle. She uses it every day.",
          "tr": "Bu Anna'nın bisikleti. O, bisikletini her gün kullanır.",
          "kind": "Cümle"
        },
        {
          "en": "We cycle to the park every Saturday.",
          "tr": "Biz her cumartesi parka bisikletle gideriz.",
          "kind": "Cümle"
        },
        {
          "en": "There is a wide sofa in the living room.",
          "tr": "Oturma odasında geniş bir kanepe var.",
          "kind": "Cümle"
        },
        {
          "en": "There are many paintings in the art gallery.",
          "tr": "Sanat galerisinde birçok tablo var.",
          "kind": "Cümle"
        },
        {
          "en": "Akyaka is smaller than Bodrum.",
          "tr": "Akyaka, Bodrum'dan daha küçüktür.",
          "kind": "Karşılaştırma (Comparative)"
        },
        {
          "en": "We don't take a photograph in the museum.",
          "tr": "Müzede fotoğraf çekmeyiz.",
          "kind": "Cümle"
        },
        {
          "en": "Towers are shorter than skyscrapers.",
          "tr": "Kuleler, gökdelenlerden daha kısadır.",
          "kind": "Karşılaştırma (Comparative)"
        }
      ]
    },
    "6": {
      "Food Types & Ingredients (Yiyecekler & Malzemeler)": [
        {
          "en": "apple",
          "tr": "elma (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "baking powder",
          "tr": "kabartma tozu (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "bean / beans",
          "tr": "fasulye (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "beef",
          "tr": "sığır / dana eti (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "biscuit",
          "tr": "bisküvi / kurabiye (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "bread",
          "tr": "ekmek (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "butter",
          "tr": "tereyağı (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "candy / sweet",
          "tr": "şekerleme / tatlı",
          "kind": "Yiyecek"
        },
        {
          "en": "cheese",
          "tr": "peynir (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "cinnamon",
          "tr": "tarçın (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "coffee",
          "tr": "kahve (Sayılamayan)",
          "kind": "İçecek"
        },
        {
          "en": "croissant",
          "tr": "kruvasan (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "cucumber",
          "tr": "salatalık (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "dairy",
          "tr": "süt ürünleri",
          "kind": "Kategori"
        },
        {
          "en": "egg",
          "tr": "yumurta (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "fish",
          "tr": "balık",
          "kind": "Yiyecek"
        },
        {
          "en": "flour",
          "tr": "un (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "fruit",
          "tr": "meyve",
          "kind": "Kategori"
        },
        {
          "en": "fruit juice",
          "tr": "meyve suyu (Sayılamayan)",
          "kind": "İçecek"
        },
        {
          "en": "garlic",
          "tr": "sarımsak (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "jam",
          "tr": "reçel (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "lemon",
          "tr": "limon (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "lemonade",
          "tr": "limonata (Sayılamayan)",
          "kind": "İçecek"
        },
        {
          "en": "meat",
          "tr": "et (Sayılamayan)",
          "kind": "Yiyecek"
        },
        {
          "en": "mushroom",
          "tr": "mantar (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "nut / nuts",
          "tr": "kuruyemiş / fındık-fıstık",
          "kind": "Yiyecek"
        },
        {
          "en": "oil",
          "tr": "sıvı yağ (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "olive",
          "tr": "zeytin (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "pancake",
          "tr": "krep / pankek (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "pasta",
          "tr": "makarna",
          "kind": "Yiyecek"
        },
        {
          "en": "potato",
          "tr": "patates (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "salad",
          "tr": "salata",
          "kind": "Yiyecek"
        },
        {
          "en": "salt",
          "tr": "tuz (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "smoothie",
          "tr": "meyveli buzlu içecek (Sayılamayan)",
          "kind": "İçecek"
        },
        {
          "en": "soda water",
          "tr": "maden suyu (Sayılamayan)",
          "kind": "İçecek"
        },
        {
          "en": "soup",
          "tr": "çorba",
          "kind": "Yiyecek"
        },
        {
          "en": "spice(s)",
          "tr": "baharat",
          "kind": "Malzeme"
        },
        {
          "en": "sugar",
          "tr": "şeker (Sayılamayan)",
          "kind": "Malzeme"
        },
        {
          "en": "tart / pie",
          "tr": "turta",
          "kind": "Tatlı"
        },
        {
          "en": "tomato",
          "tr": "domates (Sayılabilen)",
          "kind": "Yiyecek"
        },
        {
          "en": "tuna",
          "tr": "ton balığı",
          "kind": "Yiyecek"
        },
        {
          "en": "vegetable",
          "tr": "sebze",
          "kind": "Kategori"
        },
        {
          "en": "water",
          "tr": "su (Sayılamayan)",
          "kind": "İçecek"
        }
      ],
      "Dishes & Food Items (Yemekler & Özel Lezzetler)": [
        {
          "en": "cheesecake",
          "tr": "peynirli kek / çizkek",
          "kind": "Tatlı"
        },
        {
          "en": "churros",
          "tr": "kızarmış İspanyol hamur tatlısı",
          "kind": "Tatlı"
        },
        {
          "en": "gelato",
          "tr": "İtalyan dondurması",
          "kind": "Tatlı"
        },
        {
          "en": "lentil soup",
          "tr": "mercimek çorbası",
          "kind": "Yemek"
        },
        {
          "en": "meatball",
          "tr": "köfte",
          "kind": "Yemek"
        },
        {
          "en": "risotto",
          "tr": "İtalyan pirinç pilavı",
          "kind": "Yemek"
        },
        {
          "en": "sugar-free ice cream",
          "tr": "şekersiz dondurma",
          "kind": "Tatlı"
        },
        {
          "en": "tuna salad",
          "tr": "ton balığı salatası",
          "kind": "Yemek"
        }
      ],
      "Cooking Actions (Yemek Pişirme Eylemleri)": [
        {
          "en": "add",
          "tr": "eklemek",
          "kind": "Fiil"
        },
        {
          "en": "boil",
          "tr": "kaynatmak",
          "kind": "Fiil"
        },
        {
          "en": "cook",
          "tr": "pişirmek",
          "kind": "Fiil"
        },
        {
          "en": "cover",
          "tr": "kaplamak / üstünü örtmek",
          "kind": "Fiil"
        },
        {
          "en": "cut",
          "tr": "kesmek",
          "kind": "Fiil"
        },
        {
          "en": "dry",
          "tr": "kurutmak / kurulamak",
          "kind": "Fiil"
        },
        {
          "en": "fry",
          "tr": "kızartmak",
          "kind": "Fiil"
        },
        {
          "en": "grill",
          "tr": "ızgaralamak",
          "kind": "Fiil"
        },
        {
          "en": "heat",
          "tr": "ısıtmak",
          "kind": "Fiil"
        },
        {
          "en": "marinade / marinate",
          "tr": "marine etmek",
          "kind": "Fiil"
        },
        {
          "en": "mash",
          "tr": "ezmek / püre yapmak",
          "kind": "Fiil"
        },
        {
          "en": "mix",
          "tr": "karıştırmak",
          "kind": "Fiil"
        },
        {
          "en": "peel",
          "tr": "kabuğunu soymak",
          "kind": "Fiil"
        },
        {
          "en": "place",
          "tr": "yerleştirmek / koymak",
          "kind": "Fiil"
        },
        {
          "en": "pour",
          "tr": "dökmek",
          "kind": "Fiil"
        },
        {
          "en": "prepare",
          "tr": "hazırlamak",
          "kind": "Fiil"
        },
        {
          "en": "slice",
          "tr": "dilimlemek",
          "kind": "Fiil"
        },
        {
          "en": "sprinkle",
          "tr": "serpmek",
          "kind": "Fiil"
        },
        {
          "en": "stir",
          "tr": "karıştırmak (kaşıkla)",
          "kind": "Fiil"
        },
        {
          "en": "wash",
          "tr": "yıkamak",
          "kind": "Fiil"
        }
      ],
      "Kitchen Tools (Mutfak Malzemeleri)": [
        {
          "en": "bowl",
          "tr": "kâse",
          "kind": "Gereç"
        },
        {
          "en": "cooker",
          "tr": "ocak",
          "kind": "Gereç"
        },
        {
          "en": "pan",
          "tr": "tava",
          "kind": "Gereç"
        },
        {
          "en": "plate",
          "tr": "tabak",
          "kind": "Gereç"
        },
        {
          "en": "pot",
          "tr": "tencere",
          "kind": "Gereç"
        },
        {
          "en": "spoon",
          "tr": "kaşık",
          "kind": "Gereç"
        }
      ],
      "Describing Food (Yiyecek Sıfatları)": [
        {
          "en": "boiled",
          "tr": "haşlanmış",
          "kind": "Sıfat"
        },
        {
          "en": "delicious",
          "tr": "lezzetli",
          "kind": "Sıfat"
        },
        {
          "en": "empty",
          "tr": "boş",
          "kind": "Sıfat"
        },
        {
          "en": "excellent / brilliant",
          "tr": "harika / mükemmel",
          "kind": "Sıfat"
        },
        {
          "en": "fatty",
          "tr": "yağlı",
          "kind": "Sıfat"
        },
        {
          "en": "fizzy",
          "tr": "gazlı (içecek)",
          "kind": "Sıfat"
        },
        {
          "en": "fresh",
          "tr": "taze",
          "kind": "Sıfat"
        },
        {
          "en": "grilled",
          "tr": "ızgara yapılmış",
          "kind": "Sıfat"
        },
        {
          "en": "healthy",
          "tr": "sağlıklı",
          "kind": "Sıfat"
        },
        {
          "en": "homemade",
          "tr": "ev yapımı",
          "kind": "Sıfat"
        },
        {
          "en": "light",
          "tr": "hafif (yiyecek)",
          "kind": "Sıfat"
        },
        {
          "en": "mashed",
          "tr": "püre yapılmış",
          "kind": "Sıfat"
        },
        {
          "en": "salty",
          "tr": "tuzlu",
          "kind": "Sıfat"
        },
        {
          "en": "special",
          "tr": "özel",
          "kind": "Sıfat"
        },
        {
          "en": "sweet",
          "tr": "tatlı",
          "kind": "Sıfat"
        },
        {
          "en": "tasty",
          "tr": "nefis / lezzetli",
          "kind": "Sıfat"
        }
      ],
      "Quantities & Amounts (Miktarlar & Ölçüler)": [
        {
          "en": "a bit",
          "tr": "azıcık / birazcık",
          "kind": "Miktar"
        },
        {
          "en": "a cup of",
          "tr": "bir fincan",
          "kind": "Ölçü"
        },
        {
          "en": "a glass of",
          "tr": "bir bardak",
          "kind": "Ölçü"
        },
        {
          "en": "a packet of",
          "tr": "bir paket",
          "kind": "Ölçü"
        },
        {
          "en": "a tablespoon (tbs) of",
          "tr": "bir yemek kaşığı",
          "kind": "Ölçü"
        },
        {
          "en": "a teaspoon (tsp) of",
          "tr": "bir çay kaşığı",
          "kind": "Ölçü"
        },
        {
          "en": "amount",
          "tr": "miktar",
          "kind": "İsim"
        }
      ],
      "Tastes & Properties (Tatlar, Kokular & Özellikler)": [
        {
          "en": "contain",
          "tr": "içermek / kapsamak",
          "kind": "Fiil"
        },
        {
          "en": "need",
          "tr": "ihtiyaç duymak / ihtiyacı olmak",
          "kind": "Fiil"
        },
        {
          "en": "quality",
          "tr": "kalite",
          "kind": "İsim"
        },
        {
          "en": "smell",
          "tr": "kokmak / koklamak",
          "kind": "Fiil"
        },
        {
          "en": "taste",
          "tr": "tatmak / tadı ... olmak",
          "kind": "Fiil"
        }
      ],
      "At a Restaurant (Restoranda: Kişiler & İşlemler)": [
        {
          "en": "appetizer / starter",
          "tr": "aperitif / başlangıç yemeği",
          "kind": "Yemek"
        },
        {
          "en": "beverage / drink",
          "tr": "içecek",
          "kind": "İçecek"
        },
        {
          "en": "bottom",
          "tr": "alt",
          "kind": "Konum"
        },
        {
          "en": "chef",
          "tr": "aşçı / şef",
          "kind": "Kişi"
        },
        {
          "en": "cuisine",
          "tr": "yemek kültürü / mutfak",
          "kind": "Kavram"
        },
        {
          "en": "customer",
          "tr": "müşteri",
          "kind": "Kişi"
        },
        {
          "en": "dessert",
          "tr": "tatlı",
          "kind": "Yemek"
        },
        {
          "en": "ingredient",
          "tr": "malzeme / içerik",
          "kind": "Kavram"
        },
        {
          "en": "main dish / main course",
          "tr": "ana yemek",
          "kind": "Yemek"
        },
        {
          "en": "meal / dish",
          "tr": "öğün / yemek",
          "kind": "Kavram"
        },
        {
          "en": "mixture",
          "tr": "karışım",
          "kind": "İsim"
        },
        {
          "en": "order",
          "tr": "sipariş / sipariş vermek",
          "kind": "İsim / Fiil"
        },
        {
          "en": "price",
          "tr": "fiyat",
          "kind": "İsim"
        },
        {
          "en": "recipe",
          "tr": "yemek tarifi",
          "kind": "İsim"
        },
        {
          "en": "reservation",
          "tr": "rezervasyon",
          "kind": "İsim"
        },
        {
          "en": "sauce",
          "tr": "sos",
          "kind": "Yemek"
        },
        {
          "en": "service",
          "tr": "hizmet / servis",
          "kind": "İsim"
        },
        {
          "en": "side",
          "tr": "yan yemek / garnitür",
          "kind": "Yemek"
        },
        {
          "en": "tasting",
          "tr": "tadım",
          "kind": "İsim"
        },
        {
          "en": "tip",
          "tr": "bahşiş / püf noktası",
          "kind": "İsim"
        },
        {
          "en": "top",
          "tr": "üst",
          "kind": "Konum"
        },
        {
          "en": "waiter",
          "tr": "erkek garson",
          "kind": "Meslek"
        },
        {
          "en": "waitress",
          "tr": "kadın garson",
          "kind": "Meslek"
        },
        {
          "en": "book / book a table / reserve",
          "tr": "rezervasyon yapmak / masa ayırtmak",
          "kind": "Fiil"
        },
        {
          "en": "pay / pay in cash / pay by card",
          "tr": "ödemek / nakit ödemek / kartla ödemek",
          "kind": "Fiil"
        },
        {
          "en": "recommend",
          "tr": "tavsiye etmek",
          "kind": "Fiil"
        },
        {
          "en": "serve",
          "tr": "servis yapmak",
          "kind": "Fiil"
        },
        {
          "en": "take orders",
          "tr": "sipariş almak",
          "kind": "Eylem"
        }
      ],
      "Phrases & Idioms (Deyimler & Kalıplar)": [
        {
          "en": "at / on the top of",
          "tr": "üstünde",
          "kind": "Edat"
        },
        {
          "en": "be in the mood for dessert",
          "tr": "canı tatlı çekmek",
          "kind": "Deyim"
        },
        {
          "en": "be mad at (sb)",
          "tr": "birine çok kızgın olmak",
          "kind": "Deyim"
        },
        {
          "en": "Give it a try.",
          "tr": "Bir dene.",
          "kind": "Kalıp İfade"
        },
        {
          "en": "Here you are.",
          "tr": "Buyurun.",
          "kind": "Kalıp İfade"
        },
        {
          "en": "lose weight",
          "tr": "kilo vermek",
          "kind": "Kalıp"
        },
        {
          "en": "make a dough",
          "tr": "hamur yapmak",
          "kind": "Kalıp"
        },
        {
          "en": "put on weight",
          "tr": "kilo almak",
          "kind": "Kalıp"
        },
        {
          "en": "Can I pay in cash?",
          "tr": "Nakit ödeyebilir miyim?",
          "kind": "Soru Kalıbı"
        },
        {
          "en": "How many lemons do you need for the recipe?",
          "tr": "Tarif için kaç limona ihtiyacın var?",
          "kind": "Soru Kalıbı"
        },
        {
          "en": "Let's eat out!",
          "tr": "Haydi dışarıda yemek yiyelim!",
          "kind": "Kalıp İfade"
        },
        {
          "en": "My sister is buttering my mother up to get permission to go to the cinema.",
          "tr": "Ablam, sinemaya gitmeye izin istemek için anneme yağ çekiyor.",
          "kind": "Deyim / İfade"
        },
        {
          "en": "She has got a new recipe.",
          "tr": "Onun yeni bir tarifi var.",
          "kind": "Cümle"
        },
        {
          "en": "This problem is a hot potato!",
          "tr": "Bu sorun çok hassas bir mesele!",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "Can I see the menu? — Sure.",
          "tr": "Menüyü görebilir miyim? — Elbette.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "May I take your order? — Yes, grilled chicken, please.",
          "tr": "Siparişinizi alabilir miyim? — Evet, ızgarada tavuk lütfen.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "How many apples do you need? — I need four apples.",
          "tr": "Kaç tane elmaya ihtiyacın var? — Dört elmaya ihtiyacım var.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "How much flour is there? — There is some flour.",
          "tr": "Orada ne kadar un var? — Biraz un var.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What would you like as a drink? — A glass of soda water, please.",
          "tr": "İçecek olarak ne istersiniz? — Bir bardak maden suyu lütfen.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "7": {
      "Wild Animals & Insects (Vahşi Hayvanlar)": [
        {
          "en": "bear",
          "tr": "ayı",
          "kind": "Hayvan"
        },
        {
          "en": "bee",
          "tr": "arı",
          "kind": "Böcek"
        },
        {
          "en": "butterfly",
          "tr": "kelebek",
          "kind": "Böcek"
        },
        {
          "en": "cheetah",
          "tr": "çita",
          "kind": "Hayvan"
        },
        {
          "en": "crocodile",
          "tr": "timsah",
          "kind": "Sürüngen"
        },
        {
          "en": "eagle",
          "tr": "kartal",
          "kind": "Kuş"
        },
        {
          "en": "elephant",
          "tr": "fil",
          "kind": "Memeli"
        },
        {
          "en": "giraffe",
          "tr": "zürafa",
          "kind": "Memeli"
        },
        {
          "en": "gorilla",
          "tr": "goril",
          "kind": "Memeli"
        },
        {
          "en": "leopard",
          "tr": "leopar",
          "kind": "Memeli"
        },
        {
          "en": "lion",
          "tr": "aslan",
          "kind": "Memeli"
        },
        {
          "en": "monkey",
          "tr": "maymun",
          "kind": "Memeli"
        },
        {
          "en": "parrot",
          "tr": "papağan",
          "kind": "Kuş"
        },
        {
          "en": "penguin",
          "tr": "penguen",
          "kind": "Kuş"
        },
        {
          "en": "seagull",
          "tr": "martı",
          "kind": "Kuş"
        },
        {
          "en": "seal",
          "tr": "fok",
          "kind": "Memeli"
        },
        {
          "en": "shark",
          "tr": "köpekbalığı",
          "kind": "Balık"
        },
        {
          "en": "snake",
          "tr": "yılan",
          "kind": "Sürüngen"
        },
        {
          "en": "spider",
          "tr": "örümcek",
          "kind": "Böcek"
        },
        {
          "en": "tiger",
          "tr": "kaplan",
          "kind": "Memeli"
        },
        {
          "en": "turtle",
          "tr": "deniz kaplumbağası",
          "kind": "Sürüngen"
        },
        {
          "en": "whale",
          "tr": "balina",
          "kind": "Memeli"
        },
        {
          "en": "wolf",
          "tr": "kurt",
          "kind": "Memeli"
        },
        {
          "en": "zebra",
          "tr": "zebra",
          "kind": "Memeli"
        }
      ],
      "Types of Animals (Hayvan Türleri)": [
        {
          "en": "bird",
          "tr": "kuş",
          "kind": "Tür"
        },
        {
          "en": "fish",
          "tr": "balık",
          "kind": "Tür"
        },
        {
          "en": "insect",
          "tr": "böcek",
          "kind": "Tür"
        },
        {
          "en": "mammal",
          "tr": "memeli",
          "kind": "Tür"
        },
        {
          "en": "pet",
          "tr": "evcil hayvan",
          "kind": "Tür"
        },
        {
          "en": "reptile",
          "tr": "sürüngen",
          "kind": "Tür"
        },
        {
          "en": "wild",
          "tr": "vahşi (doğada yaşayan)",
          "kind": "Kavram"
        }
      ],
      "Habitats (Yaşam Alanları)": [
        {
          "en": "coast",
          "tr": "sahil / kıyı / deniz kenarı",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "farm",
          "tr": "çiftlik",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "field",
          "tr": "tarla / alan",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "forest / jungle",
          "tr": "orman / vahşi yağmur ormanı",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "mountain",
          "tr": "dağ",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "national park",
          "tr": "millî park",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "ocean",
          "tr": "okyanus",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "river",
          "tr": "nehir / ırmak",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "savanna",
          "tr": "savana / geniş çayır",
          "kind": "Yaşam Alanı"
        },
        {
          "en": "sky",
          "tr": "gökyüzü",
          "kind": "Yaşam Alanı"
        }
      ],
      "Body Parts of Animals (Hayvanların Vücut Bölümleri)": [
        {
          "en": "ear",
          "tr": "kulak",
          "kind": "Vücut Parçası"
        },
        {
          "en": "eye",
          "tr": "göz",
          "kind": "Vücut Parçası"
        },
        {
          "en": "feather",
          "tr": "tüy",
          "kind": "Vücut Parçası"
        },
        {
          "en": "flipper",
          "tr": "yüzgeç",
          "kind": "Vücut Parçası"
        },
        {
          "en": "head",
          "tr": "baş / kafa",
          "kind": "Vücut Parçası"
        },
        {
          "en": "leg",
          "tr": "bacak",
          "kind": "Vücut Parçası"
        },
        {
          "en": "nose",
          "tr": "burun",
          "kind": "Vücut Parçası"
        },
        {
          "en": "paw",
          "tr": "pati / pençe",
          "kind": "Vücut Parçası"
        },
        {
          "en": "tail",
          "tr": "kuyruk",
          "kind": "Vücut Parçası"
        },
        {
          "en": "wing",
          "tr": "kanat",
          "kind": "Vücut Parçası"
        }
      ],
      "Body Parts of Animals (Hayvanlerin Vücut Bölümleri)": [
        {
          "en": "tusk",
          "tr": "fildişi / diş",
          "kind": "Vücut Parçası"
        }
      ],
      "Verbs & Animal Actions (Fiiller & Eylemler)": [
        {
          "en": "attack",
          "tr": "saldırmak",
          "kind": "Fiil"
        },
        {
          "en": "bark",
          "tr": "havlamak",
          "kind": "Fiil"
        },
        {
          "en": "catch",
          "tr": "yakalamak",
          "kind": "Fiil"
        },
        {
          "en": "climb",
          "tr": "tırmanmak",
          "kind": "Fiil"
        },
        {
          "en": "communicate",
          "tr": "iletişim kurmak",
          "kind": "Fiil"
        },
        {
          "en": "drink",
          "tr": "içmek",
          "kind": "Fiil"
        },
        {
          "en": "eat",
          "tr": "yemek",
          "kind": "Fiil"
        },
        {
          "en": "fly",
          "tr": "uçmak",
          "kind": "Fiil"
        },
        {
          "en": "hide",
          "tr": "saklanmak",
          "kind": "Fiil"
        },
        {
          "en": "hunt",
          "tr": "avlanmak / avlamak",
          "kind": "Fiil"
        },
        {
          "en": "jump",
          "tr": "zıplamak",
          "kind": "Fiil"
        },
        {
          "en": "live",
          "tr": "yaşamak",
          "kind": "Fiil"
        },
        {
          "en": "move",
          "tr": "hareket etmek",
          "kind": "Fiil"
        },
        {
          "en": "need",
          "tr": "ihtiyaç duymak",
          "kind": "Fiil"
        },
        {
          "en": "run",
          "tr": "koşmak",
          "kind": "Fiil"
        },
        {
          "en": "sleep",
          "tr": "uyumak",
          "kind": "Fiil"
        },
        {
          "en": "survive",
          "tr": "hayatta kalmak",
          "kind": "Fiil"
        },
        {
          "en": "swim",
          "tr": "yüzmek",
          "kind": "Fiil"
        },
        {
          "en": "swing",
          "tr": "sallanmak",
          "kind": "Fiil"
        },
        {
          "en": "talk",
          "tr": "konuşmak",
          "kind": "Fiil"
        },
        {
          "en": "waddle",
          "tr": "sallanarak yürümek (paytak paytak)",
          "kind": "Fiil"
        },
        {
          "en": "walk",
          "tr": "yürümek",
          "kind": "Fiil"
        }
      ],
      "Adjectives & Antonyms (Sıfatlar & Zıt Anlamlılar)": [
        {
          "en": "amazing",
          "tr": "şaşırtıcı / harika",
          "kind": "Sıfat"
        },
        {
          "en": "big X small",
          "tr": "büyük X küçük",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "careful",
          "tr": "dikkatli",
          "kind": "Sıfat"
        },
        {
          "en": "cool",
          "tr": "havalı",
          "kind": "Sıfat"
        },
        {
          "en": "curious",
          "tr": "meraklı",
          "kind": "Sıfat"
        },
        {
          "en": "dangerous X safe",
          "tr": "tehlikeli X tehlikesiz, güvenli",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "difficult X easy",
          "tr": "zor X kolay",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "enormous / huge",
          "tr": "devasa / kocaman",
          "kind": "Sıfat"
        },
        {
          "en": "fast / quick X slow",
          "tr": "hızlı X yavaş",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "furry",
          "tr": "tüylü",
          "kind": "Sıfat"
        },
        {
          "en": "good X bad",
          "tr": "iyi X kötü",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "healthy",
          "tr": "sağlıklı",
          "kind": "Sıfat"
        },
        {
          "en": "heavy",
          "tr": "ağır",
          "kind": "Sıfat"
        },
        {
          "en": "loud",
          "tr": "yüksek sesli",
          "kind": "Sıfat"
        },
        {
          "en": "quiet",
          "tr": "sessiz",
          "kind": "Sıfat"
        },
        {
          "en": "scary",
          "tr": "korkutucu / korkunç",
          "kind": "Sıfat"
        },
        {
          "en": "short X tall",
          "tr": "kısa X uzun",
          "kind": "Zıt Anlamlılar"
        },
        {
          "en": "strong X weak",
          "tr": "güçlü X zayıf, güçsüz",
          "kind": "Zıt Anlamlılar"
        }
      ],
      "Other Important Words (Diğer Önemli Sözcükler)": [
        {
          "en": "animal",
          "tr": "hayvan",
          "kind": "İsim"
        },
        {
          "en": "colony",
          "tr": "koloni / topluluk",
          "kind": "İsim"
        },
        {
          "en": "distance",
          "tr": "mesafe / uzaklık",
          "kind": "İsim"
        },
        {
          "en": "grass",
          "tr": "çim / çimen",
          "kind": "Doğa"
        },
        {
          "en": "habitat",
          "tr": "yaşam alanı / habitat",
          "kind": "İsim"
        },
        {
          "en": "hunter",
          "tr": "avcı",
          "kind": "İsim"
        },
        {
          "en": "prey",
          "tr": "av",
          "kind": "İsim"
        },
        {
          "en": "skill",
          "tr": "yetenek / beceri",
          "kind": "İsim"
        },
        {
          "en": "stripe",
          "tr": "çizgi",
          "kind": "İsim"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "That's the lion's share!",
          "tr": "Bu aslan payı! En değerli kısım!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Don't forget, curiosity killed the cat!",
          "tr": "Unutma, çok merak başa bela getirir!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Please stop crying wolf!",
          "tr": "Yalandan ağlamayı / felaket tellallığı yapmayı bırak lütfen!",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "What kind of animal is it? — It is a reptile.",
          "tr": "Bu hayvanın türü nedir? — Bu bir sürüngen.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Where can we find it? — We can find it in the forest.",
          "tr": "Onu nerede bulabiliriz? — Onu ormanda bulabiliriz.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Where can a parrot live? — It can live in a jungle.",
          "tr": "Bir papağan nerede yaşayabilir? — Ormanda yaşayabilir.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Which animals must live in water? — Sharks, whales and many fishes.",
          "tr": "Hangi hayvanlar suda yaşamalıdır? — Köpek balıkları, balinalar ve birçok balık.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Is a tiger slower than an elephant? — No, it isn't.",
          "tr": "Bir kaplan filden daha mı yavaştır? — Hayır, değildir.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "What is the fastest animal on land? — Cheetahs are the fastest animals.",
          "tr": "Karadaki en hızlı hayvan hangisidir? — Çitalar en hızlı hayvanlardır.",
          "kind": "Soru & Cevap"
        }
      ]
    },
    "8": {
      "Planet Earth & Natural Features (Dünya & Doğa)": [
        {
          "en": "canyon",
          "tr": "kanyon, derin vadi",
          "kind": "Coğrafya"
        },
        {
          "en": "climate",
          "tr": "iklim",
          "kind": "Kavram"
        },
        {
          "en": "continent",
          "tr": "kıta",
          "kind": "Coğrafya"
        },
        {
          "en": "coral reef",
          "tr": "mercan kayalığı / resifi",
          "kind": "Coğrafya"
        },
        {
          "en": "desert",
          "tr": "çöl",
          "kind": "Coğrafya"
        },
        {
          "en": "giant / huge",
          "tr": "devasa",
          "kind": "Sıfat"
        },
        {
          "en": "hill",
          "tr": "tepe",
          "kind": "Coğrafya"
        },
        {
          "en": "island",
          "tr": "ada",
          "kind": "Coğrafya"
        },
        {
          "en": "lake",
          "tr": "göl",
          "kind": "Coğrafya"
        },
        {
          "en": "ocean",
          "tr": "okyanus",
          "kind": "Coğrafya"
        },
        {
          "en": "river",
          "tr": "ırmak / nehir",
          "kind": "Coğrafya"
        },
        {
          "en": "rock",
          "tr": "kaya",
          "kind": "Coğrafya"
        },
        {
          "en": "sand dune",
          "tr": "kum tepesi",
          "kind": "Coğrafya"
        },
        {
          "en": "season",
          "tr": "mevsim",
          "kind": "Zaman"
        },
        {
          "en": "sky",
          "tr": "gökyüzü",
          "kind": "Doğa"
        },
        {
          "en": "temperature",
          "tr": "sıcaklık",
          "kind": "Kavram"
        },
        {
          "en": "valley",
          "tr": "vadi",
          "kind": "Coğrafya"
        }
      ],
      "Holiday Types & Tourism (Tatil Türleri & Turizm)": [
        {
          "en": "adventure",
          "tr": "macera",
          "kind": "Kavram"
        },
        {
          "en": "camping holiday",
          "tr": "kamp tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "half-term holiday",
          "tr": "yarıyıl tatili / ara tatil",
          "kind": "Tatil Türü"
        },
        {
          "en": "holiday / vacation",
          "tr": "tatil",
          "kind": "Kavram"
        },
        {
          "en": "including",
          "tr": "dâhil / kapsayan",
          "kind": "Edat"
        },
        {
          "en": "school holiday",
          "tr": "okul tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "seaside / beach holiday",
          "tr": "kumsal tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "sightseeing holiday",
          "tr": "turistik yerleri gezip görme tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "spring holiday",
          "tr": "bahar tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "summer holiday",
          "tr": "yaz tatili",
          "kind": "Tatil Türü"
        },
        {
          "en": "tourism",
          "tr": "turizm",
          "kind": "Kavram"
        },
        {
          "en": "winter holiday",
          "tr": "kış tatili",
          "kind": "Tatil Türü"
        }
      ],
      "Tourist Attractions (Turistik Yerler)": [
        {
          "en": "amusement park",
          "tr": "lunapark",
          "kind": "Turistik Yer"
        },
        {
          "en": "beach / seaside",
          "tr": "sahil / plaj / deniz kenarı",
          "kind": "Turistik Yer"
        },
        {
          "en": "bridge",
          "tr": "köprü",
          "kind": "Turistik Yer"
        },
        {
          "en": "fountain",
          "tr": "çeşme / fıskiye",
          "kind": "Turistik Yer"
        },
        {
          "en": "museum",
          "tr": "müze",
          "kind": "Turistik Yer"
        },
        {
          "en": "national park",
          "tr": "millî park",
          "kind": "Turistik Yer"
        },
        {
          "en": "tower",
          "tr": "kule",
          "kind": "Turistik Yer"
        },
        {
          "en": "zoo",
          "tr": "hayvanat bahçesi",
          "kind": "Turistik Yer"
        }
      ],
      "Holiday Activities & Plans (Tatil Etkinlikleri)": [
        {
          "en": "build / make a sandcastle",
          "tr": "kumdan kale yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "climb / climb up a tower",
          "tr": "bir kuleye tırmanmak",
          "kind": "Aktivite"
        },
        {
          "en": "collect seashells",
          "tr": "deniz kabuğu toplamak",
          "kind": "Aktivite"
        },
        {
          "en": "enjoy the view",
          "tr": "manzaranın keyfini çıkarmak",
          "kind": "Aktivite"
        },
        {
          "en": "explore / explore the desert",
          "tr": "çölü keşfetmek",
          "kind": "Aktivite"
        },
        {
          "en": "go on a holiday",
          "tr": "tatile çıkmak",
          "kind": "Aktivite"
        },
        {
          "en": "go scuba diving",
          "tr": "tüplü dalış yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "go sightseeing",
          "tr": "turistik gezi yapmak",
          "kind": "Aktivite"
        },
        {
          "en": "go snorkelling",
          "tr": "şnorkelle yüzmek",
          "kind": "Aktivite"
        },
        {
          "en": "go to a park",
          "tr": "bir parka gitmek",
          "kind": "Aktivite"
        },
        {
          "en": "hiking",
          "tr": "doğa yürüyüşü yapma",
          "kind": "Aktivite"
        },
        {
          "en": "jolly",
          "tr": "neşeli tatil / eğlence",
          "kind": "İsim"
        },
        {
          "en": "make a wish",
          "tr": "dilek tutmak",
          "kind": "Aktivite"
        },
        {
          "en": "ride a camel",
          "tr": "deveye binmek",
          "kind": "Aktivite"
        },
        {
          "en": "ride a horse",
          "tr": "ata binmek",
          "kind": "Aktivite"
        },
        {
          "en": "ride a roller coaster",
          "tr": "hız trenine binmek",
          "kind": "Aktivite"
        },
        {
          "en": "skiing",
          "tr": "kayak yapma",
          "kind": "Aktivite"
        },
        {
          "en": "sleep in a tent",
          "tr": "çadırda uyumak",
          "kind": "Aktivite"
        },
        {
          "en": "swim in the sea with dolphins",
          "tr": "denizde yunuslarla yüzmek",
          "kind": "Aktivite"
        },
        {
          "en": "throw a snowball",
          "tr": "kartopu atmak",
          "kind": "Aktivite"
        },
        {
          "en": "travel all around the world",
          "tr": "dünyanın her yerini gezmek",
          "kind": "Aktivite"
        },
        {
          "en": "visit historical places / museums",
          "tr": "tarihî yerleri / müzeleri ziyaret etmek",
          "kind": "Aktivite"
        },
        {
          "en": "walk along the seaside",
          "tr": "deniz kenarında yürümek",
          "kind": "Aktivite"
        },
        {
          "en": "watch documentaries",
          "tr": "belgeseller izlemek",
          "kind": "Aktivite"
        },
        {
          "en": "watch the sky in a desert",
          "tr": "çölde gökyüzünü izlemek",
          "kind": "Aktivite"
        }
      ],
      "Important Verbs (Önemli Fiiller)": [
        {
          "en": "book",
          "tr": "rezervasyon yapmak / ayırtmak",
          "kind": "Fiil"
        },
        {
          "en": "explore",
          "tr": "keşfetmek",
          "kind": "Fiil"
        },
        {
          "en": "invite",
          "tr": "davet etmek",
          "kind": "Fiil"
        },
        {
          "en": "involve",
          "tr": "içermek / kapsamak",
          "kind": "Fiil"
        },
        {
          "en": "need",
          "tr": "ihtiyaç duymak",
          "kind": "Fiil"
        },
        {
          "en": "pack",
          "tr": "bavul / valiz hazırlamak",
          "kind": "Fiil"
        },
        {
          "en": "recommend",
          "tr": "tavsiye etmek",
          "kind": "Fiil"
        },
        {
          "en": "relax",
          "tr": "dinlenmek / rahatlamak",
          "kind": "Fiil"
        },
        {
          "en": "rest",
          "tr": "dinlenmek",
          "kind": "Fiil"
        },
        {
          "en": "rise",
          "tr": "yükselmek / doğmak (güneş)",
          "kind": "Fiil"
        },
        {
          "en": "swim",
          "tr": "yüzmek",
          "kind": "Fiil"
        },
        {
          "en": "travel",
          "tr": "seyahat etmek",
          "kind": "Fiil"
        },
        {
          "en": "visit",
          "tr": "ziyaret etmek",
          "kind": "Fiil"
        }
      ],
      "Important Adjectives (Önemli Sıfatlar)": [
        {
          "en": "amazing",
          "tr": "harika",
          "kind": "Sıfat"
        },
        {
          "en": "boring",
          "tr": "sıkıcı",
          "kind": "Sıfat"
        },
        {
          "en": "calm",
          "tr": "sakin",
          "kind": "Sıfat"
        },
        {
          "en": "comfortable",
          "tr": "rahat, konforlu",
          "kind": "Sıfat"
        },
        {
          "en": "cosy",
          "tr": "rahat, sımsıcak",
          "kind": "Sıfat"
        },
        {
          "en": "exciting",
          "tr": "heyecan verici",
          "kind": "Sıfat"
        },
        {
          "en": "famous",
          "tr": "ünlü",
          "kind": "Sıfat"
        },
        {
          "en": "fun",
          "tr": "eğlenceli",
          "kind": "Sıfat"
        },
        {
          "en": "giant",
          "tr": "devasa, kocaman",
          "kind": "Sıfat"
        },
        {
          "en": "historical",
          "tr": "tarihî",
          "kind": "Sıfat"
        },
        {
          "en": "large",
          "tr": "büyük, geniş",
          "kind": "Sıfat"
        },
        {
          "en": "magical",
          "tr": "büyülü / büyüleyici",
          "kind": "Sıfat"
        },
        {
          "en": "peaceful",
          "tr": "huzurlu",
          "kind": "Sıfat"
        },
        {
          "en": "tiring",
          "tr": "yorucu",
          "kind": "Sıfat"
        },
        {
          "en": "unforgettable",
          "tr": "unutulmaz",
          "kind": "Sıfat"
        }
      ],
      "Other Important Words (Diğer Önemli Sözcükler)": [
        {
          "en": "destination",
          "tr": "gidilecek yer / varış noktası",
          "kind": "İsim"
        },
        {
          "en": "opportunity",
          "tr": "fırsat",
          "kind": "İsim"
        },
        {
          "en": "sandcastle",
          "tr": "kumdan kale",
          "kind": "İsim"
        },
        {
          "en": "seashell",
          "tr": "deniz kabuğu",
          "kind": "İsim"
        },
        {
          "en": "seaside",
          "tr": "deniz kenarı",
          "kind": "İsim"
        },
        {
          "en": "sightseeing",
          "tr": "gezilecek yerleri görme",
          "kind": "İsim"
        },
        {
          "en": "sunscreen",
          "tr": "güneş kremi",
          "kind": "Eşya"
        },
        {
          "en": "swimsuit",
          "tr": "mayo",
          "kind": "Giyim"
        },
        {
          "en": "tour",
          "tr": "tur",
          "kind": "İsim"
        },
        {
          "en": "trip",
          "tr": "gezi / seyahat",
          "kind": "İsim"
        },
        {
          "en": "view",
          "tr": "manzara",
          "kind": "İsim"
        },
        {
          "en": "village",
          "tr": "köy",
          "kind": "Yer"
        },
        {
          "en": "weather",
          "tr": "hava / hava durumu",
          "kind": "Kavram"
        }
      ],
      "Social Language Expressions (Sosyal Dil & Deyimler)": [
        {
          "en": "Let's take a stroll!",
          "tr": "Haydi yürüyüşe / bir gezintiye çıkalım!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "Let's take a breather during the holiday!",
          "tr": "Tatilde biraz soluklanalım / bir nefes alalım!",
          "kind": "Deyim / İfade"
        },
        {
          "en": "We're going on a jolly to the seaside!",
          "tr": "Deniz kenarına neşeli / eğlenceli bir geziye çıkıyoruz!",
          "kind": "Deyim / İfade"
        }
      ],
      "Important Expressions (Önemli İfadeler & Soru-Cevap)": [
        {
          "en": "What are you going to do on holiday? — We are going to visit a museum.",
          "tr": "Tatilde ne yapacaksınız? — Müze ziyaret edeceğiz.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Where are you going to go on holiday? — To Antalya.",
          "tr": "Tatilde nereye gideceksiniz? — Antalya'ya.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "When is he going to swim with dolphins? — Tomorrow.",
          "tr": "O, yunuslarla ne zaman yüzecek? — Yarın.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Where are they going to collect seashells? — At the beach.",
          "tr": "Deniz kabuklarını nerede toplayacaklar? — Sahilde.",
          "kind": "Soru & Cevap"
        },
        {
          "en": "Why are you going to go on a summer holiday? — To relax.",
          "tr": "Niçin bir yaz tatiline çıkacaksınız? — Rahatlamak / dinlenmek için.",
          "kind": "Soru & Cevap"
        }
      ]
    }
  },
  "grammarPoints": [
    {
      "id": 501,
      "theme": 1,
      "titleEn": "Simple Present Tense (do you like + ing)",
      "titleTr": "Tercih Sorma: Do you like + -ing?",
      "explanationTr": "Birinin bir etkinliği sevip sevmediğini sorar. \"like\" fiilinden sonra gelen fiil her zaman \"-ing\" alır: like painting, like playing.",
      "pitfallTr": "\"Do you like swim?\" denmez. \"like\" fiilinden sonraki fiil \"-ing\" alır: \"Do you like swimming?\" \"Does\" ile sorarken de \"like\" yalın kalır: \"Does she like singing?\"",
      "examples": [
        {
          "en": "Do you like painting?",
          "tr": "Resim yapmayı sever misin?"
        },
        {
          "en": "Yes, I do. I am in the art club.",
          "tr": "Evet, severim. Resim kulübündeyim."
        },
        {
          "en": "Do you like playing chess?",
          "tr": "Satranç oynamayı sever misin?"
        },
        {
          "en": "No, I don't. I like the science club.",
          "tr": "Hayır, sevmem. Bilim kulübünü severim."
        },
        {
          "en": "Does she like singing?",
          "tr": "O şarkı söylemeyi sever mi?"
        },
        {
          "en": "Yes, she does. She is in the music club.",
          "tr": "Evet, sever. Müzik kulübünde."
        }
      ]
    },
    {
      "id": 502,
      "theme": 1,
      "titleEn": "Modals \"Mustn't & Can't\" (prohibition)",
      "titleTr": "Yasaklar: Mustn't & Can't",
      "explanationTr": "Bir şeyin yasak olduğunu söyler. Okul kurallarını anlatırken kullanılır; yanına gelen fiil her zaman yalındır.",
      "pitfallTr": "\"You mustn't to run\" denmez. \"mustn't\" ve \"can't\" yanına \"to\" almaz, fiil yalın gelir: \"You mustn't run.\"",
      "examples": [
        {
          "en": "You mustn't shout in the library.",
          "tr": "Kütüphanede bağırmamalısın."
        },
        {
          "en": "You can't run in the lab.",
          "tr": "Laboratuvarda koşamazsın."
        },
        {
          "en": "Students mustn't make noise in the canteen.",
          "tr": "Öğrenciler kantinde gürültü yapmamalı."
        },
        {
          "en": "We mustn't fight at school.",
          "tr": "Okulda kavga etmemeliyiz."
        },
        {
          "en": "You can't go to the sports field now.",
          "tr": "Şu anda spor sahasına gidemezsin."
        },
        {
          "en": "You must wear your uniform on Monday.",
          "tr": "Pazartesi üniformanı giymelisin."
        }
      ]
    },
    {
      "id": 503,
      "theme": 1,
      "titleEn": "To Be Present",
      "titleTr": "\"To Be\" Fiili (am / is / are)",
      "explanationTr": "Cümlede \"git, oku, yaz\" gibi bir asıl fiil yokken cümleyi \"am, is, are\" kurar. Birinin kim olduğunu, nasıl olduğunu ya da nerede olduğunu söylerken kullanılır.",
      "pitfallTr": "\"I am go to school\" denmez. \"am / is / are\" yanına ikinci bir fiil almaz: ya \"I go to school.\" ya da \"I am happy.\" dersin.",
      "examples": [
        {
          "en": "I am in the chess club.",
          "tr": "Ben satranç kulübündeyim."
        },
        {
          "en": "She is from Türkiye.",
          "tr": "O, Türkiye'den."
        },
        {
          "en": "The secretary is in the office.",
          "tr": "Sekreter ofiste."
        },
        {
          "en": "We are ready for the match.",
          "tr": "Maça hazırız."
        },
        {
          "en": "The gate isn't open now.",
          "tr": "Kapı şu an açık değil."
        },
        {
          "en": "Are you in the drama club?",
          "tr": "Drama kulübünde misin?"
        }
      ]
    },
    {
      "id": 504,
      "theme": 1,
      "titleEn": "a, an, the",
      "titleTr": "Belirteçler: a, an, the",
      "explanationTr": "Bir şeyden ilk kez söz ederken \"a / an\", hangisinden söz ettiğimiz belli olduğunda \"the\" kullanılır.",
      "pitfallTr": "\"a apple\" ve \"an club\" denmez: sesli harfle başlayan kelimeden önce \"an\", sessizden önce \"a\" gelir. Çoğul isimlerle de \"a / an\" kullanılmaz — \"a clubs\" yanlıştır.",
      "examples": [
        {
          "en": "There is a notice board near the gate.",
          "tr": "Kapının yanında bir ilan panosu var."
        },
        {
          "en": "The notice board is next to the canteen.",
          "tr": "İlan panosu kantinin yanında."
        },
        {
          "en": "She is an assistant in the drama club.",
          "tr": "O, drama kulübünde bir asistan."
        },
        {
          "en": "He is a coach.",
          "tr": "O bir antrenör."
        },
        {
          "en": "The library is next to the canteen.",
          "tr": "Kütüphane kantinin yanında."
        },
        {
          "en": "There are three clubs in our school.",
          "tr": "Okulumuzda üç kulüp var."
        }
      ]
    },
    {
      "id": 505,
      "theme": 1,
      "titleEn": "Personal Pronouns",
      "titleTr": "Kişi Zamirleri (I, you, he, she, it, we, they)",
      "explanationTr": "İsmin yerine geçen kısa kelimelerdir. Aynı ismi tekrar etmemek için kullanılır ve cümlede özne olurlar.",
      "pitfallTr": "\"Me am a student\" denmez; özne olarak \"I\" kullanılır. \"I\" cümlenin neresinde olursa olsun her zaman büyük harfle yazılır.",
      "examples": [
        {
          "en": "He is the coach of the sports club.",
          "tr": "O (erkek), spor kulübünün antrenörü."
        },
        {
          "en": "We are in the chess club.",
          "tr": "Biz satranç kulübündeyiz."
        },
        {
          "en": "They are from Japan.",
          "tr": "Onlar Japonya’dan."
        },
        {
          "en": "She is the new secretary.",
          "tr": "O (kadın), yeni sekreter."
        },
        {
          "en": "It is a very big sports field.",
          "tr": "O, çok büyük bir spor sahası."
        },
        {
          "en": "I am in the music club, and you are in the art club.",
          "tr": "Ben müzik kulübündeyim, sen de resim kulübündesin."
        }
      ]
    },
    {
      "id": 506,
      "theme": 1,
      "titleEn": "Imperatives",
      "titleTr": "Emir Cümleleri (Imperatives)",
      "explanationTr": "Birine bir şey yapmasını söyler. Fiilin yalın hâliyle başlar ve öznesi yoktur.",
      "pitfallTr": "\"You close the door.\" bir emir cümlesi değildir — emirde özne yazılmaz: \"Close the door.\" Olumsuzu da \"Not close\" değil, \"Don’t close.\" olur.",
      "examples": [
        {
          "en": "Close the door, please.",
          "tr": "Kapıyı kapat, lütfen."
        },
        {
          "en": "Don't make noise in the library.",
          "tr": "Kütüphanede gürültü yapma."
        },
        {
          "en": "Line up at the gate.",
          "tr": "Kapıda sıraya girin."
        },
        {
          "en": "Come to the conference hall at ten.",
          "tr": "Saat onda konferans salonuna gel."
        },
        {
          "en": "Don't fight in the canteen.",
          "tr": "Kantinde kavga etmeyin."
        },
        {
          "en": "Please help the new assistant.",
          "tr": "Lütfen yeni asistana yardım et."
        }
      ]
    },
    {
      "id": 507,
      "theme": 1,
      "titleEn": "Wh- questions (who, what)",
      "titleTr": "Wh- Soruları: Who & What",
      "explanationTr": "\"Who\" kişiyi, \"what\" nesneyi ya da yapılan işi sorar. Soru kelimesi her zaman cümlenin başına gelir.",
      "pitfallTr": "\"Who you are?\" denmez. Soru kelimesinden sonra \"is / are\" ya da \"do / does\" gelir: \"Who are you?\", \"What do you do?\"",
      "examples": [
        {
          "en": "Who is the coach of the sports club?",
          "tr": "Spor kulübünün antrenörü kim?"
        },
        {
          "en": "What is your favourite club?",
          "tr": "En sevdiğin kulüp hangisi?"
        },
        {
          "en": "What do you do in the art club?",
          "tr": "Resim kulübünde ne yapıyorsun?"
        },
        {
          "en": "Who is the secretary of our school?",
          "tr": "Okulumuzun sekreteri kim?"
        },
        {
          "en": "What is on the notice board?",
          "tr": "İlan panosunda ne var?"
        },
        {
          "en": "Who are the new members of the chess club?",
          "tr": "Satranç kulübünün yeni üyeleri kim?"
        }
      ]
    },
    {
      "id": 508,
      "theme": 2,
      "titleEn": "Simple Present Tense",
      "titleTr": "Geniş Zaman: Günlük Rutinler",
      "explanationTr": "Her gün tekrarlanan işleri ve ders programı gibi değişmeyen durumları anlatır.",
      "pitfallTr": "\"She start school\" denmez. He / she / it ile fiile \"-s\" eklenir: \"She starts school.\" Ama cümlede \"does\" varsa fiil yalın kalır: \"Does she start school at eight?\"",
      "examples": [
        {
          "en": "We start school at eight o'clock.",
          "tr": "Okula saat sekizde başlarız."
        },
        {
          "en": "She has music on Monday.",
          "tr": "Onun pazartesi günü müzik dersi var."
        },
        {
          "en": "I don't forget my pencil case.",
          "tr": "Kalem kutumu unutmam."
        },
        {
          "en": "Do you have maths on Friday?",
          "tr": "Cuma günü matematik dersin var mı?"
        },
        {
          "en": "Yes, I do. We have double lessons.",
          "tr": "Evet, var. Blok dersimiz var."
        },
        {
          "en": "The break finishes at half past ten.",
          "tr": "Teneffüs on buçukta biter."
        }
      ]
    },
    {
      "id": 509,
      "theme": 2,
      "titleEn": "There is / There are",
      "titleTr": "There is / There are",
      "explanationTr": "Bir yerde bir şeyin bulunduğunu söyler. Tek şey için \"there is\", birden çok şey için \"there are\" kullanılır.",
      "pitfallTr": "\"There is two posters\" denmez. Çoğul isimle \"there are\" kullanılır: \"There are two posters.\" Türkçede tek bir \"var\" vardır ama İngilizcede tekil ile çoğul ayrılır.",
      "examples": [
        {
          "en": "There is a board in our classroom.",
          "tr": "Sınıfımızda bir tahta var."
        },
        {
          "en": "There are two posters in the class.",
          "tr": "Sınıfta iki poster var."
        },
        {
          "en": "There isn't a dictionary on my desk.",
          "tr": "Sıramda sözlük yok."
        },
        {
          "en": "Are there any rubbish bins in the classroom?",
          "tr": "Sınıfta çöp kutusu var mı?"
        },
        {
          "en": "Yes, there is one near the door.",
          "tr": "Evet, kapının yanında bir tane var."
        },
        {
          "en": "There are four lessons before lunch.",
          "tr": "Öğle yemeğinden önce dört ders var."
        }
      ]
    },
    {
      "id": 510,
      "theme": 2,
      "titleEn": "Object Pronouns",
      "titleTr": "Nesne Zamirleri (me, you, him, her, it, us, them)",
      "explanationTr": "Eylemden etkilenen kişiyi ya da şeyi gösterir. Fiilden veya edattan sonra gelir.",
      "pitfallTr": "\"Give the book to he\" denmez. Fiilden ya da edattan sonra nesne zamiri gelir: \"to him\", \"to her\", \"to them\".",
      "examples": [
        {
          "en": "Can you help me, please?",
          "tr": "Bana yardım eder misin, lütfen?"
        },
        {
          "en": "The teacher gives us a sheet.",
          "tr": "Öğretmen bize bir çalışma kâğıdı verir."
        },
        {
          "en": "I borrow the board marker from him.",
          "tr": "Tahta kalemini ondan ödünç alırım."
        },
        {
          "en": "This is my notebook. Please don't take it.",
          "tr": "Bu benim defterim. Lütfen onu alma."
        },
        {
          "en": "Our teacher always helps them.",
          "tr": "Öğretmenimiz onlara her zaman yardım eder."
        },
        {
          "en": "I lend my rubber to her.",
          "tr": "Silgimi ona ödünç veririm."
        }
      ]
    },
    {
      "id": 511,
      "theme": 2,
      "titleEn": "To Be (zaman)",
      "titleTr": "\"To Be\" ile Saat Sorma: What time is it?",
      "explanationTr": "Saati sormak ve söylemek için \"to be\" fiili kullanılır: \"What time is it?\" — \"It is …\".",
      "pitfallTr": "\"What time is?\" denmez, soruda \"is it\" olur. Cevapta da saatin önüne \"the\" konmaz: \"It is nine o'clock.\" doğru, \"It is the nine o'clock.\" yanlıştır.",
      "examples": [
        {
          "en": "What time is it?",
          "tr": "Saat kaç?"
        },
        {
          "en": "It is nine o'clock.",
          "tr": "Saat dokuz."
        },
        {
          "en": "It is half past ten. The break starts now.",
          "tr": "Saat on buçuk. Teneffüs şimdi başlıyor."
        },
        {
          "en": "It is quarter past eight.",
          "tr": "Saat sekizi çeyrek geçiyor."
        },
        {
          "en": "It is quarter to twelve.",
          "tr": "Saat on ikiye çeyrek var."
        },
        {
          "en": "What time is the music lesson?",
          "tr": "Müzik dersi saat kaçta?"
        }
      ]
    },
    {
      "id": 512,
      "theme": 2,
      "titleEn": "Wh- questions (What time..?)",
      "titleTr": "Wh- Soruları: What time..?",
      "explanationTr": "\"What time\" bir işin saatini sorar. Cevabında genellikle \"at\" edatı kullanılır.",
      "pitfallTr": "\"What time you start school?\" denmez. \"What time\" dan sonra \"do / does\" ya da \"is / are\" gelir: \"What time do you start school?\"",
      "examples": [
        {
          "en": "What time do you start school?",
          "tr": "Okula saat kaçta başlıyorsun?"
        },
        {
          "en": "At eight o'clock.",
          "tr": "Sekizde."
        },
        {
          "en": "What time does the break finish?",
          "tr": "Teneffüs saat kaçta biter?"
        },
        {
          "en": "It finishes at half past ten.",
          "tr": "On buçukta biter."
        },
        {
          "en": "What time do you have lunch?",
          "tr": "Öğle yemeğini saat kaçta yersin?"
        },
        {
          "en": "What time is the science lesson?",
          "tr": "Fen dersi saat kaçta?"
        }
      ]
    },
    {
      "id": 513,
      "theme": 3,
      "titleEn": "The Simple Present Tense",
      "titleTr": "Geniş Zaman: Günlük Alışkanlıklar",
      "explanationTr": "Her gün yapılan alışkanlıkları anlatır. Sıklık zarflarıyla birlikte çok kullanılır.",
      "pitfallTr": "\"He don't wear a hat\" denmez. He / she / it ile olumsuzda \"doesn't\" kullanılır ve fiil yalın kalır: \"He doesn't wear a hat.\"",
      "examples": [
        {
          "en": "I read a book every evening.",
          "tr": "Her akşam kitap okurum."
        },
        {
          "en": "She wears glasses.",
          "tr": "O gözlük takar."
        },
        {
          "en": "He doesn't wear a hat.",
          "tr": "O şapka takmaz."
        },
        {
          "en": "Do you go shopping on Saturday?",
          "tr": "Cumartesi alışverişe gider misin?"
        },
        {
          "en": "Yes, I do. I like new clothes.",
          "tr": "Evet, giderim. Yeni kıyafetleri severim."
        },
        {
          "en": "My sister draws every day.",
          "tr": "Kız kardeşim her gün resim çizer."
        }
      ]
    },
    {
      "id": 514,
      "theme": 3,
      "titleEn": "Question Tags (Simple Present)",
      "titleTr": "Soru Ekleri (Question Tags)",
      "explanationTr": "Cümlenin sonuna eklenen kısa sorudur, \"değil mi?\" anlamı verir. Olumlu cümlenin eki olumsuz, olumsuz cümlenin eki olumludur.",
      "pitfallTr": "Olumlu cümleye olumlu ek gelmez: \"You like books, do you?\" yerine \"You like books, don't you?\" denir. Ekteki özne her zaman zamirdir: \"Ayşe is tall, isn't she?\"",
      "examples": [
        {
          "en": "You like adventure books, don't you?",
          "tr": "Macera kitaplarını seversin, değil mi?"
        },
        {
          "en": "She doesn't wear glasses, does she?",
          "tr": "O gözlük takmıyor, değil mi?"
        },
        {
          "en": "Your hair is curly, isn't it?",
          "tr": "Saçın kıvırcık, değil mi?"
        },
        {
          "en": "They aren't short, are they?",
          "tr": "Onlar kısa değil, değil mi?"
        },
        {
          "en": "We go out on Sunday, don't we?",
          "tr": "Pazar günü dışarı çıkarız, değil mi?"
        },
        {
          "en": "Your new coat is thick, isn't it?",
          "tr": "Yeni montun kalın, değil mi?"
        }
      ]
    },
    {
      "id": 515,
      "theme": 3,
      "titleEn": "Adverbs of Frequency (How often)",
      "titleTr": "Sıklık Zarfları (always, sometimes, never...)",
      "explanationTr": "Bir işin ne sıklıkta yapıldığını söyler. Yeri sabittir: asıl fiilden önce, ama \"am / is / are\" dan sonra gelir.",
      "pitfallTr": "\"I wear always my watch\" denmez. Sıklık zarfı asıl fiilden önce gelir: \"I always wear my watch.\" Ama \"am / is / are\" varsa ondan sonra gelir: \"He is always late.\"",
      "examples": [
        {
          "en": "I always wear my watch.",
          "tr": "Saatimi her zaman takarım."
        },
        {
          "en": "She usually reads a magazine.",
          "tr": "Genellikle dergi okur."
        },
        {
          "en": "We sometimes go out with our friends.",
          "tr": "Bazen arkadaşlarımızla dışarı çıkarız."
        },
        {
          "en": "He rarely wears a cap.",
          "tr": "Nadiren şapka takar."
        },
        {
          "en": "I never forget my glasses.",
          "tr": "Gözlüğümü hiç unutmam."
        },
        {
          "en": "My brother is always tidy.",
          "tr": "Kardeşim her zaman düzenlidir."
        }
      ]
    },
    {
      "id": 516,
      "theme": 3,
      "titleEn": "Possessive Adjectives",
      "titleTr": "İyelik Sıfatları (my, your, his, her...)",
      "explanationTr": "Bir şeyin kime ait olduğunu söyler. Her zaman bir ismin önünde bulunur.",
      "pitfallTr": "\"her\" ve \"his\" sahip olunan şeye göre değil, sahibin cinsiyetine göre seçilir: Ayşe için \"her bag\", Ali için \"his bag\". Ayrıca iyelik sıfatından sonra mutlaka bir isim gelir: \"This is my.\" değil, \"This is my bag.\"",
      "examples": [
        {
          "en": "My shoes are new.",
          "tr": "Ayakkabılarım yeni."
        },
        {
          "en": "Her necklace is silver.",
          "tr": "Onun kolyesi gümüş."
        },
        {
          "en": "His jacket is very thick.",
          "tr": "Onun ceketi çok kalın."
        },
        {
          "en": "Please hang your coat here.",
          "tr": "Lütfen montunu buraya as."
        },
        {
          "en": "Our teacher likes their costumes.",
          "tr": "Öğretmenimiz onların kostümlerini beğeniyor."
        },
        {
          "en": "This is our classroom and that is their classroom.",
          "tr": "Burası bizim sınıfımız, şurası onların sınıfı."
        }
      ]
    },
    {
      "id": 517,
      "theme": 4,
      "titleEn": "Present Progressive Tense",
      "titleTr": "Şimdiki Zaman (Present Progressive): am/is/are + -ing",
      "explanationTr": "Tam şu anda yapılmakta olan işi anlatır. \"am / is / are\" ile fiilin \"-ing\" hâli birlikte kullanılır.",
      "pitfallTr": "\"She is cook now\" denmez. \"am / is / are\" dan sonra fiil \"-ing\" alır: \"She is cooking now.\" Fiilin sonundaki sessiz \"e\" düşer: \"take\" → \"taking\".",
      "examples": [
        {
          "en": "My mother is cooking now.",
          "tr": "Annem şu anda yemek yapıyor."
        },
        {
          "en": "We are having a picnic in the forest.",
          "tr": "Ormanda piknik yapıyoruz."
        },
        {
          "en": "My brother isn't playing the guitar.",
          "tr": "Kardeşim gitar çalmıyor."
        },
        {
          "en": "Is your father taking a photograph?",
          "tr": "Baban fotoğraf mı çekiyor?"
        },
        {
          "en": "Yes, he is. He loves his camera.",
          "tr": "Evet, çekiyor. Fotoğraf makinesini çok sever."
        },
        {
          "en": "Look! They are dancing at the festival.",
          "tr": "Bak! Festivalde dans ediyorlar."
        }
      ]
    },
    {
      "id": 518,
      "theme": 4,
      "titleEn": "Present Progressive vs Present Simple",
      "titleTr": "Şimdiki Zaman mı, Geniş Zaman mı?",
      "explanationTr": "Şimdiki zaman tam şu anda olanı, geniş zaman ise her zaman tekrarlananı anlatır.",
      "pitfallTr": "\"I am going to school every day\" denmez. Her gün tekrarlanan iş için geniş zaman kullanılır: \"I go to school every day.\" Cümlede \"now\" ya da \"Look!\" varsa şimdiki zaman gelir.",
      "examples": [
        {
          "en": "My father is cooking now.",
          "tr": "Babam şu anda yemek yapıyor."
        },
        {
          "en": "My father cooks every Sunday.",
          "tr": "Babam her pazar yemek yapar."
        },
        {
          "en": "Look! They are swimming.",
          "tr": "Bak! Yüzüyorlar."
        },
        {
          "en": "They swim every weekend.",
          "tr": "Her hafta sonu yüzerler."
        },
        {
          "en": "I am not playing a board game at the moment.",
          "tr": "Şu anda kutu oyunu oynamıyorum."
        },
        {
          "en": "I usually play board games with my family.",
          "tr": "Genellikle ailemle kutu oyunu oynarım."
        }
      ]
    },
    {
      "id": 519,
      "theme": 4,
      "titleEn": "Question tags (Present Progressive)",
      "titleTr": "Soru Ekleri: Şimdiki Zamanda Onay Sorma",
      "explanationTr": "Şimdiki zaman cümlesinin sonuna eklenen kısa sorudur. Ek, cümledeki \"am / is / are\" ile kurulur.",
      "pitfallTr": "Soru ekinde cümlenin kendi yardımcı fiili kullanılır. Şimdiki zamanda \"don't you?\" değil \"aren't you?\" denir: \"You are cooking, aren't you?\"",
      "examples": [
        {
          "en": "You are cooking, aren't you?",
          "tr": "Yemek yapıyorsun, değil mi?"
        },
        {
          "en": "She is tidying her room, isn't she?",
          "tr": "Odasını topluyor, değil mi?"
        },
        {
          "en": "He isn't resting, is he?",
          "tr": "Dinlenmiyor, değil mi?"
        },
        {
          "en": "They are having a picnic, aren't they?",
          "tr": "Piknik yapıyorlar, değil mi?"
        },
        {
          "en": "We aren't camping tonight, are we?",
          "tr": "Bu gece kamp yapmıyoruz, değil mi?"
        },
        {
          "en": "Your sister is taking photos, isn't she?",
          "tr": "Ablan fotoğraf çekiyor, değil mi?"
        }
      ]
    },
    {
      "id": 520,
      "theme": 5,
      "titleEn": "Comparatives of Adjectives (regular/irregular)",
      "titleTr": "Sıfatların Karşılaştırma Hâli (Comparatives)",
      "explanationTr": "İki şeyi karşılaştırır. Kısa sıfatlar \"-er\" alır, uzun sıfatların önüne \"more\" gelir; ikisinde de \"than\" kullanılır.",
      "pitfallTr": "\"more bigger\" denmez. Bir sıfat ya \"-er\" takısı alır ya da önüne \"more\" gelir, ikisi birden olmaz: \"bigger\" ya da \"more modern\".",
      "examples": [
        {
          "en": "The square is bigger than our garden.",
          "tr": "Meydan bahçemizden daha büyük."
        },
        {
          "en": "The castle is older than the mosque.",
          "tr": "Kale camiden daha eski."
        },
        {
          "en": "This street is quieter than the square.",
          "tr": "Bu sokak meydandan daha sessiz."
        },
        {
          "en": "The art gallery is more modern than the museum.",
          "tr": "Sanat galerisi müzeden daha modern."
        },
        {
          "en": "My flat is smaller than your flat.",
          "tr": "Benim dairem seninkinden daha küçük."
        },
        {
          "en": "The new park is better than the old one.",
          "tr": "Yeni park eskisinden daha iyi."
        }
      ]
    },
    {
      "id": 521,
      "theme": 5,
      "titleEn": "Possessive 's",
      "titleTr": "İyelik Takısı: 's",
      "explanationTr": "Bir şeyin kime ait olduğunu gösterir. Canlı varlıklarda \"’s\", cansız şeylerde çoğunlukla \"of\" kullanılır.",
      "pitfallTr": "\"the room of my sister\" yerine \"my sister's room\" denir: canlı varlıklarda \"'s\" kullanılır. Şehir, okul, kurum gibi yer adları da \"'s\" alır: \"the town's museum\". Eşyalarda ve yapı parçalarında ise \"of\" daha doğaldır: \"the roof of the house\".",
      "examples": [
        {
          "en": "This is my sister's bedroom.",
          "tr": "Burası kız kardeşimin yatak odası."
        },
        {
          "en": "My brother's bike is new.",
          "tr": "Kardeşimin bisikleti yeni."
        },
        {
          "en": "The roof of the house is very old.",
          "tr": "Evin çatısı çok eski."
        },
        {
          "en": "My parents' flat has a balcony.",
          "tr": "Ailemin dairesinin balkonu var."
        },
        {
          "en": "The guide's joke was very good.",
          "tr": "Rehberin şakası çok iyiydi."
        },
        {
          "en": "The door of the lift is metal.",
          "tr": "Asansörün kapısı metal."
        }
      ]
    },
    {
      "id": 522,
      "theme": 5,
      "titleEn": "Present Simple Tense",
      "titleTr": "Geniş Zaman: Mahalle ve Şehir Hayatı",
      "explanationTr": "Mahallede ve şehirde her zaman olan şeyleri, insanların düzenli yaptıklarını anlatır.",
      "pitfallTr": "\"The shop open at nine\" denmez. Tekil özne ile fiile \"-s\" eklenir: \"The shop opens at nine.\"",
      "examples": [
        {
          "en": "We live in a quiet town.",
          "tr": "Sessiz bir kasabada yaşıyoruz."
        },
        {
          "en": "The shop opens at nine.",
          "tr": "Dükkân dokuzda açılır."
        },
        {
          "en": "The museum doesn't open on Monday.",
          "tr": "Müze pazartesi günü açılmaz."
        },
        {
          "en": "Do you live near the sports centre?",
          "tr": "Spor merkezinin yakınında mı oturuyorsun?"
        },
        {
          "en": "My father works in the art gallery.",
          "tr": "Babam sanat galerisinde çalışır."
        },
        {
          "en": "People visit the castle every year.",
          "tr": "İnsanlar her yıl kaleyi ziyaret eder."
        }
      ]
    },
    {
      "id": 523,
      "theme": 5,
      "titleEn": "There is / There are",
      "titleTr": "There is / There are: Evde ve Mahallede",
      "explanationTr": "Evde ve mahallede nelerin bulunduğunu anlatır. Tekil isim için \"there is\", çoğul isim için \"there are\".",
      "pitfallTr": "\"There are a sofa\" denmez. Tekil isimle \"there is\", çoğul isimle \"there are\" kullanılır: \"There is a sofa.\", \"There are two sofas.\"",
      "examples": [
        {
          "en": "There is a sofa in the living room.",
          "tr": "Oturma odasında bir kanepe var."
        },
        {
          "en": "There are two bedrooms in our flat.",
          "tr": "Dairemizde iki yatak odası var."
        },
        {
          "en": "There isn't a lift in our flat.",
          "tr": "Dairemizde asansör yok."
        },
        {
          "en": "Is there a balcony in your flat?",
          "tr": "Dairenizde balkon var mı?"
        },
        {
          "en": "There are many shops near the square.",
          "tr": "Meydanın yakınında birçok dükkân var."
        },
        {
          "en": "There is a wooden bookcase in my bedroom.",
          "tr": "Yatak odamda ahşap bir kitaplık var."
        }
      ]
    },
    {
      "id": 524,
      "theme": 6,
      "titleEn": "Modal \"Can\" (permission)",
      "titleTr": "\"Can\" ile İzin İsteme ve Verme",
      "explanationTr": "Bir şey için izin istemek ve izin vermek için kullanılır. \"Can\" den sonra fiil yalın gelir.",
      "pitfallTr": "\"Can I to order?\" denmez. \"Can\" den sonra fiil yalın gelir: \"Can I order?\" Olumsuzu da \"can not\" değil \"can't\" biçiminde yazılır.",
      "examples": [
        {
          "en": "Can I order the soup, please?",
          "tr": "Çorba sipariş edebilir miyim, lütfen?"
        },
        {
          "en": "Yes, of course.",
          "tr": "Evet, tabii ki."
        },
        {
          "en": "Can I book a table for four?",
          "tr": "Dört kişilik masa ayırtabilir miyim?"
        },
        {
          "en": "Can you bring a plate and a fork, please?",
          "tr": "Bir tabak ve çatal getirebilir misiniz, lütfen?"
        },
        {
          "en": "Can I pay in cash?",
          "tr": "Nakit ödeyebilir miyim?"
        },
        {
          "en": "No, I'm sorry. The table is reserved.",
          "tr": "Hayır, üzgünüm. Masa ayrılmış."
        }
      ]
    },
    {
      "id": 525,
      "theme": 6,
      "titleEn": "Modal \"Have got / Has got\"",
      "titleTr": "\"Have got / Has got\": Sahip Olma",
      "explanationTr": "Sahip olmayı anlatır. \"I / you / we / they have got\", \"he / she / it has got\" biçiminde kullanılır.",
      "pitfallTr": "\"She have got\" denmez. He / she / it ile \"has got\" kullanılır: \"She has got a recipe.\" Soruda da \"got\" özneden sonra gelir: \"Have you got …?\"",
      "examples": [
        {
          "en": "We have got fresh bread.",
          "tr": "Taze ekmeğimiz var."
        },
        {
          "en": "She has got a recipe for the soup.",
          "tr": "Çorba için bir tarifi var."
        },
        {
          "en": "I haven't got any sugar.",
          "tr": "Hiç şekerim yok."
        },
        {
          "en": "Have you got any butter?",
          "tr": "Hiç tereyağın var mı?"
        },
        {
          "en": "Yes, I have. It is in the fridge.",
          "tr": "Evet, var. Buzdolabında."
        },
        {
          "en": "He hasn't got a knife.",
          "tr": "Onun bıçağı yok."
        }
      ]
    },
    {
      "id": 526,
      "theme": 6,
      "titleEn": "Countable and Uncountable Nouns",
      "titleTr": "Sayılabilen ve Sayılamayan İsimler",
      "explanationTr": "Sayılabilen isimler teker teker sayılabilir ve çoğul olur; sayılamayanlar sayılmaz ve çoğul olmaz.",
      "pitfallTr": "\"two breads\" ya da \"a sugar\" denmez. Sayılamayan isimler çoğul olmaz ve \"a / an\" almaz; miktarları \"some, any, much\" ile söylenir.",
      "examples": [
        {
          "en": "There are two lemons on the plate.",
          "tr": "Tabakta iki limon var."
        },
        {
          "en": "We need some sugar for the tart.",
          "tr": "Tart için biraz şeker lazım."
        },
        {
          "en": "How many biscuits are there?",
          "tr": "Kaç tane bisküvi var?"
        },
        {
          "en": "How much flour do we need?",
          "tr": "Ne kadar un lazım?"
        },
        {
          "en": "I haven't got any salt.",
          "tr": "Hiç tuzum yok."
        },
        {
          "en": "There is some butter in the fridge.",
          "tr": "Buzdolabında biraz tereyağı var."
        }
      ]
    },
    {
      "id": 527,
      "theme": 7,
      "titleEn": "Modal \"Can\" (ability)",
      "titleTr": "\"Can\" ile Yetenek Anlatma",
      "explanationTr": "Bir canlının bir şeyi yapabildiğini ya da yapamadığını anlatır. \"Can\" den sonra fiil yalın gelir.",
      "pitfallTr": "\"He can swims\" ya da \"can to swim\" denmez. \"Can\" den sonra fiil her zaman yalındır: \"He can swim.\"",
      "examples": [
        {
          "en": "Eagles can fly very high.",
          "tr": "Kartallar çok yüksekte uçabilir."
        },
        {
          "en": "Penguins can't fly, but they can swim.",
          "tr": "Penguenler uçamaz ama yüzebilir."
        },
        {
          "en": "Monkeys can climb very fast.",
          "tr": "Maymunlar çok hızlı tırmanabilir."
        },
        {
          "en": "Can a crocodile run fast?",
          "tr": "Timsah hızlı koşabilir mi?"
        },
        {
          "en": "Yes, it can. It is very quick.",
          "tr": "Evet, koşabilir. Çok çeviktir."
        },
        {
          "en": "A whale can swim in the ocean.",
          "tr": "Balina okyanusta yüzebilir."
        }
      ]
    },
    {
      "id": 528,
      "theme": 7,
      "titleEn": "Modal \"Must\" (external obligation)",
      "titleTr": "\"Must\": Kuraldan Gelen Zorunluluk",
      "explanationTr": "Bir kuraldan gelen zorunluluğu anlatır. \"Must\" tan sonra fiil yalın gelir.",
      "pitfallTr": "\"We must to stay\" denmez. \"Must\" tan sonra fiil yalın gelir ve \"must\" özneye göre değişmez: \"He must stay.\" (\"musts\" diye bir biçim yoktur.)",
      "examples": [
        {
          "en": "We must take care of wild animals.",
          "tr": "Vahşi hayvanlara iyi bakmalıyız."
        },
        {
          "en": "You mustn't touch the snakes.",
          "tr": "Yılanlara dokunmamalısın."
        },
        {
          "en": "Everyone must be quiet in the national park.",
          "tr": "Milli parkta herkes sessiz olmalı."
        },
        {
          "en": "We must stay on the path in the jungle.",
          "tr": "Ormanda patikadan ayrılmamalıyız."
        },
        {
          "en": "You mustn't run near the lions.",
          "tr": "Aslanların yanında koşmamalısın."
        },
        {
          "en": "Every animal must find water to survive.",
          "tr": "Her hayvan hayatta kalmak için su bulmalı."
        }
      ]
    },
    {
      "id": 529,
      "theme": 7,
      "titleEn": "Wh- questions (where)",
      "titleTr": "Wh- Soruları: Where",
      "explanationTr": "\"Where\" bir şeyin ya da bir canlının nerede olduğunu sorar.",
      "pitfallTr": "\"Where penguins live?\" denmez. \"Where\" dan sonra \"is / are\" ya da \"do / does\" gelir: \"Where do penguins live?\"",
      "examples": [
        {
          "en": "Where is the tiger?",
          "tr": "Kaplan nerede?"
        },
        {
          "en": "It is in the forest.",
          "tr": "Ormanda."
        },
        {
          "en": "Where do penguins live?",
          "tr": "Penguenler nerede yaşar?"
        },
        {
          "en": "They live near the ocean.",
          "tr": "Okyanusun yakınında yaşarlar."
        },
        {
          "en": "Where does the eagle fly?",
          "tr": "Kartal nerede uçar?"
        },
        {
          "en": "Where are the monkeys?",
          "tr": "Maymunlar nerede?"
        }
      ]
    },
    {
      "id": 530,
      "theme": 7,
      "titleEn": "Comparative and Superlative Adjectives",
      "titleTr": "Üstünlük ve En Üstünlük Sıfatları (Comparative & Superlative)",
      "explanationTr": "İki şeyi karşılaştırırken \"-er / more\", üç ya da daha fazlası içinde en üstünü söylerken \"the -est / the most\" kullanılır.",
      "pitfallTr": "En üstünlükte \"the\" unutulmaz: \"biggest animal\" değil \"the biggest animal\". Ayrıca \"the most biggest\" denmez — bir sıfat ya \"-est\" alır ya \"most\".",
      "examples": [
        {
          "en": "A giraffe is taller than a zebra.",
          "tr": "Zürafa zebradan daha uzundur."
        },
        {
          "en": "The elephant is the biggest animal in the forest.",
          "tr": "Fil ormandaki en büyük hayvandır."
        },
        {
          "en": "A snake is scarier than a parrot.",
          "tr": "Yılan papağandan daha korkutucudur."
        },
        {
          "en": "The leopard is faster than the bear.",
          "tr": "Leopar ayıdan daha hızlıdır."
        },
        {
          "en": "The shark is the most dangerous animal in the ocean.",
          "tr": "Köpek balığı okyanustaki en tehlikeli hayvandır."
        },
        {
          "en": "The eagle has the best eyes.",
          "tr": "En iyi gözler kartaldadır."
        }
      ]
    },
    {
      "id": 531,
      "theme": 8,
      "titleEn": "Be Going to (future plans)",
      "titleTr": "\"Be Going to\": Planlanan Gelecek",
      "explanationTr": "Önceden planlanmış, karar verilmiş gelecek işleri anlatır: \"am / is / are + going to + yalın fiil\".",
      "pitfallTr": "\"I am going to visiting\" ya da \"I going to visit\" denmez. \"going to\" dan sonra fiil yalın gelir ve başta \"am / is / are\" mutlaka bulunur: \"I am going to visit.\"",
      "examples": [
        {
          "en": "I am going to visit the island in summer.",
          "tr": "Yazın adayı ziyaret edeceğim."
        },
        {
          "en": "We are going to explore the canyon.",
          "tr": "Kanyonu keşfedeceğiz."
        },
        {
          "en": "My family isn't going to travel this winter.",
          "tr": "Ailem bu kış seyahat etmeyecek."
        },
        {
          "en": "Are you going to visit the zoo?",
          "tr": "Hayvanat bahçesini ziyaret edecek misin?"
        },
        {
          "en": "Yes, I am. I am going to take photographs.",
          "tr": "Evet, edeceğim. Fotoğraf çekeceğim."
        },
        {
          "en": "What are you going to do in the half-term holiday?",
          "tr": "Yarıyıl tatilinde ne yapacaksın?"
        }
      ]
    }
  ]
};
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
  else root.MAARIF5_CURRICULUM = DATA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
