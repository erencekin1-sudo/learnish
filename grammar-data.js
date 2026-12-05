// Gramer bölümü veri dosyası (Task 3: boş iskelet — içerik Task 4/5'te eklenir)
// Task 4: 5. sınıf, Ünite 1-3 (16 gramer yapısı) — gerçek MEB müfredat yapıları, Türkçe içerik.

const GRAMMAR_POINTS = [
  // ---------- ÜNİTE 1: Okul Yaşamı, Kulüpler & Ülkeler ----------
  {
    id: 501,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Simple Present Tense (do you like + ing)',
    titleTr: 'Tercih Sorma: Do you like + -ing?',
    explanationTr: 'Birine bir etkinliği sevip sevmediğini sormak için "Do you like + fiil-ing?" kalıbını kullanırız. Cevap verirken de "Yes, I do." veya "No, I don\'t." deriz. Kulüplerdeki etkinlikleri konuşurken çok işimize yarar!',
    examples: [
      { en: 'Do you like painting?', tr: 'Resim yapmayı sever misin?' },
      { en: 'Yes, I do. I like the art club.', tr: 'Evet, severim. Resim kulübünü severim.' },
      { en: 'Do you like playing chess?', tr: 'Satranç oynamayı sever misin?' }
    ]
  },
  {
    id: 502,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Modals "Mustn\'t & Can\'t" (prohibition)',
    titleTr: 'Yasaklar: Mustn\'t & Can\'t',
    explanationTr: '"Mustn\'t" ve "can\'t" bir şeyin yasak olduğunu, yapılmaması gerektiğini söylemek için kullanılır. Okul kurallarını anlatırken çok kullanışlıdır: "You mustn\'t shout in the library." gibi.',
    examples: [
      { en: 'You mustn\'t shout in the library.', tr: 'Kütüphanede bağırmamalısın.' },
      { en: 'You can\'t run in the lab.', tr: 'Laboratuvarda koşamazsın.' },
      { en: 'Students mustn\'t make noise in the canteen.', tr: 'Öğrenciler kantinde gürültü yapmamalı.' }
    ]
  },
  {
    id: 503,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'To Be Present',
    titleTr: '"To Be" Fiili (am / is / are)',
    explanationTr: '"Am, is, are" kelimelerine "to be" fiili deriz. Bir kişinin kim olduğunu, nerede olduğunu veya nasıl olduğunu söylerken kullanırız. Örneğin bir ülkeden veya bir kulüpten bahsederken çok işimize yarar.',
    examples: [
      { en: 'I am in the science club.', tr: 'Ben bilim kulübündeyim.' },
      { en: 'She is from Türkiye.', tr: 'O, Türkiye\'den.' },
      { en: 'The coach is in the sports field.', tr: 'Antrenör spor sahasında.' }
    ]
  },
  {
    id: 504,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'a, an, the',
    titleTr: 'Belirteçler: a, an, the',
    explanationTr: '"A" ve "an" belirli olmayan, herhangi bir şey için kullanılır ("a" sessiz harfle başlayan kelimelerde, "an" sesli harfle başlayan kelimelerde). "The" ise belirli, hangisinden bahsettiğimiz bilinen bir şey için kullanılır.',
    examples: [
      { en: 'There is a notice board near the gate.', tr: 'Kapının yanında bir ilan panosu var.' },
      { en: 'She is an assistant in the drama club.', tr: 'O, drama kulübünde bir asistan.' },
      { en: 'The library is next to the canteen.', tr: 'Kütüphane kantinin yanında.' }
    ]
  },
  {
    id: 505,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Personal Pronouns',
    titleTr: 'Kişi Zamirleri (I, you, he, she, it, we, they)',
    explanationTr: 'Kişi zamirleri, bir ismin yerine kullandığımız kısa kelimelerdir: "I, you, he, she, it, we, they". Aynı ismi tekrar tekrar söylemek yerine bu zamirleri kullanırız.',
    examples: [
      { en: 'He is the coach of the sports club.', tr: 'O (erkek), spor kulübünün antrenörü.' },
      { en: 'We are in the chess club.', tr: 'Biz satranç kulübündeyiz.' },
      { en: 'They are from Japan.', tr: 'Onlar Japonya\'dan.' }
    ]
  },
  {
    id: 506,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Imperatives',
    titleTr: 'Emir Cümleleri (Imperatives)',
    explanationTr: 'Emir cümleleri birine bir şey yapmasını söylemek için kullanılır ve fiilin yalın haliyle başlar, özne yoktur. Olumsuz emir için başına "Don\'t" koyarız.',
    examples: [
      { en: 'Close the door, please.', tr: 'Kapıyı kapat, lütfen.' },
      { en: 'Don\'t make noise in the library.', tr: 'Kütüphanede gürültü yapma.' },
      { en: 'Line up at the gate.', tr: 'Kapıda sıraya girin.' }
    ]
  },
  {
    id: 507,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Wh- questions (who, what)',
    titleTr: 'Wh- Soruları: Who & What',
    explanationTr: '"Who" bir kişiyi sorarken, "what" bir şeyi veya eylemi sorarken kullanılır. Kulüpler ve okul hakkında soru sorarken çok kullanırız.',
    examples: [
      { en: 'Who is the coach of the sports club?', tr: 'Spor kulübünün antrenörü kim?' },
      { en: 'What is your favourite club?', tr: 'En sevdiğin kulüp hangisi?' },
      { en: 'What do you do in the art club?', tr: 'Resim kulübünde ne yapıyorsun?' }
    ]
  },

  // ---------- ÜNİTE 2: Sınıf Yaşamı, Dersler & Ders Programı ----------
  {
    id: 508,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'Simple Present Tense',
    titleTr: 'Geniş Zaman: Günlük Rutinler',
    explanationTr: 'Geniş zamanı, her zaman tekrar eden alışkanlıkları ve ders programındaki dersleri anlatmak için kullanırız. "He/she/it" ile fiile "-s" ekleriz: "She teaches maths."',
    examples: [
      { en: 'We have English on Monday.', tr: 'Pazartesi İngilizce dersimiz var.' },
      { en: 'She teaches maths every day.', tr: 'O, her gün matematik öğretiyor.' },
      { en: 'I bring my pencil case to school.', tr: 'Okula kalem kutumu getiriyorum.' }
    ]
  },
  {
    id: 509,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'There is / There are',
    titleTr: 'There is / There are',
    explanationTr: '"There is" tekil nesneler için, "there are" çoğul nesneler için bir yerde bulunan şeyleri söylerken kullanılır. Sınıftaki eşyaları anlatırken çok kullanışlıdır.',
    examples: [
      { en: 'There is a bookshelf in the classroom.', tr: 'Sınıfta bir kitaplık var.' },
      { en: 'There are two posters on the board.', tr: 'Panoda iki poster var.' },
      { en: 'There is a dictionary in my bag.', tr: 'Çantamda bir sözlük var.' }
    ]
  },
  {
    id: 510,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'Object Pronouns',
    titleTr: 'Nesne Zamirleri (me, you, him, her, it, us, them)',
    explanationTr: 'Nesne zamirleri, cümlede eylemi alan kişi ya da şeyin yerine kullanılır: "me, you, him, her, it, us, them". Örneğin "Can you lend me your eraser?" cümlesinde "me" nesne zamiridir.',
    examples: [
      { en: 'Can you lend me your eraser?', tr: 'Silgini bana ödünç verebilir misin?' },
      { en: 'I can\'t find my notebook. Can you help me?', tr: 'Defterimi bulamıyorum. Bana yardım edebilir misin?' },
      { en: 'The teacher asks us to raise a hand.', tr: 'Öğretmen bizden el kaldırmamızı istiyor.' }
    ]
  },
  {
    id: 511,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'To Be (zaman)',
    titleTr: '"To Be" ile Saat Sorma: What time is it?',
    explanationTr: 'Saati sorarken "What time is it?" deriz, cevap verirken de "to be" fiilini kullanırız: "It is half past nine." Ders programındaki saatleri anlatmak için çok kullanışlıdır.',
    examples: [
      { en: 'What time is it? It is nine o\'clock.', tr: 'Saat kaç? Saat dokuz.' },
      { en: 'It is half past ten. Maths class starts.', tr: 'Saat on buçuk. Matematik dersi başlıyor.' },
      { en: 'It is a quarter past eight.', tr: 'Saat sekizi çeyrek geçiyor.' }
    ]
  },
  {
    id: 512,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'Wh- questions (What time..?)',
    titleTr: 'Wh- Soruları: What time..?',
    explanationTr: '"What time..?" kalıbını bir etkinliğin saatini sormak için kullanırız. Ders programı ve teneffüs saatlerini konuşurken çok işimize yarar.',
    examples: [
      { en: 'What time does the lunch break start?', tr: 'Öğle yemeği teneffüsü ne zaman başlıyor?' },
      { en: 'What time is the science lesson?', tr: 'Fen dersi saat kaçta?' },
      { en: 'What time do you have art class?', tr: 'Resim dersin saat kaçta?' }
    ]
  },

  // ---------- ÜNİTE 3: Kişisel Yaşam, Rutinler & Sağlık ----------
  {
    id: 513,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'The Simple Present Tense',
    titleTr: 'Geniş Zaman: Günlük Alışkanlıklar',
    explanationTr: 'Geniş zamanı her gün tekrarlanan alışkanlıklarımızı anlatmak için kullanırız: giyinmek, kitap okumak, alışverişe gitmek gibi. "He/she/it" ile fiile "-s" ekleriz.',
    examples: [
      { en: 'I wear a jacket every winter.', tr: 'Her kış bir ceket giyerim.' },
      { en: 'She reads a magazine after school.', tr: 'O, okuldan sonra bir dergi okur.' },
      { en: 'We go shopping on Saturdays.', tr: 'Cumartesileri alışverişe gideriz.' }
    ]
  },
  {
    id: 514,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Question Tags (Simple Present)',
    titleTr: 'Soru Ekleri (Question Tags)',
    explanationTr: 'Soru eki, bir cümlenin sonuna eklenen kısa bir sorudur ve emin olduğumuz bir şeyi onaylatmak için kullanılır. Cümle olumluysa ek olumsuz, cümle olumsuzsa ek olumlu olur: "You like reading, don\'t you?"',
    examples: [
      { en: 'You like reading books, don\'t you?', tr: 'Kitap okumayı seviyorsun, değil mi?' },
      { en: 'She doesn\'t wear glasses, does she?', tr: 'O gözlük takmıyor, değil mi?' },
      { en: 'You go out every weekend, don\'t you?', tr: 'Her hafta sonu dışarı çıkıyorsun, değil mi?' }
    ]
  },
  {
    id: 515,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Adverbs of Frequency (How often)',
    titleTr: 'Sıklık Zarfları (always, sometimes, never...)',
    explanationTr: 'Sıklık zarfları bir şeyin ne kadar sık yapıldığını söyler: "always" (her zaman), "sometimes" (bazen), "rarely" (nadiren), "never" (hiçbir zaman). Genellikle fiilin önüne, "to be" fiilinin ise sonrasına gelirler.',
    examples: [
      { en: 'I always brush my teeth before bed.', tr: 'Yatmadan önce her zaman dişlerimi fırçalarım.' },
      { en: 'She sometimes draws pictures at home.', tr: 'O, bazen evde resim çizer.' },
      { en: 'He never travels by plane.', tr: 'O, hiçbir zaman uçakla seyahat etmez.' }
    ]
  },
  {
    id: 516,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Possessive Adjectives',
    titleTr: 'İyelik Sıfatları (my, your, his, her...)',
    explanationTr: 'İyelik sıfatları bir şeyin kime ait olduğunu gösterir: "my, your, his, her, its, our, their". Vücut bölümleri ve kıyafetlerden bahsederken çok kullanışlıdır.',
    examples: [
      { en: 'My hair is curly.', tr: 'Saçım kıvırcık.' },
      { en: 'His eyes are brown.', tr: 'Onun (erkek) gözleri kahverengi.' },
      { en: 'Her scarf is red.', tr: 'Onun (kız) atkısı kırmızı.' }
    ]
  }
];

