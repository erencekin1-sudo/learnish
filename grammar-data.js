// Gramer bölümü veri dosyası: 5. sınıf Maarif gramer yapıları (GRAMMAR_POINTS)
// ve bu yapılara bağlı alıştırma bankası (GRAMMAR_ITEMS), Türkçe açıklamalı.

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
    explanationTr: 'Birinin bir etkinliği sevip sevmediğini sorar. "like" fiilinden sonra gelen fiil her zaman "-ing" alır: like painting, like playing.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Soru (sen)', 'Do you like + fiil-ing?', 'Do you like painting?'],
        ['Soru (o)', 'Does he / she like + fiil-ing?', 'Does she like singing?'],
        ['Kısa cevap', 'Yes, I do. / No, I don\'t.', 'Yes, I do.'],
        ['Kısa cevap (o)', 'Yes, she does. / No, she doesn\'t.', 'No, she doesn\'t.']
      ]
    },
    usageTr: [
      { use: 'Kulüp seçerken tercih sormak', example: 'Do you like painting?' },
      { use: 'Sevdiğin etkinliği söylemek', example: 'I like playing chess.' },
      { use: 'Başkasının tercihini sormak', example: 'Does Ali like folk dance?' }
    ],
    examples: [
      { en: 'Do you like painting?', tr: 'Resim yapmayı sever misin?' },
      { en: 'Yes, I do. I am in the art club.', tr: 'Evet, severim. Resim kulübündeyim.' },
      { en: 'Do you like playing chess?', tr: 'Satranç oynamayı sever misin?' },
      { en: 'No, I don\'t. I like the science club.', tr: 'Hayır, sevmem. Bilim kulübünü severim.' },
      { en: 'Does she like singing?', tr: 'O şarkı söylemeyi sever mi?' },
      { en: 'Yes, she does. She is in the music club.', tr: 'Evet, sever. Müzik kulübünde.' }
    ],
    pitfallTr: '"Do you like swim?" denmez. "like" fiilinden sonraki fiil "-ing" alır: "Do you like swimming?" "Does" ile sorarken de "like" yalın kalır: "Does she like singing?"'
  },
  {
    id: 502,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Modals "Mustn\'t & Can\'t" (prohibition)',
    titleTr: 'Yasaklar: Mustn\'t & Can\'t',
    explanationTr: 'Bir şeyin yasak olduğunu söyler. Okul kurallarını anlatırken kullanılır; yanına gelen fiil her zaman yalındır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Yasak', 'mustn\'t + yalın fiil', 'You mustn\'t shout in the library.'],
        ['İzin yok', 'can\'t + yalın fiil', 'You can\'t run in the lab.'],
        ['Kural (herkes için)', 'Students mustn\'t …', 'Students mustn\'t make noise in the canteen.'],
        ['Olumlu karşılığı', 'must + yalın fiil', 'You must wear your uniform.']
      ]
    },
    usageTr: [
      { use: 'Okul kurallarını söylemek', example: 'You mustn\'t fight at school.' },
      { use: 'Bir yerde yapılamayanı söylemek', example: 'You can\'t eat in the lab.' },
      { use: 'Güçlü bir uyarı vermek', example: 'You mustn\'t open the gate.' }
    ],
    examples: [
      { en: 'You mustn\'t shout in the library.', tr: 'Kütüphanede bağırmamalısın.' },
      { en: 'You can\'t run in the lab.', tr: 'Laboratuvarda koşamazsın.' },
      { en: 'Students mustn\'t make noise in the canteen.', tr: 'Öğrenciler kantinde gürültü yapmamalı.' },
      { en: 'We mustn\'t fight at school.', tr: 'Okulda kavga etmemeliyiz.' },
      { en: 'You can\'t go to the sports field now.', tr: 'Şu anda spor sahasına gidemezsin.' },
      { en: 'You must wear your uniform on Monday.', tr: 'Pazartesi üniformanı giymelisin.' }
    ],
    pitfallTr: '"You mustn\'t to run" denmez. "mustn\'t" ve "can\'t" yanına "to" almaz, fiil yalın gelir: "You mustn\'t run."'
  },
  {
    id: 503,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'To Be Present',
    titleTr: '"To Be" Fiili (am / is / are)',
    explanationTr: 'Cümlede "git, oku, yaz" gibi bir asıl fiil yokken cümleyi "am, is, are" kurar. Birinin kim olduğunu, nasıl olduğunu ya da nerede olduğunu söylerken kullanılır.',
    formTable: {
      head: ['Kişi', 'Kalıp', 'Örnek'],
      rows: [
        ['I', 'am', 'I am in the science club.'],
        ['he / she / it', 'is', 'She is from Türkiye.'],
        ['you / we / they', 'are', 'They are in the lab.'],
        ['Olumsuz', 'am not / isn\'t / aren\'t', 'He isn\'t in the sports field.'],
        ['Soru', 'Am / Is / Are + kişi …?', 'Are you in the art club?']
      ]
    },
    usageTr: [
      { use: 'be + isim: kim ya da ne olduğunu söyler', example: 'She is a secretary.' },
      { use: 'be + sıfat: nasıl olduğunu söyler', example: 'The canteen is very noisy.' },
      { use: 'be + yer: nerede olduğunu söyler', example: 'The coach is in the sports field.' }
    ],
    examples: [
      { en: 'I am in the chess club.', tr: 'Ben satranç kulübündeyim.' },
      { en: 'She is from Türkiye.', tr: 'O, Türkiye\'den.' },
      { en: 'The secretary is in the office.', tr: 'Sekreter ofiste.' },
      { en: 'We are ready for the match.', tr: 'Maça hazırız.' },
      { en: 'The gate isn\'t open now.', tr: 'Kapı şu an açık değil.' },
      { en: 'Are you in the drama club?', tr: 'Drama kulübünde misin?' }
    ],
    pitfallTr: '"I am go to school" denmez. "am / is / are" yanına ikinci bir fiil almaz: ya "I go to school." ya da "I am happy." dersin.'
  },
  {
    id: 504,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'a, an, the',
    titleTr: 'Belirteçler: a, an, the',
    explanationTr: 'Bir şeyden ilk kez söz ederken "a / an", hangisinden söz ettiğimiz belli olduğunda "the" kullanılır.',
    formTable: {
      head: ['Durum', 'Kullanılan', 'Örnek'],
      rows: [
        ['Sessiz harfle başlayan isim', 'a', 'a coach, a club'],
        ['Sesli harfle başlayan isim (a, e, i, o, u)', 'an', 'an assistant, an art club'],
        ['Hangisi olduğu belli olan isim', 'the', 'the library, the gate'],
        ['Çoğul ya da sayılamayan isim', 'a / an kullanılmaz', 'clubs, noise']
      ]
    },
    usageTr: [
      { use: 'Bir şeyden ilk kez söz etmek', example: 'There is a notice board near the gate.' },
      { use: 'Aynı şeyden ikinci kez söz etmek', example: 'The notice board is new.' },
      { use: 'Okulda tek olan şeyi söylemek', example: 'The canteen is open now.' }
    ],
    examples: [
      { en: 'There is a notice board near the gate.', tr: 'Kapının yanında bir ilan panosu var.' },
      { en: 'The notice board is next to the canteen.', tr: 'İlan panosu kantinin yanında.' },
      { en: 'She is an assistant in the drama club.', tr: 'O, drama kulübünde bir asistan.' },
      { en: 'He is a coach.', tr: 'O bir antrenör.' },
      { en: 'The library is next to the canteen.', tr: 'Kütüphane kantinin yanında.' },
      { en: 'There are three clubs in our school.', tr: 'Okulumuzda üç kulüp var.' }
    ],
    pitfallTr: '"a apple" ve "an club" denmez: sesli harfle başlayan kelimeden önce "an", sessizden önce "a" gelir. Çoğul isimlerle de "a / an" kullanılmaz — "a clubs" yanlıştır.'
  },
  {
    id: 505,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Personal Pronouns',
    titleTr: 'Kişi Zamirleri (I, you, he, she, it, we, they)',
    explanationTr: 'İsmin yerine geçen kısa kelimelerdir. Aynı ismi tekrar etmemek için kullanılır ve cümlede özne olurlar.',
    formTable: {
      head: ['Zamir', 'Kimi anlatır', 'Örnek'],
      rows: [
        ['I', 'ben', 'I am in the chess club.'],
        ['you', 'sen / siz', 'You are a good coach.'],
        ['he / she', 'o (erkek / kadın)', 'She is the secretary.'],
        ['it', 'o (nesne, hayvan)', 'It is a big library.'],
        ['we', 'biz', 'We are from Türkiye.'],
        ['they', 'onlar', 'They are in the art club.']
      ]
    },
    usageTr: [
      { use: 'Kişinin adını tekrar etmemek', example: 'Ali is my friend. He is in the film club.' },
      { use: 'Nesneden söz etmek', example: 'The lab is new. It is very big.' },
      { use: 'Grup olarak konuşmak', example: 'We are in the science club.' }
    ],
    examples: [
      { en: 'He is the coach of the sports club.', tr: 'O (erkek), spor kulübünün antrenörü.' },
      { en: 'We are in the chess club.', tr: 'Biz satranç kulübündeyiz.' },
      { en: 'They are from Japan.', tr: 'Onlar Japonya’dan.' },
      { en: 'She is the new secretary.', tr: 'O (kadın), yeni sekreter.' },
      { en: 'It is a very big sports field.', tr: 'O, çok büyük bir spor sahası.' },
      { en: 'I am in the music club, and you are in the art club.', tr: 'Ben müzik kulübündeyim, sen de resim kulübündesin.' }
    ],
    pitfallTr: '"Me am a student" denmez; özne olarak "I" kullanılır. "I" cümlenin neresinde olursa olsun her zaman büyük harfle yazılır.'
  },
  {
    id: 506,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Imperatives',
    titleTr: 'Emir Cümleleri (Imperatives)',
    explanationTr: 'Birine bir şey yapmasını söyler. Fiilin yalın hâliyle başlar ve öznesi yoktur.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'yalın fiil + …', 'Close the gate.'],
        ['Olumsuz', 'Don\'t + yalın fiil', 'Don\'t make noise.'],
        ['Kibar', 'please + emir', 'Please close the door.']
      ]
    },
    usageTr: [
      { use: 'Sınıfta yönerge vermek', example: 'Open your books.' },
      { use: 'Uyarmak', example: 'Don\'t run in the lab.' },
      { use: 'Kibarca rica etmek', example: 'Please wait at the gate.' }
    ],
    examples: [
      { en: 'Close the door, please.', tr: 'Kapıyı kapat, lütfen.' },
      { en: 'Don\'t make noise in the library.', tr: 'Kütüphanede gürültü yapma.' },
      { en: 'Line up at the gate.', tr: 'Kapıda sıraya girin.' },
      { en: 'Come to the conference hall at ten.', tr: 'Saat onda konferans salonuna gel.' },
      { en: 'Don\'t fight in the canteen.', tr: 'Kantinde kavga etmeyin.' },
      { en: 'Please help the new assistant.', tr: 'Lütfen yeni asistana yardım et.' }
    ],
    pitfallTr: '"You close the door." bir emir cümlesi değildir — emirde özne yazılmaz: "Close the door." Olumsuzu da "Not close" değil, "Don’t close." olur.'
  },
  {
    id: 507,
    module: 'maarif',
    grade: 5,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Kulüpler & Ülkeler',
    titleEn: 'Wh- questions (who, what)',
    titleTr: 'Wh- Soruları: Who & What',
    explanationTr: '"Who" kişiyi, "what" nesneyi ya da yapılan işi sorar. Soru kelimesi her zaman cümlenin başına gelir.',
    formTable: {
      head: ['Soru', 'Kalıp', 'Örnek'],
      rows: [
        ['Kişi', 'Who + is / are …?', 'Who is the coach?'],
        ['Nesne', 'What + is / are …?', 'What is your favourite club?'],
        ['Yapılan iş', 'What + do / does + özne + yalın fiil?', 'What do you do in the art club?']
      ]
    },
    usageTr: [
      { use: 'Birini sormak', example: 'Who is the new assistant?' },
      { use: 'Bir şeyi sormak', example: 'What is on the notice board?' },
      { use: 'Yapılan işi sormak', example: 'What does the drama club do?' }
    ],
    examples: [
      { en: 'Who is the coach of the sports club?', tr: 'Spor kulübünün antrenörü kim?' },
      { en: 'What is your favourite club?', tr: 'En sevdiğin kulüp hangisi?' },
      { en: 'What do you do in the art club?', tr: 'Resim kulübünde ne yapıyorsun?' },
      { en: 'Who is the secretary of our school?', tr: 'Okulumuzun sekreteri kim?' },
      { en: 'What is on the notice board?', tr: 'İlan panosunda ne var?' },
      { en: 'Who are the new members of the chess club?', tr: 'Satranç kulübünün yeni üyeleri kim?' }
    ],
    pitfallTr: '"Who you are?" denmez. Soru kelimesinden sonra "is / are" ya da "do / does" gelir: "Who are you?", "What do you do?"'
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
    explanationTr: 'Her gün tekrarlanan işleri ve ders programı gibi değişmeyen durumları anlatır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'özne + fiil', 'We start school at eight.'],
        ['Olumlu (he / she / it)', 'özne + fiil-s', 'She starts school at eight.'],
        ['Olumsuz', 'don\'t / doesn\'t + yalın fiil', 'We don\'t have maths on Friday.'],
        ['Soru', 'Do / Does + özne + yalın fiil?', 'Do you have art on Monday?'],
        ['Kısa cevap', 'Yes, I do. / No, she doesn\'t.', 'Yes, we do.']
      ]
    },
    usageTr: [
      { use: 'Ders programını anlatmak', example: 'We have science on Tuesday.' },
      { use: 'Her gün yapılanı anlatmak', example: 'I bring my notebook every day.' },
      { use: 'Programı sormak', example: 'Do you finish school at three?' }
    ],
    examples: [
      { en: 'We start school at eight o\'clock.', tr: 'Okula saat sekizde başlarız.' },
      { en: 'She has music on Monday.', tr: 'Onun pazartesi günü müzik dersi var.' },
      { en: 'I don\'t forget my pencil case.', tr: 'Kalem kutumu unutmam.' },
      { en: 'Do you have maths on Friday?', tr: 'Cuma günü matematik dersin var mı?' },
      { en: 'Yes, I do. We have double lessons.', tr: 'Evet, var. Blok dersimiz var.' },
      { en: 'The break finishes at half past ten.', tr: 'Teneffüs on buçukta biter.' }
    ],
    pitfallTr: '"She start school" denmez. He / she / it ile fiile "-s" eklenir: "She starts school." Ama cümlede "does" varsa fiil yalın kalır: "Does she start school at eight?"'
  },
  {
    id: 509,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'There is / There are',
    titleTr: 'There is / There are',
    explanationTr: 'Bir yerde bir şeyin bulunduğunu söyler. Tek şey için "there is", birden çok şey için "there are" kullanılır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Tek şey', 'There is + tekil isim', 'There is a board in the classroom.'],
        ['Birden çok şey', 'There are + çoğul isim', 'There are two posters here.'],
        ['Olumsuz', 'There isn\'t / There aren\'t', 'There isn\'t a dictionary on the desk.'],
        ['Soru', 'Is there …? / Are there …?', 'Are there any rubbish bins here?'],
        ['Kısa cevap', 'Yes, there is. / No, there aren\'t.', 'Yes, there is.']
      ]
    },
    usageTr: [
      { use: 'Sınıfta ne olduğunu söylemek', example: 'There is a smart board in our class.' },
      { use: 'Sayı vermek', example: 'There are thirty desks in the classroom.' },
      { use: 'Var mı diye sormak', example: 'Is there a bookshelf in your class?' }
    ],
    examples: [
      { en: 'There is a board in our classroom.', tr: 'Sınıfımızda bir tahta var.' },
      { en: 'There are two posters in the class.', tr: 'Sınıfta iki poster var.' },
      { en: 'There isn\'t a dictionary on my desk.', tr: 'Sıramda sözlük yok.' },
      { en: 'Are there any rubbish bins in the classroom?', tr: 'Sınıfta çöp kutusu var mı?' },
      { en: 'Yes, there is one near the door.', tr: 'Evet, kapının yanında bir tane var.' },
      { en: 'There are four lessons before lunch.', tr: 'Öğle yemeğinden önce dört ders var.' }
    ],
    pitfallTr: '"There is two posters" denmez. Çoğul isimle "there are" kullanılır: "There are two posters." Türkçede tek bir "var" vardır ama İngilizcede tekil ile çoğul ayrılır.'
  },
  {
    id: 510,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'Object Pronouns',
    titleTr: 'Nesne Zamirleri (me, you, him, her, it, us, them)',
    explanationTr: 'Eylemden etkilenen kişiyi ya da şeyi gösterir. Fiilden veya edattan sonra gelir.',
    formTable: {
      head: ['Özne', 'Nesne', 'Örnek'],
      rows: [
        ['I', 'me', 'Can you help me?'],
        ['you', 'you', 'I can help you.'],
        ['he / she', 'him / her', 'Give the book to him.'],
        ['it', 'it', 'I use it every day.'],
        ['we', 'us', 'Our teacher helps us.'],
        ['they', 'them', 'I borrow the markers from them.']
      ]
    },
    usageTr: [
      { use: 'Fiilden sonra', example: 'The teacher helps us.' },
      { use: 'Edattan sonra', example: 'Give the rubber to her.' },
      { use: 'İsmi tekrar etmemek', example: 'I have a dictionary. I use it every day.' }
    ],
    examples: [
      { en: 'Can you help me, please?', tr: 'Bana yardım eder misin, lütfen?' },
      { en: 'The teacher gives us a sheet.', tr: 'Öğretmen bize bir çalışma kâğıdı verir.' },
      { en: 'I borrow the board marker from him.', tr: 'Tahta kalemini ondan ödünç alırım.' },
      { en: 'This is my notebook. Please don\'t take it.', tr: 'Bu benim defterim. Lütfen onu alma.' },
      { en: 'Our teacher always helps them.', tr: 'Öğretmenimiz onlara her zaman yardım eder.' },
      { en: 'I lend my rubber to her.', tr: 'Silgimi ona ödünç veririm.' }
    ],
    pitfallTr: '"Give the book to he" denmez. Fiilden ya da edattan sonra nesne zamiri gelir: "to him", "to her", "to them".'
  },
  {
    id: 511,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'To Be (zaman)',
    titleTr: '"To Be" ile Saat Sorma: What time is it?',
    explanationTr: 'Saati sormak ve söylemek için "to be" fiili kullanılır: "What time is it?" — "It is …".',
    formTable: {
      head: ['Durum', 'Kalıp', 'Örnek'],
      rows: [
        ['Soru', 'What time is it?', 'What time is it?'],
        ['Tam saat', 'It is + saat + o\'clock', 'It is nine o\'clock.'],
        ['Buçuk', 'It is half past + saat', 'It is half past nine.'],
        ['Çeyrek geçe', 'It is quarter past + saat', 'It is quarter past nine.'],
        ['Çeyrek kala', 'It is quarter to + saat', 'It is quarter to ten.']
      ]
    },
    usageTr: [
      { use: 'Saati sormak', example: 'What time is it?' },
      { use: 'Saati söylemek', example: 'It is half past eight.' },
      { use: 'Dersin saatini söylemek', example: 'The maths lesson is at ten.' }
    ],
    examples: [
      { en: 'What time is it?', tr: 'Saat kaç?' },
      { en: 'It is nine o\'clock.', tr: 'Saat dokuz.' },
      { en: 'It is half past ten. The break starts now.', tr: 'Saat on buçuk. Teneffüs şimdi başlıyor.' },
      { en: 'It is quarter past eight.', tr: 'Saat sekizi çeyrek geçiyor.' },
      { en: 'It is quarter to twelve.', tr: 'Saat on ikiye çeyrek var.' },
      { en: 'What time is the music lesson?', tr: 'Müzik dersi saat kaçta?' }
    ],
    pitfallTr: '"What time is?" denmez, soruda "is it" olur. Cevapta da saatin önüne "the" konmaz: "It is nine o\'clock." doğru, "It is the nine o\'clock." yanlıştır.'
  },
  {
    id: 512,
    module: 'maarif',
    grade: 5,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Dersler & Ders Programı',
    titleEn: 'Wh- questions (What time..?)',
    titleTr: 'Wh- Soruları: What time..?',
    explanationTr: '"What time" bir işin saatini sorar. Cevabında genellikle "at" edatı kullanılır.',
    formTable: {
      head: ['Soru', 'Kalıp', 'Örnek'],
      rows: [
        ['Saat kaç?', 'What time is it?', 'What time is it?'],
        ['Ne zaman yapılır?', 'What time + do / does + özne + yalın fiil?', 'What time do you start school?'],
        ['Ne zaman başlar?', 'What time + is / are + özne?', 'What time is the art lesson?'],
        ['Cevap', 'At + saat', 'At eight o\'clock.']
      ]
    },
    usageTr: [
      { use: 'Dersin saatini sormak', example: 'What time does the art lesson start?' },
      { use: 'Günlük işin saatini sormak', example: 'What time do you have lunch?' },
      { use: 'Cevap vermek', example: 'We finish school at three.' }
    ],
    examples: [
      { en: 'What time do you start school?', tr: 'Okula saat kaçta başlıyorsun?' },
      { en: 'At eight o\'clock.', tr: 'Sekizde.' },
      { en: 'What time does the break finish?', tr: 'Teneffüs saat kaçta biter?' },
      { en: 'It finishes at half past ten.', tr: 'On buçukta biter.' },
      { en: 'What time do you have lunch?', tr: 'Öğle yemeğini saat kaçta yersin?' },
      { en: 'What time is the science lesson?', tr: 'Fen dersi saat kaçta?' }
    ],
    pitfallTr: '"What time you start school?" denmez. "What time" dan sonra "do / does" ya da "is / are" gelir: "What time do you start school?"'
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
    explanationTr: 'Her gün yapılan alışkanlıkları anlatır. Sıklık zarflarıyla birlikte çok kullanılır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'özne + fiil', 'I read a book every day.'],
        ['Olumlu (he / she / it)', 'özne + fiil-s', 'She reads a book every day.'],
        ['Olumsuz', 'don\'t / doesn\'t + yalın fiil', 'He doesn\'t wear glasses.'],
        ['Soru', 'Do / Does + özne + yalın fiil?', 'Do you go shopping on Sunday?']
      ]
    },
    usageTr: [
      { use: 'Günlük alışkanlığı anlatmak', example: 'I wear my cap every day.' },
      { use: 'Başkasının alışkanlığını anlatmak', example: 'She goes out with her friends.' },
      { use: 'Alışkanlığı sormak', example: 'Do you read magazines?' }
    ],
    examples: [
      { en: 'I read a book every evening.', tr: 'Her akşam kitap okurum.' },
      { en: 'She wears glasses.', tr: 'O gözlük takar.' },
      { en: 'He doesn\'t wear a hat.', tr: 'O şapka takmaz.' },
      { en: 'Do you go shopping on Saturday?', tr: 'Cumartesi alışverişe gider misin?' },
      { en: 'Yes, I do. I like new clothes.', tr: 'Evet, giderim. Yeni kıyafetleri severim.' },
      { en: 'My sister draws every day.', tr: 'Kız kardeşim her gün resim çizer.' }
    ],
    pitfallTr: '"He don\'t wear a hat" denmez. He / she / it ile olumsuzda "doesn\'t" kullanılır ve fiil yalın kalır: "He doesn\'t wear a hat."'
  },
  {
    id: 514,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Question Tags (Simple Present)',
    titleTr: 'Soru Ekleri (Question Tags)',
    explanationTr: 'Cümlenin sonuna eklenen kısa sorudur, "değil mi?" anlamı verir. Olumlu cümlenin eki olumsuz, olumsuz cümlenin eki olumludur.',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Olumlu (geniş zaman)', 'don\'t / doesn\'t + zamir', 'You like books, don\'t you?'],
        ['Olumsuz (geniş zaman)', 'do / does + zamir', 'She doesn\'t wear boots, does she?'],
        ['Olumlu (to be)', 'isn\'t / aren\'t + zamir', 'Your hair is curly, isn\'t it?'],
        ['Olumsuz (to be)', 'is / are + zamir', 'They aren\'t tall, are they?']
      ]
    },
    usageTr: [
      { use: 'Bildiğini onaylatmak', example: 'You read magazines, don\'t you?' },
      { use: 'Emin olmadığını sormak', example: 'She doesn\'t wear glasses, does she?' },
      { use: 'Görünüş hakkında konuşmak', example: 'Your scarf is new, isn\'t it?' }
    ],
    examples: [
      { en: 'You like adventure books, don\'t you?', tr: 'Macera kitaplarını seversin, değil mi?' },
      { en: 'She doesn\'t wear glasses, does she?', tr: 'O gözlük takmıyor, değil mi?' },
      { en: 'Your hair is curly, isn\'t it?', tr: 'Saçın kıvırcık, değil mi?' },
      { en: 'They aren\'t short, are they?', tr: 'Onlar kısa değil, değil mi?' },
      { en: 'We go out on Sunday, don\'t we?', tr: 'Pazar günü dışarı çıkarız, değil mi?' },
      { en: 'Your new coat is thick, isn\'t it?', tr: 'Yeni montun kalın, değil mi?' }
    ],
    pitfallTr: 'Olumlu cümleye olumlu ek gelmez: "You like books, do you?" yerine "You like books, don\'t you?" denir. Ekteki özne her zaman zamirdir: "Ayşe is tall, isn\'t she?"'
  },
  {
    id: 515,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Adverbs of Frequency (How often)',
    titleTr: 'Sıklık Zarfları (always, sometimes, never...)',
    explanationTr: 'Bir işin ne sıklıkta yapıldığını söyler. Yeri sabittir: asıl fiilden önce, ama "am / is / are" dan sonra gelir.',
    formTable: {
      head: ['Zarf', 'Anlamı', 'Örnek'],
      rows: [
        ['always', 'her zaman', 'I always wear my watch.'],
        ['usually', 'genellikle', 'She usually reads in the evening.'],
        ['sometimes', 'bazen', 'We sometimes go shopping.'],
        ['rarely', 'nadiren', 'He rarely wears a cap.'],
        ['never', 'hiç', 'I never forget my glasses.'],
        ['Yeri', 'özne + zarf + fiil · am / is / are + zarf', 'She is always happy.']
      ]
    },
    usageTr: [
      { use: 'Alışkanlığın sıklığını söylemek', example: 'I always read in the evening.' },
      { use: '"to be" ile kullanmak', example: 'He is never late.' },
      { use: 'Sıklığı sormak', example: 'How often do you go shopping?' }
    ],
    examples: [
      { en: 'I always wear my watch.', tr: 'Saatimi her zaman takarım.' },
      { en: 'She usually reads a magazine.', tr: 'Genellikle dergi okur.' },
      { en: 'We sometimes go out with our friends.', tr: 'Bazen arkadaşlarımızla dışarı çıkarız.' },
      { en: 'He rarely wears a cap.', tr: 'Nadiren şapka takar.' },
      { en: 'I never forget my glasses.', tr: 'Gözlüğümü hiç unutmam.' },
      { en: 'My brother is always tidy.', tr: 'Kardeşim her zaman düzenlidir.' }
    ],
    pitfallTr: '"I wear always my watch" denmez. Sıklık zarfı asıl fiilden önce gelir: "I always wear my watch." Ama "am / is / are" varsa ondan sonra gelir: "He is always late."'
  },
  {
    id: 516,
    module: 'maarif',
    grade: 5,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Rutinler & Sağlık',
    titleEn: 'Possessive Adjectives',
    titleTr: 'İyelik Sıfatları (my, your, his, her...)',
    explanationTr: 'Bir şeyin kime ait olduğunu söyler. Her zaman bir ismin önünde bulunur.',
    formTable: {
      head: ['Zamir', 'İyelik sıfatı', 'Örnek'],
      rows: [
        ['I', 'my', 'my glasses'],
        ['you', 'your', 'your coat'],
        ['he', 'his', 'his shoes'],
        ['she', 'her', 'her necklace'],
        ['it', 'its', 'its name'],
        ['we / they', 'our / their', 'our bags · their hats']
      ]
    },
    usageTr: [
      { use: 'Kıyafetin sahibini söylemek', example: 'This is her scarf.' },
      { use: 'Kendinden söz etmek', example: 'My shoes are new.' },
      { use: 'Başkalarından söz etmek', example: 'Their jackets are thick.' }
    ],
    examples: [
      { en: 'My shoes are new.', tr: 'Ayakkabılarım yeni.' },
      { en: 'Her necklace is silver.', tr: 'Onun kolyesi gümüş.' },
      { en: 'His jacket is very thick.', tr: 'Onun ceketi çok kalın.' },
      { en: 'Please hang your coat here.', tr: 'Lütfen montunu buraya as.' },
      { en: 'Our teacher likes their costumes.', tr: 'Öğretmenimiz onların kostümlerini beğeniyor.' },
      { en: 'This is our classroom and that is their classroom.', tr: 'Burası bizim sınıfımız, şurası onların sınıfı.' }
    ],
    pitfallTr: '"her" ve "his" sahip olunan şeye göre değil, sahibin cinsiyetine göre seçilir: Ayşe için "her bag", Ali için "his bag". Ayrıca iyelik sıfatından sonra mutlaka bir isim gelir: "This is my." değil, "This is my bag."'
  },

  // ---------- ÜNİTE 4: Aile Yaşamı, Rutinler & Hobiler ----------
  {
    id: 517,
    module: 'maarif',
    grade: 5,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Rutinler & Hobiler',
    titleEn: 'Present Progressive Tense',
    titleTr: 'Şimdiki Zaman (Present Progressive): am/is/are + -ing',
    explanationTr: 'Tam şu anda yapılmakta olan işi anlatır. "am / is / are" ile fiilin "-ing" hâli birlikte kullanılır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'am / is / are + fiil-ing', 'She is cooking now.'],
        ['Olumsuz', 'am not / isn\'t / aren\'t + fiil-ing', 'They aren\'t resting.'],
        ['Soru', 'Am / Is / Are + özne + fiil-ing?', 'Is he playing the guitar?'],
        ['Kısa cevap', 'Yes, he is. / No, he isn\'t.', 'Yes, he is.'],
        ['Yazım', 'sondaki -e düşer · sessiz harf iki kez', 'take → taking · swim → swimming']
      ]
    },
    usageTr: [
      { use: 'Şu an olanı anlatmak', example: 'My father is tidying the room now.' },
      { use: 'Fotoğraftaki işi anlatmak', example: 'They are having a picnic.' },
      { use: 'Ne yaptığını sormak', example: 'What are you doing?' }
    ],
    examples: [
      { en: 'My mother is cooking now.', tr: 'Annem şu anda yemek yapıyor.' },
      { en: 'We are having a picnic in the forest.', tr: 'Ormanda piknik yapıyoruz.' },
      { en: 'My brother isn\'t playing the guitar.', tr: 'Kardeşim gitar çalmıyor.' },
      { en: 'Is your father taking a photograph?', tr: 'Baban fotoğraf mı çekiyor?' },
      { en: 'Yes, he is. He loves his camera.', tr: 'Evet, çekiyor. Fotoğraf makinesini çok sever.' },
      { en: 'Look! They are dancing at the festival.', tr: 'Bak! Festivalde dans ediyorlar.' }
    ],
    pitfallTr: '"She is cook now" denmez. "am / is / are" dan sonra fiil "-ing" alır: "She is cooking now." Fiilin sonundaki sessiz "e" düşer: "take" → "taking".'
  },
  {
    id: 518,
    module: 'maarif',
    grade: 5,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Rutinler & Hobiler',
    titleEn: 'Present Progressive vs Present Simple',
    titleTr: 'Şimdiki Zaman mı, Geniş Zaman mı?',
    explanationTr: 'Şimdiki zaman tam şu anda olanı, geniş zaman ise her zaman tekrarlananı anlatır.',
    formTable: {
      head: ['Karşılaştırma', 'Şimdiki zaman', 'Geniş zaman'],
      rows: [
        ['Ne anlatır', 'Şu anda olan iş', 'Her zaman tekrarlanan iş'],
        ['Kalıp', 'am / is / are + fiil-ing', 'özne + fiil (+ -s)'],
        ['Örnek', 'She is cycling now.', 'She cycles every Sunday.'],
        ['Zaman sözcükleri', 'now · at the moment · Look!', 'every day · usually · always']
      ]
    },
    usageTr: [
      { use: 'Şu anki işi anlatmak', example: 'My sister is reading now.' },
      { use: 'Alışkanlığı anlatmak', example: 'My sister reads every evening.' },
      { use: 'İkisini ayırmak', example: 'He usually cooks, but today he is resting.' }
    ],
    examples: [
      { en: 'My father is cooking now.', tr: 'Babam şu anda yemek yapıyor.' },
      { en: 'My father cooks every Sunday.', tr: 'Babam her pazar yemek yapar.' },
      { en: 'Look! They are swimming.', tr: 'Bak! Yüzüyorlar.' },
      { en: 'They swim every weekend.', tr: 'Her hafta sonu yüzerler.' },
      { en: 'I am not playing a board game at the moment.', tr: 'Şu anda kutu oyunu oynamıyorum.' },
      { en: 'I usually play board games with my family.', tr: 'Genellikle ailemle kutu oyunu oynarım.' }
    ],
    pitfallTr: '"I am going to school every day" denmez. Her gün tekrarlanan iş için geniş zaman kullanılır: "I go to school every day." Cümlede "now" ya da "Look!" varsa şimdiki zaman gelir.'
  },
  {
    id: 519,
    module: 'maarif',
    grade: 5,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Rutinler & Hobiler',
    titleEn: 'Question tags (Present Progressive)',
    titleTr: 'Soru Ekleri: Şimdiki Zamanda Onay Sorma',
    explanationTr: 'Şimdiki zaman cümlesinin sonuna eklenen kısa sorudur. Ek, cümledeki "am / is / are" ile kurulur.',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Olumlu', 'isn\'t / aren\'t + zamir', 'You are cooking, aren\'t you?'],
        ['Olumsuz', 'is / are + zamir', 'He isn\'t resting, is he?'],
        ['"I" öznesi', 'aren\'t I', 'I am helping, aren\'t I?']
      ]
    },
    usageTr: [
      { use: 'Onay istemek', example: 'She is tidying her room, isn\'t she?' },
      { use: 'Emin olmadığını sormak', example: 'They aren\'t camping, are they?' },
      { use: 'Ortak işi doğrulatmak', example: 'We are joining the party, aren\'t we?' }
    ],
    examples: [
      { en: 'You are cooking, aren\'t you?', tr: 'Yemek yapıyorsun, değil mi?' },
      { en: 'She is tidying her room, isn\'t she?', tr: 'Odasını topluyor, değil mi?' },
      { en: 'He isn\'t resting, is he?', tr: 'Dinlenmiyor, değil mi?' },
      { en: 'They are having a picnic, aren\'t they?', tr: 'Piknik yapıyorlar, değil mi?' },
      { en: 'We aren\'t camping tonight, are we?', tr: 'Bu gece kamp yapmıyoruz, değil mi?' },
      { en: 'Your sister is taking photos, isn\'t she?', tr: 'Ablan fotoğraf çekiyor, değil mi?' }
    ],
    pitfallTr: 'Soru ekinde cümlenin kendi yardımcı fiili kullanılır. Şimdiki zamanda "don\'t you?" değil "aren\'t you?" denir: "You are cooking, aren\'t you?"'
  },

  // ---------- ÜNİTE 5: Mahalle ve Şehirde Yaşam, Mekanlar ----------
  {
    id: 520,
    module: 'maarif',
    grade: 5,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Mekanlar',
    titleEn: 'Comparatives of Adjectives (regular/irregular)',
    titleTr: 'Sıfatların Karşılaştırma Hâli (Comparatives)',
    explanationTr: 'İki şeyi karşılaştırır. Kısa sıfatlar "-er" alır, uzun sıfatların önüne "more" gelir; ikisinde de "than" kullanılır.',
    formTable: {
      head: ['Sıfat', 'Karşılaştırma biçimi', 'Örnek'],
      rows: [
        ['Kısa sıfat', 'sıfat + -er + than', 'old → older than'],
        ['Sonu sessiz harf + y', 'y → i + -er', 'easy → easier'],
        ['Tek heceli, tek sessizle biten', 'sessiz harf iki kez yazılır', 'big → bigger'],
        ['Uzun sıfat', 'more + sıfat + than', 'modern → more modern than'],
        ['Kuralsız', 'good → better · bad → worse', 'This park is better than that one.']
      ]
    },
    usageTr: [
      { use: 'İki yeri karşılaştırmak', example: 'The square is bigger than the garden.' },
      { use: 'Uzun sıfatla karşılaştırmak', example: 'This gallery is more modern than the museum.' },
      { use: 'Kuralsız sıfat kullanmak', example: 'The new sports centre is better than the old one.' }
    ],
    examples: [
      { en: 'The square is bigger than our garden.', tr: 'Meydan bahçemizden daha büyük.' },
      { en: 'The castle is older than the mosque.', tr: 'Kale camiden daha eski.' },
      { en: 'This street is quieter than the square.', tr: 'Bu sokak meydandan daha sessiz.' },
      { en: 'The art gallery is more modern than the museum.', tr: 'Sanat galerisi müzeden daha modern.' },
      { en: 'My flat is smaller than your flat.', tr: 'Benim dairem seninkinden daha küçük.' },
      { en: 'The new park is better than the old one.', tr: 'Yeni park eskisinden daha iyi.' }
    ],
    pitfallTr: '"more bigger" denmez. Bir sıfat ya "-er" takısı alır ya da önüne "more" gelir, ikisi birden olmaz: "bigger" ya da "more modern".'
  },
  {
    id: 521,
    module: 'maarif',
    grade: 5,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Mekanlar',
    titleEn: "Possessive 's",
    titleTr: "İyelik Takısı: 's",
    explanationTr: 'Bir şeyin kime ait olduğunu gösterir. Canlı varlıklarda "’s", cansız şeylerde çoğunlukla "of" kullanılır.',
    formTable: {
      head: ['Durum', 'Kalıp', 'Örnek'],
      rows: [
        ['Kişi ya da canlı', 'isim + \'s', 'my sister\'s room'],
        ['Sonu -s ile biten çoğul', 'isim + \'', 'my parents\' flat'],
        ['Yer ve kurum adları', 'isim + \'s', "the town's museum"],
        ['Eşya ve yapı parçaları', 'the + isim + of + the + isim', 'the door of the kitchen'],
        ['İki kişi birlikte', 'son isme \'s', 'Ali and Ayşe\'s garden']
      ]
    },
    usageTr: [
      { use: 'Odanın sahibini söylemek', example: 'This is my sister\'s bedroom.' },
      { use: 'Cansız şeyin parçasını söylemek', example: 'The roof of the house is new.' },
      { use: 'Çoğul sahipte', example: 'My parents\' flat is on the top floor.' }
    ],
    examples: [
      { en: 'This is my sister\'s bedroom.', tr: 'Burası kız kardeşimin yatak odası.' },
      { en: 'My brother\'s bike is new.', tr: 'Kardeşimin bisikleti yeni.' },
      { en: 'The roof of the house is very old.', tr: 'Evin çatısı çok eski.' },
      { en: 'My parents\' flat has a balcony.', tr: 'Ailemin dairesinin balkonu var.' },
      { en: 'The guide\'s joke was very good.', tr: 'Rehberin şakası çok iyiydi.' },
      { en: 'The door of the lift is metal.', tr: 'Asansörün kapısı metal.' }
    ],
    pitfallTr: '"the room of my sister" yerine "my sister\'s room" denir: canlı varlıklarda "\'s" kullanılır. Şehir, okul, kurum gibi yer adları da "\'s" alır: "the town\'s museum". Eşyalarda ve yapı parçalarında ise "of" daha doğaldır: "the roof of the house".'
  },
  {
    id: 522,
    module: 'maarif',
    grade: 5,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Mekanlar',
    titleEn: 'Present Simple Tense',
    titleTr: 'Geniş Zaman: Mahalle ve Şehir Hayatı',
    explanationTr: 'Mahallede ve şehirde her zaman olan şeyleri, insanların düzenli yaptıklarını anlatır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'özne + fiil', 'We live in a quiet town.'],
        ['Olumlu (he / she / it)', 'özne + fiil-s', 'The shop opens at nine.'],
        ['Olumsuz', 'don\'t / doesn\'t + yalın fiil', 'The museum doesn\'t open on Monday.'],
        ['Soru', 'Do / Does + özne + yalın fiil?', 'Does the gym open early?']
      ]
    },
    usageTr: [
      { use: 'Nerede oturduğunu söylemek', example: 'I live near the square.' },
      { use: 'Bir yerin saatini söylemek', example: 'The art gallery opens at ten.' },
      { use: 'Mahalleyi sormak', example: 'Do you live in a modern flat?' }
    ],
    examples: [
      { en: 'We live in a quiet town.', tr: 'Sessiz bir kasabada yaşıyoruz.' },
      { en: 'The shop opens at nine.', tr: 'Dükkân dokuzda açılır.' },
      { en: 'The museum doesn\'t open on Monday.', tr: 'Müze pazartesi günü açılmaz.' },
      { en: 'Do you live near the sports centre?', tr: 'Spor merkezinin yakınında mı oturuyorsun?' },
      { en: 'My father works in the art gallery.', tr: 'Babam sanat galerisinde çalışır.' },
      { en: 'People visit the castle every year.', tr: 'İnsanlar her yıl kaleyi ziyaret eder.' }
    ],
    pitfallTr: '"The shop open at nine" denmez. Tekil özne ile fiile "-s" eklenir: "The shop opens at nine."'
  },
  {
    id: 523,
    module: 'maarif',
    grade: 5,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Mekanlar',
    titleEn: 'There is / There are',
    titleTr: 'There is / There are: Evde ve Mahallede',
    explanationTr: 'Evde ve mahallede nelerin bulunduğunu anlatır. Tekil isim için "there is", çoğul isim için "there are".',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Tek şey', 'There is + tekil isim', 'There is a sofa in the living room.'],
        ['Birden çok şey', 'There are + çoğul isim', 'There are two bedrooms.'],
        ['Olumsuz', 'There isn\'t / There aren\'t', 'There isn\'t a lift in our flat.'],
        ['Soru', 'Is there …? / Are there …?', 'Is there a balcony?']
      ]
    },
    usageTr: [
      { use: 'Evi anlatmak', example: 'There are three rooms in our flat.' },
      { use: 'Mahalleyi anlatmak', example: 'There is a park near our house.' },
      { use: 'Var mı diye sormak', example: 'Are there any shops on your street?' }
    ],
    examples: [
      { en: 'There is a sofa in the living room.', tr: 'Oturma odasında bir kanepe var.' },
      { en: 'There are two bedrooms in our flat.', tr: 'Dairemizde iki yatak odası var.' },
      { en: 'There isn\'t a lift in our flat.', tr: 'Dairemizde asansör yok.' },
      { en: 'Is there a balcony in your flat?', tr: 'Dairenizde balkon var mı?' },
      { en: 'There are many shops near the square.', tr: 'Meydanın yakınında birçok dükkân var.' },
      { en: 'There is a wooden bookcase in my bedroom.', tr: 'Yatak odamda ahşap bir kitaplık var.' }
    ],
    pitfallTr: '"There are a sofa" denmez. Tekil isimle "there is", çoğul isimle "there are" kullanılır: "There is a sofa.", "There are two sofas."'
  },

  // ---------- ÜNİTE 6: Dünyada Yaşam & Kültür, Restoran ----------
  {
    id: 524,
    module: 'maarif',
    grade: 5,
    unitNum: 6,
    unitTitleTr: 'Dünyada Yaşam & Kültür, Restoran',
    titleEn: 'Modal "Can" (permission)',
    titleTr: '"Can" ile İzin İsteme ve Verme',
    explanationTr: 'Bir şey için izin istemek ve izin vermek için kullanılır. "Can" den sonra fiil yalın gelir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['İzin istemek', 'Can I + yalın fiil?', 'Can I order the soup?'],
        ['Kibar rica', 'Can you + yalın fiil, please?', 'Can you bring a plate, please?'],
        ['İzin vermek', 'Yes, of course. / Sure.', 'Yes, of course.'],
        ['İzin vermemek', 'No, I\'m sorry. …', 'No, I\'m sorry. The table is reserved.']
      ]
    },
    usageTr: [
      { use: 'Sipariş için izin istemek', example: 'Can I order a dessert?' },
      { use: 'Kibarca rica etmek', example: 'Can you bring a bowl, please?' },
      { use: 'İzin vermek', example: 'Yes, of course.' }
    ],
    examples: [
      { en: 'Can I order the soup, please?', tr: 'Çorba sipariş edebilir miyim, lütfen?' },
      { en: 'Yes, of course.', tr: 'Evet, tabii ki.' },
      { en: 'Can I book a table for four?', tr: 'Dört kişilik masa ayırtabilir miyim?' },
      { en: 'Can you bring a plate and a fork, please?', tr: 'Bir tabak ve çatal getirebilir misiniz, lütfen?' },
      { en: 'Can I pay in cash?', tr: 'Nakit ödeyebilir miyim?' },
      { en: 'No, I\'m sorry. The table is reserved.', tr: 'Hayır, üzgünüm. Masa ayrılmış.' }
    ],
    pitfallTr: '"Can I to order?" denmez. "Can" den sonra fiil yalın gelir: "Can I order?" Olumsuzu da "can not" değil "can\'t" biçiminde yazılır.'
  },
  {
    id: 525,
    module: 'maarif',
    grade: 5,
    unitNum: 6,
    unitTitleTr: 'Dünyada Yaşam & Kültür, Restoran',
    titleEn: 'Modal "Have got / Has got"',
    titleTr: '"Have got / Has got": Sahip Olma',
    explanationTr: 'Sahip olmayı anlatır. "I / you / we / they have got", "he / she / it has got" biçiminde kullanılır.',
    formTable: {
      head: ['Özne', 'Kalıp', 'Örnek'],
      rows: [
        ['I / you / we / they', 'have got', 'We have got fresh bread.'],
        ['he / she / it', 'has got', 'She has got a recipe.'],
        ['Olumsuz', 'haven\'t got / hasn\'t got', 'I haven\'t got any sugar.'],
        ['Soru', 'Have / Has + özne + got …?', 'Have you got any butter?'],
        ['Kısa cevap', 'Yes, I have. / No, she hasn\'t.', 'Yes, I have.']
      ]
    },
    usageTr: [
      { use: 'Mutfakta ne olduğunu söylemek', example: 'We have got some pasta.' },
      { use: 'Olmayanı söylemek', example: 'I haven\'t got any salt.' },
      { use: 'Sormak', example: 'Has he got a bowl?' }
    ],
    examples: [
      { en: 'We have got fresh bread.', tr: 'Taze ekmeğimiz var.' },
      { en: 'She has got a recipe for the soup.', tr: 'Çorba için bir tarifi var.' },
      { en: 'I haven\'t got any sugar.', tr: 'Hiç şekerim yok.' },
      { en: 'Have you got any butter?', tr: 'Hiç tereyağın var mı?' },
      { en: 'Yes, I have. It is in the fridge.', tr: 'Evet, var. Buzdolabında.' },
      { en: 'He hasn\'t got a knife.', tr: 'Onun bıçağı yok.' }
    ],
    pitfallTr: '"She have got" denmez. He / she / it ile "has got" kullanılır: "She has got a recipe." Soruda da "got" özneden sonra gelir: "Have you got …?"'
  },
  {
    id: 526,
    module: 'maarif',
    grade: 5,
    unitNum: 6,
    unitTitleTr: 'Dünyada Yaşam & Kültür, Restoran',
    titleEn: 'Countable and Uncountable Nouns',
    titleTr: 'Sayılabilen ve Sayılamayan İsimler: Some, Any, A Lot Of',
    explanationTr: 'Sayılabilen isimler teker teker sayılabilir ve çoğul olur; sayılamayanlar sayılmaz ve çoğul olmaz. "Some" (biraz, birkaç), "any" (hiç) ve "a lot of" (çok, bir sürü) ikisiyle de kullanılır.',
    formTable: {
      head: ['Özellik', 'Sayılabilen', 'Sayılamayan'],
      rows: [
        ['Örnek', 'a biscuit · two biscuits', 'sugar · bread · oil'],
        ['Çoğulu', 'var: biscuits', 'yok'],
        ['a / an', 'a biscuit', 'kullanılmaz'],
        ['Miktar', 'some / any biscuits', 'some / any sugar'],
        ['Çok', 'There are a lot of biscuits.', 'There is a lot of sugar.'],
        ['Soru', 'How many biscuits?', 'How much sugar?']
      ]
    },
    usageTr: [
      { use: 'Sayılabileni saymak', example: 'There are two lemons.' },
      { use: 'Sayılamayanı ölçmek', example: 'We need some flour.' },
      { use: 'Miktar sormak', example: 'How much salt do we need?' },
      { use: 'Çok olduğunu söylemek', example: 'We have got a lot of eggs.' }
    ],
    examples: [
      { en: 'There are two lemons on the plate.', tr: 'Tabakta iki limon var.' },
      { en: 'We need some sugar for the tart.', tr: 'Tart için biraz şeker lazım.' },
      { en: 'There are a lot of olives in the salad.', tr: 'Salatada bir sürü zeytin var.' },
      { en: 'How much flour do we need?', tr: 'Ne kadar un lazım?' },
      { en: 'I haven\'t got any salt.', tr: 'Hiç tuzum yok.' },
      { en: 'There is a lot of cheese on the pizza.', tr: 'Pizzada çok peynir var.' }
    ],
    pitfallTr: '"two breads" ya da "a sugar" denmez. Sayılamayan isimler çoğul olmaz ve "a / an" almaz; miktarları "some, any, a lot of" ile söylenir. Fiili isim belirler: "There is a lot of sugar" ama "There are a lot of eggs". "a lot sugar" da denmez, "of" unutulmaz.'
  },

  // ---------- ÜNİTE 7: Doğada Yaşam & Vahşi Hayvanlar ----------
  {
    id: 527,
    module: 'maarif',
    grade: 5,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Vahşi Hayvanlar',
    titleEn: 'Modal "Can" (ability)',
    titleTr: '"Can" ile Yetenek Anlatma',
    explanationTr: 'Bir canlının bir şeyi yapabildiğini ya da yapamadığını anlatır. "Can" den sonra fiil yalın gelir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'can + yalın fiil', 'Eagles can fly.'],
        ['Olumsuz', 'can\'t + yalın fiil', 'Penguins can\'t fly.'],
        ['Soru', 'Can + özne + yalın fiil?', 'Can a monkey climb?'],
        ['Kısa cevap', 'Yes, it can. / No, it can\'t.', 'Yes, it can.']
      ]
    },
    usageTr: [
      { use: 'Hayvanın yeteneğini anlatmak', example: 'Tigers can swim.' },
      { use: 'Yapamadığını anlatmak', example: 'Snakes can\'t walk.' },
      { use: 'Sormak', example: 'Can penguins swim?' }
    ],
    examples: [
      { en: 'Eagles can fly very high.', tr: 'Kartallar çok yüksekte uçabilir.' },
      { en: 'Penguins can\'t fly, but they can swim.', tr: 'Penguenler uçamaz ama yüzebilir.' },
      { en: 'Monkeys can climb very fast.', tr: 'Maymunlar çok hızlı tırmanabilir.' },
      { en: 'Can a crocodile run fast?', tr: 'Timsah hızlı koşabilir mi?' },
      { en: 'Yes, it can. It is very quick.', tr: 'Evet, koşabilir. Çok çeviktir.' },
      { en: 'A whale can swim in the ocean.', tr: 'Balina okyanusta yüzebilir.' }
    ],
    pitfallTr: '"He can swims" ya da "can to swim" denmez. "Can" den sonra fiil her zaman yalındır: "He can swim."'
  },
  {
    id: 528,
    module: 'maarif',
    grade: 5,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Vahşi Hayvanlar',
    titleEn: 'Modal "Must" (external obligation)',
    titleTr: '"Must": Kuraldan Gelen Zorunluluk',
    explanationTr: 'Bir kuraldan gelen zorunluluğu anlatır. "Must" tan sonra fiil yalın gelir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Zorunluluk', 'must + yalın fiil', 'We must take care of animals.'],
        ['Yasak', 'mustn\'t + yalın fiil', 'You mustn\'t touch the snakes.'],
        ['Herkes için kural', 'Özne + must …', 'Everyone must be quiet here.']
      ]
    },
    usageTr: [
      { use: 'Milli park kuralını söylemek', example: 'You must stay on the path.' },
      { use: 'Yasağı söylemek', example: 'You mustn\'t run near the lions.' },
      { use: 'Gerekeni söylemek', example: 'We must take care of the forest.' }
    ],
    examples: [
      { en: 'We must take care of wild animals.', tr: 'Vahşi hayvanlara iyi bakmalıyız.' },
      { en: 'You mustn\'t touch the snakes.', tr: 'Yılanlara dokunmamalısın.' },
      { en: 'Everyone must be quiet in the national park.', tr: 'Milli parkta herkes sessiz olmalı.' },
      { en: 'We must stay on the path in the jungle.', tr: 'Ormanda patikadan ayrılmamalıyız.' },
      { en: 'You mustn\'t run near the lions.', tr: 'Aslanların yanında koşmamalısın.' },
      { en: 'Every animal must find water to survive.', tr: 'Her hayvan hayatta kalmak için su bulmalı.' }
    ],
    pitfallTr: '"We must to stay" denmez. "Must" tan sonra fiil yalın gelir ve "must" özneye göre değişmez: "He must stay." ("musts" diye bir biçim yoktur.)'
  },
  {
    id: 529,
    module: 'maarif',
    grade: 5,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Vahşi Hayvanlar',
    titleEn: 'Wh- questions (where)',
    titleTr: 'Wh- Soruları: Where',
    explanationTr: '"Where" bir şeyin ya da bir canlının nerede olduğunu sorar.',
    formTable: {
      head: ['Soru', 'Kalıp', 'Örnek'],
      rows: [
        ['Nerede?', 'Where + is / are + özne?', 'Where is the tiger?'],
        ['Nerede yaşar?', 'Where + do / does + özne + yalın fiil?', 'Where do penguins live?'],
        ['Cevap', 'in / on / near + yer', 'In the jungle.']
      ]
    },
    usageTr: [
      { use: 'Hayvanın yerini sormak', example: 'Where is the elephant?' },
      { use: 'Yaşadığı yeri sormak', example: 'Where do lions live?' },
      { use: 'Cevap vermek', example: 'They live in the savanna.' }
    ],
    examples: [
      { en: 'Where is the tiger?', tr: 'Kaplan nerede?' },
      { en: 'It is in the forest.', tr: 'Ormanda.' },
      { en: 'Where do penguins live?', tr: 'Penguenler nerede yaşar?' },
      { en: 'They live near the ocean.', tr: 'Okyanusun yakınında yaşarlar.' },
      { en: 'Where does the eagle fly?', tr: 'Kartal nerede uçar?' },
      { en: 'Where are the monkeys?', tr: 'Maymunlar nerede?' }
    ],
    pitfallTr: '"Where penguins live?" denmez. "Where" dan sonra "is / are" ya da "do / does" gelir: "Where do penguins live?"'
  },
  {
    id: 530,
    module: 'maarif',
    grade: 5,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Vahşi Hayvanlar',
    titleEn: 'Comparative and Superlative Adjectives',
    titleTr: 'Üstünlük ve En Üstünlük Sıfatları (Comparative & Superlative)',
    explanationTr: 'İki şeyi karşılaştırırken "-er / more", üç ya da daha fazlası içinde en üstünü söylerken "the -est / the most" kullanılır.',
    formTable: {
      head: ['Sıfat', 'Karşılaştırma', 'En üstünlük'],
      rows: [
        ['fast', 'faster than', 'the fastest'],
        ['big', 'bigger than', 'the biggest'],
        ['scary', 'scarier than', 'the scariest'],
        ['dangerous', 'more dangerous than', 'the most dangerous'],
        ['good / bad', 'better / worse than', 'the best / the worst']
      ]
    },
    usageTr: [
      { use: 'İki hayvanı karşılaştırmak', example: 'A tiger is faster than a bear.' },
      { use: 'En üstünü söylemek', example: 'The whale is the biggest animal.' },
      { use: 'Uzun sıfatla söylemek', example: 'The shark is the most dangerous fish here.' }
    ],
    examples: [
      { en: 'A giraffe is taller than a zebra.', tr: 'Zürafa zebradan daha uzundur.' },
      { en: 'The elephant is the biggest animal in the forest.', tr: 'Fil ormandaki en büyük hayvandır.' },
      { en: 'A snake is scarier than a parrot.', tr: 'Yılan papağandan daha korkutucudur.' },
      { en: 'The leopard is faster than the bear.', tr: 'Leopar ayıdan daha hızlıdır.' },
      { en: 'The shark is the most dangerous animal in the ocean.', tr: 'Köpek balığı okyanustaki en tehlikeli hayvandır.' },
      { en: 'The eagle has the best eyes.', tr: 'En iyi gözler kartaldadır.' }
    ],
    pitfallTr: 'En üstünlükte "the" unutulmaz: "biggest animal" değil "the biggest animal". Ayrıca "the most biggest" denmez — bir sıfat ya "-est" alır ya "most".'
  },

  // ---------- ÜNİTE 8: Evrende Yaşam, Gezegenler & Tatil ----------
  {
    id: 531,
    module: 'maarif',
    grade: 5,
    unitNum: 8,
    unitTitleTr: 'Evrende Yaşam, Gezegenler & Tatil',
    titleEn: 'Be Going to (future plans)',
    titleTr: '"Be Going to": Planlanan Gelecek',
    explanationTr: 'Önceden planlanmış, karar verilmiş gelecek işleri anlatır: "am / is / are + going to + yalın fiil".',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'am / is / are + going to + yalın fiil', 'I am going to visit the island.'],
        ['Olumsuz', 'am not / isn\'t / aren\'t + going to', 'We aren\'t going to travel in winter.'],
        ['Soru', 'Am / Is / Are + özne + going to …?', 'Are you going to visit the museum?'],
        ['Kısa cevap', 'Yes, I am. / No, she isn\'t.', 'Yes, I am.'],
        ['Zaman sözcükleri', 'tomorrow · next week · in summer', 'We are going to travel next week.']
      ]
    },
    usageTr: [
      { use: 'Tatil planını anlatmak', example: 'We are going to visit the seaside.' },
      { use: 'Planı olmadığını söylemek', example: 'I am not going to stay at home.' },
      { use: 'Planı sormak', example: 'What are you going to do in the holiday?' }
    ],
    examples: [
      { en: 'I am going to visit the island in summer.', tr: 'Yazın adayı ziyaret edeceğim.' },
      { en: 'We are going to explore the canyon.', tr: 'Kanyonu keşfedeceğiz.' },
      { en: 'My family isn\'t going to travel this winter.', tr: 'Ailem bu kış seyahat etmeyecek.' },
      { en: 'Are you going to visit the zoo?', tr: 'Hayvanat bahçesini ziyaret edecek misin?' },
      { en: 'Yes, I am. I am going to take photographs.', tr: 'Evet, edeceğim. Fotoğraf çekeceğim.' },
      { en: 'What are you going to do in the half-term holiday?', tr: 'Yarıyıl tatilinde ne yapacaksın?' }
    ],
    pitfallTr: '"I am going to visiting" ya da "I going to visit" denmez. "going to" dan sonra fiil yalın gelir ve başta "am / is / are" mutlaka bulunur: "I am going to visit."'
  },
  {
    id: 601,
    module: 'maarif',
    grade: 6,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Sorumluluklar & Rutinler',
    titleEn: 'The Present Simple Tense',
    titleTr: 'Geniş Zaman: Görevler ve Rutinler',
    explanationTr: 'Bir iş her zaman tekrarlanıyorsa ya da değişmeyen bir kuralsa geniş zaman seçilir; tam o anda olup biten bir iş için değil.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'özne + fiil', 'We greet our teachers before the lesson.'],
        ['Olumlu (he / she / it)', 'özne + fiil-s', 'A leader cares for the team.'],
        ['Olumsuz', 'don\'t / doesn\'t + yalın fiil', 'The guide doesn\'t enter before the ceremony.'],
        ['Soru', 'Do / Does + özne + yalın fiil?', 'Does your school celebrate 29 October?'],
        ['Kısa cevap', 'Yes, it does. / No, it doesn\'t.', 'Yes, it does.']
      ]
    },
    usageTr: [
      { use: 'Görev ve sorumluluk anlatmak', example: 'A good leader supports the team during a difficult task.' },
      { use: 'Okul rutinini anlatmak', example: 'We pack our bags and leave the class after the last lesson.' },
      { use: 'Kural sormak', example: 'Does every student follow the instructions during the assembly?' }
    ],
    examples: [
      { en: 'A class leader cares for the team and helps the new students.', tr: 'Sınıf başkanı takımı gözetir ve yeni öğrencilere yardım eder.' },
      { en: 'We greet our teachers before the lesson starts in the morning.', tr: 'Sabah ders başlamadan önce öğretmenlerimizi selamlarız.' },
      { en: 'The guide doesn\'t enter the hall before the ceremony begins.', tr: 'Rehber, tören başlamadan salona girmez.' },
      { en: 'Does your school celebrate 29 October with a parade?', tr: 'Okulun 29 Ekim’i geçit töreniyle kutlar mı?' },
      { en: 'Yes, it does. Every class prepares a short speech for the ceremony.', tr: 'Evet, kutlar. Her sınıf kısa bir konuşma hazırlar.' },
      { en: 'At the assembly our teacher reads the instructions aloud, and we follow them carefully.', tr: 'Öğretmenimiz yönergeleri yüksek sesle okur, biz de dikkatle uygularız.' }
    ],
    pitfallTr: '"A leader care for the team" denmez. Tekil özne ile fiile "-s" eklenir: "A leader cares…". Cümlede "does" varsa fiil yalın kalır: "Does a leader care…?"'
  },
  {
    id: 602,
    module: 'maarif',
    grade: 6,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Sorumluluklar & Rutinler',
    titleEn: 'Adverbs of frequency',
    titleTr: 'Sıklık Zarfları',
    explanationTr: 'Sıklığı sayı yerine tek kelimeyle söylemek istediğinde sıklık zarfı seçilir. Yeri sabittir: asıl fiilden önce, "am / is / are" dan sonra.',
    formTable: {
      head: ['Zarf', 'Anlamı', 'Örnek'],
      rows: [
        ['always', 'her zaman', 'We always sing the national anthem on Monday.'],
        ['usually', 'genellikle', 'The leader usually speaks after the assembly.'],
        ['often', 'sık sık', 'Students often greet their teachers before the lesson.'],
        ['sometimes', 'bazen', 'Our class sometimes prepares a speech.'],
        ['rarely / never', 'nadiren / hiç', 'He never fails the term exams.'],
        ['Yeri', 'özne + zarf + fiil · am / is / are + zarf', 'She is always keen on the drama club.']
      ]
    },
    usageTr: [
      { use: 'Rutini anlatmak', example: 'We usually enter the hall quietly before the ceremony starts.' },
      { use: '"to be" ile kullanmak', example: 'Our guide is always helpful when visitors come to our school.' },
      { use: 'Sıklığı sormak', example: 'How often does your school hold a celebration for a national day?' }
    ],
    examples: [
      { en: 'Students often greet their teachers before they enter the classroom.', tr: 'Öğrenciler sınıfa girmeden önce sık sık öğretmenlerini selamlar.' },
      { en: 'We always sing the national anthem at the morning assembly.', tr: 'Sabah töreninde her zaman İstiklal Marşı’nı söyleriz.' },
      { en: 'The class leader usually speaks after the ceremony finishes.', tr: 'Sınıf başkanı genellikle tören bittikten sonra konuşur.' },
      { en: 'My friend rarely forgets his homework, but he sometimes loses his pen in class.', tr: 'Arkadaşım ödevini nadiren unutur ama bazen kalemini kaybeder.' },
      { en: 'Our teacher is always helpful during the research task.', tr: 'Öğretmenimiz araştırma görevi boyunca her zaman yardımseverdir.' },
      { en: 'I never miss the parade on 29 October.', tr: '29 Ekim’deki geçit törenini hiç kaçırmam.' }
    ],
    pitfallTr: '"We sing always the anthem" denmez. Sıklık zarfı asıl fiilden önce gelir: "We always sing…". Ama "am / is / are" varsa ondan sonra gelir: "She is always keen."'
  },
  {
    id: 603,
    module: 'maarif',
    grade: 6,
    unitNum: 1,
    unitTitleTr: 'Okul Yaşamı, Sorumluluklar & Rutinler',
    titleEn: 'Object pronouns',
    titleTr: 'Nesne Zamirleri',
    explanationTr: 'Aynı ismi tekrar etmemek için kullanılır. Kişi eylemi yapan değil eylemden etkilenen taraftaysa özne biçimi değil nesne biçimi seçilir.',
    formTable: {
      head: ['Özne', 'Nesne', 'Örnek'],
      rows: [
        ['I', 'me', 'The teacher supports me during the interview.'],
        ['you', 'you', 'We invite you to the school ceremony.'],
        ['he / she', 'him / her', 'The leader thanks her after the speech.'],
        ['it', 'it', 'I write the speech and read it aloud.'],
        ['we', 'us', 'The guide shows us the assembly hall.'],
        ['they', 'them', 'The teacher supports them in their work.']
      ]
    },
    usageTr: [
      { use: 'Fiilden sonra', example: 'The teacher supports them in their work.' },
      { use: 'Edattan sonra', example: 'We prepared a short speech for her.' },
      { use: 'İsmi tekrar etmemek', example: 'I write a speech and read it at the ceremony.' }
    ],
    examples: [
      { en: 'The teacher supports them in their work and listens to their ideas.', tr: 'Öğretmen onları işlerinde destekler ve fikirlerini dinler.' },
      { en: 'Our guide shows us the assembly hall before the ceremony.', tr: 'Rehberimiz törenden önce bize tören salonunu gösterir.' },
      { en: 'I write a short speech, and I read it at the parade.', tr: 'Kısa bir konuşma yazarım ve onu geçit töreninde okurum.' },
      { en: 'Can you help me with the flag, please?', tr: 'Bayrak konusunda bana yardım eder misin, lütfen?' },
      { en: 'We thank her after the celebration because her speech is great.', tr: 'Konuşması çok iyi olduğu için kutlamadan sonra ona teşekkür ederiz.' },
      { en: 'The teacher gives them permission when they finish the task before the break.', tr: 'Görevi bitirdiklerinde öğretmen onlara izin verir.' }
    ],
    pitfallTr: '"The teacher supports they" denmez. Fiilden ya da edattan sonra nesne biçimi gelir: "supports them", "for her", "with me".'
  },
  {
    id: 604,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'The Present Progressive Tense',
    titleTr: 'Şimdiki Zaman: am / is / are + -ing',
    explanationTr: 'İş konuşma anında sürüyorsa bu zaman seçilir. Cümlede "now", "at the moment" ya da "Look!" varsa geniş zaman değil bu kullanılır.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'am / is / are + fiil-ing', 'I am reviewing my notes now.'],
        ['Olumsuz', 'am not / isn\'t / aren\'t + fiil-ing', 'She isn\'t marking the tests at the moment.'],
        ['Soru', 'Am / Is / Are + özne + fiil-ing?', 'Are you working in pairs right now?'],
        ['Kısa cevap', 'Yes, I am. / No, she isn\'t.', 'Yes, I am.'],
        ['Yazım', 'sondaki -e düşer · sessiz harf iki kez', 'revise → revising · sit → sitting']
      ]
    },
    usageTr: [
      { use: 'Şu anki işi anlatmak', example: 'I am reviewing my notes for the test now.' },
      { use: 'Sınıftaki etkinliği anlatmak', example: 'They are working in groups and sharing their ideas.' },
      { use: 'Ne yaptığını sormak', example: 'What are you doing at the moment?' }
    ],
    examples: [
      { en: 'I am reviewing my notes in the library because we have a test tomorrow.', tr: 'Yarın sınavımız olduğu için notlarımı gözden geçiriyorum.' },
      { en: 'The teacher is marking our exercise books at the moment.', tr: 'Öğretmen şu anda alıştırma defterlerimizi değerlendiriyor.' },
      { en: 'My peers aren\'t reading aloud in class now; they are reading silently.', tr: 'Arkadaşlarım şu an sesli okumuyor; sessizce okuyorlar.' },
      { en: 'Are you working in pairs or in groups today?', tr: 'Bugün ikili mi yoksa grup hâlinde mi çalışıyorsunuz?' },
      { en: 'Yes, we are. We are practising the new method with our peers.', tr: 'Evet, öyle. Yeni yöntemi birlikte uyguluyoruz.' },
      { en: 'Look! She is counting the books one after another.', tr: 'Bak! Kitapları tek tek sayıyor.' }
    ],
    pitfallTr: '"I am review my notes" denmez. "am / is / are" dan sonra fiil "-ing" alır. Sondaki sessiz "e" düşer: "revise" → "revising".'
  },
  {
    id: 605,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'The Present Progressive vs the Simple Present',
    titleTr: 'Şimdiki Zaman mı, Geniş Zaman mı?',
    explanationTr: 'İki zamandan hangisini seçeceğini belirler: iş o anda sürüyorsa şimdiki zaman, her gün tekrarlanıyorsa geniş zaman. İkisi tek cümlede karşılaştırılabilir.',
    formTable: {
      head: ['Karşılaştırma', 'Şimdiki zaman', 'Geniş zaman'],
      rows: [
        ['Ne anlatır', 'Şu anda olan iş', 'Her gün tekrarlanan iş'],
        ['Kalıp', 'am / is / are + fiil-ing', 'özne + fiil (+ -s)'],
        ['Örnek', 'Today I am brushing my teeth after breakfast.', 'I brush my teeth every morning.'],
        ['Zaman sözcükleri', 'now · at the moment · today · Look!', 'every day · usually · normally']
      ]
    },
    usageTr: [
      { use: 'İkisini bir cümlede karşılaştırmak', example: 'I brush my teeth every morning, but today I am brushing them after breakfast.' },
      { use: 'Alışkanlığı anlatmak', example: 'She normally revises her notes before the exam.' },
      { use: 'Geçici durumu anlatmak', example: 'She is revising in the library this week.' }
    ],
    examples: [
      { en: 'I brush my teeth every morning, but today I am brushing them after breakfast.', tr: 'Her sabah dişlerimi fırçalarım ama bugün kahvaltıdan sonra fırçalıyorum.' },
      { en: 'We normally work in pairs, but we are working in groups today.', tr: 'Normalde ikili çalışırız ama bugün grup hâlinde çalışıyoruz.' },
      { en: 'My teacher marks the tests on Fridays, and she is marking them now.', tr: 'Öğretmenim sınavları cuma günleri değerlendirir, şu anda da değerlendiriyor.' },
      { en: 'He usually reads aloud, but he is reading silently at the moment.', tr: 'Genellikle sesli okur ama şu anda sessizce okuyor.' },
      { en: 'Do you revise every evening, or are you revising only before exams?', tr: 'Her akşam tekrar yapar mısın, yoksa sadece sınav öncesi mi tekrar ediyorsun?' },
      { en: 'They practise the song on Mondays, and they are practising it now.', tr: 'Şarkıyı pazartesileri çalışırlar, şu anda da çalışıyorlar.' }
    ],
    pitfallTr: 'Her gün tekrarlanan iş için şimdiki zaman kullanılmaz: "I am going to school every day" değil, "I go to school every day." Cümlede "now", "today" ya da "Look!" varsa şimdiki zaman gelir.'
  },
  {
    id: 606,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'Question tags (Present Progressive and Simple Present)',
    titleTr: 'Soru Ekleri: Şimdiki ve Geniş Zaman',
    explanationTr: 'Bildiğin bir şeyi karşındakine onaylatır. Ek, cümlenin kendi yardımcı fiiline göre seçilir: şimdiki zamanda "am / is / are", geniş zamanda "do / does".',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Geniş zaman, olumlu', 'don\'t / doesn\'t + zamir', 'They study every day, don\'t they?'],
        ['Geniş zaman, olumsuz', 'do / does + zamir', 'She doesn\'t revise at night, does she?'],
        ['Şimdiki zaman, olumlu', 'isn\'t / aren\'t + zamir', 'She is marking the tests, isn\'t she?'],
        ['Şimdiki zaman, olumsuz', 'is / are + zamir', 'They aren\'t working in pairs, are they?']
      ]
    },
    usageTr: [
      { use: 'Bildiğini onaylatmak', example: 'They study in the library every day, don\'t they?' },
      { use: 'Şimdiki işi onaylatmak', example: 'She is marking the tests at the moment, isn\'t she?' },
      { use: 'Olumsuz cümleyi sormak', example: 'He doesn\'t read aloud during the activity, does he?' }
    ],
    examples: [
      { en: 'They study in the library every day after school, don\'t they?', tr: 'Her gün okuldan sonra kütüphanede ders çalışıyorlar, değil mi?' },
      { en: 'She is marking our exercise books at the moment, isn\'t she?', tr: 'Şu anda alıştırma defterlerimizi değerlendiriyor, değil mi?' },
      { en: 'You revise your notes before every exam, don\'t you?', tr: 'Her sınavdan önce notlarını tekrar edersin, değil mi?' },
      { en: 'He doesn\'t work in groups during the activity, does he?', tr: 'Etkinlik sırasında grup hâlinde çalışmıyor, değil mi?' },
      { en: 'We aren\'t reading aloud in the library now, are we?', tr: 'Şu anda kütüphanede sesli okumuyoruz, değil mi?' },
      { en: 'Your peer remembers the new method from last week, doesn\'t he?', tr: 'Arkadaşın geçen haftaki yeni yöntemi hatırlıyor, değil mi?' }
    ],
    pitfallTr: 'Soru eki cümlenin yardımcı fiiline göre seçilir. Şimdiki zamanda "don\'t you?" değil "aren\'t you?" denir; geniş zamanda "do / does" kullanılır.'
  },
  {
    id: 607,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'Possessive adjectives',
    titleTr: 'İyelik Sıfatları',
    explanationTr: 'Bir şeyin kime ait olduğunu, ismi tekrar etmeden söyler. Hangisinin seçileceğini sahibin kendisi belirler ve her zaman bir ismin önünde bulunur.',
    formTable: {
      head: ['Zamir', 'İyelik sıfatı', 'Örnek'],
      rows: [
        ['I', 'my', 'I always keep my diary on the table.'],
        ['you', 'your', 'Please share your notes with your peer.'],
        ['he / she', 'his / her', 'She brings her exercise book to every lesson.'],
        ['it', 'its', 'The method has its own steps.'],
        ['we', 'our', 'We finish our task before the break.'],
        ['they', 'their', 'They write their answers in their notebooks.']
      ]
    },
    usageTr: [
      { use: 'Eşyanın sahibini söylemek', example: 'I always keep my diary on the table.' },
      { use: 'Başkasının eşyasını söylemek', example: 'She brings her exercise book to every lesson.' },
      { use: 'Grup olarak söylemek', example: 'We share our materials when we work in groups.' }
    ],
    examples: [
      { en: 'I always keep my diary on the table next to my books.', tr: 'Günlüğümü her zaman kitaplarımın yanındaki masada tutarım.' },
      { en: 'She brings her exercise book to every lesson and marks her mistakes.', tr: 'Her derse alıştırma defterini getirir ve hatalarını işaretler.' },
      { en: 'Please share your notes with your peer during the activity.', tr: 'Etkinlik sırasında lütfen notlarını arkadaşınla paylaş.' },
      { en: 'They write their answers in their notebooks, and then they read them aloud.', tr: 'Cevaplarını defterlerine yazarlar, sonra sesli okurlar.' },
      { en: 'We finish our task together before the break starts.', tr: 'Görevimizi teneffüs başlamadan birlikte bitiririz.' },
      { en: 'The new method has its own steps, so we practise them in turns.', tr: 'Yeni yöntemin kendi adımları var, bu yüzden sırayla uyguluyoruz.' }
    ],
    pitfallTr: '"her" ve "his" sahip olunan şeye göre değil, sahibin cinsiyetine göre seçilir: Ayşe için "her diary", Ali için "his diary". İyelik sıfatından sonra mutlaka bir isim gelir.'
  },
  {
    id: 608,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'Word order with adverbs',
    titleTr: 'Zarf Sırası',
    explanationTr: 'İşin nasıl yapıldığını söyleyen sözcüğün cümlede nereye gireceğini belirler: durum zarfı fiilden sonra, nesne varsa nesneden sonra; sıklık zarfı ise fiilden önce.',
    formTable: {
      head: ['Durum', 'Kalıp', 'Örnek'],
      rows: [
        ['Nesnesiz fiil', 'fiil + zarf', 'She works carefully.'],
        ['Nesneli fiil', 'fiil + nesne + zarf', 'She reads the instructions carefully.'],
        ['Sıklık zarfı', 'özne + zarf + fiil', 'He normally brushes his teeth after breakfast.'],
        ['Yanlış yer', 'zarf, fiil ile nesnesinin arasına girmez', 'She reads carefully the instructions. (yanlış)']
      ]
    },
    usageTr: [
      { use: 'Nasıl yapıldığını söylemek', example: 'We finish the exercise easily during the lesson.' },
      { use: 'Nesneden sonra koymak', example: 'He reads the new words aloud in turns.' },
      { use: 'Sıklık zarfıyla birlikte', example: 'She normally works quietly during the activity.' }
    ],
    examples: [
      { en: 'She reads the instructions carefully before she starts the task.', tr: 'Göreve başlamadan önce yönergeleri dikkatle okur.' },
      { en: 'We finish the exercise easily before the end of the lesson.', tr: 'Alıştırmayı ders bitmeden kolayca bitiririz.' },
      { en: 'He normally brushes his teeth after breakfast and before school.', tr: 'Normalde dişlerini kahvaltıdan sonra ve okuldan önce fırçalar.' },
      { en: 'They repeat the new words aloud, and we write them in our notebooks.', tr: 'Yeni kelimeleri sesli tekrar ederler, biz de onları defterlerimize yazarız.' },
      { en: 'Our teacher explains the method slowly at the start of the activity.', tr: 'Öğretmenimiz etkinliğin başında yöntemi yavaşça anlatır.' },
      { en: 'The students work quietly in pairs during the reading activity.', tr: 'Öğrenciler okuma etkinliğinde ikili olarak sessizce çalışır.' }
    ],
    pitfallTr: 'Zarf, fiil ile nesnesinin arasına girmez. "She reads carefully the instructions." yanlıştır; doğrusu "She reads the instructions carefully."'
  },
  {
    id: 609,
    module: 'maarif',
    grade: 6,
    unitNum: 2,
    unitTitleTr: 'Sınıf Yaşamı, Çalışma & Sayılar (100-500)',
    titleEn: 'Question: How often',
    titleTr: 'How Often Soruları',
    explanationTr: 'Bir işin sıklığını sorar. "Kaç tane" değil "ne sıklıkla" bilgisini istediğinde "How many" yerine "How often" seçilir.',
    formTable: {
      head: ['Soru / cevap', 'Kalıp', 'Örnek'],
      rows: [
        ['Soru', 'How often + do / does + özne + yalın fiil?', 'How often do you review your notes?'],
        ['Zarfla cevap', 'özne + sıklık zarfı + fiil', 'I usually review them before a test.'],
        ['Sayıyla cevap', 'once / twice / three times + a week', 'Twice a week.'],
        ['Hiç', 'never + fiil', 'I never revise after midnight.']
      ]
    },
    usageTr: [
      { use: 'Sıklığı sormak', example: 'How often do you review your notes before a test?' },
      { use: 'Zarfla cevap vermek', example: 'I usually review them on Sunday evening.' },
      { use: 'Sayıyla cevap vermek', example: 'We work in groups twice a week.' }
    ],
    examples: [
      { en: 'How often do you review your notes before a test?', tr: 'Sınavdan önce notlarını ne sıklıkla tekrar edersin?' },
      { en: 'I usually review them on Sunday evening, but sometimes I forget.', tr: 'Genellikle pazar akşamı tekrar ederim ama bazen unuturum.' },
      { en: 'How often does your teacher give a research task in a term?', tr: 'Öğretmenin ne sıklıkla araştırma görevi verir?' },
      { en: 'She gives one task every month, and we share the work in pairs.', tr: 'Her ay bir görev verir, biz de işi paylaşırız.' },
      { en: 'We practise reading aloud twice a week in our lessons.', tr: 'Derslerimizde haftada iki kez sesli okuma çalışırız.' },
      { en: 'How often do your peers work in pairs during the activity?', tr: 'Arkadaşların etkinlik sırasında ne sıklıkla ikili çalışır?' }
    ],
    pitfallTr: '"How often you review your notes?" denmez. "How often" dan sonra "do / does" gelir ve fiil yalın kalır: "How often do you review…?"'
  },
  {
    id: 610,
    module: 'maarif',
    grade: 6,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Karakter & Görünüş',
    titleEn: 'Have / has got',
    titleTr: 'Have / Has Got: Sahip Olma',
    explanationTr: 'Sahip olunan şeyi söyler. Bir kişi ya da nesne bir şeye sahipse "have got / has got" seçilir; yapılan bir iş anlatılıyorsa değil.',
    formTable: {
      head: ['Özne', 'Kalıp', 'Örnek'],
      rows: [
        ['I / you / we / they', 'have got', 'I have got a new swimsuit.'],
        ['he / she / it', 'has got', 'She has got a lovely necklace.'],
        ['Olumsuz', 'haven\'t got / hasn\'t got', 'He hasn\'t got a wallet in his pocket.'],
        ['Soru', 'Have / Has + özne + got …?', 'Has your sister got curly hair?'],
        ['Kısa cevap', 'Yes, she has. / No, I haven\'t.', 'Yes, she has.']
      ]
    },
    usageTr: [
      { use: 'Görünüşü anlatmak', example: 'My cousin has got dark hair and a friendly look on her face.' },
      { use: 'Eşyayı anlatmak', example: 'I have got a bracelet and a chain in my bag.' },
      { use: 'Sahipliği sormak', example: 'Have you got your trainers for the sports lesson?' }
    ],
    examples: [
      { en: 'She has got a lovely necklace, and she wears it at every party.', tr: 'Çok güzel bir kolyesi var ve onu her partide takıyor.' },
      { en: 'I have got a new swimsuit for the summer holiday.', tr: 'Yaz tatili için yeni bir mayom var.' },
      { en: 'He hasn\'t got a wallet in his pocket, so he borrows mine.', tr: 'Cebinde cüzdanı yok, bu yüzden benimkini ödünç alıyor.' },
      { en: 'Has your sister got curly hair or straight hair?', tr: 'Kız kardeşinin saçı kıvırcık mı düz mü?' },
      { en: 'She has got curly hair, and it is very long.', tr: 'Kıvırcık saçı var ve saçı çok uzun.' },
      { en: 'My friends have got brilliant ideas about the school project.', tr: 'Arkadaşlarımın okul projesi hakkında harika fikirleri var.' }
    ],
    pitfallTr: '"She have got" denmez; he / she / it ile "has got" kullanılır. Soruda "got" özneden sonra gelir: "Has she got…?"'
  },
  {
    id: 611,
    module: 'maarif',
    grade: 6,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Karakter & Görünüş',
    titleEn: 'Wh questions (whose)',
    titleTr: 'Whose Soruları: Bu Kimin?',
    explanationTr: 'Bir şeyin sahibini sorar. "Kimin?" bilgisini istediğinde "who" değil "whose" seçilir ve ardından hemen isim gelir.',
    formTable: {
      head: ['Soru / cevap', 'Kalıp', 'Örnek'],
      rows: [
        ['Soru', 'Whose + isim + is …?', 'Whose wallet is this?'],
        ['Çoğul isimle', 'Whose + çoğul isim + are …?', 'Whose trainers are those?'],
        ['İyelik sıfatıyla cevap', 'It is + my / her / their + isim', 'It is her wallet.'],
        ['İyelik takısıyla cevap', 'It is + isim + \'s', 'It is Ayşe\'s wallet.']
      ]
    },
    usageTr: [
      { use: 'Sahibini sormak', example: 'Whose jewellery is on the table in the hall?' },
      { use: 'İyelik sıfatıyla cevaplamak', example: 'It is her bracelet on the shelf, not mine.' },
      { use: 'İyelik takısıyla cevaplamak', example: 'It is my brother\'s wallet in the drawer.' }
    ],
    examples: [
      { en: 'Whose wallet is this on the desk near the window?', tr: 'Pencerenin yanındaki masadaki bu cüzdan kimin?' },
      { en: 'It is my brother\'s wallet, and he always keeps it in his bag.', tr: 'Kardeşimin cüzdanı, onu hep çantasında taşır.' },
      { en: 'Whose trainers are those in the sports bag?', tr: 'Spor çantasındaki o spor ayakkabılar kimin?' },
      { en: 'They are Ayşe\'s trainers because she plays football every weekend.', tr: 'Ayşe’nin spor ayakkabıları, çünkü her hafta sonu futbol oynar.' },
      { en: 'Whose jewellery is on the table in the hall?', tr: 'Koridordaki masanın üstündeki takı kimin?' },
      { en: 'It is her bracelet, but the chain belongs to me.', tr: 'O onun bilekliği ama zincir bana ait.' }
    ],
    pitfallTr: '"Who is this wallet?" denmez. Sahibi sorarken "Whose wallet is this?" denir; "whose" dan sonra hemen isim gelir.'
  },
  {
    id: 612,
    module: 'maarif',
    grade: 6,
    unitNum: 3,
    unitTitleTr: 'Kişisel Yaşam, Karakter & Görünüş',
    titleEn: 'Comparative and superlative adjectives',
    titleTr: 'Karşılaştırma ve En Üstünlük',
    explanationTr: 'İki şeyi karşılaştırırken "-er / more", üç ya da daha fazlası arasından en üstünü söylerken "the -est / the most" seçilir.',
    formTable: {
      head: ['Sıfat', 'Karşılaştırma', 'En üstünlük'],
      rows: [
        ['tall', 'taller than', 'the tallest'],
        ['lazy', 'lazier than', 'the laziest'],
        ['polite', 'more polite than', 'the most polite'],
        ['good / bad', 'better / worse than', 'the best / the worst'],
        ['Ne zaman', 'iki kişi ya da şey', 'üç ve daha fazlası']
      ]
    },
    usageTr: [
      { use: 'İki kişiyi karşılaştırmak', example: 'She is taller than her sister, but her cousin is the tallest.' },
      { use: 'Grup içinde en üstünü söylemek', example: 'He is the most patient person in our family.' },
      { use: 'Kuralsız sıfat kullanmak', example: 'My new trainers are better than the old ones in the box.' }
    ],
    examples: [
      { en: 'She is taller than her sister, but her cousin is the tallest.', tr: 'Kız kardeşinden daha uzun ama kuzeni en uzun olanı.' },
      { en: 'My brother is more patient than me, and he is very caring at home.', tr: 'Kardeşim benden daha sabırlı ve çok ilgili biri.' },
      { en: 'This bracelet is simpler than the silver chain in the box.', tr: 'Bu bileklik kutudaki gümüş zincirden daha sade.' },
      { en: 'He is the most organised student in our class this term.', tr: 'Bu dönem sınıfımızdaki en düzenli öğrenci o.' },
      { en: 'Her new trainers are better than the old ones in the box.', tr: 'Yeni spor ayakkabıları kutudaki eskilerden daha iyi.' },
      { en: 'He is the cleverest in the group, but his brother is more social.', tr: 'Grupta en zeki olan o ama kardeşi daha sosyal.' }
    ],
    pitfallTr: '"more taller" ya da "most tallest" denmez. Bir sıfat ya ek alır ya da önüne "more / most" gelir; en üstünlükte "the" unutulmaz.'
  },
  {
    id: 613,
    module: 'maarif',
    grade: 6,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Meslekler & Ev Tipleri',
    titleEn: 'The Present Progressive Tense for the future',
    titleTr: 'Gelecek İçin Şimdiki Zaman: Kesin Planlar',
    explanationTr: 'Zamanı ve yeri belli olan, takvime girmiş yakın gelecek işler için kullanılır. Randevu kesinleşmişse "will" de "be going to" da değil, şimdiki zaman biçimi seçilir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'am / is / are + fiil-ing + zaman', 'We are moving to a new apartment next week.'],
        ['Olumsuz', 'isn\'t / aren\'t + fiil-ing', 'My father isn\'t working on Sunday.'],
        ['Soru', 'Am / Is / Are + özne + fiil-ing …?', 'Are you joining the picnic on Saturday?'],
        ['Zaman sözcükleri', 'tomorrow · next week · on Saturday', 'We are having a barbecue tomorrow.']
      ]
    },
    usageTr: [
      { use: 'Kesinleşmiş planı söylemek', example: 'We are moving to a new apartment next week.' },
      { use: 'Planı olmadığını söylemek', example: 'My mother isn\'t working at the company tomorrow.' },
      { use: 'Planı sormak', example: 'Are you joining the family picnic on Saturday?' }
    ],
    examples: [
      { en: 'We are moving to a new apartment next week because my father changed jobs.', tr: 'Babam iş değiştirdiği için gelecek hafta yeni bir daireye taşınıyoruz.' },
      { en: 'My sister is meeting the designer at the company tomorrow.', tr: 'Ablam yarın şirkette tasarımcıyla buluşuyor.' },
      { en: 'My mother isn\'t working on Sunday, so we are having a barbecue.', tr: 'Annem pazar günü çalışmıyor, bu yüzden mangal yapıyoruz.' },
      { en: 'Are you joining the family picnic on Saturday afternoon?', tr: 'Cumartesi öğleden sonraki aile pikniğine katılıyor musun?' },
      { en: 'Yes, I am. I am bringing my camera for the photos.', tr: 'Evet, katılıyorum. Fotoğraflar için fotoğraf makinemi getiriyorum.' },
      { en: 'The engineer is visiting the factory on Monday morning.', tr: 'Mühendis pazartesi sabahı fabrikayı ziyaret ediyor.' }
    ],
    pitfallTr: '"We are moving next week" planlanmış bir iştir, şu anda olan bir iş değildir. Plan kesinleşmemişse şimdiki zaman değil "will" kullanılır.'
  },
  {
    id: 614,
    module: 'maarif',
    grade: 6,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Meslekler & Ev Tipleri',
    titleEn: 'The Simple Present Tense for the future',
    titleTr: 'Gelecek İçin Geniş Zaman: Tarifeler',
    explanationTr: 'Saati ve günü önceden belli olan programlı işler için kullanılır. İş bir tarifeye bağlıysa geniş zaman seçilir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Tarife', 'özne + fiil (+ -s) + saat', 'The plane takes off at 9.15 tomorrow.'],
        ['Program', 'özne + fiil + gün', 'The museum opens at ten on Sunday.'],
        ['Olumsuz', 'doesn\'t + yalın fiil', 'The factory doesn\'t open on Sunday.'],
        ['Soru', 'Does + özne + yalın fiil …?', 'Does the bus leave at seven tomorrow?']
      ]
    },
    usageTr: [
      { use: 'Tarife söylemek', example: 'The plane takes off at 9.15 tomorrow morning.' },
      { use: 'Çalışma saatini söylemek', example: 'The restaurant opens at noon and closes after midnight.' },
      { use: 'Programı sormak', example: 'Does the museum open early on Sunday?' }
    ],
    examples: [
      { en: 'The plane takes off at 9.15 tomorrow morning from the new airport.', tr: 'Uçak yarın sabah 9.15’te yeni havalimanından kalkıyor.' },
      { en: 'The museum opens at ten on Sunday, but it closes early.', tr: 'Müze pazar günü onda açılıyor ama erken kapanıyor.' },
      { en: 'The factory doesn\'t open on Sunday, so my father rests at home.', tr: 'Fabrika pazar günü açılmıyor, bu yüzden babam evde dinleniyor.' },
      { en: 'Does the bus leave at seven tomorrow morning?', tr: 'Otobüs yarın sabah yedide mi kalkıyor?' },
      { en: 'My mother starts her new job at the company next Monday.', tr: 'Annem gelecek pazartesi şirketteki yeni işine başlıyor.' },
      { en: 'The restaurant opens at noon and closes after midnight.', tr: 'Restoran öğlen açılıyor ve gece yarısından sonra kapanıyor.' }
    ],
    pitfallTr: 'Programlı bir iş için "will" gerekmez: "The plane will take off at 9.15" yerine "The plane takes off at 9.15" denir.'
  },
  {
    id: 615,
    module: 'maarif',
    grade: 6,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Meslekler & Ev Tipleri',
    titleEn: 'Conjunctions (when, while)',
    titleTr: 'Bağlaçlar: When ve While',
    explanationTr: 'İki işi tek cümlede zaman ilişkisiyle bağlar. Kısa, bir anda olan iş için "when", süren bir iş için "while" seçilir.',
    formTable: {
      head: ['Bağlaç', 'Ne anlatır', 'Örnek'],
      rows: [
        ['when', 'kısa, bir anda olan iş', 'The cook prepares the food when the guests arrive.'],
        ['while', 'süren, devam eden iş', 'I wait outside while you are in the meeting.'],
        ['Yeri', 'cümlenin başında ya da ortasında', 'When the guests arrive, the cook prepares the food.'],
        ['Virgül', 'başta kullanılırsa virgül gelir', 'While my mother cooks, I tidy the kitchen.']
      ]
    },
    usageTr: [
      { use: 'İki işi bağlamak', example: 'The cook prepares the food when the guests arrive at the restaurant.' },
      { use: 'Süren işi anlatmak', example: 'I wait for you outside while you are in the meeting.' },
      { use: 'Bağlacı başa almak', example: 'When my father comes home from work, we have dinner together.' }
    ],
    examples: [
      { en: 'The cook prepares the food when the guests arrive at the restaurant.', tr: 'Misafirler restorana geldiğinde aşçı yemeği hazırlar.' },
      { en: 'I wait for you outside while you are in the meeting.', tr: 'Sen toplantıdayken ben dışarıda seni beklerim.' },
      { en: 'When my father comes home from work, we have dinner together.', tr: 'Babam işten eve geldiğinde birlikte akşam yemeği yeriz.' },
      { en: 'While my mother tidies the kitchen, I take care of the pets.', tr: 'Annem mutfağı toplarken ben evcil hayvanlara bakarım.' },
      { en: 'The engineer checks the report when the manager asks for it.', tr: 'Müdür istediğinde mühendis raporu kontrol eder.' },
      { en: 'My sister listens to music while she does her homework in her room.', tr: 'Ablam odasında ödevini yaparken müzik dinler.' }
    ],
    pitfallTr: 'Bağlaç cümlenin başına alınırsa iki yargı arasına virgül konur: "While my mother cooks, I tidy the kitchen." Ortada kullanılırsa virgül gerekmez.'
  },
  {
    id: 616,
    module: 'maarif',
    grade: 6,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Meslekler & Ev Tipleri',
    titleEn: 'Wh- questions (Which)',
    titleTr: 'Which Soruları: Hangisi?',
    explanationTr: 'Belli bir grup içinden seçim sorar. Seçenekler sınırlıysa "what" değil "which" seçilir.',
    formTable: {
      head: ['Soru', 'Kalıp', 'Örnek'],
      rows: [
        ['Meslek, iş', 'Which + isim + do / does …?', 'Which job does your cousin do?'],
        ['Yer, nesne', 'Which + isim + is …?', 'Which room is upstairs?'],
        ['İki seçenek', 'Which …, A or B?', 'Which flat is bigger, yours or ours?'],
        ['Fark', 'what: açık uçlu · which: sınırlı grup', 'What is your job? / Which job do you prefer?']
      ]
    },
    usageTr: [
      { use: 'Meslek sormak', example: 'Which job does your cousin do at the factory?' },
      { use: 'Oda sormak', example: 'Which room is upstairs, the bedroom or the youth room?' },
      { use: 'İki seçenek arasından sormak', example: 'Which flat is bigger, yours or the one on the third floor?' }
    ],
    examples: [
      { en: 'Which job does your cousin do at the construction company?', tr: 'Kuzenin inşaat şirketinde hangi işi yapıyor?' },
      { en: 'Which room is upstairs, the bedroom or the youth room?', tr: 'Üst katta hangi oda var, yatak odası mı genç odası mı?' },
      { en: 'Which flat is bigger, yours or the one on the third floor?', tr: 'Hangi daire daha büyük, seninki mi üçüncü kattaki mi?' },
      { en: 'Which of these jobs do you want, pilot or engineer?', tr: 'Bu işlerden hangisini istiyorsun, pilotluk mu mühendislik mi?' },
      { en: 'Which curtain looks better in the sitting room?', tr: 'Oturma odasında hangi perde daha iyi duruyor?' },
      { en: 'Which family member takes care of the pets when you are away?', tr: 'Sen yokken evcil hayvanlara ailenin hangi üyesi bakıyor?' }
    ],
    pitfallTr: '"Which" sınırlı bir grup içinden seçim sorar, "what" ise açık uçlu sorar: "What is your job?" ile "Which job do you prefer, this one or that one?" farklıdır.'
  },
  {
    id: 617,
    module: 'maarif',
    grade: 6,
    unitNum: 4,
    unitTitleTr: 'Aile Yaşamı, Meslekler & Ev Tipleri',
    titleEn: 'Reflexive pronouns',
    titleTr: 'Dönüşlü Zamirler: myself, yourself',
    explanationTr: 'Eylemi yapan ile eylemden etkilenen aynı kişiyse kullanılır. Özne işi kendi kendine yapıyorsa nesne zamiri değil dönüşlü zamir seçilir.',
    formTable: {
      head: ['Özne', 'Dönüşlü zamir', 'Örnek'],
      rows: [
        ['I', 'myself', 'I always tidy my room myself.'],
        ['you', 'yourself', 'Can you carry the box yourself?'],
        ['he / she', 'himself / herself', 'The reporter is introducing herself.'],
        ['it', 'itself', 'The heating turns itself off at night.'],
        ['we / they', 'ourselves / themselves', 'We organise the party ourselves.']
      ]
    },
    usageTr: [
      { use: 'Kendi kendine yapmak', example: 'My brother cooks dinner himself on Sundays.' },
      { use: 'Kendini tanıtmak', example: 'The reporter is introducing herself to the audience.' },
      { use: 'Vurgulamak', example: 'We organise the family party ourselves every year in the garden.' }
    ],
    examples: [
      { en: 'The reporter is introducing herself to the audience at the moment.', tr: 'Muhabir şu anda kendini izleyicilere tanıtıyor.' },
      { en: 'I always tidy my youth room myself before the guests arrive.', tr: 'Misafirler gelmeden önce genç odamı hep kendim toplarım.' },
      { en: 'My brother cooks dinner himself on Sundays, and he enjoys it.', tr: 'Kardeşim pazar günleri akşam yemeğini kendi pişirir ve bundan keyif alır.' },
      { en: 'Can you carry the heavy box yourself, or do you need help?', tr: 'Ağır kutuyu kendin taşıyabilir misin, yoksa yardım lazım mı?' },
      { en: 'The heating turns itself off when the house is warm enough.', tr: 'Ev yeterince ısındığında kalorifer kendi kendini kapatır.' },
      { en: 'We organise the family party ourselves every year in the garden.', tr: 'Aile partisini her yıl bahçede kendimiz düzenleriz.' }
    ],
    pitfallTr: '"I wash me" denmez. Eylemi yapan ile etkilenen aynı kişiyse nesne zamiri değil dönüşlü zamir gelir: "I wash myself."'
  },
  {
    id: 618,
    module: 'maarif',
    grade: 6,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Festivaller',
    titleEn: 'The Simple Past Tense (was-were)',
    titleTr: 'Geçmiş Zaman: was / were',
    explanationTr: 'Geçmişte bitmiş bir durumu anlatır. Cümlede asıl fiil yoksa, yani kim, nerede ya da nasıl bilgisi veriliyorsa "was / were" seçilir.',
    formTable: {
      head: ['Özne', 'Kalıp', 'Örnek'],
      rows: [
        ['I / he / she / it', 'was', 'The train was late yesterday.'],
        ['you / we / they', 'were', 'The guests were pleased with the meals.'],
        ['Olumsuz', 'wasn\'t / weren\'t', 'The platform wasn\'t crowded last night.'],
        ['Soru', 'Was / Were + özne …?', 'Was the festival good last weekend?'],
        ['Kısa cevap', 'Yes, it was. / No, they weren\'t.', 'Yes, it was.']
      ]
    },
    usageTr: [
      { use: 'Geçmişteki durumu anlatmak', example: 'The train was late yesterday because of the rain.' },
      { use: 'Geçmişteki duyguyu anlatmak', example: 'The audience were very pleased with the jazz musicians.' },
      { use: 'Geçmişi sormak', example: 'Were there many people at the wedding last Saturday?' }
    ],
    examples: [
      { en: 'The train was late yesterday because of the heavy rain.', tr: 'Dün yoğun yağmur yüzünden tren gecikti.' },
      { en: 'The guests were very pleased with the meals at the wedding.', tr: 'Misafirler düğündeki yemeklerden çok memnun kaldı.' },
      { en: 'The platform wasn\'t crowded when we arrived at the station.', tr: 'İstasyona vardığımızda peron kalabalık değildi.' },
      { en: 'Was the rock concert good, or was it too loud?', tr: 'Rock konseri iyi miydi, yoksa çok mu gürültülüydü?' },
      { en: 'It was very good, but the last song was too loud.', tr: 'Çok iyiydi ama son şarkı fazla gürültülüydü.' },
      { en: 'We weren\'t tired after the festival because we rested in the afternoon.', tr: 'Öğleden sonra dinlendiğimiz için festivalden sonra yorgun değildik.' }
    ],
    pitfallTr: '"was" ve "were" yanına ikinci bir fiil almaz. "The train was came late" denmez; ya "The train was late." ya da "The train came late." denir.'
  },
  {
    id: 619,
    module: 'maarif',
    grade: 6,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Festivaller',
    titleEn: 'Wh- questions (why, when)',
    titleTr: 'Why ve When Soruları',
    explanationTr: 'Sebebi ve zamanı sorar: "why" nedenini, "when" zamanını ister. Cevapta "because" ya da bir zaman ifadesi kullanılır.',
    formTable: {
      head: ['Soru', 'Kalıp', 'Örnek'],
      rows: [
        ['Sebep', 'Why + did + özne + yalın fiil?', 'Why did they celebrate last night?'],
        ['Zaman', 'When + did + özne + yalın fiil?', 'When did the lorry cross the overpass?'],
        ['"to be" ile', 'Why / When + was / were + özne?', 'Why was the street so crowded?'],
        ['Cevap', 'because … ya da zaman ifadesi', 'Because the festival started at seven.']
      ]
    },
    usageTr: [
      { use: 'Sebebi sormak', example: 'Why did the audience leave the concert early?' },
      { use: 'Zamanı sormak', example: 'When did the tram pass the railway crossing?' },
      { use: 'Cevap vermek', example: 'Because the musicians finished the last song.' }
    ],
    examples: [
      { en: 'Why did they celebrate in the street last night?', tr: 'Dün gece neden sokakta kutlama yaptılar?' },
      { en: 'Because the local festival started at seven in the evening.', tr: 'Çünkü yerel festival akşam yedide başladı.' },
      { en: 'When did the lorry cross the overpass near the park?', tr: 'Kamyon parkın yanındaki üst geçitten ne zaman geçti?' },
      { en: 'It crossed the overpass before the concert started.', tr: 'Konser başlamadan önce üst geçitten geçti.' },
      { en: 'Why was the street so crowded after the wedding?', tr: 'Düğünden sonra sokak neden bu kadar kalabalıktı?' },
      { en: 'When were the musicians on the stage last night?', tr: 'Müzisyenler dün gece ne zaman sahnedeydi?' }
    ],
    pitfallTr: '"Why they celebrated?" denmez. Soru kelimesinden sonra "did" gelir ve asıl fiil yalın kalır: "Why did they celebrate?"'
  },
  {
    id: 620,
    module: 'maarif',
    grade: 6,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Festivaller',
    titleEn: 'Gerunds and infinitives',
    titleTr: 'Gerund ve Mastar: -ing mi, to mu?',
    explanationTr: 'Bir fiilden sonra ikinci bir fiil geldiğinde onun biçimini belirler: bazı fiiller "-ing", bazıları "to + yalın fiil" ister.',
    formTable: {
      head: ['Birinci fiil', 'İkinci fiilin biçimi', 'Örnek'],
      rows: [
        ['enjoy, like, finish', 'fiil-ing', 'I enjoy listening to rock music.'],
        ['plan, want, decide', 'to + yalın fiil', 'We planned to raise money.'],
        ['start, begin', 'ikisi de olur', 'The audience started singing / to sing.'],
        ['Edattan sonra', 'her zaman fiil-ing', 'She is good at playing the guitar.']
      ]
    },
    usageTr: [
      { use: 'Hoşlanılan işi söylemek', example: 'I enjoy listening to jazz at the local festival.' },
      { use: 'Planı söylemek', example: 'We planned to raise money for the young musicians.' },
      { use: 'Edattan sonra kullanmak', example: 'They are good at organising street festivals.' }
    ],
    examples: [
      { en: 'I enjoy listening to rock music at the local festival.', tr: 'Yerel festivalde rock müzik dinlemekten keyif alırım.' },
      { en: 'We planned to raise money for the young jazz musicians.', tr: 'Genç caz müzisyenleri için para toplamayı planladık.' },
      { en: 'My sister finished practising the guitar before the concert started.', tr: 'Ablam konser başlamadan önce gitar çalışmayı bitirdi.' },
      { en: 'They want to perform on the stage after the wedding.', tr: 'Düğünden sonra sahnede performans sergilemek istiyorlar.' },
      { en: 'The audience started singing when the musicians played the last song.', tr: 'Müzisyenler son şarkıyı çalınca izleyiciler şarkı söylemeye başladı.' },
      { en: 'She is very good at organising a street fair with her friends.', tr: 'Arkadaşlarıyla sokak şenliği düzenlemekte çok iyidir.' }
    ],
    pitfallTr: '"I enjoy to listen" denmez. "enjoy, like, finish" fiillerinden sonra "-ing", "plan, want, decide" fiillerinden sonra "to + yalın fiil" gelir.'
  },
  {
    id: 621,
    module: 'maarif',
    grade: 6,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Festivaller',
    titleEn: 'Question tags for the Simple Past Tense (to be)',
    titleTr: 'Soru Ekleri: Geçmiş Zamanda was / were',
    explanationTr: 'Geçmişteki bir durumu karşındakine onaylatır. Cümlede "was / were" varsa ek de onlarla kurulur, "did" ile değil.',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Olumlu (was)', 'wasn\'t + zamir', 'The festival was amazing, wasn\'t it?'],
        ['Olumlu (were)', 'weren\'t + zamir', 'The guests were pleased, weren\'t they?'],
        ['Olumsuz (wasn\'t)', 'was + zamir', 'The street wasn\'t crowded, was it?'],
        ['Olumsuz (weren\'t)', 'were + zamir', 'There weren\'t many people, were there?']
      ]
    },
    usageTr: [
      { use: 'Olumlu cümleyi onaylatmak', example: 'The festival was amazing last night, wasn\'t it?' },
      { use: 'Olumsuz cümleyi sormak', example: 'There weren\'t many people at the wedding, were there?' },
      { use: '"There" ile kullanmak', example: 'There was a tram at the railway, wasn\'t there?' }
    ],
    examples: [
      { en: 'The festival was amazing last night, wasn\'t it?', tr: 'Festival dün gece harikaydı, değil mi?' },
      { en: 'The guests were pleased with the meals, weren\'t they?', tr: 'Misafirler yemeklerden memnundu, değil mi?' },
      { en: 'The street wasn\'t crowded after the concert, was it?', tr: 'Konserden sonra sokak kalabalık değildi, değil mi?' },
      { en: 'There weren\'t many people at the wedding, were there?', tr: 'Düğünde çok insan yoktu, değil mi?' },
      { en: 'The musicians were on the stage at seven, weren\'t they?', tr: 'Müzisyenler yedide sahnedeydi, değil mi?' },
      { en: 'The lorry wasn\'t near the railway crossing, was it?', tr: 'Kamyon demiryolu geçidinin yanında değildi, değil mi?' }
    ],
    pitfallTr: 'Soru eki cümledeki yardımcı fiille kurulur. "was / were" varsa ek "didn\'t it?" değil, "wasn\'t it?" ya da "weren\'t they?" olur.'
  },
  {
    id: 622,
    module: 'maarif',
    grade: 6,
    unitNum: 5,
    unitTitleTr: 'Mahalle ve Şehirde Yaşam, Festivaller',
    titleEn: 'Prepositions (place, time, phrases)',
    titleTr: 'Edatlar: Yer, Zaman ve Ulaşım',
    explanationTr: 'Bir şeyin yerini, zamanını ya da nasıl gidildiğini bağlar. Hangisinin seçileceğini anlatılan şeyin türü belirler.',
    formTable: {
      head: ['Tür', 'Edatlar', 'Örnek'],
      rows: [
        ['Yer', 'at, in, on, near, next to, between', 'The truck stopped near the railway crossing.'],
        ['Hareket', 'into, through, across, onto, out of', 'She walked across the road.'],
        ['Zaman', 'at (saat), on (gün), in (ay)', 'The concert started at seven.'],
        ['Ulaşım', 'by car, by tram, on foot', 'He travelled to the city park by car.']
      ]
    },
    usageTr: [
      { use: 'Yer söylemek', example: 'The audience sat on the grass during the concert.' },
      { use: 'Zaman söylemek', example: 'The jazz concert started at seven in the evening.' },
      { use: 'Ulaşım söylemek', example: 'He travelled to the city park by car with his family.' }
    ],
    examples: [
      { en: 'The truck stopped near the railway crossing before the tram passed.', tr: 'Tramvay geçmeden önce kamyon demiryolu geçidinin yanında durdu.' },
      { en: 'The audience sat on the grass during the local concert.', tr: 'İzleyiciler yerel konser boyunca çimenlerin üstünde oturdu.' },
      { en: 'The jazz concert started at seven in the evening.', tr: 'Caz konseri akşam yedide başladı.' },
      { en: 'He travelled to the city park by car with his family.', tr: 'Şehir parkına ailesiyle arabayla gitti.' },
      { en: 'She walked across the road because the underpass was crowded.', tr: 'Alt geçit kalabalık olduğu için karşıdan karşıya yürüyerek geçti.' },
      { en: 'We waited on the platform until the tram arrived at the stop.', tr: 'Tramvay durağa gelene kadar peronda bekledik.' }
    ],
    pitfallTr: 'Saatle "at", günle "on", ayla "in" kullanılır: "at seven", "on Monday", "in May". Ulaşım aracıyla "by" gelir ama yürümek için "on foot" denir.'
  },
  {
    id: 623,
    module: 'maarif',
    grade: 6,
    unitNum: 6,
    unitTitleTr: 'Dünyada Yaşam, Kültür & Ülkeler',
    titleEn: 'Use of The Simple Past Tense',
    titleTr: 'Geçmiş Zamanın Kullanımı',
    explanationTr: 'Geçmişte başlayıp bitmiş işler için kullanılır. İş belirli bir zamana bağlanıyorsa — yesterday, last week, two years ago — bu zaman seçilir.',
    formTable: {
      head: ['Zaman ifadesi', 'Anlamı', 'Örnek'],
      rows: [
        ['yesterday', 'dün', 'We tasted the street food yesterday.'],
        ['last night / last week', 'dün gece / geçen hafta', 'They celebrated the national day last week.'],
        ['two days ago', 'iki gün önce', 'The competition started two days ago.'],
        ['in 2019', '2019 yılında', 'My family visited Greece in 2019.'],
        ['Olumsuz ve soru', 'didn\'t + yalın fiil · Did …?', 'We didn\'t try the dessert.']
      ]
    },
    usageTr: [
      { use: 'Bitmiş bir işi anlatmak', example: 'We tasted the traditional dumplings at the food stalls yesterday.' },
      { use: 'İşi bir zamana bağlamak', example: 'They celebrated the national day in the capital last week.' },
      { use: 'Geçmişi sormak', example: 'Did you try the spicy main course at the festival?' }
    ],
    examples: [
      { en: 'We tasted the traditional dumplings at the food stalls yesterday.', tr: 'Dün yemek tezgâhlarında geleneksel mantıları tattık.' },
      { en: 'They celebrated the national day in the capital last week.', tr: 'Geçen hafta millî bayramı başkentte kutladılar.' },
      { en: 'My family visited Greece in 2019 and loved the local cuisine.', tr: 'Ailem 2019’da Yunanistan’ı ziyaret etti ve yerel mutfağı çok sevdi.' },
      { en: 'We didn\'t try the dessert because the main course at the stall was big.', tr: 'Tezgâhtaki ana yemek büyük olduğu için tatlıyı denemedik.' },
      { en: 'Did you taste the street food in Italy last summer?', tr: 'Geçen yaz İtalya’da sokak yemeklerini tattın mı?' },
      { en: 'The cooking competition started two days ago in the old market.', tr: 'Yemek yarışması iki gün önce eski pazarda başladı.' }
    ],
    pitfallTr: '"We didn\'t tasted the dessert" denmez. Cümlede "did" ya da "didn\'t" varsa asıl fiil yalın kalır: "We didn\'t taste the dessert."'
  },
  {
    id: 624,
    module: 'maarif',
    grade: 6,
    unitNum: 6,
    unitTitleTr: 'Dünyada Yaşam, Kültür & Ülkeler',
    titleEn: 'Question tags for The Simple Past Tense (regular verbs)',
    titleTr: 'Soru Ekleri: Düzenli Fiillerle Geçmiş Zaman',
    explanationTr: 'Geçmişte yapılmış bir işi karşındakine onaylatır. Cümlede düzenli bir fiilin "-ed" hâli varsa ek "didn\'t + zamir" olur.',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Olumlu', 'didn\'t + zamir', 'They celebrated the national day, didn\'t they?'],
        ['Olumsuz', 'did + zamir', 'She didn\'t taste the dessert, did she?'],
        ['Özne zamire döner', 'isim yerine zamir', 'Your family visited Spain, didn\'t they?'],
        ['Dikkat', 'ekteki fiil "-ed" almaz', 'You tasted it, didn\'t you?']
      ]
    },
    usageTr: [
      { use: 'Olumlu cümleyi onaylatmak', example: 'They celebrated the national day in the capital last week, didn\'t they?' },
      { use: 'Olumsuz cümleyi sormak', example: 'She didn\'t taste the spicy dish at the festival, did she?' },
      { use: 'İsmi zamire çevirmek', example: 'Your family visited Spain in 2019, didn\'t they?' }
    ],
    examples: [
      { en: 'They celebrated the national day in the capital, didn\'t they?', tr: 'Millî bayramı başkentte kutladılar, değil mi?' },
      { en: 'She didn\'t taste the spicy main course, did she?', tr: 'Baharatlı ana yemeği tatmadı, değil mi?' },
      { en: 'Your family visited Spain two years ago, didn\'t they?', tr: 'Ailen iki yıl önce İspanya’yı ziyaret etti, değil mi?' },
      { en: 'We tasted the homemade dessert at the market, didn\'t we?', tr: 'Pazarda ev yapımı tatlıyı tattık, değil mi?' },
      { en: 'The cooking competition started on Monday, didn\'t it?', tr: 'Yemek yarışması pazartesi başladı, değil mi?' },
      { en: 'They didn\'t try the dumplings because the stalls closed early, did they?', tr: 'Tezgâhlar erken kapandığı için mantıları denemediler, değil mi?' }
    ],
    pitfallTr: 'Soru ekindeki fiil tekrar edilmez ve "-ed" almaz: "They celebrated it, didn\'t they?" denir, "didn\'t they celebrated?" yanlıştır.'
  },
  {
    id: 625,
    module: 'maarif',
    grade: 6,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Çevre Sorunları',
    titleEn: 'The Simple Past Tense (regular and irregular verbs)',
    titleTr: 'Geçmiş Zaman: Düzenli ve Düzensiz Fiiller',
    explanationTr: 'Geçmişte bitmiş işleri anlatır. Fiil düzenliyse "-ed" alır, düzensizse ezberlenmesi gereken ayrı bir biçimi vardır.',
    formTable: {
      head: ['Fiil türü', 'Geçmiş biçimi', 'Örnek'],
      rows: [
        ['Düzenli', 'fiil + -ed', 'People ignored the importance of recycling.'],
        ['Sonu -e ile biten', 'yalnız -d', 'We reduced our plastic rubbish.'],
        ['Sessiz harf + y', 'y → i + -ed', 'They carried the rubbish to the bin.'],
        ['Düzensiz', 'ayrı biçim', 'go → went · take → took · make → made'],
        ['Olumsuz ve soru', 'didn\'t / Did + yalın fiil', 'We didn\'t reduce the pollution.']
      ]
    },
    usageTr: [
      { use: 'Bitmiş bir işi anlatmak', example: 'People mostly ignored the importance of recycling in the past.' },
      { use: 'Düzensiz fiil kullanmak', example: 'We went hiking in the forest and picked up the rubbish.' },
      { use: 'Olumsuz söylemek', example: 'The factory didn\'t reduce its smoke in the last two years.' }
    ],
    examples: [
      { en: 'People mostly ignored the importance of recycling in the past.', tr: 'İnsanlar geçmişte geri dönüşümün önemini çoğunlukla göz ardı etti.' },
      { en: 'We went hiking in the forest and picked up the plastic rubbish.', tr: 'Ormanda yürüyüşe gittik ve plastik çöpleri topladık.' },
      { en: 'The factory reduced its smoke after the new energy project.', tr: 'Fabrika yeni enerji projesinden sonra dumanını azalttı.' },
      { en: 'They didn\'t recycle the plastic because the bin was far away.', tr: 'Çöp kutusu uzak olduğu için plastiği geri dönüştürmediler.' },
      { en: 'Did you plant a tree during the school project last spring?', tr: 'Geçen ilkbaharda okul projesinde ağaç diktin mi?' },
      { en: 'The heat increased and destroyed many plants in the national park.', tr: 'Sıcaklık arttı ve millî parktaki birçok bitkiyi yok etti.' }
    ],
    pitfallTr: 'Olumsuz cümlede ve soruda fiil geçmiş biçimine girmez: "We didn\'t went" değil, "We didn\'t go" denir.'
  },
  {
    id: 626,
    module: 'maarif',
    grade: 6,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Çevre Sorunları',
    titleEn: 'Question tags for The Simple Past Tense (irregular verbs)',
    titleTr: 'Soru Ekleri: Düzensiz Fiillerle Geçmiş Zaman',
    explanationTr: 'Düzensiz bir fiilin geçmiş biçimini taşıyan cümleyi onaylatır. Fiil düzensiz olsa da ek yine "didn\'t + zamir" olur.',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['Olumlu', 'didn\'t + zamir', 'We went hiking last weekend, didn\'t we?'],
        ['Olumsuz', 'did + zamir', 'They didn\'t take the rubbish from the camp, did they?'],
        ['Fiil yalına döner', 'went → go · took → take', 'She took photos, didn\'t she?'],
        ['Dikkat', 'ekte düzensiz biçim kullanılmaz', 'We went, didn\'t we?']
      ]
    },
    usageTr: [
      { use: 'Olumlu cümleyi onaylatmak', example: 'We went hiking in the forest, didn\'t we?' },
      { use: 'Olumsuz cümleyi sormak', example: 'They didn\'t take the rubbish from the camp, did they?' },
      { use: 'Düzensiz fiili yalına çevirmek', example: 'She made a poster about pollution, didn\'t she?' }
    ],
    examples: [
      { en: 'We went hiking in the forest last weekend, didn\'t we?', tr: 'Geçen hafta sonu ormanda yürüyüşe gittik, değil mi?' },
      { en: 'They didn\'t take the plastic rubbish home, did they?', tr: 'Plastik çöpü eve götürmediler, değil mi?' },
      { en: 'She made a poster about pollution for the project, didn\'t she?', tr: 'Proje için kirlilik hakkında bir afiş yaptı, değil mi?' },
      { en: 'The storm made the roads very wet last night, didn\'t it?', tr: 'Fırtına dün gece yolları çok ıslattı, değil mi?' },
      { en: 'He didn\'t see the smoke because the camp was far away, did he?', tr: 'Kamp uzak olduğu için dumanı görmedi, değil mi?' },
      { en: 'We took our rubbish home after the camp, didn\'t we?', tr: 'Kamptan sonra çöpümüzü eve götürdük, değil mi?' }
    ],
    pitfallTr: 'Soru ekinde düzensiz biçim kullanılmaz: "We went, didn\'t we?" denir; "didn\'t we went?" yanlıştır.'
  },
  {
    id: 627,
    module: 'maarif',
    grade: 6,
    unitNum: 7,
    unitTitleTr: 'Doğada Yaşam & Çevre Sorunları',
    titleEn: 'Must and have to for obligation',
    titleTr: 'Zorunluluk: Must ve Have To',
    explanationTr: 'Zorunluluğu anlatır. Zorunluluk konuşanın kendi kararıysa "must", dışarıdan bir kural ya da koşuldan geliyorsa "have to" seçilir.',
    formTable: {
      head: ['Yapı', 'Nereden gelir', 'Örnek'],
      rows: [
        ['must', 'konuşanın kendi kararı', 'We must reduce plastic rubbish.'],
        ['have to', 'dış kural ya da koşul', 'We have to recycle at school.'],
        ['he / she / it', 'has to', 'She has to take the bus to the camp.'],
        ['Olumsuz', 'mustn\'t yasak · don\'t have to gerek yok', 'You mustn\'t drop rubbish here.'],
        ['Soru', 'Do / Does + özne + have to …?', 'Do we have to bring reusable bottles?']
      ]
    },
    usageTr: [
      { use: 'Kendi kararını söylemek', example: 'We must reduce plastic rubbish to protect life in the ocean.' },
      { use: 'Kuraldan gelen zorunluluğu söylemek', example: 'We have to recycle the paper at school.' },
      { use: 'Yasağı söylemek', example: 'You mustn\'t drop rubbish in the national park.' }
    ],
    examples: [
      { en: 'We must reduce plastic rubbish to protect life in the ocean.', tr: 'Okyanustaki yaşamı korumak için plastik çöpü azaltmalıyız.' },
      { en: 'We have to recycle the paper at school because it is a rule.', tr: 'Okulda kâğıdı geri dönüştürmek zorundayız çünkü bu bir kural.' },
      { en: 'You mustn\'t drop rubbish in the national park.', tr: 'Millî parkta çöp atmamalısın.' },
      { en: 'She has to take the bus because the camp is far away.', tr: 'Kamp uzak olduğu için otobüse binmek zorunda.' },
      { en: 'Do we have to bring reusable bottles for the hiking trip?', tr: 'Yürüyüş gezisi için yeniden kullanılabilir şişe getirmek zorunda mıyız?' },
      { en: 'We don\'t have to buy new plastic, so we reuse the old one.', tr: 'Yeni plastik almak zorunda değiliz, bu yüzden eskisini yeniden kullanırız.' }
    ],
    pitfallTr: '"mustn\'t" ile "don\'t have to" aynı şey değildir: "You mustn\'t drop rubbish." yasaktır, "You don\'t have to come." ise gerekli değil demektir.'
  },
  {
    id: 628,
    module: 'maarif',
    grade: 6,
    unitNum: 8,
    unitTitleTr: 'Evrende Yaşam, Gezegenler & Gelecek',
    titleEn: 'Be going to Future Tense',
    titleTr: 'Be Going To: Planlanan Gelecek',
    explanationTr: 'Önceden verilmiş niyetleri ve belirtisi görülen olayları anlatır. Niyet varsa "be going to", saati belli bir randevu varsa şimdiki zaman biçimi seçilir.',
    formTable: {
      head: ['Cümle', 'Kalıp', 'Örnek'],
      rows: [
        ['Olumlu', 'am / is / are + going to + yalın fiil', 'Scientists are going to build a space station.'],
        ['Olumsuz', 'am not / isn\'t / aren\'t + going to', 'We aren\'t going to visit Mars this year.'],
        ['Soru', 'Am / Is / Are + özne + going to …?', 'Are you going to study technology?'],
        ['Belirti var', 'gökyüzü karardıysa', 'Look at the sky! It is going to rain.'],
        ['Zaman sözcükleri', 'tomorrow · next year · in two days', 'We are going to start the project next week.']
      ]
    },
    usageTr: [
      { use: 'Önceden verilmiş kararı söylemek', example: 'Scientists are going to build new space stations near the moon.' },
      { use: 'Belirtiye bakarak söylemek', example: 'Look at the dark sky! A storm is going to start soon.' },
      { use: 'Planı sormak', example: 'Are you going to work on the technology project tomorrow?' }
    ],
    examples: [
      { en: 'Scientists are going to build new space stations near the moon.', tr: 'Bilim insanları ayın yakınında yeni uzay istasyonları kuracak.' },
      { en: 'Look at the dark sky! A thunderstorm is going to start soon.', tr: 'Kararan gökyüzüne bak! Birazdan gök gürültülü fırtına başlayacak.' },
      { en: 'We aren\'t going to visit the museum because the weather is stormy.', tr: 'Hava fırtınalı olduğu için müzeyi ziyaret etmeyeceğiz.' },
      { en: 'Are you going to study technology at university?', tr: 'Üniversitede teknoloji okuyacak mısın?' },
      { en: 'Yes, I am. I am going to work on space projects.', tr: 'Evet, okuyacağım. Uzay projelerinde çalışacağım.' },
      { en: 'The experts are going to measure the distance to Mars.', tr: 'Uzmanlar Mars’a olan uzaklığı ölçecek.' }
    ],
    pitfallTr: '"I going to study" ya da "I am going to studying" denmez. Başta "am / is / are" bulunur ve "going to" dan sonra fiil yalın gelir.'
  },
  {
    id: 629,
    module: 'maarif',
    grade: 6,
    unitNum: 8,
    unitTitleTr: 'Evrende Yaşam, Gezegenler & Gelecek',
    titleEn: 'The Simple Future Tense (prediction)',
    titleTr: 'Will: Tahmin ve Anlık Karar',
    explanationTr: 'Gelecekle ilgili tahminleri ve o anda verilen kararları anlatır. Elde bir plan yoksa, yalnız bir beklenti varsa "will" seçilir.',
    formTable: {
      head: ['Kullanım', 'Kalıp', 'Örnek'],
      rows: [
        ['Tahmin', 'will + yalın fiil', 'I think new planets will have water.'],
        ['Anlık karar', 'will + yalın fiil', 'It is cold. I will close the window.'],
        ['Olumsuz', 'won\'t + yalın fiil', 'The population won\'t decrease soon.'],
        ['Soru', 'Will + özne + yalın fiil?', 'Will people live on Mars one day?'],
        ['Sık kullanılanlar', 'I think · maybe · probably', 'I think the storm will stop soon.']
      ]
    },
    usageTr: [
      { use: 'Tahmin yapmak', example: 'I think new planets will have conditions suitable for life.' },
      { use: 'Anlık karar vermek', example: 'The room is dark. I will turn on the light.' },
      { use: 'Geleceği sormak', example: 'Will people live on another planet one day?' }
    ],
    examples: [
      { en: 'I think new planets will have the right conditions for life.', tr: 'Bence yeni gezegenlerde yaşam için uygun koşullar olacak.' },
      { en: 'Scientists hope that technology will solve the energy problem in the future.', tr: 'Bilim insanları teknolojinin gelecekte enerji sorununu çözeceğini umuyor.' },
      { en: 'The storm won\'t stop before midnight, so we will stay at home.', tr: 'Fırtına gece yarısından önce dinmeyecek, bu yüzden evde kalacağız.' },
      { en: 'Will people live on Mars one day?', tr: 'İnsanlar bir gün Mars’ta yaşayacak mı?' },
      { en: 'Maybe they will, but the distance is still a big problem.', tr: 'Belki yaşarlar ama uzaklık hâlâ büyük bir sorun.' },
      { en: 'The room is dark, so I will turn on the light.', tr: 'Oda karanlık, bu yüzden ışığı açacağım.' }
    ],
    pitfallTr: 'Plan önceden yapıldıysa "will" değil "be going to" kullanılır: "We are going to start the project tomorrow." Tahmin ya da anlık karar için "will" gelir.'
  },
  {
    id: 630,
    module: 'maarif',
    grade: 6,
    unitNum: 8,
    unitTitleTr: 'Evrende Yaşam, Gezegenler & Gelecek',
    titleEn: 'Question tags for future tenses',
    titleTr: 'Soru Ekleri: Gelecek Zaman',
    explanationTr: 'Gelecekle ilgili bir cümleyi onaylatır. Ek, cümledeki yardımcı fiille kurulur: "will" varsa "won\'t", "going to" varsa "am / is / are".',
    formTable: {
      head: ['Cümle', 'Soru eki', 'Örnek'],
      rows: [
        ['will, olumlu', 'won\'t + zamir', 'The Earth will become warmer, won\'t it?'],
        ['will, olumsuz', 'will + zamir', 'The storm won\'t stop soon, will it?'],
        ['going to, olumlu', 'isn\'t / aren\'t + zamir', 'They are going to build a station, aren\'t they?'],
        ['going to, olumsuz', 'is / are + zamir', 'She isn\'t going to come, is she?']
      ]
    },
    usageTr: [
      { use: 'Tahmini onaylatmak', example: 'The Earth will become warmer if we don\'t act, won\'t it?' },
      { use: 'Planı onaylatmak', example: 'They are going to build a new station, aren\'t they?' },
      { use: 'Olumsuz cümleyi sormak', example: 'The storm won\'t stop before midnight, will it?' }
    ],
    examples: [
      { en: 'The Earth will become warmer if we don\'t act quickly, won\'t it?', tr: 'Hızlı davranmazsak Dünya ısınacak, değil mi?' },
      { en: 'The storm won\'t stop before midnight, will it?', tr: 'Fırtına gece yarısından önce dinmeyecek, değil mi?' },
      { en: 'They are going to build a new station near the moon, aren\'t they?', tr: 'Ayın yakınında yeni bir istasyon kuracaklar, değil mi?' },
      { en: 'She isn\'t going to study technology at university, is she?', tr: 'Üniversitede teknoloji okumayacak, değil mi?' },
      { en: 'People will live on another planet one day, won\'t they?', tr: 'İnsanlar bir gün başka bir gezegende yaşayacak, değil mi?' },
      { en: 'We are going to finish the project before Friday, aren\'t we?', tr: 'Projeyi cumadan önce bitireceğiz, değil mi?' }
    ],
    pitfallTr: 'Ek cümlenin kendi yardımcı fiilini kullanır: "will" varsa "won\'t it?", "going to" varsa "aren\'t they?" denir. İkisi karıştırılmaz.'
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
  { id: 51005, grammarPointId: 510, prompt: 'This dictionary is new. I bought _____ yesterday.', options: [ { text: 'it', correct: true }, { text: 'its', correct: false }, { text: 'is', correct: false }, { text: 'these', correct: false } ], explanationTr: 'Bir eşyadan bahsederken nesne zamiri "it" kullanılır.' },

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
  { id: 51605, grammarPointId: 516, prompt: '"Onların üniformaları mavi." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Their uniforms are blue.', correct: true }, { text: 'They uniforms are blue.', correct: false }, { text: 'Them uniforms are blue.', correct: false }, { text: 'Theirs uniforms are blue.', correct: false } ], explanationTr: '"They" için iyelik sıfatı "their"dir.' },

  // ---------- 517: Present Progressive Tense ----------
  { id: 51701, grammarPointId: 517, prompt: 'Look! My brother _____ (fish) at the lake now.', options: [ { text: 'is fishing', correct: true }, { text: 'fishes', correct: false }, { text: 'fish', correct: false }, { text: 'are fishing', correct: false } ], explanationTr: '"Now" şu anda olan bir eylemi gösterir; tekil özne "my brother" ile "is fishing" kullanılır.' },
  { id: 51702, grammarPointId: 517, prompt: 'We _____ a picnic at the beach at the moment.', options: [ { text: 'are having', correct: true }, { text: 'have', correct: false }, { text: 'having', correct: false }, { text: 'is having', correct: false } ], explanationTr: '"At the moment" şu anı gösterir; "we" ile "are having" kullanılır.' },
  { id: 51703, grammarPointId: 517, prompt: 'I _____ the guitar now.', options: [ { text: 'am playing', correct: true }, { text: 'play', correct: false }, { text: 'plays', correct: false }, { text: 'is playing', correct: false } ], explanationTr: '"I" ile şimdiki zamanda "am playing" kullanılır.' },
  { id: 51704, grammarPointId: 517, prompt: '"O (kız) şu anda bisiklet sürüyor." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'She is riding a bicycle now.', correct: true }, { text: 'She rides a bicycle now.', correct: false }, { text: 'She are riding a bicycle now.', correct: false }, { text: 'She riding a bicycle now.', correct: false } ], explanationTr: '"She" ile şimdiki zamanda "is riding" kullanılır, "am/are" değil.' },
  { id: 51705, grammarPointId: 517, prompt: 'Look! The children _____ (swim) in the sea now.', options: [ { text: 'are swimming', correct: true }, { text: 'are swiming', correct: false }, { text: 'are swims', correct: false }, { text: 'swim', correct: false } ], explanationTr: '"Swim" fiiline "-ing" eklerken son harf ikilenir: "swimming".' },

  // ---------- 518: Present Progressive vs Present Simple ----------
  { id: 51801, grammarPointId: 518, prompt: 'My father always cooks dinner, but today Mum _____ (cook) dinner.', options: [ { text: 'is cooking', correct: true }, { text: 'cooks', correct: false }, { text: 'cook', correct: false }, { text: 'are cooking', correct: false } ], explanationTr: '"Today" bugüne özel, geçici bir durumu gösterir; bu yüzden şimdiki zaman "is cooking" kullanılır.' },
  { id: 51802, grammarPointId: 518, prompt: 'We _____ (go) camping every summer.', options: [ { text: 'go', correct: true }, { text: 'are going', correct: false }, { text: 'goes', correct: false }, { text: 'going', correct: false } ], explanationTr: '"Every summer" alışılmış bir durumu gösterir; bu yüzden geniş zaman "go" kullanılır.' },
  { id: 51803, grammarPointId: 518, prompt: 'Listen! Someone _____ (play) the piano in the next room right now.', options: [ { text: 'is playing', correct: true }, { text: 'plays', correct: false }, { text: 'play', correct: false }, { text: 'are playing', correct: false } ], explanationTr: '"Right now" şu anı gösterir ve "someone" tekildir; bu yüzden "is playing" kullanılır.' },
  { id: 51804, grammarPointId: 518, prompt: '"Genelde kutu oyunu oynarım ama şu anda dans ediyorum." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'I usually play board games, but now I am dancing.', correct: true }, { text: 'I usually play board games, but now I dance.', correct: false }, { text: 'I am usually playing board games, but now I dance.', correct: false }, { text: 'I usually am playing board games, but now I am dancing.', correct: false } ], explanationTr: '"Usually" ile geniş zaman, "now" ile şimdiki zaman kullanılır.' },
  { id: 51805, grammarPointId: 518, prompt: "Dad doesn't usually ride a bicycle, but he _____ (ride) one to the festival today.", options: [ { text: 'is riding', correct: true }, { text: 'rides', correct: false }, { text: 'ride', correct: false }, { text: 'are riding', correct: false } ], explanationTr: '"Doesn\'t usually... but today" geçici, o anlık bir durumu gösterir; bu yüzden "is riding" kullanılır.' },

  // ---------- 519: Question tags (Present Progressive) ----------
  { id: 51901, grammarPointId: 519, prompt: 'You are swimming in the pool, _____?', options: [ { text: "aren't you", correct: true }, { text: 'are you', correct: false }, { text: "isn't you", correct: false }, { text: "don't you", correct: false } ], explanationTr: 'Cümle olumlu olduğu için soru eki olumsuz olur: "aren\'t you?"' },
  { id: 51902, grammarPointId: 519, prompt: 'He is taking photographs at the museum, _____?', options: [ { text: "isn't he", correct: true }, { text: 'is he', correct: false }, { text: "doesn't he", correct: false }, { text: "aren't he", correct: false } ], explanationTr: '"He is" olumlu cümlesinin soru eki "isn\'t he?" olur.' },
  { id: 51903, grammarPointId: 519, prompt: "They aren't playing football now, _____?", options: [ { text: 'are they', correct: true }, { text: "aren't they", correct: false }, { text: 'do they', correct: false }, { text: 'is they', correct: false } ], explanationTr: 'Cümle olumsuz olduğu için soru eki olumlu olur: "are they?"' },
  { id: 51904, grammarPointId: 519, prompt: '"Sen dans ediyorsun, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: "You are dancing, aren't you?", correct: true }, { text: 'You are dancing, are you?', correct: false }, { text: "You dance, aren't you?", correct: false }, { text: "You are dancing, don't you?", correct: false } ], explanationTr: 'Şimdiki zamanda soru eki "to be" fiiliyle kurulur: "aren\'t you?"' },
  { id: 51905, grammarPointId: 519, prompt: 'We are having a picnic, _____?', options: [ { text: "aren't we", correct: true }, { text: 'are we', correct: false }, { text: "isn't we", correct: false }, { text: "don't we", correct: false } ], explanationTr: '"We are" olumlu cümlesinin soru eki "aren\'t we?" olur.' },

  // ---------- 520: Comparatives of Adjectives ----------
  { id: 52001, grammarPointId: 520, prompt: 'The tower is _____ than the old mosque. (tall)', options: [ { text: 'taller', correct: true }, { text: 'more tall', correct: false }, { text: 'tallest', correct: false }, { text: 'tall', correct: false } ], explanationTr: 'Kısa sıfatlara karşılaştırma yaparken "-er" ekleriz: "taller".' },
  { id: 52002, grammarPointId: 520, prompt: 'This street is _____ than that narrow one. (wide)', options: [ { text: 'wider', correct: true }, { text: 'more wide', correct: false }, { text: 'widest', correct: false }, { text: 'wide', correct: false } ], explanationTr: '"Wide" kısa bir sıfattır, karşılaştırma için "-er" alır: "wider".' },
  { id: 52003, grammarPointId: 520, prompt: 'The new shop is _____ than the ancient castle. (modern)', options: [ { text: 'more modern', correct: true }, { text: 'moderner', correct: false }, { text: 'modernest', correct: false }, { text: 'modern', correct: false } ], explanationTr: 'Uzun sıfatlarda karşılaştırma için önüne "more" koyarız: "more modern".' },
  { id: 52004, grammarPointId: 520, prompt: 'My neighbourhood is _____ than the city centre. (good)', options: [ { text: 'better', correct: true }, { text: 'gooder', correct: false }, { text: 'more good', correct: false }, { text: 'best', correct: false } ], explanationTr: '"Good" kuralsız bir sıfattır, karşılaştırma hâli "better"dir.' },
  { id: 52005, grammarPointId: 520, prompt: '"Bu meydan, o parktan daha kalabalık." cümlesinin İngilizcesi hangisidir? (crowded)', options: [ { text: 'This square is more crowded than that park.', correct: true }, { text: 'This square is crowdeder than that park.', correct: false }, { text: 'This square is the most crowded than that park.', correct: false }, { text: 'This square is crowded than that park.', correct: false } ], explanationTr: '"Crowded" uzun bir sıfattır, karşılaştırma için "more crowded" kullanılır.' },

  // ---------- 521: Possessive 's ----------
  { id: 52101, grammarPointId: 521, prompt: '"Ali\'nin dairesi büyük." cümlesinin İngilizcesi hangisidir?', options: [ { text: "Ali's flat is big.", correct: true }, { text: 'Alis flat is big.', correct: false }, { text: 'Ali is flat big.', correct: false }, { text: 'The Ali flat is big.', correct: false } ], explanationTr: 'Sahiplik için ismin sonuna kesme işareti ve "s" ekleriz: "Ali\'s".' },
  { id: 52102, grammarPointId: 521, prompt: 'My _____ balcony has a lot of flowers. (neighbour)', options: [ { text: "neighbour's", correct: true }, { text: 'neighbours', correct: false }, { text: "neighbors's", correct: false }, { text: 'neighbour is', correct: false } ], explanationTr: 'Tekil bir komşudan bahsederken "neighbour\'s" kullanılır.' },
  { id: 52103, grammarPointId: 521, prompt: 'The _____ museum is very old. (town)', options: [ { text: "town's", correct: true }, { text: 'towns', correct: false }, { text: 'town', correct: false }, { text: "towns'", correct: false } ], explanationTr: 'Tekil "town" kelimesine iyelik eklerken "town\'s" kullanılır.' },
  { id: 52104, grammarPointId: 521, prompt: 'Hangi cümle çoğul iyelik takısı açısından doğru yazılmıştır?', options: [ { text: "The neighbours' garden is nice.", correct: true }, { text: "The neighbour's' garden is nice.", correct: false }, { text: "The neighbours's garden is nice.", correct: false }, { text: 'The neighbour garden is nice.', correct: false } ], explanationTr: 'Çoğul isimlerde sadece kesme işareti eklenir: "neighbours\'".' },
  { id: 52105, grammarPointId: 521, prompt: '_____ bedroom is next to the kitchen. (my sister - tek kız kardeş)', options: [ { text: "My sister's", correct: true }, { text: 'My sisters', correct: false }, { text: 'My sister is', correct: false }, { text: "My sisters'", correct: false } ], explanationTr: 'Tek bir kız kardeşten bahsedildiği için tekil iyelik takısı "sister\'s" kullanılır.' },

  // ---------- 522: Present Simple Tense ----------
  { id: 52201, grammarPointId: 522, prompt: 'The bus _____ (stop) at the corner every morning.', options: [ { text: 'stops', correct: true }, { text: 'stop', correct: false }, { text: 'stopping', correct: false }, { text: 'stopped', correct: false } ], explanationTr: '"The bus" tekil özne olduğu için fiile "-s" ekleriz: "stops".' },
  { id: 52202, grammarPointId: 522, prompt: 'My family _____ (live) in a quiet flat near the coast.', options: [ { text: 'lives', correct: true }, { text: 'live', correct: false }, { text: 'living', correct: false }, { text: 'lived', correct: false } ], explanationTr: '"My family" tekil bir özne olarak kabul edilir, fiile "-s" eklenir.' },
  { id: 52203, grammarPointId: 522, prompt: 'She _____ (walk) to the art gallery on Sundays.', options: [ { text: 'walks', correct: true }, { text: 'walk', correct: false }, { text: 'walking', correct: false }, { text: 'walked', correct: false } ], explanationTr: '"She" ile fiile "-s" ekleriz: "walks".' },
  { id: 52204, grammarPointId: 522, prompt: '"Çocuklar her gün parkta oynar." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The children play in the park every day.', correct: true }, { text: 'The children plays in the park every day.', correct: false }, { text: 'The children playing in the park every day.', correct: false }, { text: 'The children are play in the park every day.', correct: false } ], explanationTr: '"The children" çoğul özne olduğu için fiile "-s" eklenmez.' },
  { id: 52205, grammarPointId: 522, prompt: 'My neighbours _____ (go) to the gym every week.', options: [ { text: 'go', correct: true }, { text: 'goes', correct: false }, { text: 'going', correct: false }, { text: 'went', correct: false } ], explanationTr: 'Çoğul özne "my neighbours" ile fiile "-s" eklenmez.' },

  // ---------- 523: There is / There are ----------
  { id: 52301, grammarPointId: 523, prompt: 'There _____ a sofa in the living room.', options: [ { text: 'is', correct: true }, { text: 'are', correct: false }, { text: 'am', correct: false }, { text: 'be', correct: false } ], explanationTr: 'Tekil bir eşya için "there is" kullanılır.' },
  { id: 52302, grammarPointId: 523, prompt: 'There _____ two shops on the corner.', options: [ { text: 'are', correct: true }, { text: 'is', correct: false }, { text: 'has', correct: false }, { text: 'be', correct: false } ], explanationTr: 'Çoğul nesneler için "there are" kullanılır.' },
  { id: 52303, grammarPointId: 523, prompt: '"Mutfakta bir buzdolabı var." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'There is a fridge in the kitchen.', correct: true }, { text: 'There are a fridge in the kitchen.', correct: false }, { text: 'It is a fridge in the kitchen.', correct: false }, { text: 'There has a fridge in the kitchen.', correct: false } ], explanationTr: 'Tekil bir eşya için "there is" kullanılır.' },
  { id: 52304, grammarPointId: 523, prompt: 'There _____ five flats in this building.', options: [ { text: 'are', correct: true }, { text: 'is', correct: false }, { text: 'was', correct: false }, { text: 'am', correct: false } ], explanationTr: '"Five flats" çoğul olduğu için "there are" kullanılır.' },
  { id: 52305, grammarPointId: 523, prompt: 'Is there a garden behind the flat?', options: [ { text: 'Yes, there is.', correct: true }, { text: 'Yes, there are.', correct: false }, { text: 'Yes, it is.', correct: false }, { text: 'Yes, there do.', correct: false } ], explanationTr: '"Is there...?" sorusuna "Yes, there is." şeklinde cevap veririz.' },

  // ---------- 524: Modal "Can" (permission) ----------
  { id: 52401, grammarPointId: 524, prompt: '_____ I have the menu, please? (izin isteme)', options: [ { text: 'Can', correct: true }, { text: 'Must', correct: false }, { text: 'Do', correct: false }, { text: 'Are', correct: false } ], explanationTr: 'Bir restoranda izin isterken "can" kullanılır: "Can I have...?"' },
  { id: 52402, grammarPointId: 524, prompt: 'Waiter, _____ I order the soup now? (izin isteme)', options: [ { text: 'can', correct: true }, { text: 'must', correct: false }, { text: 'does', correct: false }, { text: 'am', correct: false } ], explanationTr: 'Garsondan izin isterken "can" kullanılır.' },
  { id: 52403, grammarPointId: 524, prompt: '"Bir çatal alabilir miyim, lütfen?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Can I have a fork, please?', correct: true }, { text: 'Do I have a fork, please?', correct: false }, { text: 'Am I have a fork, please?', correct: false }, { text: 'Must I have a fork, please?', correct: false } ], explanationTr: 'Nazikçe izin isterken "Can I have...?" kalıbı kullanılır.' },
  { id: 52404, grammarPointId: 524, prompt: 'Mum says, "Yes, _____ have a dessert." (izin verme)', options: [ { text: 'you can', correct: true }, { text: 'you must', correct: false }, { text: 'you do', correct: false }, { text: 'you are', correct: false } ], explanationTr: 'İzin verirken "you can" kullanılır.' },
  { id: 52405, grammarPointId: 524, prompt: 'A: Can we book a table for tonight? B: Yes, you _____.', options: [ { text: 'can', correct: true }, { text: 'must', correct: false }, { text: 'do', correct: false }, { text: 'are', correct: false } ], explanationTr: '"Can" ile sorulan izin sorusuna "Yes, you can." şeklinde cevap veririz.' },

  // ---------- 525: Modal "Have got / Has got" ----------
  { id: 52501, grammarPointId: 525, prompt: 'This restaurant _____ a great chef. (it)', options: [ { text: 'has got', correct: true }, { text: 'have got', correct: false }, { text: 'has get', correct: false }, { text: 'have get', correct: false } ], explanationTr: '"It" ile "has got" kullanılır.' },
  { id: 52502, grammarPointId: 525, prompt: 'We _____ a table for four people. (we)', options: [ { text: 'have got', correct: true }, { text: 'has got', correct: false }, { text: 'haves got', correct: false }, { text: 'have gets', correct: false } ], explanationTr: '"We" ile "have got" kullanılır.' },
  { id: 52503, grammarPointId: 525, prompt: "They _____ any bread left. (olumsuz)", options: [ { text: "haven't got", correct: true }, { text: "hasn't got", correct: false }, { text: "don't got", correct: false }, { text: 'not have got', correct: false } ], explanationTr: '"They" ile olumsuz hâl "haven\'t got" şeklindedir.' },
  { id: 52504, grammarPointId: 525, prompt: '"Onun (kız) güzel bir mutfağı var." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'She has got a nice kitchen.', correct: true }, { text: 'She have got a nice kitchen.', correct: false }, { text: 'She has get a nice kitchen.', correct: false }, { text: 'She is got a nice kitchen.', correct: false } ], explanationTr: '"She" ile "has got" kullanılır.' },
  { id: 52505, grammarPointId: 525, prompt: 'A: Has the chef got a new recipe? B: Yes, he _____.', options: [ { text: 'has', correct: true }, { text: 'have', correct: false }, { text: 'does', correct: false }, { text: 'is', correct: false } ], explanationTr: '"Has...got?" sorusuna "Yes, he has." şeklinde cevap veririz.' },

  // ---------- 526: Countable and Uncountable Nouns ----------
  { id: 52601, grammarPointId: 526, prompt: 'There is _____ sugar in the jar.', options: [ { text: 'some', correct: true }, { text: 'a', correct: false }, { text: 'two', correct: false }, { text: 'many', correct: false } ], explanationTr: '"Sugar" sayılamayan bir isimdir, önüne "some" gelir, "a/two/many" ile kullanılmaz.' },
  { id: 52602, grammarPointId: 526, prompt: 'I would like _____ biscuits, please.', options: [ { text: 'two', correct: true }, { text: 'much', correct: false }, { text: 'a', correct: false }, { text: 'little', correct: false } ], explanationTr: '"Biscuit" sayılabilen bir isimdir ve çoğul hâlde sayı ile kullanılabilir: "two biscuits".' },
  { id: 52603, grammarPointId: 526, prompt: '_____ sugar do we need for the recipe?', options: [ { text: 'How much', correct: true }, { text: 'How many', correct: false }, { text: 'How', correct: false }, { text: 'What', correct: false } ], explanationTr: 'Sayılamayan isimlerin miktarını sorarken "How much" kullanılır.' },
  { id: 52604, grammarPointId: 526, prompt: '_____ tomatoes are in the salad?', options: [ { text: 'How many', correct: true }, { text: 'How much', correct: false }, { text: 'How', correct: false }, { text: 'What', correct: false } ], explanationTr: 'Sayılabilen çoğul isimlerin miktarını sorarken "How many" kullanılır.' },
  { id: 52605, grammarPointId: 526, prompt: 'Hangi kelime sayılamayan (uncountable) bir isimdir?', options: [ { text: 'bread', correct: true }, { text: 'biscuit', correct: false }, { text: 'plate', correct: false }, { text: 'tomato', correct: false } ], explanationTr: '"Bread" tek tek sayılamayan bir isimdir; "biscuit, plate, tomato" sayılabilir.' },
  { id: 52606, grammarPointId: 526, prompt: 'The market is full. There are _____ tomatoes.', options: [ { text: 'a lot of', correct: true }, { text: 'much', correct: false }, { text: 'any', correct: false }, { text: 'a', correct: false } ], explanationTr: '"Tomatoes" çoğul bir isimdir. Çok olduğunu olumlu cümlede "a lot of" ile söyleriz; "much" çoğul isimle kullanılmaz.' },
  { id: 52607, grammarPointId: 526, prompt: 'This cake is very sweet. There is _____ sugar in it.', options: [ { text: 'a lot of', correct: true }, { text: 'many', correct: false }, { text: 'a', correct: false }, { text: 'two', correct: false } ], explanationTr: '"A lot of" sayılamayan isimlerle de kullanılır; "many, a, two" "sugar" ile kullanılmaz.' },
  { id: 52608, grammarPointId: 526, prompt: 'There _____ a lot of milk in the bottle.', options: [ { text: 'is', correct: true }, { text: 'are', correct: false }, { text: 'have', correct: false }, { text: 'am', correct: false } ], explanationTr: 'Fiili isim belirler: "milk" sayılamaz, bu yüzden "There is a lot of milk" deriz.' },
  { id: 52609, grammarPointId: 526, prompt: '"Buzdolabında bir sürü yumurta var." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'There are a lot of eggs in the fridge.', correct: true }, { text: 'There is a lot of eggs in the fridge.', correct: false }, { text: 'There are a lot eggs in the fridge.', correct: false }, { text: 'There are any eggs in the fridge.', correct: false } ], explanationTr: '"Eggs" çoğul olduğu için "There are" gelir; "a lot of" kalıbında "of" unutulmaz.' },
  { id: 52610, grammarPointId: 526, prompt: "We can't make lemonade. We haven't got _____ lemons.", options: [ { text: 'any', correct: true }, { text: 'some', correct: false }, { text: 'much', correct: false }, { text: 'a', correct: false } ], explanationTr: 'Olumsuz cümlede "hiç" anlamında "any" kullanılır.' },

  // ---------- 527: Modal "Can" (ability) ----------
  { id: 52701, grammarPointId: 527, prompt: 'A cheetah _____ run very fast. (yetenek)', options: [ { text: 'can', correct: true }, { text: 'must', correct: false }, { text: 'does', correct: false }, { text: 'is', correct: false } ], explanationTr: 'Bir hayvanın yeteneğini anlatırken "can" kullanılır.' },
  { id: 52702, grammarPointId: 527, prompt: "Penguins _____ fly, but they can swim well. (olumsuz yetenek)", options: [ { text: "can't", correct: true }, { text: "mustn't", correct: false }, { text: "doesn't", correct: false }, { text: "aren't", correct: false } ], explanationTr: 'Penguenlerin uçamama yeteneği için "can\'t" kullanılır. "Penguins" çoğul bir özne olduğu için tekil fiil hâli "doesn\'t" ile kullanılamaz.' },
  { id: 52703, grammarPointId: 527, prompt: '"Goriller ağaçlara tırmanabilir." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Gorillas can climb trees.', correct: true }, { text: 'Gorillas must climb trees.', correct: false }, { text: 'Gorillas climbs trees.', correct: false }, { text: 'Gorillas are climb trees.', correct: false } ], explanationTr: 'Yetenek anlatırken "can" kullanılır, fiil yalın hâlde kalır.' },
  { id: 52704, grammarPointId: 527, prompt: "Sharks _____ swim fast, but they can't breathe on land.", options: [ { text: 'can', correct: true }, { text: 'must', correct: false }, { text: 'do', correct: false }, { text: 'are', correct: false } ], explanationTr: 'Köpekbalıklarının yüzme yeteneği için "can" kullanılır.' },
  { id: 52705, grammarPointId: 527, prompt: 'Hangi cümle bir yeteneği anlatır?', options: [ { text: 'Elephants can swim in rivers.', correct: true }, { text: 'Visitors must stay away from lions.', correct: false }, { text: 'Where do zebras live?', correct: false }, { text: 'Tigers are bigger than cats.', correct: false } ], explanationTr: '"Can swim" fillerin yapabildiği bir şeyi, yani yeteneği anlatır.' },

  // ---------- 528: Modal "Must" (external obligation) ----------
  { id: 52801, grammarPointId: 528, prompt: 'Visitors _____ stay away from the wild animals. (park kuralı)', options: [ { text: 'must', correct: true }, { text: 'can', correct: false }, { text: 'do', correct: false }, { text: 'are', correct: false } ], explanationTr: 'Bir kuraldan gelen zorunluluk için "must" kullanılır.' },
  { id: 52802, grammarPointId: 528, prompt: 'You _____ not feed the bears in the forest. It is a park rule.', options: [ { text: 'must', correct: true }, { text: 'is', correct: false }, { text: 'am', correct: false }, { text: 'are', correct: false } ], explanationTr: 'Park kuralından gelen bir zorunluluk için "must not" kullanılır. "You" ile "is" asla kullanılmaz, bu seçenek hiçbir şekilde doğru bir cümle oluşturmaz.' },
  { id: 52803, grammarPointId: 528, prompt: '"Ziyaretçiler kapıyı kapatmalı (kural)." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Visitors must close the gate.', correct: true }, { text: 'Visitors can close the gate.', correct: false }, { text: 'Visitors closes the gate.', correct: false }, { text: 'Visitors are close the gate.', correct: false } ], explanationTr: 'Bir kuraldan gelen zorunluluk için "must" kullanılır.' },
  { id: 52804, grammarPointId: 528, prompt: 'According to the park rules, tourists _____ keep a safe distance from the crocodiles.', options: [ { text: 'must', correct: true }, { text: 'can', correct: false }, { text: 'do', correct: false }, { text: 'is', correct: false } ], explanationTr: '"According to the rules" bir kuraldan gelen zorunluluğu gösterir; "must" kullanılır.' },
  { id: 52805, grammarPointId: 528, prompt: 'Hangi cümle bir kuraldan gelen zorunluluğu anlatır?', options: [ { text: 'All visitors must wear a helmet in the national park.', correct: true }, { text: 'A giraffe can run fast.', correct: false }, { text: 'Where do eagles live?', correct: false }, { text: 'The lion is stronger than the wolf.', correct: false } ], explanationTr: '"Must wear" bir kuraldan gelen zorunluluğu anlatır.' },

  // ---------- 529: Wh- questions (where) ----------
  { id: 52901, grammarPointId: 529, prompt: '_____ do lions live?', options: [ { text: 'Where', correct: true }, { text: 'What', correct: false }, { text: 'Who', correct: false }, { text: 'When', correct: false } ], explanationTr: 'Bir yeri sorduğumuz için "where" kullanılır.' },
  { id: 52902, grammarPointId: 529, prompt: '_____ is the crocodile hiding?', options: [ { text: 'Where', correct: true }, { text: 'What', correct: false }, { text: 'Who', correct: false }, { text: 'Why', correct: false } ], explanationTr: 'Timsahın saklandığı yeri sorduğumuz için "where" kullanılır.' },
  { id: 52903, grammarPointId: 529, prompt: '"Vahşi filleri nerede görebiliriz?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'Where can we see wild elephants?', correct: true }, { text: 'What can we see wild elephants?', correct: false }, { text: 'Who can we see wild elephants?', correct: false }, { text: 'When can we see wild elephants?', correct: false } ], explanationTr: '"Nerede" sorusu için "where" kullanılır.' },
  { id: 52904, grammarPointId: 529, prompt: '_____ does the gorilla sleep at night?', options: [ { text: 'Where', correct: true }, { text: 'What', correct: false }, { text: 'Which', correct: false }, { text: 'Who', correct: false } ], explanationTr: 'Gorilin uyuduğu yeri sorduğumuz için "where" kullanılır.' },
  { id: 52905, grammarPointId: 529, prompt: 'A: _____ is the national park? B: It is next to the river.', options: [ { text: 'Where', correct: true }, { text: 'What', correct: false }, { text: 'Who', correct: false }, { text: 'Which', correct: false } ], explanationTr: 'Cevap bir yer bildirdiği için soru "where" ile sorulmuştur.' },

  // ---------- 530: Comparative and Superlative Adjectives ----------
  { id: 53001, grammarPointId: 530, prompt: 'A tiger is _____ than a bear. (fast)', options: [ { text: 'faster', correct: true }, { text: 'fastest', correct: false }, { text: 'more fast', correct: false }, { text: 'fast', correct: false } ], explanationTr: 'İki hayvanı karşılaştırırken üstünlük hâli kullanılır: "faster".' },
  { id: 53002, grammarPointId: 530, prompt: 'The cheetah is _____ animal in the national park. (fast)', options: [ { text: 'the fastest', correct: true }, { text: 'faster', correct: false }, { text: 'the more fast', correct: false }, { text: 'fastest', correct: false } ], explanationTr: 'Milli parktaki tüm hayvanlar arasında en hızlısı için en üstünlük hâli ve "the" kullanılır: "the fastest".' },
  { id: 53003, grammarPointId: 530, prompt: 'The elephant is _____ animal in the jungle. (big)', options: [ { text: 'the biggest', correct: true }, { text: 'bigger', correct: false }, { text: 'the most big', correct: false }, { text: 'biggest', correct: false } ], explanationTr: 'Ormandaki en büyük hayvan için en üstünlük hâli "the biggest" kullanılır.' },
  { id: 53004, grammarPointId: 530, prompt: '"Bir kaplan bir kurttan daha güçlüdür." cümlesinin İngilizcesi hangisidir? (strong)', options: [ { text: 'A tiger is stronger than a wolf.', correct: true }, { text: 'A tiger is the strongest than a wolf.', correct: false }, { text: 'A tiger is more strong than a wolf.', correct: false }, { text: 'A tiger is strong than a wolf.', correct: false } ], explanationTr: 'İki hayvan karşılaştırıldığı için üstünlük hâli "stronger" kullanılır.' },
  { id: 53005, grammarPointId: 530, prompt: 'Hangi cümle üç ya da daha fazla hayvanı karşılaştırır (en üstünlük)?', options: [ { text: 'The giraffe is the tallest animal in the savanna.', correct: true }, { text: 'A giraffe is taller than a zebra.', correct: false }, { text: 'The giraffe can run fast.', correct: false }, { text: 'Giraffes live in Africa.', correct: false } ], explanationTr: '"The tallest" ve "in the savanna" tüm hayvanlar arasında en uzun olanı gösterir.' },

  // ---------- 531: Be Going to (future plans) ----------
  { id: 53101, grammarPointId: 531, prompt: 'We _____ (visit) the island next summer.', options: [ { text: 'are going to visit', correct: true }, { text: 'go to visit', correct: false }, { text: 'are go to visit', correct: false }, { text: 'going to visit', correct: false } ], explanationTr: '"We" ile planlanan gelecek için "are going to visit" kullanılır.' },
  { id: 53102, grammarPointId: 531, prompt: 'My family _____ (pack) the bags for the trip tonight.', options: [ { text: 'is going to pack', correct: true }, { text: 'are going to pack', correct: false }, { text: 'is go to pack', correct: false }, { text: 'going to pack', correct: false } ], explanationTr: '"My family" tekil özne gibi kabul edilir, bu yüzden "is going to pack" kullanılır.' },
  { id: 53103, grammarPointId: 531, prompt: 'I _____ (explore) the desert on holiday.', options: [ { text: 'am going to explore', correct: true }, { text: 'is going to explore', correct: false }, { text: 'going to explore', correct: false }, { text: 'am go to explore', correct: false } ], explanationTr: '"I" ile planlanan gelecek için "am going to explore" kullanılır.' },
  { id: 53104, grammarPointId: 531, prompt: '"Onlar gelecek hafta gezegenler müzesini ziyaret edecekler." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'They are going to visit the planets museum next week.', correct: true }, { text: 'They going to visit the planets museum next week.', correct: false }, { text: 'They are go to visit the planets museum next week.', correct: false }, { text: 'They is going to visit the planets museum next week.', correct: false } ], explanationTr: '"They" ile "are going to visit" kullanılır; "to be" fiili atlanamaz.' },
  { id: 53105, grammarPointId: 531, prompt: 'Look at the map! We _____ (travel) to a new island tomorrow.', options: [ { text: 'are going to travel', correct: true }, { text: 'travels', correct: false }, { text: 'going to travel', correct: false }, { text: 'is going to travel', correct: false } ], explanationTr: 'Haritaya bakarak önceden planlanan bir gelecek eylemi için "are going to travel" kullanılır.' },
  { id: 60101, grammarPointId: 601, prompt: 'A good leader _____ for the team during a difficult task.', options: [ { text: 'care', correct: false }, { text: 'cares', correct: true }, { text: 'caring', correct: false }, { text: 'is care', correct: false } ], explanationTr: 'Tekil özne "a leader" ile geniş zamanda fiile "-s" eklenir: "cares".' },
  { id: 60102, grammarPointId: 601, prompt: 'We _____ our teachers before the lesson starts.', options: [ { text: 'greet', correct: true }, { text: 'greets', correct: false }, { text: 'greeting', correct: false }, { text: 'are greet', correct: false } ], explanationTr: '"We" çoğul öznedir; fiile "-s" eklenmez.' },
  { id: 60103, grammarPointId: 601, prompt: '_____ your school celebrate 29 October with a parade?', options: [ { text: 'Does', correct: true }, { text: 'Do', correct: false }, { text: 'Is', correct: false }, { text: 'Are', correct: false } ], explanationTr: '"Your school" tekil özne olduğu için soruda "does" kullanılır.' },
  { id: 60104, grammarPointId: 601, prompt: '"Rehber, tören başlamadan salona girmez." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The guide doesn\'t enter the hall before the ceremony begins.', correct: true }, { text: 'The guide don\'t enter the hall before the ceremony begins.', correct: false }, { text: 'The guide doesn\'t enters the hall before the ceremony begins.', correct: false }, { text: 'The guide not enter the hall before the ceremony begins.', correct: false } ], explanationTr: 'Tekil özne ile olumsuz "doesn\'t" olur ve ardından fiil yalın kalır.' },
  { id: 60105, grammarPointId: 601, prompt: 'Hangi cümlede fiil yanlış kullanılmıştır?', options: [ { text: 'Does the leader cares for the team?', correct: true }, { text: 'Does the leader care for the team?', correct: false }, { text: 'The leader cares for the team.', correct: false }, { text: 'The leader does not care for the team.', correct: false } ], explanationTr: 'Cümlede "does" varsa fiil yalın kalır: "Does the leader care…?"' },
  { id: 60201, grammarPointId: 602, prompt: 'Students often _____ their teachers before they enter the classroom.', options: [ { text: 'greet', correct: true }, { text: 'greets', correct: false }, { text: 'greeting', correct: false }, { text: 'to greet', correct: false } ], explanationTr: 'Çoğul özne "students" ile fiile "-s" eklenmez; sıklık zarfı fiilden önce gelir.' },
  { id: 60202, grammarPointId: 602, prompt: 'Our teacher _____ helpful during the research task.', options: [ { text: 'is always', correct: true }, { text: 'always is', correct: false }, { text: 'always', correct: false }, { text: 'is helpful always', correct: false } ], explanationTr: 'Sıklık zarfı "am / is / are" dan sonra gelir: "is always helpful".' },
  { id: 60203, grammarPointId: 602, prompt: 'He _____ fails the term exams; he studies every evening.', options: [ { text: 'never', correct: true }, { text: 'not', correct: false }, { text: 'no', correct: false }, { text: 'ever', correct: false } ], explanationTr: '"Hiç" anlamı için sıklık zarfı "never" kullanılır ve fiilden önce gelir.' },
  { id: 60204, grammarPointId: 602, prompt: '"Sınıf başkanı genellikle tören bittikten sonra konuşur." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The class leader usually speaks after the ceremony finishes.', correct: true }, { text: 'The class leader speaks usually after the ceremony finishes.', correct: false }, { text: 'Usually the class leader speak after the ceremony finishes.', correct: false }, { text: 'The class leader is usually speak after the ceremony finishes.', correct: false } ], explanationTr: 'Sıklık zarfı asıl fiilden önce gelir ve tekil özne ile fiil "-s" alır.' },
  { id: 60205, grammarPointId: 602, prompt: 'Sıklık zarfı "am / is / are" ile kullanıldığında nereye gelir?', options: [ { text: '"am / is / are" dan sonra', correct: true }, { text: '"am / is / are" dan önce', correct: false }, { text: 'Cümlenin sonuna', correct: false }, { text: 'Öznenin önüne', correct: false } ], explanationTr: '"She is always keen." örneğindeki gibi zarf "to be" fiilinden sonra gelir.' },
  { id: 60301, grammarPointId: 603, prompt: 'The teacher supports _____ in their work and listens to their ideas.', options: [ { text: 'them', correct: true }, { text: 'they', correct: false }, { text: 'their', correct: false }, { text: 'theirs', correct: false } ], explanationTr: 'Fiilden sonra nesne zamiri gelir: "supports them".' },
  { id: 60302, grammarPointId: 603, prompt: 'Our guide shows _____ the assembly hall before the ceremony.', options: [ { text: 'us', correct: true }, { text: 'we', correct: false }, { text: 'our', correct: false }, { text: 'ours', correct: false } ], explanationTr: '"We" nesne durumunda "us" olur.' },
  { id: 60303, grammarPointId: 603, prompt: 'I write a short speech, and I read _____ at the parade.', options: [ { text: 'it', correct: true }, { text: 'its', correct: false }, { text: 'he', correct: false }, { text: 'this', correct: false } ], explanationTr: 'Bir nesneden söz ederken nesne zamiri "it" kullanılır.' },
  { id: 60304, grammarPointId: 603, prompt: '"Konuşmasından sonra ona teşekkür ederiz." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We thank her after her speech.', correct: true }, { text: 'We thank she after her speech.', correct: false }, { text: 'We thank her after she speech.', correct: false }, { text: 'We thank hers after her speech.', correct: false } ], explanationTr: 'Fiilden sonra nesne zamiri "her", ismin önünde iyelik sıfatı "her" kullanılır.' },
  { id: 60305, grammarPointId: 603, prompt: 'Nesne zamiri cümlede nerede bulunur?', options: [ { text: 'Fiilden ya da edattan sonra', correct: true }, { text: 'Her zaman cümlenin başında', correct: false }, { text: 'İsmin önünde', correct: false }, { text: 'Yardımcı fiilden önce', correct: false } ], explanationTr: '"supports them", "for her", "with me" örneklerinde olduğu gibi.' },
  { id: 60401, grammarPointId: 604, prompt: 'I _____ my notes in the library because we have a test tomorrow.', options: [ { text: 'am reviewing', correct: true }, { text: 'review', correct: false }, { text: 'reviews', correct: false }, { text: 'am review', correct: false } ], explanationTr: '"I" ile şimdiki zaman "am + fiil-ing" biçiminde kurulur.' },
  { id: 60402, grammarPointId: 604, prompt: 'The teacher _____ our exercise books at the moment.', options: [ { text: 'is marking', correct: true }, { text: 'marks', correct: false }, { text: 'are marking', correct: false }, { text: 'is mark', correct: false } ], explanationTr: '"At the moment" şu anı gösterir; tekil özne ile "is + fiil-ing".' },
  { id: 60403, grammarPointId: 604, prompt: '_____ you working in pairs or in groups today?', options: [ { text: 'Are', correct: true }, { text: 'Do', correct: false }, { text: 'Is', correct: false }, { text: 'Does', correct: false } ], explanationTr: '"You" ile şimdiki zaman sorusu "Are you …-ing?" biçimindedir.' },
  { id: 60404, grammarPointId: 604, prompt: '"Bak! Kitapları tek tek sayıyor." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Look! She is counting the books one after another.', correct: true }, { text: 'Look! She counts the books one after another.', correct: false }, { text: 'Look! She is count the books one after another.', correct: false }, { text: 'Look! She counting the books one after another.', correct: false } ], explanationTr: '"Look!" şu anı gösterir; şimdiki zaman "is + fiil-ing" ile kurulur.' },
  { id: 60405, grammarPointId: 604, prompt: '"Revise" fiilinin "-ing" hâli hangisidir?', options: [ { text: 'revising', correct: true }, { text: 'reviseing', correct: false }, { text: 'revisiing', correct: false }, { text: 'revisses', correct: false } ], explanationTr: 'Sondaki sessiz "e" düşer: "revise" → "revising".' },
  { id: 60501, grammarPointId: 605, prompt: 'I brush my teeth every morning, but today I _____ them after breakfast.', options: [ { text: 'am brushing', correct: true }, { text: 'brush', correct: false }, { text: 'brushes', correct: false }, { text: 'am brush', correct: false } ], explanationTr: '"Today" o güne özel, geçici bir durumu gösterir; şimdiki zaman kullanılır.' },
  { id: 60502, grammarPointId: 605, prompt: 'We normally _____ in pairs, but we are working in groups today.', options: [ { text: 'work', correct: true }, { text: 'are working', correct: false }, { text: 'works', correct: false }, { text: 'working', correct: false } ], explanationTr: '"Normally" alışkanlık bildirir; geniş zaman kullanılır.' },
  { id: 60503, grammarPointId: 605, prompt: 'Look! They _____ the song in the hall.', options: [ { text: 'are practising', correct: true }, { text: 'practise', correct: false }, { text: 'practises', correct: false }, { text: 'are practise', correct: false } ], explanationTr: '"Look!" şu anı gösterir; çoğul özne ile "are + fiil-ing".' },
  { id: 60504, grammarPointId: 605, prompt: '"Genellikle sesli okur ama şu anda sessizce okuyor." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He usually reads aloud, but he is reading silently at the moment.', correct: true }, { text: 'He is usually reading aloud, but he reads silently at the moment.', correct: false }, { text: 'He usually read aloud, but he is reading silently at the moment.', correct: false }, { text: 'He usually reads aloud, but he reads silently at the moment.', correct: false } ], explanationTr: '"Usually" ile geniş zaman, "at the moment" ile şimdiki zaman kullanılır.' },
  { id: 60505, grammarPointId: 605, prompt: '"Every day" ifadesi hangi zamanla kullanılır?', options: [ { text: 'Geniş zaman', correct: true }, { text: 'Şimdiki zaman', correct: false }, { text: 'İkisi de olmaz', correct: false }, { text: 'Yalnız soru cümlelerinde', correct: false } ], explanationTr: 'Her gün tekrarlanan işler geniş zamanla anlatılır: "I go to school every day."' },
  { id: 60601, grammarPointId: 606, prompt: 'They study in the library every day after school, _____?', options: [ { text: 'don\'t they', correct: true }, { text: 'do they', correct: false }, { text: 'aren\'t they', correct: false }, { text: 'are they', correct: false } ], explanationTr: 'Olumlu geniş zaman cümlesinin soru eki "don\'t they?" olur.' },
  { id: 60602, grammarPointId: 606, prompt: 'She is marking the tests at the moment, _____?', options: [ { text: 'isn\'t she', correct: true }, { text: 'doesn\'t she', correct: false }, { text: 'is she', correct: false }, { text: 'does she', correct: false } ], explanationTr: 'Şimdiki zaman cümlesinin soru eki cümledeki "is" ile kurulur.' },
  { id: 60603, grammarPointId: 606, prompt: 'He doesn\'t work in groups during the activity, _____?', options: [ { text: 'does he', correct: true }, { text: 'doesn\'t he', correct: false }, { text: 'is he', correct: false }, { text: 'isn\'t he', correct: false } ], explanationTr: 'Olumsuz cümlenin soru eki olumlu olur: "does he?"' },
  { id: 60604, grammarPointId: 606, prompt: '"Şu anda sesli okumuyoruz, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We aren\'t reading aloud now, are we?', correct: true }, { text: 'We aren\'t reading aloud now, aren\'t we?', correct: false }, { text: 'We don\'t read aloud now, do we?', correct: false }, { text: 'We aren\'t reading aloud now, do we?', correct: false } ], explanationTr: 'Olumsuz şimdiki zaman cümlesinin soru eki olumlu "are we?" biçimindedir.' },
  { id: 60605, grammarPointId: 606, prompt: 'Şimdiki zaman cümlesinin soru eki neyle kurulur?', options: [ { text: '"am / is / are" ile', correct: true }, { text: '"do / does" ile', correct: false }, { text: '"have / has" ile', correct: false }, { text: '"will" ile', correct: false } ], explanationTr: 'Soru eki her zaman cümlenin kendi yardımcı fiilini kullanır.' },
  { id: 60701, grammarPointId: 607, prompt: 'I always keep _____ diary on the table.', options: [ { text: 'my', correct: true }, { text: 'me', correct: false }, { text: 'mine', correct: false }, { text: 'I', correct: false } ], explanationTr: 'İsmin önünde iyelik sıfatı kullanılır: "my diary".' },
  { id: 60702, grammarPointId: 607, prompt: 'Ayşe always brings _____ own exercise book to the lesson.', options: [ { text: 'her', correct: true }, { text: 'she', correct: false }, { text: 'hers', correct: false }, { text: 'his', correct: false } ], explanationTr: 'Sahip bir kız olduğu için iyelik sıfatı "her" olur.' },
  { id: 60703, grammarPointId: 607, prompt: 'They write _____ answers in their notebooks.', options: [ { text: 'their', correct: true }, { text: 'them', correct: false }, { text: 'they', correct: false }, { text: 'theirs', correct: false } ], explanationTr: 'Çoğul özne "they" için iyelik sıfatı "their"dir.' },
  { id: 60704, grammarPointId: 607, prompt: '"Lütfen notlarını arkadaşınla paylaş." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Please share your notes with your peer.', correct: true }, { text: 'Please share you notes with you peer.', correct: false }, { text: 'Please share yours notes with yours peer.', correct: false }, { text: 'Please share the your notes with your peer.', correct: false } ], explanationTr: '"You" için iyelik sıfatı "your"dur ve ismin önünde gelir.' },
  { id: 60705, grammarPointId: 607, prompt: 'İyelik sıfatından sonra ne gelir?', options: [ { text: 'Bir isim', correct: true }, { text: 'Bir fiil', correct: false }, { text: 'Bir zarf', correct: false }, { text: 'Hiçbir şey', correct: false } ], explanationTr: '"This is my." denmez; "This is my diary." denir.' },
  { id: 60801, grammarPointId: 608, prompt: 'She reads the instructions _____ before she starts the task.', options: [ { text: 'carefully', correct: true }, { text: 'careful', correct: false }, { text: 'care', correct: false }, { text: 'carefuly', correct: false } ], explanationTr: 'Fiili niteleyen sözcük zarftır ve nesneden sonra gelir: "reads the instructions carefully".' },
  { id: 60802, grammarPointId: 608, prompt: 'We finish the exercise _____ before the end of the lesson.', options: [ { text: 'easily', correct: true }, { text: 'easy', correct: false }, { text: 'easier', correct: false }, { text: 'ease', correct: false } ], explanationTr: '"Nasıl bitirdik" sorusunun cevabı zarftır: "easily".' },
  { id: 60803, grammarPointId: 608, prompt: 'He _____ brushes his teeth after breakfast.', options: [ { text: 'normally', correct: true }, { text: 'normal', correct: false }, { text: 'is normally', correct: false }, { text: 'normally is', correct: false } ], explanationTr: 'Sıklık zarfı asıl fiilden önce gelir.' },
  { id: 60804, grammarPointId: 608, prompt: '"Öğrenciler okuma etkinliğinde sessizce çalışır." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The students work quietly during the reading activity.', correct: true }, { text: 'The students work during quietly the reading activity.', correct: false }, { text: 'The students quietly the work during the reading activity.', correct: false }, { text: 'The students works quietly during the reading activity.', correct: false } ], explanationTr: 'Nesnesiz fiilde zarf fiilden hemen sonra gelir.' },
  { id: 60805, grammarPointId: 608, prompt: 'Hangi cümlede zarf yanlış yerdedir?', options: [ { text: 'She reads carefully the instructions.', correct: true }, { text: 'She reads the instructions carefully.', correct: false }, { text: 'She works carefully.', correct: false }, { text: 'She carefully reads the instructions.', correct: false } ], explanationTr: 'Zarf, fiil ile nesnesinin arasına girmez.' },
  { id: 60901, grammarPointId: 609, prompt: '_____ do you review your notes before a test?', options: [ { text: 'How often', correct: true }, { text: 'How many', correct: false }, { text: 'How much', correct: false }, { text: 'How long', correct: false } ], explanationTr: 'Sıklık sorulurken "How often" kullanılır.' },
  { id: 60902, grammarPointId: 609, prompt: 'We practise reading aloud _____ a week in our lessons.', options: [ { text: 'twice', correct: true }, { text: 'two', correct: false }, { text: 'second', correct: false }, { text: 'twice of', correct: false } ], explanationTr: 'Haftada iki kez demek için "twice a week" kalıbı kullanılır.' },
  { id: 60903, grammarPointId: 609, prompt: 'How often _____ your teacher give a research task?', options: [ { text: 'does', correct: true }, { text: 'do', correct: false }, { text: 'is', correct: false }, { text: 'are', correct: false } ], explanationTr: 'Tekil özne "your teacher" ile "does" kullanılır ve fiil yalın kalır.' },
  { id: 60904, grammarPointId: 609, prompt: '"Haftada iki kez ikili çalışırız." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We work in pairs twice a week.', correct: true }, { text: 'We are working in pairs twice a week.', correct: false }, { text: 'We work in pairs two a week.', correct: false }, { text: 'We works in pairs twice a week.', correct: false } ], explanationTr: 'Düzenli bir iş olduğu için geniş zaman ve "twice a week" kullanılır.' },
  { id: 60905, grammarPointId: 609, prompt: '"How often" sorusu neyi sorar?', options: [ { text: 'Bir işin ne sıklıkla yapıldığını', correct: true }, { text: 'Bir işin ne kadar sürdüğünü', correct: false }, { text: 'Bir şeyin kaç tane olduğunu', correct: false }, { text: 'Bir işin nerede yapıldığını', correct: false } ], explanationTr: 'Cevabı bir sıklık zarfı ya da "twice a week" gibi bir ifadedir.' },
  { id: 61001, grammarPointId: 610, prompt: 'She _____ a lovely necklace and a silver bracelet.', options: [ { text: 'has got', correct: true }, { text: 'have got', correct: false }, { text: 'is got', correct: false }, { text: 'has', correct: false } ], explanationTr: '"She" ile sahiplik "has got" biçiminde kurulur.' },
  { id: 61002, grammarPointId: 610, prompt: 'I _____ a new swimsuit for the summer holiday.', options: [ { text: 'have got', correct: true }, { text: 'has got', correct: false }, { text: 'am got', correct: false }, { text: 'have', correct: false } ], explanationTr: '"I" ile "have got" kullanılır.' },
  { id: 61003, grammarPointId: 610, prompt: '_____ your sister got curly hair?', options: [ { text: 'Has', correct: true }, { text: 'Have', correct: false }, { text: 'Is', correct: false }, { text: 'Does', correct: false } ], explanationTr: 'Tekil özne "your sister" ile soru "Has … got?" biçimindedir.' },
  { id: 61004, grammarPointId: 610, prompt: '"Cebinde cüzdanı yok." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He hasn\'t got a wallet in his pocket.', correct: true }, { text: 'He haven\'t got a wallet in his pocket.', correct: false }, { text: 'He hasn\'t a got wallet in his pocket.', correct: false }, { text: 'He doesn\'t has got a wallet in his pocket.', correct: false } ], explanationTr: 'Tekil özne ile olumsuz "hasn\'t got" olur.' },
  { id: 61005, grammarPointId: 610, prompt: '"Have got" hangi durumda kullanılır?', options: [ { text: 'Sahip olunan bir şeyi söylerken', correct: true }, { text: 'Yapılan bir işi anlatırken', correct: false }, { text: 'Gelecekteki bir planı söylerken', correct: false }, { text: 'Bir emir verirken', correct: false } ], explanationTr: '"Have got / has got" sahiplik bildirir.' },
  { id: 61101, grammarPointId: 611, prompt: '_____ wallet is this on the desk?', options: [ { text: 'Whose', correct: true }, { text: 'Who', correct: false }, { text: 'Who is', correct: false }, { text: 'Which', correct: false } ], explanationTr: 'Sahibi sorulurken "whose" kullanılır ve ardından isim gelir.' },
  { id: 61102, grammarPointId: 611, prompt: 'Whose trainers _____ those in the sports bag?', options: [ { text: 'are', correct: true }, { text: 'is', correct: false }, { text: 'be', correct: false }, { text: 'does', correct: false } ], explanationTr: '"Trainers" çoğul olduğu için "are" kullanılır.' },
  { id: 61103, grammarPointId: 611, prompt: 'A: Whose bracelet is this? B: It is _____ bracelet.', options: [ { text: 'her', correct: true }, { text: 'she', correct: false }, { text: 'hers is', correct: false }, { text: 'her is', correct: false } ], explanationTr: 'İsmin önünde iyelik sıfatı kullanılır: "her bracelet".' },
  { id: 61104, grammarPointId: 611, prompt: '"Bu spor ayakkabılar kimin?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Whose trainers are these?', correct: true }, { text: 'Who is these trainers?', correct: false }, { text: 'Whose is these trainers?', correct: false }, { text: 'Who trainers are these?', correct: false } ], explanationTr: '"Whose" dan hemen sonra isim gelir ve çoğul isimle "are" kullanılır.' },
  { id: 61105, grammarPointId: 611, prompt: '"Whose" ile "who" arasındaki fark nedir?', options: [ { text: '"Whose" sahibi, "who" kişiyi sorar', correct: true }, { text: 'İkisi de aynıdır', correct: false }, { text: '"Whose" yeri, "who" zamanı sorar', correct: false }, { text: '"Whose" sayıyı sorar', correct: false } ], explanationTr: '"Who is she?" kişiyi, "Whose bag is this?" sahibi sorar.' },
  { id: 61201, grammarPointId: 612, prompt: 'She is _____ than her sister, but her cousin is the tallest. (tall)', options: [ { text: 'taller', correct: true }, { text: 'tallest', correct: false }, { text: 'more tall', correct: false }, { text: 'the taller', correct: false } ], explanationTr: 'İki kişi karşılaştırılırken kısa sıfat "-er" alır.' },
  { id: 61202, grammarPointId: 612, prompt: 'He is _____ student in our class this term. (organised)', options: [ { text: 'the most organised', correct: true }, { text: 'more organised', correct: false }, { text: 'the organisedest', correct: false }, { text: 'most organised', correct: false } ], explanationTr: 'Grup içinde en üstünlük için "the most + uzun sıfat" kullanılır.' },
  { id: 61203, grammarPointId: 612, prompt: 'My new trainers are _____ than the old ones. (good)', options: [ { text: 'better', correct: true }, { text: 'gooder', correct: false }, { text: 'the best', correct: false }, { text: 'more good', correct: false } ], explanationTr: '"Good" kuralsızdır; karşılaştırma hâli "better"dir.' },
  { id: 61204, grammarPointId: 612, prompt: '"Ailemizdeki en sabırlı kişi o." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'He is the most patient person in our family.', correct: true }, { text: 'He is most patient person in our family.', correct: false }, { text: 'He is the more patient person in our family.', correct: false }, { text: 'He is the patientest person in our family.', correct: false } ], explanationTr: 'En üstünlükte "the" kullanılır ve uzun sıfat "most" alır.' },
  { id: 61205, grammarPointId: 612, prompt: 'Hangi cümle yanlıştır?', options: [ { text: 'She is more taller than her sister.', correct: true }, { text: 'She is taller than her sister.', correct: false }, { text: 'She is the tallest in the class.', correct: false }, { text: 'She is more polite than her cousin.', correct: false } ], explanationTr: 'Bir sıfat ya "-er" alır ya da önüne "more" gelir, ikisi birden olmaz.' },
  { id: 61301, grammarPointId: 613, prompt: 'We _____ to a new apartment next week.', options: [ { text: 'are moving', correct: true }, { text: 'move', correct: false }, { text: 'will moving', correct: false }, { text: 'are move', correct: false } ], explanationTr: 'Kesinleşmiş yakın gelecek planı için şimdiki zaman biçimi kullanılır.' },
  { id: 61302, grammarPointId: 613, prompt: 'My sister _____ the designer at the company tomorrow.', options: [ { text: 'is meeting', correct: true }, { text: 'meets', correct: false }, { text: 'is meet', correct: false }, { text: 'meet', correct: false } ], explanationTr: '"Tomorrow" ile planlanmış bir buluşma anlatılıyor.' },
  { id: 61303, grammarPointId: 613, prompt: '_____ you joining the family picnic on Saturday?', options: [ { text: 'Are', correct: true }, { text: 'Do', correct: false }, { text: 'Is', correct: false }, { text: 'Does', correct: false } ], explanationTr: '"You" ile planlanmış gelecek sorusu "Are you …-ing?" biçimindedir.' },
  { id: 61304, grammarPointId: 613, prompt: '"Yarın mangal yapıyoruz." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We are having a barbecue tomorrow.', correct: true }, { text: 'We have a barbecue tomorrow.', correct: false }, { text: 'We are have a barbecue tomorrow.', correct: false }, { text: 'We having a barbecue tomorrow.', correct: false } ], explanationTr: 'Kesinleşmiş plan için "am / is / are + fiil-ing" kullanılır.' },
  { id: 61305, grammarPointId: 613, prompt: 'Şimdiki zaman biçimi gelecek için ne zaman seçilir?', options: [ { text: 'Randevu takvime girdiğinde', correct: true }, { text: 'Tahmin yapılırken', correct: false }, { text: 'Her gün tekrarlanan iş için', correct: false }, { text: 'Geçmişteki bir iş için', correct: false } ], explanationTr: 'Saati ve yeri belli olmayan niyetler için "be going to", tahminler için "will" kullanılır.' },
  { id: 61401, grammarPointId: 614, prompt: 'The plane _____ off at 9.15 tomorrow morning.', options: [ { text: 'takes', correct: true }, { text: 'is taking off', correct: false }, { text: 'take', correct: false }, { text: 'will takes', correct: false } ], explanationTr: 'Tarifeye bağlı işler geniş zamanla anlatılır.' },
  { id: 61402, grammarPointId: 614, prompt: 'The museum _____ at ten on Sunday.', options: [ { text: 'opens', correct: true }, { text: 'is opening', correct: false }, { text: 'open', correct: false }, { text: 'will opens', correct: false } ], explanationTr: 'Programlı açılış saati geniş zamanla söylenir.' },
  { id: 61403, grammarPointId: 614, prompt: '_____ the bus leave at seven tomorrow morning?', options: [ { text: 'Does', correct: true }, { text: 'Is', correct: false }, { text: 'Do', correct: false }, { text: 'Will does', correct: false } ], explanationTr: 'Tekil özne ile tarife sorusu "Does … leave?" biçimindedir.' },
  { id: 61404, grammarPointId: 614, prompt: '"Fabrika pazar günü açılmıyor." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The factory doesn\'t open on Sunday.', correct: true }, { text: 'The factory not open on Sunday.', correct: false }, { text: 'The factory don\'t open on Sunday.', correct: false }, { text: 'The factory doesn\'t opens on Sunday.', correct: false } ], explanationTr: 'Tekil özne ile olumsuz "doesn\'t" olur ve fiil yalın kalır.' },
  { id: 61405, grammarPointId: 614, prompt: 'Tarifeye bağlı bir iş için hangisi kullanılır?', options: [ { text: 'Geniş zaman', correct: true }, { text: 'Şimdiki zaman', correct: false }, { text: '"will"', correct: false }, { text: 'Geçmiş zaman', correct: false } ], explanationTr: '"The plane takes off at 9.15" gibi programlı işler geniş zamanla anlatılır.' },
  { id: 61501, grammarPointId: 615, prompt: 'The cook prepares the food _____ the guests arrive.', options: [ { text: 'when', correct: true }, { text: 'while', correct: false }, { text: 'because', correct: false }, { text: 'after that', correct: false } ], explanationTr: 'Bir anda olan iş için "when" kullanılır.' },
  { id: 61502, grammarPointId: 615, prompt: 'I wait for you outside _____ you are in the meeting.', options: [ { text: 'while', correct: true }, { text: 'when that', correct: false }, { text: 'because of', correct: false }, { text: 'during', correct: false } ], explanationTr: 'Süren bir iş için "while" kullanılır.' },
  { id: 61503, grammarPointId: 615, prompt: '_____ my father comes home from work, we have dinner together.', options: [ { text: 'When', correct: true }, { text: 'While is', correct: false }, { text: 'Because of', correct: false }, { text: 'During', correct: false } ], explanationTr: 'Bağlaç cümlenin başına alınabilir; ardından virgül gelir.' },
  { id: 61504, grammarPointId: 615, prompt: '"Annem mutfağı toplarken ben evcil hayvanlara bakarım." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'While my mother tidies the kitchen, I take care of the pets.', correct: true }, { text: 'While my mother tidies the kitchen, I takes care of the pets.', correct: false }, { text: 'When my mother tidies the kitchen while I take care of the pets.', correct: false }, { text: 'My mother tidies the kitchen while, I take care of the pets.', correct: false } ], explanationTr: 'Bağlaç başta olduğu için iki yargı arasına virgül konur.' },
  { id: 61505, grammarPointId: 615, prompt: '"While" hangi durumda kullanılır?', options: [ { text: 'Süren, devam eden bir iş için', correct: true }, { text: 'Bir anda olup biten iş için', correct: false }, { text: 'Geçmişteki tek bir olay için', correct: false }, { text: 'Sahiplik bildirmek için', correct: false } ], explanationTr: '"When" kısa bir anı, "while" süren bir işi anlatır.' },
  { id: 61601, grammarPointId: 616, prompt: '_____ job does your cousin do at the factory?', options: [ { text: 'Which', correct: true }, { text: 'What is', correct: false }, { text: 'Whose', correct: false }, { text: 'Who', correct: false } ], explanationTr: 'Sınırlı bir grup içinden seçim sorulurken "which" kullanılır.' },
  { id: 61602, grammarPointId: 616, prompt: '_____ room is upstairs, the bedroom or the youth room?', options: [ { text: 'Which', correct: true }, { text: 'What', correct: false }, { text: 'Whose', correct: false }, { text: 'Where', correct: false } ], explanationTr: 'İki seçenek verildiği için "which" kullanılır.' },
  { id: 61603, grammarPointId: 616, prompt: 'Which curtain _____ better in the sitting room?', options: [ { text: 'looks', correct: true }, { text: 'look', correct: false }, { text: 'is look', correct: false }, { text: 'looking', correct: false } ], explanationTr: 'Tekil özne "which curtain" ile fiil "-s" alır.' },
  { id: 61604, grammarPointId: 616, prompt: '"Hangi daire daha büyük, seninki mi üçüncü kattaki mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'Which flat is bigger, yours or the one on the third floor?', correct: true }, { text: 'What flat is bigger, yours or the one on the third floor?', correct: false }, { text: 'Which flat is the biggest, yours or the one on the third floor?', correct: false }, { text: 'Whose flat is bigger, yours or the one on the third floor?', correct: false } ], explanationTr: 'İki seçenek arasından seçim sorulduğu için "which" ve karşılaştırma hâli kullanılır.' },
  { id: 61605, grammarPointId: 616, prompt: '"What" ile "which" arasındaki fark nedir?', options: [ { text: '"Which" sınırlı bir grup içinden seçim sorar', correct: true }, { text: '"Which" yalnız kişiler için kullanılır', correct: false }, { text: '"What" her zaman daha kibardır', correct: false }, { text: 'İkisi de aynıdır', correct: false } ], explanationTr: '"What is your job?" açık uçludur; "Which job do you prefer?" sınırlı bir seçim sorar.' },
  { id: 61701, grammarPointId: 617, prompt: 'The reporter is introducing _____ to the audience.', options: [ { text: 'herself', correct: true }, { text: 'her', correct: false }, { text: 'hers', correct: false }, { text: 'she', correct: false } ], explanationTr: 'Eylemi yapan ile etkilenen aynı kişi olduğu için dönüşlü zamir gelir.' },
  { id: 61702, grammarPointId: 617, prompt: 'I always tidy my youth room _____ before the guests arrive.', options: [ { text: 'myself', correct: true }, { text: 'me', correct: false }, { text: 'my', correct: false }, { text: 'mine', correct: false } ], explanationTr: 'Özne işi kendi kendine yaptığı için "myself" kullanılır.' },
  { id: 61703, grammarPointId: 617, prompt: 'The heating turns _____ off when the house is warm enough.', options: [ { text: 'itself', correct: true }, { text: 'it', correct: false }, { text: 'its', correct: false }, { text: 'himself', correct: false } ], explanationTr: 'Nesneler için dönüşlü zamir "itself"tir.' },
  { id: 61704, grammarPointId: 617, prompt: '"Aile partisini her yıl kendimiz düzenleriz." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We organise the family party ourselves every year.', correct: true }, { text: 'We organise the family party ourself every year.', correct: false }, { text: 'We organise the family party us every year.', correct: false }, { text: 'We organise the family party themselves every year.', correct: false } ], explanationTr: '"We" için dönüşlü zamir "ourselves"tir.' },
  { id: 61705, grammarPointId: 617, prompt: 'Dönüşlü zamir ne zaman kullanılır?', options: [ { text: 'Eylemi yapan ile etkilenen aynı kişiyse', correct: true }, { text: 'Her zaman fiilden önce', correct: false }, { text: 'Sahiplik bildirirken', correct: false }, { text: 'Soru sorarken', correct: false } ], explanationTr: '"I wash myself." cümlesinde yıkayan da yıkanan da aynı kişidir.' },
  { id: 61801, grammarPointId: 618, prompt: 'The train _____ late yesterday because of the heavy rain.', options: [ { text: 'was', correct: true }, { text: 'were', correct: false }, { text: 'is', correct: false }, { text: 'did', correct: false } ], explanationTr: 'Tekil özne "the train" ile geçmiş zamanda "was" kullanılır.' },
  { id: 61802, grammarPointId: 618, prompt: 'The guests _____ very pleased with the meals at the wedding.', options: [ { text: 'were', correct: true }, { text: 'was', correct: false }, { text: 'are', correct: false }, { text: 'did', correct: false } ], explanationTr: 'Çoğul özne "the guests" ile "were" kullanılır.' },
  { id: 61803, grammarPointId: 618, prompt: 'The platform _____ crowded when we arrived at the station.', options: [ { text: 'wasn\'t', correct: true }, { text: 'weren\'t', correct: false }, { text: 'didn\'t', correct: false }, { text: 'isn\'t', correct: false } ], explanationTr: 'Tekil özne ile olumsuz geçmiş "wasn\'t" biçimindedir.' },
  { id: 61804, grammarPointId: 618, prompt: '"Dün gece peron kalabalık değildi." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The platform wasn\'t crowded last night.', correct: true }, { text: 'The platform weren\'t crowded last night.', correct: false }, { text: 'The platform didn\'t crowded last night.', correct: false }, { text: 'The platform wasn\'t crowd last night.', correct: false } ], explanationTr: 'Tekil özne ile "wasn\'t" kullanılır ve sıfat olduğu gibi kalır.' },
  { id: 61805, grammarPointId: 618, prompt: 'Hangi cümle yanlıştır?', options: [ { text: 'The train was came late.', correct: true }, { text: 'The train was late.', correct: false }, { text: 'The train came late.', correct: false }, { text: 'The train was not late.', correct: false } ], explanationTr: '"was / were" yanına ikinci bir fiil almaz.' },
  { id: 61901, grammarPointId: 619, prompt: '_____ did they celebrate in the street last night?', options: [ { text: 'Why', correct: true }, { text: 'Why did', correct: false }, { text: 'What for did', correct: false }, { text: 'Because', correct: false } ], explanationTr: 'Sebep sorulurken "why" kullanılır.' },
  { id: 61902, grammarPointId: 619, prompt: '_____ did the lorry cross the overpass?', options: [ { text: 'When', correct: true }, { text: 'When was', correct: false }, { text: 'What time did it', correct: false }, { text: 'While', correct: false } ], explanationTr: 'Zaman sorulurken "when" kullanılır.' },
  { id: 61903, grammarPointId: 619, prompt: 'Why _____ the street so crowded after the wedding?', options: [ { text: 'was', correct: true }, { text: 'did', correct: false }, { text: 'were', correct: false }, { text: 'is', correct: false } ], explanationTr: 'Cümlede asıl fiil yok; tekil özne ile "was" kullanılır.' },
  { id: 61904, grammarPointId: 619, prompt: '"Festival neden erken bitti?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'Why did the festival finish early?', correct: true }, { text: 'Why the festival finished early?', correct: false }, { text: 'Why did the festival finished early?', correct: false }, { text: 'Why was the festival finish early?', correct: false } ], explanationTr: '"Did" den sonra asıl fiil yalın kalır.' },
  { id: 61905, grammarPointId: 619, prompt: '"Why" sorusunun cevabı genellikle hangi kelimeyle başlar?', options: [ { text: 'Because', correct: true }, { text: 'When', correct: false }, { text: 'Whose', correct: false }, { text: 'While', correct: false } ], explanationTr: 'Sebep bildiren cevaplar "because" ile başlar.' },
  { id: 62001, grammarPointId: 620, prompt: 'I enjoy _____ to rock music at the local festival.', options: [ { text: 'listening', correct: true }, { text: 'to listen', correct: false }, { text: 'listen', correct: false }, { text: 'listened', correct: false } ], explanationTr: '"Enjoy" fiilinden sonra ikinci fiil "-ing" alır.' },
  { id: 62002, grammarPointId: 620, prompt: 'We planned _____ money for the young musicians.', options: [ { text: 'to raise', correct: true }, { text: 'raising', correct: false }, { text: 'raise', correct: false }, { text: 'raised', correct: false } ], explanationTr: '"Plan" fiilinden sonra "to + yalın fiil" gelir.' },
  { id: 62003, grammarPointId: 620, prompt: 'She is very good at _____ a street fair with her friends.', options: [ { text: 'organising', correct: true }, { text: 'organise', correct: false }, { text: 'to organise', correct: false }, { text: 'organised', correct: false } ], explanationTr: 'Edattan ("at") sonra fiil her zaman "-ing" alır.' },
  { id: 62004, grammarPointId: 620, prompt: '"Gitar çalışmayı bitirdi." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'She finished practising the guitar.', correct: true }, { text: 'She finished to practise the guitar.', correct: false }, { text: 'She finished practise the guitar.', correct: false }, { text: 'She finish practising the guitar.', correct: false } ], explanationTr: '"Finish" fiilinden sonra "-ing" gelir.' },
  { id: 62005, grammarPointId: 620, prompt: 'Hangi fiilden sonra "to + yalın fiil" gelir?', options: [ { text: 'want', correct: true }, { text: 'enjoy', correct: false }, { text: 'finish', correct: false }, { text: 'be good at', correct: false } ], explanationTr: '"Want, plan, decide" fiillerinden sonra mastar gelir.' },
  { id: 62101, grammarPointId: 621, prompt: 'The festival was amazing last night, _____?', options: [ { text: 'wasn\'t it', correct: true }, { text: 'didn\'t it', correct: false }, { text: 'isn\'t it', correct: false }, { text: 'weren\'t it', correct: false } ], explanationTr: 'Cümlede "was" olduğu için ek "wasn\'t it?" olur.' },
  { id: 62102, grammarPointId: 621, prompt: 'The guests were pleased with the meals, _____?', options: [ { text: 'weren\'t they', correct: true }, { text: 'wasn\'t they', correct: false }, { text: 'didn\'t they', correct: false }, { text: 'aren\'t they', correct: false } ], explanationTr: 'Çoğul özne ve "were" ile ek "weren\'t they?" olur.' },
  { id: 62103, grammarPointId: 621, prompt: 'There weren\'t many people at the wedding, _____?', options: [ { text: 'were there', correct: true }, { text: 'weren\'t there', correct: false }, { text: 'did there', correct: false }, { text: 'was there', correct: false } ], explanationTr: 'Olumsuz cümlenin eki olumlu olur ve "there" korunur.' },
  { id: 62104, grammarPointId: 621, prompt: '"Sokak kalabalık değildi, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The street wasn\'t crowded, was it?', correct: true }, { text: 'The street wasn\'t crowded, wasn\'t it?', correct: false }, { text: 'The street didn\'t crowded, did it?', correct: false }, { text: 'The street wasn\'t crowded, did it?', correct: false } ], explanationTr: 'Olumsuz cümlenin soru eki olumlu olur ve aynı yardımcı fiili kullanır.' },
  { id: 62105, grammarPointId: 621, prompt: 'Geçmiş zamanda "was / were" bulunan cümlenin soru eki neyle kurulur?', options: [ { text: '"was / were" ile', correct: true }, { text: '"did" ile', correct: false }, { text: '"have / has" ile', correct: false }, { text: '"do / does" ile', correct: false } ], explanationTr: 'Soru eki her zaman cümlenin kendi yardımcı fiilini kullanır.' },
  { id: 62201, grammarPointId: 622, prompt: 'The truck stopped _____ the railway crossing.', options: [ { text: 'near', correct: true }, { text: 'in', correct: false }, { text: 'on', correct: false }, { text: 'into', correct: false } ], explanationTr: 'Bir şeyin yakınını anlatmak için "near" kullanılır.' },
  { id: 62202, grammarPointId: 622, prompt: 'The jazz concert started _____ seven in the evening.', options: [ { text: 'at', correct: true }, { text: 'on', correct: false }, { text: 'in', correct: false }, { text: 'by', correct: false } ], explanationTr: 'Saatle birlikte "at" kullanılır.' },
  { id: 62203, grammarPointId: 622, prompt: 'He travelled to the city park _____ car with his family.', options: [ { text: 'by', correct: true }, { text: 'with', correct: false }, { text: 'on', correct: false }, { text: 'at', correct: false } ], explanationTr: 'Ulaşım aracıyla "by car, by tram" kalıbı kullanılır.' },
  { id: 62204, grammarPointId: 622, prompt: '"Alt geçit kalabalık olduğu için karşıdan karşıya yürüdü." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'She walked across the road because the underpass was crowded.', correct: true }, { text: 'She walked on the road because the underpass was crowded.', correct: false }, { text: 'She walked across the road because the underpass were crowded.', correct: false }, { text: 'She walked into the road because the underpass was crowded.', correct: false } ], explanationTr: 'Bir yüzeyin bir yanından öbürüne geçmek "across" ile anlatılır.' },
  { id: 62205, grammarPointId: 622, prompt: 'Yürüyerek gitmek nasıl söylenir?', options: [ { text: 'on foot', correct: true }, { text: 'by foot', correct: false }, { text: 'with foot', correct: false }, { text: 'in foot', correct: false } ], explanationTr: 'Diğer araçlarda "by" kullanılır ama yürümek için "on foot" denir.' },
  { id: 62301, grammarPointId: 623, prompt: 'We _____ the street food at the stalls yesterday.', options: [ { text: 'tasted', correct: true }, { text: 'taste', correct: false }, { text: 'tastes', correct: false }, { text: 'are tasting', correct: false } ], explanationTr: '"Yesterday" bitmiş bir zamanı gösterir; düzenli fiil "-ed" alır.' },
  { id: 62302, grammarPointId: 623, prompt: 'They _____ the national day in the capital last week.', options: [ { text: 'celebrated', correct: true }, { text: 'celebrate', correct: false }, { text: 'celebrates', correct: false }, { text: 'were celebrate', correct: false } ], explanationTr: '"Last week" geçmişte bitmiş bir zamandır.' },
  { id: 62303, grammarPointId: 623, prompt: 'We _____ the dessert because the main course was very big.', options: [ { text: 'didn\'t try', correct: true }, { text: 'didn\'t tried', correct: false }, { text: 'not tried', correct: false }, { text: 'no try', correct: false } ], explanationTr: 'Olumsuzda "didn\'t" kullanılır ve fiil yalın kalır.' },
  { id: 62304, grammarPointId: 623, prompt: '"Geçen yaz İtalya’da sokak yemeklerini tattın mı?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'Did you taste the street food in Italy last summer?', correct: true }, { text: 'Did you tasted the street food in Italy last summer?', correct: false }, { text: 'Do you taste the street food in Italy last summer?', correct: false }, { text: 'Were you taste the street food in Italy last summer?', correct: false } ], explanationTr: '"Did" den sonra asıl fiil yalın kalır.' },
  { id: 62305, grammarPointId: 623, prompt: 'Hangi zaman ifadesi geçmiş zamanla kullanılır?', options: [ { text: 'two days ago', correct: true }, { text: 'every day', correct: false }, { text: 'at the moment', correct: false }, { text: 'next week', correct: false } ], explanationTr: '"two days ago", "yesterday", "last week" bitmiş bir zamanı gösterir.' },
  { id: 62401, grammarPointId: 624, prompt: 'They celebrated the national day in the capital, _____?', options: [ { text: 'didn\'t they', correct: true }, { text: 'did they', correct: false }, { text: 'don\'t they', correct: false }, { text: 'weren\'t they', correct: false } ], explanationTr: 'Olumlu geçmiş zaman cümlesinin eki "didn\'t + zamir" olur.' },
  { id: 62402, grammarPointId: 624, prompt: 'She didn\'t taste the spicy main course, _____?', options: [ { text: 'did she', correct: true }, { text: 'didn\'t she', correct: false }, { text: 'was she', correct: false }, { text: 'does she', correct: false } ], explanationTr: 'Olumsuz cümlenin eki olumlu olur.' },
  { id: 62403, grammarPointId: 624, prompt: 'Your family visited Spain two years ago, _____?', options: [ { text: 'didn\'t they', correct: true }, { text: 'didn\'t it', correct: false }, { text: 'did they', correct: false }, { text: 'weren\'t they', correct: false } ], explanationTr: '"Your family" yerine zamir "they" kullanılır ve ek olumsuz olur.' },
  { id: 62404, grammarPointId: 624, prompt: '"Pazarda tatlıyı tattık, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We tasted the dessert at the market, didn\'t we?', correct: true }, { text: 'We tasted the dessert at the market, didn\'t we tasted?', correct: false }, { text: 'We tasted the dessert at the market, did we?', correct: false }, { text: 'We tasted the dessert at the market, don\'t we?', correct: false } ], explanationTr: 'Ekte fiil tekrar edilmez, yalnız "didn\'t + zamir" gelir.' },
  { id: 62405, grammarPointId: 624, prompt: 'Geçmiş zaman soru ekinde fiil neden tekrar edilmez?', options: [ { text: 'Çünkü ekte yalnız yardımcı fiil ve zamir bulunur', correct: true }, { text: 'Çünkü fiil çok uzundur', correct: false }, { text: 'Çünkü ek her zaman olumludur', correct: false }, { text: 'Çünkü özne değişir', correct: false } ], explanationTr: '"They celebrated it, didn\'t they?" örneğinde olduğu gibi.' },
  { id: 62501, grammarPointId: 625, prompt: 'People mostly _____ the importance of recycling in the past.', options: [ { text: 'ignored', correct: true }, { text: 'ignore', correct: false }, { text: 'ignores', correct: false }, { text: 'were ignore', correct: false } ], explanationTr: 'Düzenli fiil geçmişte "-ed" alır.' },
  { id: 62502, grammarPointId: 625, prompt: 'We _____ hiking in the forest and picked up the rubbish.', options: [ { text: 'went', correct: true }, { text: 'goed', correct: false }, { text: 'go', correct: false }, { text: 'gone', correct: false } ], explanationTr: '"Go" düzensiz bir fiildir; geçmiş biçimi "went"tir.' },
  { id: 62503, grammarPointId: 625, prompt: 'They _____ the plastic because the bin was far away.', options: [ { text: 'didn\'t recycle', correct: true }, { text: 'didn\'t recycled', correct: false }, { text: 'not recycled', correct: false }, { text: 'no recycle', correct: false } ], explanationTr: 'Olumsuzda "didn\'t" kullanılır ve fiil yalın kalır.' },
  { id: 62504, grammarPointId: 625, prompt: '"Sıcaklık arttı ve birçok bitkiyi yok etti." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The heat increased and destroyed many plants.', correct: true }, { text: 'The heat increase and destroy many plants.', correct: false }, { text: 'The heat increased and destroy many plants.', correct: false }, { text: 'The heat was increase and destroyed many plants.', correct: false } ], explanationTr: 'Bağlaçla bağlanan iki fiil de geçmiş biçiminde olur.' },
  { id: 62505, grammarPointId: 625, prompt: '"Take" fiilinin geçmiş biçimi hangisidir?', options: [ { text: 'took', correct: true }, { text: 'taked', correct: false }, { text: 'taken', correct: false }, { text: 'takes', correct: false } ], explanationTr: '"Take" düzensizdir; geçmiş biçimi "took"tur.' },
  { id: 62601, grammarPointId: 626, prompt: 'We went hiking in the forest last weekend, _____?', options: [ { text: 'didn\'t we', correct: true }, { text: 'didn\'t we went', correct: false }, { text: 'did we', correct: false }, { text: 'weren\'t we', correct: false } ], explanationTr: 'Düzensiz fiil olsa da ek "didn\'t + zamir" olur.' },
  { id: 62602, grammarPointId: 626, prompt: 'They didn\'t take the plastic rubbish home, _____?', options: [ { text: 'did they', correct: true }, { text: 'didn\'t they', correct: false }, { text: 'do they', correct: false }, { text: 'were they', correct: false } ], explanationTr: 'Olumsuz cümlenin eki olumlu olur.' },
  { id: 62603, grammarPointId: 626, prompt: 'She made a poster about pollution, _____?', options: [ { text: 'didn\'t she', correct: true }, { text: 'didn\'t she made', correct: false }, { text: 'did she', correct: false }, { text: 'wasn\'t she', correct: false } ], explanationTr: 'Ekte fiilin düzensiz biçimi kullanılmaz.' },
  { id: 62604, grammarPointId: 626, prompt: '"Kamptan sonra çöpümüzü eve götürdük, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We took our rubbish home after the camp, didn\'t we?', correct: true }, { text: 'We took our rubbish home after the camp, didn\'t we took?', correct: false }, { text: 'We took our rubbish home after the camp, did we?', correct: false }, { text: 'We took our rubbish home after the camp, weren\'t we?', correct: false } ], explanationTr: 'Ek yalnız "didn\'t + zamir" biçimindedir.' },
  { id: 62605, grammarPointId: 626, prompt: 'Düzensiz fiilli bir cümlenin soru eki nasıl kurulur?', options: [ { text: '"didn\'t + zamir" ile', correct: true }, { text: 'Fiilin düzensiz biçimi tekrarlanarak', correct: false }, { text: '"wasn\'t + zamir" ile', correct: false }, { text: '"don\'t + zamir" ile', correct: false } ], explanationTr: 'Fiil düzenli ya da düzensiz olsun, ek aynıdır.' },
  { id: 62701, grammarPointId: 627, prompt: 'We _____ reduce plastic rubbish to protect life in the ocean.', options: [ { text: 'must', correct: true }, { text: 'musts', correct: false }, { text: 'must to', correct: false }, { text: 'have', correct: false } ], explanationTr: 'Konuşanın kendi kararından gelen zorunluluk için "must" kullanılır.' },
  { id: 62702, grammarPointId: 627, prompt: 'We _____ recycle the paper at school because it is a rule.', options: [ { text: 'have to', correct: true }, { text: 'must to', correct: false }, { text: 'has to', correct: false }, { text: 'having to', correct: false } ], explanationTr: 'Dış bir kuraldan gelen zorunluluk için "have to" kullanılır.' },
  { id: 62703, grammarPointId: 627, prompt: 'She _____ take the bus because the camp is far away.', options: [ { text: 'has to', correct: true }, { text: 'have to', correct: false }, { text: 'must to', correct: false }, { text: 'is have to', correct: false } ], explanationTr: 'Tekil özne ile "has to" kullanılır.' },
  { id: 62704, grammarPointId: 627, prompt: '"Millî parkta çöp atmamalısın." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'You mustn\'t drop rubbish in the national park.', correct: true }, { text: 'You don\'t have to drop rubbish in the national park.', correct: false }, { text: 'You mustn\'t to drop rubbish in the national park.', correct: false }, { text: 'You haven\'t drop rubbish in the national park.', correct: false } ], explanationTr: 'Yasak için "mustn\'t" kullanılır ve fiil yalın kalır.' },
  { id: 62705, grammarPointId: 627, prompt: '"Mustn\'t" ile "don\'t have to" arasındaki fark nedir?', options: [ { text: '"mustn\'t" yasak, "don\'t have to" gerekli değil demektir', correct: true }, { text: 'İkisi de yasak demektir', correct: false }, { text: 'İkisi de gerekli değil demektir', correct: false }, { text: '"mustn\'t" yalnız sorularda kullanılır', correct: false } ], explanationTr: '"You mustn\'t drop rubbish." ile "You don\'t have to come." farklı şeyler söyler.' },
  { id: 62801, grammarPointId: 628, prompt: 'Scientists _____ build new space stations next year.', options: [ { text: 'are going to', correct: true }, { text: 'is going to', correct: false }, { text: 'will going to', correct: false }, { text: 'are going', correct: false } ], explanationTr: 'Önceden karar verilmiş plan için "are going to + yalın fiil" kullanılır.' },
  { id: 62802, grammarPointId: 628, prompt: 'Look at the dark sky! A thunderstorm _____ start soon.', options: [ { text: 'is going to', correct: true }, { text: 'will going to', correct: false }, { text: 'is go to', correct: false }, { text: 'are going to', correct: false } ], explanationTr: 'Belirti görülüyorsa "be going to" kullanılır.' },
  { id: 62803, grammarPointId: 628, prompt: '_____ you going to study technology at university?', options: [ { text: 'Are', correct: true }, { text: 'Do', correct: false }, { text: 'Will', correct: false }, { text: 'Is', correct: false } ], explanationTr: '"You" ile soru "Are you going to …?" biçimindedir.' },
  { id: 62804, grammarPointId: 628, prompt: '"Uzmanlar Mars’a olan uzaklığı ölçecek." cümlesinin İngilizcesi hangisidir?', options: [ { text: 'The experts are going to measure the distance to Mars.', correct: true }, { text: 'The experts going to measure the distance to Mars.', correct: false }, { text: 'The experts are going to measuring the distance to Mars.', correct: false }, { text: 'The experts is going to measure the distance to Mars.', correct: false } ], explanationTr: 'Başta "are" bulunur ve "going to" dan sonra fiil yalın gelir.' },
  { id: 62805, grammarPointId: 628, prompt: '"Be going to" hangi durumda kullanılır?', options: [ { text: 'Önceden karar verilmiş plan için', correct: true }, { text: 'O anda verilen karar için', correct: false }, { text: 'Her gün tekrarlanan iş için', correct: false }, { text: 'Geçmişte bitmiş iş için', correct: false } ], explanationTr: 'Belirti görülen olaylar için de kullanılır: "It is going to rain."' },
  { id: 62901, grammarPointId: 629, prompt: 'I think new planets _____ the right conditions for life.', options: [ { text: 'will have', correct: true }, { text: 'will has', correct: false }, { text: 'are having', correct: false }, { text: 'will to have', correct: false } ], explanationTr: 'Tahmin için "will + yalın fiil" kullanılır.' },
  { id: 62902, grammarPointId: 629, prompt: 'The storm _____ stop before midnight.', options: [ { text: 'won\'t', correct: true }, { text: 'will not to', correct: false }, { text: 'not will', correct: false }, { text: 'will no', correct: false } ], explanationTr: '"Will not" kısaltılarak "won\'t" olur.' },
  { id: 62903, grammarPointId: 629, prompt: 'The room is dark, so I _____ turn on the light.', options: [ { text: 'will', correct: true }, { text: 'am going to plan', correct: false }, { text: 'will to', correct: false }, { text: 'going to', correct: false } ], explanationTr: 'O anda verilen karar için "will" kullanılır.' },
  { id: 62904, grammarPointId: 629, prompt: '"İnsanlar bir gün Mars’ta yaşayacak mı?" sorusunun İngilizcesi hangisidir?', options: [ { text: 'Will people live on Mars one day?', correct: true }, { text: 'Will people living on Mars one day?', correct: false }, { text: 'Do people will live on Mars one day?', correct: false }, { text: 'Will people lives on Mars one day?', correct: false } ], explanationTr: '"Will" den sonra fiil yalın kalır.' },
  { id: 62905, grammarPointId: 629, prompt: 'Niyet var ama saat ve yer henüz belli değilse hangisi kullanılır?', options: [ { text: 'be going to', correct: true }, { text: 'will', correct: false }, { text: 'geniş zaman', correct: false }, { text: 'geçmiş zaman', correct: false } ], explanationTr: '"will" tahmin ve anlık karar için, "be going to" hazır plan için kullanılır.' },
  { id: 63001, grammarPointId: 630, prompt: 'The Earth will become warmer, _____?', options: [ { text: 'won\'t it', correct: true }, { text: 'will it', correct: false }, { text: 'doesn\'t it', correct: false }, { text: 'isn\'t it', correct: false } ], explanationTr: 'Cümlede "will" olduğu için ek "won\'t it?" olur.' },
  { id: 63002, grammarPointId: 630, prompt: 'They are going to build a new space station, _____?', options: [ { text: 'aren\'t they', correct: true }, { text: 'won\'t they', correct: false }, { text: 'are they', correct: false }, { text: 'don\'t they', correct: false } ], explanationTr: '"going to" cümlesinin eki "am / is / are" ile kurulur.' },
  { id: 63003, grammarPointId: 630, prompt: 'The storm won\'t stop before midnight, _____?', options: [ { text: 'will it', correct: true }, { text: 'won\'t it', correct: false }, { text: 'does it', correct: false }, { text: 'is it', correct: false } ], explanationTr: 'Olumsuz cümlenin eki olumlu olur.' },
  { id: 63004, grammarPointId: 630, prompt: '"Projeyi cumadan önce bitireceğiz, değil mi?" cümlesinin İngilizcesi hangisidir?', options: [ { text: 'We are going to finish the project before Friday, aren\'t we?', correct: true }, { text: 'We are going to finish the project before Friday, won\'t we?', correct: false }, { text: 'We are going to finish the project before Friday, don\'t we?', correct: false }, { text: 'We are going to finish the project before Friday, are we?', correct: false } ], explanationTr: '"going to" cümlesinde ek "aren\'t we?" olur.' },
  { id: 63005, grammarPointId: 630, prompt: 'Gelecek zaman cümlesinin soru eki neye göre seçilir?', options: [ { text: 'Cümledeki yardımcı fiile göre', correct: true }, { text: 'Öznenin cinsiyetine göre', correct: false }, { text: 'Cümlenin uzunluğuna göre', correct: false }, { text: 'Zaman ifadesine göre', correct: false } ], explanationTr: '"will" varsa "won\'t", "going to" varsa "am / is / are" kullanılır.' }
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
