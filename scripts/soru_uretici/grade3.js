/* 3. sınıf soruları: 6 tema x 50 resimli, Türkçe soru. Hepsi bu proje için yazıldı; build.js çağırır.
 * Konular ve kelimeler curriculum-data.js'teki 3. sınıf temalarından gelir. 2. temanın kelime listesi planda tahminidir;
 * oradaki sorular alt temalardan (sınıf eşyaları, dersler, mevsimler) yazıldı.
 * 'cake' ile 'pasta' aynı soruda olmaz: Türkçedeki pasta İngilizcede makarna demektir.
 * 2. sınıf sözlüğü de kullanılır. Satır biçimi picture-bank.js başında anlatılır. */
'use strict';
const { buildBank } = require('./picture-bank.js');
const { LEX: BASE } = require('./grade2.js');

const LEX = `
classmate|sınıf arkadaşı||kişi
librarian|kütüphaneci|👩📚|kişi
school nurse|okul hemşiresi|👩‍⚕️|kişi
headteacher|okul müdürü||kişi
caretaker|hizmetli|👨🧹|kişi
art room|resim sınıfı|🎨🖌️|yer
music room|müzik sınıfı|🎹🎵|yer
meeting room|toplantı odası||yer
office|ofis||yer
corridor|koridor||yer
gym|spor salonu|🏀🤸|yer
sports field|spor sahası|⚽🥅|yer
candle|mum|🕯️|eşya
balloon|balon|🎈|eşya
cake|pasta|🍰|yiyecek
birthday party|doğum günü partisi|🎂🎉|topluluk
summer holiday|yaz tatili|🏖️|topluluk
January|ocak||ay
February|şubat||ay
April|nisan||ay
June|haziran||ay
July|temmuz||ay
August|ağustos||ay
September|eylül||ay
October|ekim||ay
November|kasım||ay
pen|tükenmez kalem|🖊️|eşya
marker|keçeli kalem||eşya
ruler|cetvel|📏|eşya
paintbrush|resim fırçası|🖌️|eşya
tablet|tablet|@tablet|eşya
bookshelf|kitaplık|@bookcase|eşya
pencil sharpener|kalemtıraş|@sharpener|eşya
eraser|silgi|@rubber|eşya
Maths|matematik|🧮➕|ders
Science|fen bilimleri|🔬🧪|ders
Music|müzik|🎵🎹|ders
Art|resim|🎨|ders
PE|beden eğitimi|⚽🏃|ders
English|İngilizce|@english|ders
Turkish|Türkçe||ders
spring|ilkbahar|🌸🌷|mevsim
summer|yaz|☀️🏖️|mevsim
autumn|sonbahar|🍂🍁|mevsim
winter|kış|❄️⛄|mevsim
foot|ayak|🦶|vücut
back|sırt||vücut
tooth|diş|🦷|vücut
chin|çene|@chin|vücut
eyelash|kirpik|@eyelash|vücut
eyebrow|kaş|@eyebrow|vücut
curly|kıvırcık saçlı|@curly|görünüş
straight|düz saçlı|@longhair|görünüş
old|yaşlı|👵|görünüş
young|genç||görünüş
strong|güçlü|🏋️|görünüş
weak|güçsüz||görünüş
lazy|tembel||görünüş
hardworking|çalışkan||görünüş
happy|mutlu|😀|duygu
sad|üzgün|😢|duygu
sunny|güneşli|☀️|hava
windy|rüzgârlı|🍃💨|hava
warm|ılık||hava
jumper|kazak|@jumper|giysi
skirt|etek|@skirt|giysi
jeans|kot pantolon|👖|giysi
jacket|ceket||giysi
boots|çizme|👢|giysi
socks|çorap|🧦|giysi
necklace|kolye|@necklace|eşya
earring|küpe|@earring|eşya
bag|çanta|👜|eşya
sunglasses|güneş gözlüğü|🕶️|eşya
cousin|kuzen||aile
aunt|teyze ya da hala||aile
uncle|amca ya da dayı||aile
grandson|erkek torun||aile
granddaughter|kız torun||aile
parents|anne baba|👩👨|topluluk
grandparents|büyükanne ve dede|👵👴|topluluk
children|çocuklar|👧👦|topluluk
man|adam||kişi
woman|kadın||kişi
wake up|uyanmak|⏰🛏️|iş
brush my teeth|dişlerimi fırçalamak|@toothbrush|iş
have breakfast|kahvaltı yapmak|🍳🥛|iş
go to school|okula gitmek|🎒🏫|iş
do homework|ödev yapmak|📝✏️|iş
watch TV|televizyon izlemek|📺|iş
read a book|kitap okumak|📖|iş
go to bed|yatağa gitmek|🛏️🌙|iş
swim|yüzmek|🏊|iş
play football|futbol oynamak|⚽|iş
play basketball|basketbol oynamak|🏀|iş
play chess|satranç oynamak|@chess|iş
play the guitar|gitar çalmak|🎸|iş
play the piano|piyano çalmak|🎹|iş
play the violin|keman çalmak|🎻|iş
cook|yemek pişirmek|👨‍🍳🍲|iş
clean|temizlik yapmak|🧹🧽|iş
iron|ütü yapmak|@iron|iş
wash the dishes|bulaşık yıkamak|@dishes|iş
take out the trash|çöpü çıkarmak|🗑️|iş
cow|inek|🐄|hayvan
donkey|eşek|@donkey|hayvan
hen|tavuk|🐔|hayvan
goat|keçi|🐐|hayvan
horse|at|🐴|hayvan
sheep|koyun|🐑|hayvan
duck|ördek|🦆|hayvan
turkey|hindi|🦃|hayvan
farm|çiftlik||yer
farmhouse|çiftlik evi|🏡|yer
cottage|kır evi||yer
barn|ahır|@barn|yer
village|köy|🏘️|yer
field|tarla|🌾|yer
tractor|traktör|🚜|eşya
grass|çimen||bitki
tree|ağaç|🌳|bitki
flower|çiçek|🌻|bitki
farmer|çiftçi|👨‍🌾|kişi
milk the cow|ineği sağmak|🐄🥛|iş
water the flowers|çiçekleri sulamak|💦🌷|iş
collect the eggs|yumurtaları toplamak|🧺🥚|iş
grow vegetables|sebze yetiştirmek|🌱🥕|iş
feed the animals|hayvanları beslemek||iş
cheese|peynir|🧀|yiyecek
butter|tereyağı|🧈|yiyecek
olive|zeytin|@olive|yiyecek
pasta|makarna|🍝|yiyecek
soup|çorba|🍲|yiyecek
rice|pilav|🍚|yiyecek
salad|salata|🥗|yiyecek
sandwich|sandviç|🥪|yiyecek
pancake|pankek|🥞|yiyecek
fast food|hazır yemek|🍔🍟|yiyecek
fruit juice|meyve suyu|🧃|içecek
waiter|garson|@waiter|kişi
bill|hesap|🧾|eşya
restaurant|restoran||yer
takeaway|paket yemek||yiyecek
eat|yemek yemek||iş
drink|içmek||iş
order|sipariş vermek||iş`;