const GRAMMAR_ITEMS = [
  // ---------- 501: Do you like + -ing? ----------
  { id: 50101, grammarPointId: 501, prompt: '_____ you like playing chess?', options: [ { text: 'Do', correct: true }, { text: 'Does', correct: false }, { text: 'Are', correct: false }, { text: 'Is', correct: false } ], explanationTr: '"You" ile soru sorarken "do" kullanırız: "Do you like...?"' },
  { id: 50102, grammarPointId: 501, prompt: 'Do you like _____ in the art club?', options: [ { text: 'paint', correct: false }, { text: 'painting', correct: true }, { text: 'painted', correct: false }, { text: 'paints', correct: false } ], explanationTr: '"Like" fiilinden sonra fiile "-ing" ekleriz: "like painting".' },
  { id: 50103, grammarPointId: 501, prompt: 'Does she like solving puzzles? Yes, she _____.', options: [ { text: 'do', correct: false }, { text: 'does', correct: true }, { text: 'is', correct: false }, { text: 'likes', correct: false } ], explanationTr: '"Does" ile sorulan soruya "Yes, she does." şeklinde cevap veririz.' },
  { id: 50104, grammarPointId: 501, prompt: '"Resim yapmayı sever misin?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'You like painting?', correct: false }, { text: 'Do you like painting?', correct: true }, { text: 'Do you liked painting?', correct: false }, { text: 'Are you like painting?', correct: false } ], explanationTr: 'Doğru soru kalıbı: "Do you like + fiil-ing?"' },
  { id: 50105, grammarPointId: 501, prompt: 'Do your friends like playing football? No, they _____.', options: [ { text: "don't", correct: true }, { text: "doesn't", correct: false }, { text: 'not', correct: false }, { text: "isn't", correct: false } ], explanationTr: 'Çoğul özne için olumsuz kısa cevap "No, they don\'t." şeklindedir.' },

  // ---------- 502: Mustn't & Can't ----------
  { id: 50201, grammarPointId: 502, prompt: 'You _____ shout in the library.', options: [ { text: "mustn't", correct: true }, { text: 'must', correct: false }, { text: 'do', correct: false }, { text: 'are', correct: false } ], explanationTr: 'Bir şeyin yasak olduğunu söylerken "mustn\'t" kullanırız.' },
  { id: 50202, grammarPointId: 502, prompt: 'Students _____ run in the lab. It is dangerous.', options: [ { text: 'can', correct: false }, { text: "can't", correct: true }, { text: 'do', correct: false }, { text: 'like', correct: false } ], explanationTr: 'Tehlikeli ve yasak bir davranış için "can\'t" kullanılır.' },
  { id: 50203, grammarPointId: 502, prompt: '"Kantinde gürültü yapmamalısın." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'You mustn\'t make noise in the canteen.', correct: true }, { text: 'You must make noise in the canteen.', correct: false }, { text: 'You don\'t make noise in the canteen.', correct: false }, { text: 'You can make noise in the canteen.', correct: false } ], explanationTr: 'Yasak anlatmak için "mustn\'t" doğru kalıptır.' },
  { id: 50204, grammarPointId: 502, prompt: 'You _____ touch the equipment in the lab without the teacher.', options: [ { text: "can't", correct: true }, { text: 'can', correct: false }, { text: 'like', correct: false }, { text: 'do', correct: false } ], explanationTr: 'İzinsiz yapılamayacak bir şey için "can\'t" kullanılır.' },
  { id: 50205, grammarPointId: 502, prompt: 'Hangisi bir yasağı ifade eder?', options: [ { text: 'I like the chess club.', correct: false }, { text: 'You mustn\'t be late for the lesson.', correct: true }, { text: 'She is in the drama club.', correct: false }, { text: 'They play football.', correct: false } ], explanationTr: '"Mustn\'t" bir kuralın yasak olduğunu anlatır.' },

  // ---------- 503: To Be Present ----------
  { id: 50301, grammarPointId: 503, prompt: 'I _____ in the science club.', options: [ { text: 'am', correct: true }, { text: 'is', correct: false }, { text: 'are', correct: false }, { text: 'be', correct: false } ], explanationTr: '"I" ile "to be" fiilinin doğru hali "am"dir.' },
  { id: 50302, grammarPointId: 503, prompt: 'She _____ from Türkiye.', options: [ { text: 'am', correct: false }, { text: 'is', correct: true }, { text: 'are', correct: false }, { text: 'do', correct: false } ], explanationTr: '"She" ile "to be" fiilinin doğru hali "is"tir.' },
  { id: 50303, grammarPointId: 503, prompt: 'The coach and the assistant _____ in the sports field.', options: [ { text: 'is', correct: false }, { text: 'am', correct: false }, { text: 'are', correct: true }, { text: 'be', correct: false } ], explanationTr: 'Çoğul özneler ile "to be" fiilinin doğru hali "are"dir.' },
  { id: 50304, grammarPointId: 503, prompt: '"O, drama kulübünde." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He are in the drama club.', correct: false }, { text: 'He is in the drama club.', correct: true }, { text: 'He am in the drama club.', correct: false }, { text: 'He do in the drama club.', correct: false } ], explanationTr: '"He" ile "to be" fiilinin doğru hali "is"tir.' },
  { id: 50305, grammarPointId: 503, prompt: 'We _____ in the conference hall now.', options: [ { text: 'is', correct: false }, { text: 'am', correct: false }, { text: 'are', correct: true }, { text: 'was', correct: false } ], explanationTr: '"We" ile "to be" fiilinin doğru hali "are"dir.' },

  // ---------- 504: a, an, the ----------
  { id: 50401, grammarPointId: 504, prompt: 'There is _____ notice board near the gate.', options: [ { text: 'a', correct: true }, { text: 'an', correct: false }, { text: 'the', correct: false }, { text: '(hiçbiri)', correct: false } ], explanationTr: '"Notice" sessiz harfle başladığı için "a" kullanılır.' },
  { id: 50402, grammarPointId: 504, prompt: 'She is _____ assistant in the music club.', options: [ { text: 'a', correct: false }, { text: 'an', correct: true }, { text: 'the', correct: false }, { text: '(hiçbiri)', correct: false } ], explanationTr: '"Assistant" sesli harfle başladığı için "an" kullanılır.' },
  { id: 50403, grammarPointId: 504, prompt: '_____ library in our school is big.', options: [ { text: 'A', correct: false }, { text: 'An', correct: false }, { text: 'The', correct: true }, { text: '(hiçbiri)', correct: false } ], explanationTr: 'Bahsedilen kütüphane belli, tek ve bilinen bir şey olduğu için "the" kullanılır.' },
  { id: 50404, grammarPointId: 504, prompt: 'Hangi kelimenin önüne "an" gelir?', options: [ { text: 'school', correct: false }, { text: 'art club', correct: true }, { text: 'canteen', correct: false }, { text: 'secretary', correct: false } ], explanationTr: '"Art" sesli harfle (a) başladığı için önüne "an" gelir.' },
  { id: 50405, grammarPointId: 504, prompt: 'There is _____ coach near the sports field.', options: [ { text: 'a', correct: true }, { text: 'an', correct: false }, { text: 'the', correct: false }, { text: 'is', correct: false } ], explanationTr: '"Coach" sessiz harfle başladığı ve belirsiz bir kişi olduğu için "a" kullanılır.' },

  // ---------- 505: Personal Pronouns ----------
  { id: 50501, grammarPointId: 505, prompt: 'Ahmet is my friend. _____ is in the chess club.', options: [ { text: 'He', correct: true }, { text: 'She', correct: false }, { text: 'It', correct: false }, { text: 'They', correct: false } ], explanationTr: 'Ahmet erkek bir kişi olduğu için yerine "he" kullanılır.' },
  { id: 50502, grammarPointId: 505, prompt: 'My sister and I are in the music club. _____ sing every week.', options: [ { text: 'They', correct: false }, { text: 'We', correct: true }, { text: 'You', correct: false }, { text: 'He', correct: false } ], explanationTr: 'Kendisi ve bir başkasından bahsederken "we" kullanılır.' },
  { id: 50503, grammarPointId: 505, prompt: 'Elif and Zeynep are from Canada. _____ are in the film club.', options: [ { text: 'He', correct: false }, { text: 'She', correct: false }, { text: 'They', correct: true }, { text: 'It', correct: false } ], explanationTr: 'Birden fazla kişiden bahsederken "they" kullanılır.' },
  { id: 50504, grammarPointId: 505, prompt: '"O (kız) satranç kulübünde." cümlesinin doğru İngilizcesi nedir?', options: [ { text: 'He is in the chess club.', correct: false }, { text: 'They is in the chess club.', correct: false }, { text: 'She is in the chess club.', correct: true }, { text: 'It is in the chess club.', correct: false } ], explanationTr: 'Bir kız kişiden bahsederken "she" kullanılır.' },
  { id: 50505, grammarPointId: 505, prompt: 'Bu kelebek çok güzel. _____ is yellow.', options: [ { text: 'He', correct: false }, { text: 'She', correct: false }, { text: 'It', correct: true }, { text: 'They', correct: false } ], explanationTr: 'Bir hayvan veya eşyadan bahsederken "it" kullanılır.' },

  // ---------- 506: Imperatives ----------
  { id: 50601, grammarPointId: 506, prompt: '_____ the door, please.', options: [ { text: 'Close', correct: true }, { text: 'Closing', correct: false }, { text: 'Closes', correct: false }, { text: 'To close', correct: false } ], explanationTr: 'Emir cümleleri fiilin yalın haliyle başlar: "Close the door."' },
  { id: 50602, grammarPointId: 506, prompt: '"Kütüphanede gürültü yapma." cümlesinin İngilizcesi hangisidir?', options: [ { text: "Don't make noise in the library.", correct: true }, { text: 'You make noise in the library.', correct: false }, { text: 'Not make noise in the library.', correct: false }, { text: 'Making noise in the library.', correct: false } ], explanationTr: 'Olumsuz emir cümlesi "Don\'t" ile başlar.' },
  { id: 50603, grammarPointId: 506, prompt: '_____ up at the gate, please.', options: [ { text: 'Lines', correct: false }, { text: 'Lining', correct: false }, { text: 'Line', correct: true }, { text: 'Lined', correct: false } ], explanationTr: 'Emir cümlesi için fiilin yalın hali kullanılır, "-s" eklenmez.' },
  { id: 50604, grammarPointId: 506, prompt: 'Hangisi bir emir cümlesidir?', options: [ { text: 'She is in the art club.', correct: false }, { text: 'Open your notebook.', correct: true }, { text: 'Do you like drawing?', correct: false }, { text: 'They are from Italy.', correct: false } ], explanationTr: '"Open your notebook." özne olmadan fiille başlıyor, bu bir emir cümlesidir.' },
  { id: 50605, grammarPointId: 506, prompt: '"Sessiz ol." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'You are quiet.', correct: false }, { text: 'Be quiet.', correct: true }, { text: 'Being quiet.', correct: false }, { text: 'Quiet are you.', correct: false } ], explanationTr: '"Be" fiili de emir cümlesinde yalın halde kullanılır: "Be quiet."' },

  // ---------- 507: Wh- questions (who, what) ----------
  { id: 50701, grammarPointId: 507, prompt: '_____ is the coach of the sports club?', options: [ { text: 'What', correct: false }, { text: 'Who', correct: true }, { text: 'Where', correct: false }, { text: 'When', correct: false } ], explanationTr: 'Bir kişiyi sorduğumuz için "who" kullanılır.' },
  { id: 50702, grammarPointId: 507, prompt: '_____ is your favourite club?', options: [ { text: 'Who', correct: false }, { text: 'What', correct: true }, { text: 'Whose', correct: false }, { text: 'Why', correct: false } ], explanationTr: 'Bir şeyi (kulübü) sorduğumuz için "what" kullanılır.' },
  { id: 50703, grammarPointId: 507, prompt: '"Resim kulübünde ne yapıyorsun?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'Who do you do in the art club?', correct: false }, { text: 'What do you do in the art club?', correct: true }, { text: 'What are you in the art club?', correct: false }, { text: 'Who are you in the art club?', correct: false } ], explanationTr: 'Yapılan eylemi sorduğumuz için "what" kullanılır.' },
  { id: 50704, grammarPointId: 507, prompt: '_____ is in the music club with you?', options: [ { text: 'What', correct: false }, { text: 'Who', correct: true }, { text: 'Where', correct: false }, { text: 'How', correct: false } ], explanationTr: 'Bir kişiyi sorduğumuz için "who" kullanılır.' },
  { id: 50705, grammarPointId: 507, prompt: 'A: _____ is the secretary? B: She is Mrs. Aslan.', options: [ { text: 'What', correct: false }, { text: 'Who', correct: true }, { text: 'Which', correct: false }, { text: 'Whose', correct: false } ], explanationTr: 'Sekreterin kim olduğunu soruyoruz, bu yüzden "who" kullanılır.' },

  // ---------- 508: Simple Present Tense (classroom routines) ----------
  { id: 50801, grammarPointId: 508, prompt: 'We _____ English on Monday.', options: [ { text: 'have', correct: true }, { text: 'has', correct: false }, { text: 'having', correct: false }, { text: 'to have', correct: false } ], explanationTr: '"We" ile fiile "-s" eklenmez: "We have".' },
  { id: 50802, grammarPointId: 508, prompt: 'She _____ maths every day.', options: [ { text: 'teach', correct: false }, { text: 'teaches', correct: true }, { text: 'teaching', correct: false }, { text: 'teached', correct: false } ], explanationTr: '"She" ile fiile "-es" ekleriz: "teaches".' },
  { id: 50803, grammarPointId: 508, prompt: 'I _____ my pencil case to school every day.', options: [ { text: 'bring', correct: true }, { text: 'brings', correct: false }, { text: 'bringing', correct: false }, { text: 'brought', correct: false } ], explanationTr: '"I" ile fiile "-s" eklenmez: "I bring".' },
  { id: 50804, grammarPointId: 508, prompt: '"O (erkek) her gün sınıfı temizler." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He tidy the classroom every day.', correct: false }, { text: 'He tidies the classroom every day.', correct: true }, { text: 'He tidying the classroom every day.', correct: false }, { text: 'He to tidy the classroom every day.', correct: false } ], explanationTr: '"Tidy" kelimesi "y"den önce ünsüz olduğu için "-ies" ekiyle "tidies" olur.' },
  { id: 50805, grammarPointId: 508, prompt: 'The students _____ their notebooks every morning.', options: [ { text: 'brings', correct: false }, { text: 'bring', correct: true }, { text: 'bringing', correct: false }, { text: 'to bring', correct: false } ], explanationTr: 'Çoğul özne "the students" ile fiile "-s" eklenmez.' },

  // ---------- 509: There is / There are ----------
  { id: 50901, grammarPointId: 509, prompt: 'There _____ a bookshelf in the classroom.', options: [ { text: 'is', correct: true }, { text: 'are', correct: false }, { text: 'am', correct: false }, { text: 'be', correct: false } ], explanationTr: 'Tekil bir nesne için "there is" kullanılır.' },
  { id: 50902, grammarPointId: 509, prompt: 'There _____ two posters on the board.', options: [ { text: 'is', correct: false }, { text: 'are', correct: true }, { text: 'has', correct: false }, { text: 'be', correct: false } ], explanationTr: 'Çoğul nesneler için "there are" kullanılır.' },
  { id: 50903, grammarPointId: 509, prompt: '"Çantamda bir sözlük var." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'There is a dictionary in my bag.', correct: true }, { text: 'There are a dictionary in my bag.', correct: false }, { text: 'It is a dictionary in my bag.', correct: false }, { text: 'There has a dictionary in my bag.', correct: false } ], explanationTr: 'Tekil bir eşya için "there is" kullanılır.' },
  { id: 50904, grammarPointId: 509, prompt: 'There _____ three erasers in the pencil case.', options: [ { text: 'is', correct: false }, { text: 'are', correct: true }, { text: 'was', correct: false }, { text: 'am', correct: false } ], explanationTr: '"Three erasers" çoğul olduğu için "there are" kullanılır.' },
  { id: 50905, grammarPointId: 509, prompt: 'Is there a seat for me?', options: [ { text: 'Yes, there is.', correct: true }, { text: 'Yes, there are.', correct: false }, { text: 'Yes, it is.', correct: false }, { text: 'Yes, there do.', correct: false } ], explanationTr: '"Is there...?" sorusuna "Yes, there is." şeklinde cevap veririz.' },

  // ---------- 510: Object Pronouns ----------
  { id: 51001, grammarPointId: 510, prompt: 'Can you lend _____ your eraser?', options: [ { text: 'I', correct: false }, { text: 'me', correct: true }, { text: 'my', correct: false }, { text: 'mine', correct: false } ], explanationTr: 'Eylemi alan kişi olduğumuz için nesne zamiri "me" kullanılır.' },
  { id: 51002, grammarPointId: 510, prompt: 'The teacher asks _____ to raise a hand.', options: [ { text: 'we', correct: false }, { text: 'us', correct: true }, { text: 'our', correct: false }, { text: 'ours', correct: false } ], explanationTr: '"We" nesne durumunda "us" olur.' },
  { id: 51003, grammarPointId: 510, prompt: 'I can\'t find my book. Can you help _____?', options: [ { text: 'I', correct: false }, { text: 'me', correct: true }, { text: 'my', correct: false }, { text: 'he', correct: false } ], explanationTr: 'Yardım edilen kişi için nesne zamiri "me" kullanılır.' },
  { id: 51004, grammarPointId: 510, prompt: '"Defterini ona ödünç verir misin?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Can you lend your notebook to he?', correct: false }, { text: 'Can you lend your notebook to him?', correct: true }, { text: 'Can you lend your notebook to his?', correct: false }, { text: 'Can you lend your notebook to he is?', correct: false } ], explanationTr: '"He" nesne durumunda "him" olur.' },
  { id: 51005, grammarPointId: 510, prompt: 'This dictionary is new. I bought _____ yesterday.', options: [ { text: 'it', correct: true }, { text: 'its', correct: false }, { text: 'is', correct: false }, { text: 'this', correct: false } ], explanationTr: 'Bir eşyadan bahsederken nesne zamiri "it" kullanılır.' },

  // ---------- 511: To Be - saat ----------
  { id: 51101, grammarPointId: 511, prompt: 'What time _____ it?', options: [ { text: 'am', correct: false }, { text: 'is', correct: true }, { text: 'are', correct: false }, { text: 'do', correct: false } ], explanationTr: 'Saat sorarken "it" özne olduğundan "is" kullanılır.' },
  { id: 51102, grammarPointId: 511, prompt: '_____ nine o\'clock.', options: [ { text: 'It is', correct: true }, { text: 'It are', correct: false }, { text: 'It am', correct: false }, { text: 'It do', correct: false } ], explanationTr: 'Saati söylerken "It is + saat" kalıbı kullanılır.' },
  { id: 51103, grammarPointId: 511, prompt: '"Saat on buçuk." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'It is half past ten.', correct: true }, { text: 'It is ten half past.', correct: false }, { text: 'It is quarter past ten.', correct: false }, { text: 'It are half past ten.', correct: false } ], explanationTr: '"Buçuk" için "half past" kullanılır: "half past ten".' },
  { id: 51104, grammarPointId: 511, prompt: '"Saat sekizi çeyrek geçiyor." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'It is quarter past eight.', correct: true }, { text: 'It is quarter to eight.', correct: false }, { text: 'It is half past eight.', correct: false }, { text: 'It is eight o\'clock.', correct: false } ], explanationTr: '"Çeyrek geçiyor" için "quarter past" kullanılır.' },
  { id: 51105, grammarPointId: 511, prompt: 'A: What time is it? B: It is _____ to five.', options: [ { text: 'quarter', correct: true }, { text: 'half', correct: false }, { text: 'minute', correct: false }, { text: 'o\'clock', correct: false } ], explanationTr: 'Beşe çeyrek kala demek için "quarter to five" deriz.' },

  // ---------- 512: What time..? ----------
  { id: 51201, grammarPointId: 512, prompt: '_____ does the lunch break start?', options: [ { text: 'What', correct: false }, { text: 'What time', correct: true }, { text: 'Who', correct: false }, { text: 'Where', correct: false } ], explanationTr: 'Bir etkinliğin saatini sorarken "What time" kullanılır.' },
  { id: 51202, grammarPointId: 512, prompt: '"Fen dersi saat kaçta?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'What time is the science lesson?', correct: true }, { text: 'What is the science lesson?', correct: false }, { text: 'Who is the science lesson?', correct: false }, { text: 'What time are the science lesson?', correct: false } ], explanationTr: 'Saat sorusu için "What time is...?" kalıbı kullanılır.' },
  { id: 51203, grammarPointId: 512, prompt: 'A: What time do you have art class? B: _____ two o\'clock.', options: [ { text: 'In', correct: false }, { text: 'At', correct: true }, { text: 'On', correct: false }, { text: 'For', correct: false } ], explanationTr: 'Saat belirtirken "at" kullanılır: "at two o\'clock".' },
  { id: 51204, grammarPointId: 512, prompt: '_____ does the break finish?', options: [ { text: 'What time', correct: true }, { text: 'Who', correct: false }, { text: 'Whose', correct: false }, { text: 'Which', correct: false } ], explanationTr: 'Teneffüsün bittiği saati sormak için "What time" kullanılır.' },
  { id: 51205, grammarPointId: 512, prompt: 'What time do you have English? _____ ten o\'clock.', options: [ { text: 'At', correct: true }, { text: 'On', correct: false }, { text: 'In', correct: false }, { text: 'By', correct: false } ], explanationTr: 'Saat söylerken önüne "at" getiririz.' },

  // ---------- 513: Simple Present Tense (daily habits) ----------
  { id: 51301, grammarPointId: 513, prompt: 'I _____ a jacket every winter.', options: [ { text: 'wear', correct: true }, { text: 'wears', correct: false }, { text: 'wearing', correct: false }, { text: 'wore', correct: false } ], explanationTr: '"I" ile fiile "-s" eklenmez: "I wear".' },
  { id: 51302, grammarPointId: 513, prompt: 'She _____ a magazine after school.', options: [ { text: 'read', correct: false }, { text: 'reads', correct: true }, { text: 'reading', correct: false }, { text: 'readed', correct: false } ], explanationTr: '"She" ile fiile "-s" ekleriz: "reads".' },
  { id: 51303, grammarPointId: 513, prompt: 'We _____ shopping on Saturdays.', options: [ { text: 'go', correct: true }, { text: 'goes', correct: false }, { text: 'going', correct: false }, { text: 'went', correct: false } ], explanationTr: '"We" ile fiile "-s" eklenmez: "we go".' },
  { id: 51304, grammarPointId: 513, prompt: '"O (erkek) her gün kitap okur." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He read a book every day.', correct: false }, { text: 'He reads a book every day.', correct: true }, { text: 'He reading a book every day.', correct: false }, { text: 'He is read a book every day.', correct: false } ], explanationTr: '"He" ile fiile "-s" ekleriz: "reads".' },
  { id: 51305, grammarPointId: 513, prompt: 'My friends _____ video games at the weekend.', options: [ { text: 'plays', correct: false }, { text: 'play', correct: true }, { text: 'playing', correct: false }, { text: 'played', correct: false } ], explanationTr: 'Çoğul özne "my friends" ile fiile "-s" eklenmez.' },

  // ---------- 514: Question Tags ----------
  { id: 51401, grammarPointId: 514, prompt: 'You like reading books, _____?', options: [ { text: "don't you", correct: true }, { text: "do you", correct: false }, { text: "doesn't you", correct: false }, { text: 'are you', correct: false } ], explanationTr: 'Cümle olumlu olduğu için soru eki olumsuz olur: "don\'t you?"' },
  { id: 51402, grammarPointId: 514, prompt: 'She doesn\'t wear glasses, _____?', options: [ { text: "does she", correct: true }, { text: "doesn't she", correct: false }, { text: "is she", correct: false }, { text: 'do she', correct: false } ], explanationTr: 'Cümle olumsuz olduğu için soru eki olumlu olur: "does she?"' },
  { id: 51403, grammarPointId: 514, prompt: 'You go out every weekend, _____?', options: [ { text: "doesn't you", correct: false }, { text: "don't you", correct: true }, { text: "aren't you", correct: false }, { text: 'do not you', correct: false } ], explanationTr: 'Olumlu geniş zaman cümlesinin soru eki "don\'t you?" olur.' },
  { id: 51404, grammarPointId: 514, prompt: 'He travels a lot, _____?', options: [ { text: "doesn't he", correct: true }, { text: "don't he", correct: false }, { text: "isn't he", correct: false }, { text: 'does he', correct: false } ], explanationTr: '"He" ile olumlu cümlenin soru eki "doesn\'t he?" olur.' },
  { id: 51405, grammarPointId: 514, prompt: 'They don\'t play video games at school, _____?', options: [ { text: "do they", correct: true }, { text: "don't they", correct: false }, { text: "aren't they", correct: false }, { text: 'does they', correct: false } ], explanationTr: 'Cümle olumsuz olduğu için soru eki olumlu olur: "do they?"' },

  // ---------- 515: Adverbs of Frequency ----------
  { id: 51501, grammarPointId: 515, prompt: 'I brush my teeth every single night without missing a day. I _____ brush my teeth before bed.', options: [ { text: 'always', correct: true }, { text: 'never', correct: false }, { text: 'rarely', correct: false }, { text: 'sometimes', correct: false } ], explanationTr: 'Cümlede "her gece, hiç kaçırmadan" dendiği için "her zaman" anlamına gelen "always" doğru seçenektir.' },
  { id: 51502, grammarPointId: 515, prompt: 'She _____ draws pictures at home.', options: [ { text: 'sometimes', correct: true }, { text: 'sometime', correct: false }, { text: 'some times', correct: false }, { text: 'time to time', correct: false } ], explanationTr: '"Bazen" anlamına gelen kelime "sometimes" şeklinde yazılır.' },
  { id: 51503, grammarPointId: 515, prompt: 'He always travels by car or bus; he doesn\'t like planes at all. He _____ travels by plane.', options: [ { text: 'always', correct: false }, { text: 'never', correct: true }, { text: 'sometimes', correct: false }, { text: 'often', correct: false } ], explanationTr: 'Cümlede uçaklardan hiç hoşlanmadığı belirtildiği için "hiçbir zaman" anlamına gelen "never" doğru seçenektir.' },
  { id: 51504, grammarPointId: 515, prompt: 'A: How often do you go out? B: I _____ go out.', options: [ { text: 'rare', correct: false }, { text: 'rarely', correct: true }, { text: 'rarity', correct: false }, { text: 'rarest', correct: false } ], explanationTr: '"Nadiren" anlamına gelen sıklık zarfı "rarely" şeklindedir.' },
  { id: 51505, grammarPointId: 515, prompt: '"How often" sorusu neyi sorar?', options: [ { text: 'Bir eylemin kim yaptığını', correct: false }, { text: 'Bir eylemin ne sıklıkla yapıldığını', correct: true }, { text: 'Bir eylemin nerede yapıldığını', correct: false }, { text: 'Bir eylemin rengini', correct: false } ], explanationTr: '"How often" bir şeyin ne sıklıkla yapıldığını sormak için kullanılır.' },

  // ---------- 516: Possessive Adjectives ----------
  { id: 51601, grammarPointId: 516, prompt: '_____ hair is curly.', options: [ { text: 'I', correct: false }, { text: 'My', correct: true }, { text: 'Me', correct: false }, { text: 'Mine', correct: false } ], explanationTr: '"Benim" anlamında iyelik sıfatı "my"dır.' },
  { id: 51602, grammarPointId: 516, prompt: '_____ eyes are brown. (He)', options: [ { text: 'Her', correct: false }, { text: 'His', correct: true }, { text: 'He', correct: false }, { text: 'Hers', correct: false } ], explanationTr: '"He" için iyelik sıfatı "his"tir.' },
  { id: 51603, grammarPointId: 516, prompt: '_____ scarf is red. (She)', options: [ { text: 'His', correct: false }, { text: 'Her', correct: true }, { text: 'She', correct: false }, { text: 'Hers', correct: false } ], explanationTr: '"She" için iyelik sıfatı "her"dir.' },
  { id: 51604, grammarPointId: 516, prompt: 'We love _____ school.', options: [ { text: 'our', correct: true }, { text: 'us', correct: false }, { text: 'ours', correct: false }, { text: 'we', correct: false } ], explanationTr: '"We" için iyelik sıfatı "our"dur.' },
  { id: 51605, grammarPointId: 516, prompt: '"Onların üniformaları mavi." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Their uniforms are blue.', correct: true }, { text: 'They uniforms are blue.', correct: false }, { text: 'Them uniforms are blue.', correct: false }, { text: 'Theirs uniforms are blue.', correct: false } ], explanationTr: '"They" için iyelik sıfatı "their"dir.' }
];

if (typeof window !== 'undefined') {
  window.GRAMMAR_POINTS = GRAMMAR_POINTS;
  window.GRAMMAR_ITEMS = GRAMMAR_ITEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.GRAMMAR_POINTS = GRAMMAR_POINTS;
  globalThis.GRAMMAR_ITEMS = GRAMMAR_ITEMS;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRAMMAR_POINTS, GRAMMAR_ITEMS };
}