const THEMES = {
  // Okul Yaşamı: selamlaşma, okuldaki kişiler ve yerler, aylar, yaş ve doğum günü, millî günler
  1: `
r|librarian|school nurse|caretaker
r|school nurse|librarian|teacher
r|caretaker|school nurse|teacher
r|art room|music room|gym
r|music room|library|art room
r|gym|art room|library
r|sports field|library|music room
r|candle|balloon|gift
r|balloon|candle|gift
r|cake|bread|egg
r|birthday party|summer holiday|friend
b|librarian|caretaker|school nurse
b|school nurse|teacher|caretaker
b|art room|music room|sports field
b|music room|gym|art room
b|gym|library|music room
b|sports field|library|art room
b|candle|cake|gift
b|gift|balloon|candle
b|summer holiday|birthday party|library
g|@calendar~takvim=Mayıs|Takvimde hangi ay var?|May|March|June|“May” mayıs demektir.
g|@calendar~takvim=Ocak|Takvimde hangi ay var?|January|July|June|“January” ocak demektir.
g|@calendar~takvim=Ağustos|Takvimde hangi ay var?|August|April|October|“August” ağustos demektir.
g|@calendar~takvim=Aralık|Takvimde hangi ay var?|December|November|March|“December” aralık demektir.
g|@calendar~takvim=Nisan|Takvimde hangi ay var?|April|August|May|“April” nisan demektir.
a|classmate|teacher|librarian
a|headteacher|classmate|caretaker
a|corridor|classroom|gym
a|office|corridor|library
a|July|June|August
e|meeting room|music room|art room
e|October|November|September
e|February|January|April
d|🌇~batan güneş|Akşam oldu. Komşunu gördün. Ona ne dersin?|Good evening!|Good morning!|Happy birthday!|Akşam karşılaşınca “Good evening!” deriz. “İyi akşamlar!” demektir.
d|☀️~öğle güneşi|Öğleden sonra öğretmenini gördün. Ona ne dersin?|Good afternoon!|Good night!|Good morning!|“Good afternoon!” “Tünaydın!” demektir. Öğleden sonra söylenir.
d|:birthday=9 yaş|Mert bugün 9 yaşına girdi. “How old are you?” sorusuna ne der?|I’m nine.|I’m eight.|I’m seven.|“How old are you?” “Kaç yaşındasın?” demektir. “Nine” dokuz demektir.
d|@calendar~takvim=29 Ekim|29 Ekim’de hangi bayramı kutlarız?|Republic Day|Children’s Day|Teachers’ Day|29 Ekim Cumhuriyet Bayramı’dır: “Republic Day”.
d|@calendar~takvim=23 Nisan|23 Nisan’da hangi bayramı kutlarız?|Children’s Day|Republic Day|Teachers’ Day|23 Nisan çocukların bayramıdır: “Children’s Day”.
d|😢~üzgün yüz|Arkadaşın üzgün görünüyor. Ona ne sorarsın?|What’s the matter?|How old are you?|What’s your name?|“What’s the matter?” “Neyin var?” demektir.
d|📦~kutu|Arkadaşın ağır bir kutu taşıyor. Ona ne dersin?|Do you need help?|Good night!|Happy birthday!|“Do you need help?” “Yardıma ihtiyacın var mı?” demektir.
d|@calendar~takvim|Ocaktan sonra hangi ay gelir?|February|March|December|Ocaktan sonra şubat gelir. Şubat “February” demektir.
d|:librarian|Kütüphaneci “You must be quiet!” dedi. Ne yaparsın?|Sessiz olurum.|Şarkı söylerim.|Koşarım.|“You must be quiet!” “Sessiz olmalısın!” demektir.
f|Hangisi bir yer değildir?|+cake|+library|+gym|“Cake” pasta demektir. Pastayı yeriz.
f|Hangisi bir kişi değildir?|+balloon|+librarian|+caretaker|“Balloon” balon demektir. Ötekiler okulda çalışan kişilerdir.
f|Hangisi bir ay adı değildir?|Monday|May|March|“Monday” pazartesi demektir. Pazartesi bir gündür.
c|:librarian|She is a librarian.|She is a school nurse.|He is a caretaker.|“She is a librarian.” “O bir kütüphaneci.” demektir.
c|:caretaker|He is a caretaker.|She is a librarian.|She is a teacher.|“He is a caretaker.” “O bir hizmetli.” demektir.
c|:sports field|This is a sports field.|This is a library.|This is an art room.|“This is a sports field.” “Burası bir spor sahası.” demektir.
c|:candle + :candle + :candle|I can see three candles.|I can see two candles.|I can see four candles.|“Three” üç demektir. Resimde üç mum var.
c|:gift + :gift|I can see two gifts.|I can see one gift.|I can see three gifts.|“Two” iki demektir. Resimde iki hediye var.`,

  // Sınıf Yaşamı: yönergeler, sınıf eşyaları, dersler, mevsimler
  2: `
r|pen|ruler|desk
r|ruler|pen|paintbrush
r|paintbrush|ruler|eraser
r|tablet|pen|desk
r|pencil sharpener|eraser|pencil case
r|bookshelf|desk|computer
r|Maths|Music|Art
r|Science|PE|Music
r|Art|Maths|English
r|Music|Science|Maths
r|PE|Art|Science
r|spring|winter|autumn
r|autumn|summer|winter
b|eraser|pen|ruler
b|computer|ruler|bookshelf
b|pencil case|tablet|paintbrush
b|desk|bookshelf|tablet
b|pen|pencil sharpener|eraser
b|English|Maths|Art
b|PE|Music|English
b|Science|Art|Maths
b|Maths|PE|Music
b|summer|winter|autumn
b|winter|spring|summer
b|autumn|winter|spring
a|marker|ruler|eraser
a|Science|Maths|Art
a|winter|autumn|summer
e|Turkish|English|Maths
e|summer|winter|spring
e|ruler|pen|desk
d|:teacher|Öğretmenin “Write your name, please!” dedi. Ne yaparsın?|Adımı yazarım.|Adımı silerim.|Resim çizerim.|“Write your name, please!” “Adını yaz, lütfen!” demektir.
d|:teacher|Öğretmenin “Clean the board, please!” dedi. Ne yaparsın?|Tahtayı silerim.|Tahtaya yazarım.|Kapıyı açarım.|“Clean the board, please!” “Tahtayı sil, lütfen!” demektir.
d|:teacher|Öğretmenin “Open the window, please!” dedi. Ne yaparsın?|Pencereyi açarım.|Pencereyi kapatırım.|Kapıyı açarım.|“Open the window, please!” “Pencereyi aç, lütfen!” demektir.
d|:teacher|Öğretmenin “Listen and repeat!” dedi. Ne yaparsın?|Dinler, tekrar ederim.|Yazar, silerim.|Kalkar, koşarım.|“Listen and repeat!” “Dinle ve tekrar et!” demektir.
d|:teacher|Öğretmenin “Draw a picture, please!” dedi. Ne yaparsın?|Resim çizerim.|Şarkı söylerim.|Kitap okurum.|“Draw a picture, please!” “Bir resim çiz, lütfen!” demektir.
d|:teacher|Öğretmenin “Come to the board, please!” dedi. Ne yaparsın?|Tahtaya giderim.|Yerime otururum.|Bahçeye çıkarım.|“Come to the board, please!” “Tahtaya gel, lütfen!” demektir.
d||Düz bir çizgi çizeceksin. Hangisini kullanırsın?|+ruler|+eraser|+tablet|Düz çizgi cetvelle çizilir. Cetvel “ruler” demektir.
d||Yanlış yazdın. Hangisiyle silersin?|+eraser|+pen|+paintbrush|Yanlışı silgiyle sileriz. Silgi “eraser” demektir.
d|⛄~kardan adam|Kar yağdı, kardan adam yaptın. Hangi mevsimdeyiz?|winter|summer|spring|Kar kışın yağar. Kış “winter” demektir.
d|🍂~sararmış yapraklar|Yapraklar sarardı, yere dökülüyor. Hangi mevsimdeyiz?|autumn|spring|summer|Yapraklar sonbaharda dökülür. Sonbahar “autumn” demektir.
f|Hangisi bir ders değildir?|+pen|+Maths|+Music|“Pen” tükenmez kalem demektir. Ötekiler derstir.
f|Hangisi bir mevsim değildir?|+desk|+summer|+winter|“Desk” sıra demektir. Ötekiler mevsimdir.
f|Hangisi bir eşya değildir?|+spring|+pen|+ruler|“Spring” ilkbahar demektir. İlkbahar bir mevsimdir.
f|Denize en çok hangi mevsimde gireriz?|+summer|+winter|+autumn|Hava en çok yazın sıcaktır. Yaz “summer” demektir.
c|:Music|I like Music.|I like Maths.|I like Science.|“I like Music.” “Müzik dersini severim.” demektir.
c|:Art|I like Art.|I like PE.|I like Maths.|“I like Art.” “Resim dersini severim.” demektir.
c|:ruler|It’s a ruler.|It’s a pen.|It’s a desk.|“It’s a ruler.” “O bir cetvel.” demektir.
c|:winter|It’s winter.|It’s summer.|It’s spring.|“It’s winter.” “Mevsim kış.” demektir.
c|:pen + :pen|I have got two pens.|I have got one pen.|I have got three pens.|“Two” iki demektir. Resimde iki kalem var.`,

  // Kişisel Yaşam: vücut, dış görünüş, kişilik, hava durumu, giysiler
  3: `
r|foot|hand|ear
r|tooth|foot|nose
r|eyebrow|chin|tooth
r|chin|eyebrow|foot
r|sunny|rainy|windy
r|windy|snowy|sunny
r|happy|sad|lazy
r|sad|happy|strong
r|jumper|skirt|jeans
r|skirt|jumper|socks
r|boots|socks|jeans
r|socks|shoes|skirt
r|necklace|earring|bag
b|earring|necklace|sunglasses
b|sunglasses|bag|earring
b|bag|boots|necklace
b|jeans|skirt|coat
b|shoes|socks|jeans
b|tooth|hand|foot
b|eyelash|tooth|foot
b|rainy|windy|sunny
b|snowy|rainy|sunny
b|curly|straight|old
b|strong|sad|old
a|back|hand|foot
a|lazy|hardworking|happy
a|young|old|strong
a|warm|windy|rainy
a|weak|strong|happy
e|beautiful|young|old
e|jacket|jumper|socks
d||Annen “It’s windy and cold.” dedi. Ne giyersin?|+jumper|+sunglasses|+bag|“It’s windy and cold.” “Hava rüzgârlı ve soğuk.” demektir. Kazak (jumper, sweater) bizi sıcak tutar.
d||Baban “It’s sunny.” dedi. Gözüne ne takarsın?|+sunglasses|+necklace|+socks|“It’s sunny.” “Hava güneşli.” demektir. Güneş gözlüğü takarız.
d||Annen “It’s raining.” dedi. Ayağına ne giyersin?|+boots|+skirt|+bag|“It’s raining.” “Yağmur yağıyor.” demektir. Yağmurda çizme giyeriz.
d||Öğretmenin “Point to your foot, please!” dedi. Nereni gösterirsin?|:foot|:hand|:ear|“Point to your foot!” “Ayağını göster!” demektir.
d|:skirt + 😀~mutlu yüz|Bu eteği çok beğendin. Ne dersin?|I like this skirt.|I don’t like this skirt.|I like this bag.|“I like this skirt.” “Bu eteği beğendim.” demektir.
d|:boots + 😖~mutsuz yüz|Bu çizmeyi beğenmedin. Ne dersin?|I don’t like these boots.|I like these boots.|I like these jeans.|“I don’t like these boots.” “Bu çizmeyi beğenmedim.” demektir.
d||Yemeği ne ile çiğneriz?|+tooth|+foot|+ear|Yemeği dişlerimizle çiğneriz. Diş “tooth”, dişler “teeth” demektir.
d|📚~kitaplar|Ali her gün ders çalışır, ödevini yapar. Ali nasıl biridir?|hardworking|lazy|sad|Çok çalışan kişi çalışkandır. Çalışkan “hardworking” demektir.
f|Hangisi bir giysi değildir?|+tooth|+skirt|+jumper|“Tooth” diş demektir. Ötekileri giyeriz.
f|Hangisi havayı anlatmaz?|+happy|+sunny|+rainy|“Happy” mutlu demektir. Bir duyguyu anlatır.
f|Hangisi ayağa giyilmez?|+bag|+socks|+boots|“Bag” çanta demektir. Çantayı taşırız.
c|:happy|He is happy.|He is sad.|He is old.|“He is happy.” “O mutlu.” demektir.
c|:sad|He is sad.|He is happy.|He is strong.|“He is sad.” “O üzgün.” demektir.
c|:sunny|It’s sunny.|It’s windy.|It’s snowy.|“It’s sunny.” “Hava güneşli.” demektir.
c|:windy|It’s windy.|It’s sunny.|It’s snowy.|“It’s windy.” “Hava rüzgârlı.” demektir.
c|:curly|She has got curly hair.|She has got straight hair.|She has got blond hair.|“Curly hair” kıvırcık saç demektir.
c|:straight|She has got straight hair.|She has got curly hair.|She has got blond hair.|“Straight hair” düz saç demektir.
c|:old|She is old.|She is young.|She is a baby.|“She is old.” “O yaşlı.” demektir.
c|:jeans|These are jeans.|These are boots.|These are socks.|“These are jeans.” “Bu bir kot pantolon.” demektir.`,

  // Aile Yaşamı: aile üyeleri, yaşları, günlük işler, hobiler ve beceriler
  4: `
r|swim|play chess|cook
r|play football|swim|read a book
r|read a book|watch TV|cook
r|watch TV|do homework|swim
r|do homework|play football|go to bed
r|go to bed|play the guitar|watch TV
r|play the guitar|play the piano|play chess
r|play chess|play basketball|iron
r|brush my teeth|wake up|cook
r|have breakfast|go to bed|iron
r|grandparents|parents|children
r|children|grandparents|parents
b|play the piano|play the violin|play the guitar
b|play the violin|play the piano|swim
b|play basketball|play football|swim
b|cook|clean|watch TV
b|clean|iron|read a book
b|iron|wash the dishes|clean
b|wash the dishes|take out the trash|swim
b|take out the trash|cook|play chess
b|wake up|brush my teeth|do homework
b|go to school|have breakfast|play football
b|parents|children|grandparents
g|:boy=Can, 9 yaş + :girl=Ela, 7 yaş + :baby=Nil, 1 yaş|**She is seven.** Bu cümle kimi anlatır?|Ela|Can|Nil|“She is seven.” “O yedi yaşında.” demektir. Yedi yaşında olan Ela.
g|:boy=Can, 9 yaş + :girl=Ela, 7 yaş + :baby=Nil, 1 yaş|**He is nine.** Bu cümle kimi anlatır?|Can|Ela|Nil|“He is nine.” “O dokuz yaşında.” demektir. Dokuz yaşında olan Can.
g|:swim=Efe + :play the guitar=Su + :play chess=Arda|**I can swim.** Bunu kim söyler?|Efe|Su|Arda|“I can swim.” “Yüzebilirim.” demektir. Efe yüzüyor.
g|:swim=Efe + :play the guitar=Su + :play chess=Arda|**I can play chess.** Bunu kim söyler?|Arda|Efe|Su|“I can play chess.” “Satranç oynayabilirim.” demektir. Satranç Arda’nın resminde.
a|aunt|uncle|cousin
a|uncle|aunt|grandson
a|granddaughter|grandson|parents
e|woman|girl|boy
e|grandson|granddaughter|cousin
d||Annenin kız kardeşi senin neyin olur?|aunt|uncle|grandson|Annenin kız kardeşi teyzendir. Teyze “aunt” demektir.
d||Babanın erkek kardeşi senin neyin olur?|uncle|aunt|cousin|Babanın erkek kardeşi amcandır. Amca “uncle” demektir.
d||Teyzenin kızı senin neyin olur?|cousin|uncle|aunt|Teyzenin çocukları kuzenindir. Kuzen “cousin” demektir.
d|🌙~gece|Gece oldu, uykun geldi. Ne dersin?|I go to bed.|I have breakfast.|I go to school.|“I go to bed.” “Yatağa giderim.” demektir.
d|☀️~sabah güneşi|Sabah uyandın, karnın aç. Ne dersin?|I have breakfast.|I go to bed.|I have lunch.|“I have breakfast.” “Kahvaltı yaparım.” demektir.
d|:clean|Annen “Clean your room, please!” dedi. Ne yaparsın?|Odamı temizlerim.|Odamda uyurum.|Odamda oynarım.|“Clean your room, please!” “Odanı temizle, lütfen!” demektir.
d|:swim|Yüzmeyi biliyorsun. “Can you swim?” sorusuna ne dersin?|Yes, I can.|No, I can’t.|Good night!|“Can you swim?” “Yüzebilir misin?” demektir. Bildiğin için “Yes, I can.” dersin.
d|:play the violin|Keman çalmayı bilmiyorsun. “Can you play the violin?” sorusuna ne dersin?|No, I can’t.|Yes, I can.|Thank you!|“Can you play the violin?” “Keman çalabilir misin?” demektir. Bilmediğin için “No, I can’t.” dersin.
d|:wash the dishes|Annen bulaşık yıkıyor. Sana “Can you help me, please?” dedi. Annen ne istiyor?|Yardım istiyor.|Su istiyor.|Uyumak istiyor.|“Can you help me, please?” “Bana yardım eder misin, lütfen?” demektir.
f|Hangisi bir spor değildir?|cook|swim|play football|“Cook” yemek pişirmek demektir. Yüzmek ve futbol spordur.
f|Hangisi bir ev işi değildir?|play games|wash the dishes|iron|“Play games” oyun oynamak demektir. Ötekiler ev işidir.
f|Hangisini yaparken müzik duyarız?|play the piano|play chess|iron|“Play the piano” piyano çalmak demektir.
c|:swim|I can swim.|I can cook.|I can play chess.|“I can swim.” “Yüzebilirim.” demektir.
c|:play the guitar|I can play the guitar.|I can play the piano.|I can play the violin.|“I can play the guitar.” “Gitar çalabilirim.” demektir.
c|:read a book|I read a book.|I watch TV.|I go to bed.|“I read a book.” “Kitap okurum.” demektir.
c|:go to school|I go to school.|I go to bed.|I watch TV.|“I go to school.” “Okula giderim.” demektir.
c|:do homework|I do my homework.|I play football.|I have breakfast.|“I do my homework.” “Ödevimi yaparım.” demektir.
c|:grandparents|They are my grandparents.|They are my friends.|They are my mum and dad.|“They are my grandparents.” “Onlar benim büyükannem ve dedem.” demektir.`,

  // Çiftlik Yaşamı: köy, çiftlik hayvanları, çiftlikte yapılan işler
  5: `
r|cow|horse|sheep
r|horse|cow|goat
r|sheep|duck|cow
r|goat|donkey|hen
r|hen|duck|cow
r|duck|hen|rabbit
r|turkey|goat|horse
r|donkey|sheep|duck
r|tractor|flower|egg
r|barn|field|village
r|field|barn|farmhouse
r|farmhouse|field|barn
r|tree|flower|grass
b|cow|goat|hen
b|donkey|cow|duck
b|horse|sheep|turkey
b|turkey|cow|rabbit
b|goat|horse|rabbit
b|sheep|hen|donkey
b|rabbit|duck|goat
b|tractor|farmhouse|tree
b|flower|tree|field
b|village|barn|tractor
b|milk the cow|collect the eggs|water the flowers
b|water the flowers|milk the cow|grow vegetables
b|collect the eggs|grow vegetables|milk the cow
a|farm|village|school
a|cottage|barn|field
a|grass|tree|flower
a|feed the animals|milk the cow|water the flowers
e|village|farm|field
e|barn|farmhouse|tractor
d||Hangisi bize yün verir?|+sheep|+hen|+duck|Yünü koyundan alırız. Koyun “sheep” demektir.
d||Hangisi yumurtlar?|+hen|+cow|+horse|Tavuk yumurtlar. Tavuk “hen” demektir.
d||Hangisi suda yüzmeyi sever?|+duck|+goat|+hen|Ördekler suda yüzer. Ördek “duck” demektir.
d||Çiftçi tarlayı sürecek. Hangisine biner?|+tractor|+tree|+barn|Tarla traktörle sürülür. Traktör “tractor” demektir.
d|:cow|İnekten ne elde ederiz?|+milk|+egg|+flower|İnek süt verir. Süt “milk” demektir.
d|:farmer|Çiftçi “Water the flowers, please!” dedi. Ne yaparsın?|Çiçekleri sularım.|Çiçekleri koparırım.|Ağaca çıkarım.|“Water the flowers, please!” “Çiçekleri sula, lütfen!” demektir.
d|:rabbit|Çiftçi “Feed the rabbit, please!” dedi. Ne yaparsın?|Tavşana yemek veririm.|Tavşanı yıkarım.|Tavşanı ararım.|“Feed the rabbit, please!” “Tavşanı besle, lütfen!” demektir.
f|Hangisi bir hayvan değildir?|+tractor|+cow|+goat|“Tractor” traktör demektir. Ötekiler hayvandır.
f|Hangisi bir bina değildir?|+flower|+barn|+farmhouse|“Flower” çiçek demektir. Ahır ve çiftlik evi binadır.
f|Hangisi bir bitki değildir?|+sheep|+tree|+flower|“Sheep” koyun demektir. Koyun bir hayvandır.
f|Hangisinin kanadı yoktur?|+cow|+duck|+hen|“Cow” inek demektir. Ördeğin ve tavuğun kanadı vardır.
c|:cow|It’s a cow.|It’s a horse.|It’s a goat.|“It’s a cow.” “O bir inek.” demektir.
c|:sheep + :sheep + :sheep|I can see three sheep.|I can see two sheep.|I can see four sheep.|“Three” üç demektir. Resimde üç koyun var.
c|:duck + :duck|I can see two ducks.|I can see one duck.|I can see three ducks.|“Two” iki demektir. Resimde iki ördek var.
c|:tractor|It’s a tractor.|It’s a barn.|It’s a tree.|“It’s a tractor.” “O bir traktör.” demektir.
c|:milk the cow|I milk the cow.|I water the flowers.|I collect the eggs.|“I milk the cow.” “İneği sağarım.” demektir.
c|:collect the eggs|I collect the eggs.|I milk the cow.|I water the flowers.|“I collect the eggs.” “Yumurtaları toplarım.” demektir.
c|:water the flowers|I water the flowers.|I collect the eggs.|I milk the cow.|“I water the flowers.” “Çiçekleri sularım.” demektir.`,

  // Yemek ve Restoran: yiyecekler, öğünler, dışarıda yemek ve sipariş
  6: `
r|cheese|olive|bread
r|olive|cheese|soup
r|pasta|rice|soup
r|soup|salad|cake
r|rice|salad|cake
r|salad|soup|cheese
r|sandwich|cake|rice
r|cake|bread|soup
r|pancake|sandwich|salad
r|butter|pasta|olive
r|fruit juice|milk|tea
r|tea|water|milk
r|waiter|teacher|farmer
b|bread|rice|olive
b|milk|tea|fruit juice
b|cheese|pasta|salad
b|fast food|soup|rice
b|pasta|salad|pancake
b|soup|sandwich|olive
b|sandwich|soup|butter
b|rice|pasta|cheese
b|pancake|cheese|salad
b|water|milk|tea
b|fruit juice|water|bread
b|bill|waiter|soup
a|restaurant|school|library
a|dinner|breakfast|lunch
a|drink|eat|order
a|takeaway|restaurant|breakfast
e|lunch|dinner|breakfast
e|order|eat|drink
d|:waiter + :soup|Garson “What would you like?” dedi. Çorba istiyorsun. Ne dersin?|Soup, please.|Tea, please.|Good night!|“What would you like?” “Ne istersin?” demektir. Çorba “soup” demektir.
d|:waiter + :fruit juice|Garson “What would you like to drink?” dedi. Meyve suyu istiyorsun. Ne dersin?|Fruit juice, please.|Water, please.|Milk, please.|“What would you like to drink?” “Ne içmek istersin?” demektir. Meyve suyu “fruit juice” demektir.
d|:bill|Yemeğin bitti, hesabı istiyorsun. Garsona ne dersin?|The bill, please.|Soup, please.|Good morning!|“The bill, please.” “Hesap, lütfen.” demektir.
d|:pancake + 😋~mutlu yüz|Pankeki çok seviyorsun. “Do you like pancakes?” sorusuna ne dersin?|Yes, I do.|No, I don’t.|Goodbye!|“Do you like pancakes?” “Pankek sever misin?” demektir. Sevdiğin için “Yes, I do.” dersin.
d|:sandwich|Karnın çok aç. “Are you hungry?” sorusuna ne dersin?|Yes, I am.|No, I’m not.|Goodbye!|“Are you hungry?” “Aç mısın?” demektir. Aç olduğun için “Yes, I am.” dersin.
d||Hangisini kaşıkla içeriz?|+soup|+sandwich|+cheese|Çorbayı kaşıkla içeriz. Çorba “soup” demektir.
d|🌙~gece|Akşam yediğimiz öğünün adı hangisi?|dinner|breakfast|lunch|Akşam yemeği “dinner” demektir.
f|Hangisi bir içecek değildir?|+cheese|+milk|+tea|“Cheese” peynir demektir. Peyniri yeriz.
f|Hangisi bir yiyecek değildir?|+bill|+pasta|+rice|“Bill” hesap demektir. Hesabı yemekten sonra öderiz.
f|Hangisi tatlıdır?|+cake|+olive|+soup|“Cake” pasta demektir. Pasta tatlı bir yiyecektir.
f|Hangisi bir içecektir?|+fruit juice|+butter|+rice|“Fruit juice” meyve suyu demektir. Meyve suyunu içeriz.
c|:pasta|It’s pasta.|It’s soup.|It’s rice.|“It’s pasta.” “O makarna.” demektir.
c|:salad|I want a salad.|I want a sandwich.|I want a pancake.|“I want a salad.” “Bir salata istiyorum.” demektir.
c|:sandwich + :fruit juice|I want a sandwich and fruit juice.|I want a sandwich and milk.|I want soup and fruit juice.|Resimde sandviç (sandwich) ve meyve suyu (fruit juice) var.
c|:cake + :tea|I want cake and tea.|I want cake and milk.|I want soup and tea.|Resimde pasta (cake) ve çay (tea) var.
c|:olive + :cheese|I like olives and cheese.|I like olives and bread.|I like soup and cheese.|Resimde zeytin (olive) ve peynir (cheese) var.
c|:bread + :butter|I like bread and butter.|I like bread and olives.|I like rice and butter.|Resimde ekmek (bread) ve tereyağı (butter) var.
c|:waiter|He is a waiter.|He is a teacher.|He is a farmer.|“He is a waiter.” “O bir garson.” demektir.
c|:fast food|I like fast food.|I like salad.|I like soup.|“Fast food” hazır yemek demektir. Resimde hamburger ve patates kızartması var.`
};

const buildGrade3 = () => buildBank({ grade: 3, lexicons: [BASE, LEX], themes: THEMES });
module.exports = { buildGrade3, LEX };
