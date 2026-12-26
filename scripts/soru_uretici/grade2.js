/* 2. sınıf soruları: 6 tema x 50 resimli, Türkçe soru. Hepsi bu proje için yazıldı; build.js çağırır.
 * Konular ve kelimeler curriculum-data.js'teki 2. sınıf temalarından gelir (haftalık listelerde ağır kelimeler var, kullanılmaz).
 *
 * Sözlük (LEX): kelime|Türkçesi|resim|küme      resim: emoji, #renk ya da @çizim (sorubankasi.js ART)
 * Soru satırları; ilk şık doğrudur, 3 şık olur:
 *   r|doğru|yanlış|yanlış                       resmi gör, İngilizcesini seç
 *   b|doğru|yanlış|yanlış                       İngilizcesini oku, resmi seç
 *   a|doğru|yanlış|yanlış                       İngilizce -> Türkçe        e: Türkçe -> İngilizce
 *   g|resim|soru|doğru|yanlış|yanlış|açıklama   resme bakıp bulma
 *   d|resim|soru|doğru|yanlış|yanlış|açıklama   günlük durum
 *   f|soru|doğru|yanlış|yanlış|açıklama         farklı olan
 *   c|resim|doğru|yanlış|yanlış|açıklama        resme uygun cümle
 * Resim alanı: ":kelime" ya da "emoji~Türkçesi"; "=" ile altına yazı eklenir, " + " ile çoğalır.
 * Şık: ":kelime" yalnız resim, "+kelime" resim ve İngilizcesi, başka her şey düz yazı.
 * Resim tek doğru şık bırakmalıdır (tea/coffee, canteen/lunch hall aynı soruda olmaz); soru eklerken bunu koru. */
'use strict';
const G = require('./js/generator-engine.js');

const LEX = `
teacher|öğretmen|👩‍🏫|kişi
pupil|öğrenci||kişi
headmaster|okul müdürü||kişi
kid|çocuk||kişi
friend|arkadaş|👭|topluluk
boy|erkek çocuk|👦|kişi
girl|kız çocuk|👧|kişi
school|okul|🏫|yer
classroom|sınıf|@classroom|yer
library|kütüphane|📚|yer
garden|bahçe|🌳🌷|yer
playground|oyun alanı|@playground|yer
sports hall|spor salonu|🏀🤸|yer
lunch hall|yemekhane|🍽️🍲|yer
canteen|kantin|@canteen|yer
teacher’s room|öğretmenler odası||yer
desk|sıra|@desk|eşya
table|masa|@table|eşya
blackboard|kara tahta|@blackboard|eşya
whiteboard|beyaz tahta|@whiteboard|eşya
chair|sandalye|🪑|eşya
bookcase|kitaplık|@bookcase|eşya
clock|saat|🕒|eşya
door|kapı|🚪|eşya
window|pencere|@window|eşya
wall|duvar||eşya
pencil|kurşun kalem|✏️|eşya
rubber|silgi|@rubber|eşya
eraser|silgi||eşya
notebook|defter|📓|eşya
book|kitap|📕|eşya
crayon|pastel boya|🖍️|eşya
pencil case|kalem kutusu|@pencilcase|eşya
sharpener|kalemtıraş|@sharpener|eşya
chalk|tebeşir|@chalk|eşya
glue|yapıştırıcı|@glue|eşya
scissors|makas|✂️|eşya
computer|bilgisayar|💻|eşya
red|kırmızı|#d62839|renk
blue|mavi|#1f6fd6|renk
green|yeşil|#2e9e4f|renk
yellow|sarı|#ffd21f|renk
orange (renk)|turuncu|#ff8a1f|renk
purple|mor|#7a3fc0|renk
pink|pembe|#ff8fc4|renk
brown|kahverengi|#7a4a24|renk
black|siyah|#111111|renk
white|beyaz|#ffffff|renk
body|vücut||vücut
hand|el|✋|vücut
leg|bacak|🦵|vücut
arm|kol|💪|vücut
head|baş|@head|vücut
face|yüz||vücut
ear|kulak|👂|vücut
eye|göz|👁️|vücut
nose|burun|👃|vücut
mouth|ağız|👄|vücut
hair|saç|@hair|vücut
shirt|gömlek||giysi
t-shirt|tişört|👕|giysi
trousers|pantolon|👖|giysi
dress|elbise|👗|giysi
coat|kaban|🧥|giysi
shoes|ayakkabı|👟|giysi
hat|şapka|👒|giysi
scarf|atkı|🧣|giysi
gloves|eldiven|🧤|giysi
glasses|gözlük|👓|eşya
umbrella|şemsiye|☂️|eşya
gift|hediye|🎁|eşya
birthday|doğum günü|🎂|gün
Monday|pazartesi||gün
Tuesday|salı||gün
Wednesday|çarşamba||gün
Thursday|perşembe||gün
Friday|cuma||gün
Saturday|cumartesi||gün
Sunday|pazar||gün
hot|sıcak|☀️🥵|hava
cold|soğuk|🥶|hava
rainy|yağmurlu|🌧️|hava
snowy|karlı|☃️|hava
family|aile|@family|topluluk
mother|anne|👩|aile
father|baba|👨|aile
mum|anne||aile
dad|baba||aile
sister|kız kardeş|👧|aile
brother|erkek kardeş|👦|aile
grandmother|büyükanne|👵|aile
grandfather|dede|👴|aile
baby|bebek|👶|aile
son|oğul||aile
daughter|kız evlat||aile
tall|uzun boylu|@tall|görünüş
short|kısa boylu|@short|görünüş
blond|sarı saçlı|@blond|görünüş
dark|koyu renk saçlı|@dark|görünüş
beautiful|güzel||görünüş
handsome|yakışıklı||görünüş
bedroom|yatak odası|🛏️🌙|yer
bathroom|banyo|🛁🚿|yer
living room|oturma odası|🛋️📺|yer
kitchen|mutfak|@kitchen|yer
dining room|yemek odası|@dining|yer
balcony|balkon|@balcony|yer
doorbell|kapı zili|@doorbell|eşya
bed|yatak|🛏️|eşya
sofa|kanepe|🛋️|eşya
coffee table|sehpa|@coffeetable|eşya
pet|evcil hayvan||hayvan
cat|kedi|🐱|hayvan
dog|köpek|🐶|hayvan
rabbit|tavşan|🐰|hayvan
bird|kuş|🐦|hayvan
goldfish|Japon balığı|🐠|hayvan
tail|kuyruk|@tail|parça
whiskers|kedi bıyığı|@whiskers|parça
paw|pati|🐾|parça
beak|gaga|@beak|parça
water|su|💧|içecek
milk|süt|🥛|içecek
tea|çay|🍵|içecek
coffee|kahve|☕|içecek
apple|elma|🍎|yiyecek
banana|muz|🍌|yiyecek
orange|portakal|🍊|yiyecek
pear|armut|🍐|yiyecek
strawberry|çilek|🍓|yiyecek
grapes|üzüm|🍇|yiyecek
cherries|kiraz|🍒|yiyecek
tomato|domates|🍅|yiyecek
potato|patates|🥔|yiyecek
carrot|havuç|🥕|yiyecek
cucumber|salatalık|🥒|yiyecek
pepper|biber|🌶️|yiyecek
lettuce|marul|🥬|yiyecek
broccoli|brokoli|🥦|yiyecek
garlic|sarımsak|🧄|yiyecek
beans|fasulye||yiyecek
spinach|ıspanak||yiyecek
cauliflower|karnabahar||yiyecek
courgette|kabak||yiyecek
chicken|tavuk|🍗|yiyecek
fish|balık|🐟|yiyecek
bread|ekmek|🍞|yiyecek
meat|et|🥩|yiyecek
egg|yumurta|🥚|yiyecek
breakfast|kahvaltı||öğün
lunch|öğle yemeği||öğün
dinner|akşam yemeği||öğün`;

const THEMES = {
  // Okul Yaşamı: selamlaşma, okuldaki kişiler ve yerler, günler, özel günler
  1: `
r|teacher|pupil|boy
r|boy|girl|teacher
r|girl|boy|teacher
r|friend|teacher|library
r|library|garden|playground
r|classroom|garden|library
r|garden|classroom|library
r|playground|library|classroom
r|sports hall|library|garden
r|lunch hall|sports hall|library
r|canteen|classroom|library
b|teacher|boy|girl
b|boy|girl|teacher
b|girl|boy|teacher
b|friend|teacher|boy
b|library|garden|sports hall
b|classroom|playground|library
b|garden|library|classroom
b|playground|classroom|lunch hall
b|sports hall|library|canteen
b|canteen|garden|playground
a|pupil|teacher|friend
a|headmaster|pupil|boy
a|kid|teacher|headmaster
e|pupil|teacher|headmaster
e|friend|teacher|boy
e|teacher’s room|library|playground
d|☀️~güneş|Sabah okula geldin. Öğretmenine ne dersin?|Good morning!|Good night!|Goodbye!|Sabahları “Good morning!” deriz. “Günaydın!” demektir.
d|👋~sallanan el|Okul bitti, eve gidiyorsun. Arkadaşına ne dersin?|Goodbye!|Hello!|Good morning!|Ayrılırken “Goodbye!” deriz. “Hoşça kal!” demektir.
d|🌙~ay|Yatağına yattın, uyuyacaksın. Ailene ne dersin?|Good night!|Good morning!|Hello!|Uyumadan önce “Good night!” deriz. “İyi geceler!” demektir.
d|👧~kız çocuk|Sınıfa yeni bir arkadaş geldi. Adını nasıl sorarsın?|What’s your name?|How are you?|Thank you!|“What’s your name?” “Adın ne?” demektir.
d|🙂~gülümseyen yüz|Arkadaşın “How are you?” dedi. Ona ne dersin?|I’m fine, thank you.|My name is Ali.|Goodbye!|“How are you?” “Nasılsın?” demektir. “İyiyim, teşekkür ederim.” diye cevap veririz.
d|🎁~hediye|Arkadaşın sana hediye verdi. Ne dersin?|Thank you!|Good night!|Hello!|“Thank you!” “Teşekkür ederim!” demektir.
d|👦~erkek çocuk=Can|Can kendini tanıtıyor. Ne der?|My name is Can.|Good night, Can.|Goodbye, Can.|“My name is Can.” “Benim adım Can.” demektir.
d|📖~açık kitap|Sessizce kitap okumak istiyorsun. Okulda nereye gidersin?|library|sports hall|canteen|Kitaplar kütüphanededir. Kütüphane “library” demektir.
d|🏀~basketbol topu|Basketbol oynayacaksın. Okulda nereye gidersin?|sports hall|library|classroom|Basketbol spor salonunda oynanır. Spor salonu “sports hall” demektir.
d|🥪~sandviç|Sandviç almak istiyorsun. Okulda nereye gidersin?|canteen|library|classroom|Sandviç kantinde satılır. Kantin “canteen” demektir.
d|@calendar~takvim|Hafta sonu bitti, okul başlıyor. Hangi gündeyiz?|Monday|Saturday|Sunday|Okul pazartesi günü başlar. Pazartesi “Monday” demektir.
d|🎈~balon|23 Nisan’da hangi bayramı kutlarız?|Children’s Day|Teachers’ Day|Mother’s Day|23 Nisan çocukların bayramıdır: “Children’s Day”.
d|:teacher|24 Kasım’da hangi günü kutlarız?|Teachers’ Day|Children’s Day|Father’s Day|24 Kasım Öğretmenler Günü’dür: “Teachers’ Day”.
f|Hangisi bir yer değildir?|+teacher|+library|+garden|“Teacher” öğretmen demektir. Öğretmen bir kişidir.
f|Hangisi bir kişi değildir?|+library|+teacher|+boy|“Library” kütüphane demektir. Kütüphane bir yerdir.
f|Hangisi bir yer değildir?|+boy|+classroom|+playground|“Boy” erkek çocuk demektir. Çocuk bir kişidir.
f|Hangisi bir kişi değildir?|+garden|+girl|+friend|“Garden” bahçe demektir. Bahçe bir yerdir.
c|:boy|He is a boy.|She is a girl.|He is a teacher.|“He is a boy.” “O bir erkek çocuk.” demektir.
c|:girl|She is a girl.|He is a boy.|She is a teacher.|“She is a girl.” “O bir kız çocuk.” demektir.
c|:teacher|She is a teacher.|He is a boy.|She is a girl.|“She is a teacher.” “O bir öğretmen.” demektir.
c|:library|This is a library.|This is a garden.|This is a classroom.|“This is a library.” “Burası bir kütüphane.” demektir.
c|:playground|This is a playground.|This is a library.|This is a classroom.|“This is a playground.” “Burası bir oyun alanı.” demektir.
c|:friend|They are friends.|It is a library.|It is a garden.|“They are friends.” “Onlar arkadaş.” demektir.`,

  // Sınıf Yaşamı: sınıf yönergeleri, eşyalar, renkler
  2: `
r|pencil|book|door
r|book|chair|clock
r|chair|desk|door
r|clock|window|book
r|door|window|desk
r|window|door|clock
r|scissors|glue|rubber
r|rubber|pencil|scissors
r|red|blue|green
r|yellow|black|pink
r|blue|red|orange (renk)
r|green|yellow|purple
b|desk|chair|door
b|crayon|rubber|book
b|pencil case|notebook|clock
b|sharpener|scissors|pencil
b|glue|pencil|rubber
b|blackboard|door|bookcase
b|computer|book|clock
b|pink|black|green
b|black|white|red
b|purple|yellow|orange (renk)
b|orange (renk)|blue|white
b|brown|pink|blue
a|notebook|pencil|door
a|eraser|scissors|pencil
a|wall|door|window
e|bookcase|blackboard|window
e|brown|black|blue
b|whiteboard|clock|window
d|:teacher|Öğretmenin “Sit down, please!” dedi. Ne yaparsın?|Otururum.|Kapıyı açarım.|Kitabımı kapatırım.|“Sit down, please!” “Otur, lütfen!” demektir.
d|:teacher|Öğretmenin “Stand up, please!” dedi. Ne yaparsın?|Ayağa kalkarım.|Otururum.|Resim çizerim.|“Stand up, please!” “Ayağa kalk, lütfen!” demektir.
d|:teacher|Öğretmenin “Open your book!” dedi. Ne yaparsın?|Kitabımı açarım.|Kitabımı kapatırım.|Kapıyı açarım.|“Open your book!” “Kitabını aç!” demektir.
d|:teacher|Öğretmenin “Close the door, please!” dedi. Ne yaparsın?|Kapıyı kapatırım.|Kapıyı açarım.|Pencereyi açarım.|“Close the door, please!” “Kapıyı kapat, lütfen!” demektir.
d|:teacher|Öğretmenin “Listen!” dedi. Ne yaparsın?|Dinlerim.|Koşarım.|Yazı yazarım.|“Listen!” “Dinle!” demektir.
d|:teacher|Öğretmenin “Be quiet, please!” dedi. Ne yaparsın?|Sessiz olurum.|Şarkı söylerim.|Zıplarım.|“Be quiet, please!” “Sessiz ol, lütfen!” demektir.
d|:teacher|Öğretmenin “Raise your hand, please!” dedi. Ne yaparsın?|Elimi kaldırırım.|Elimi yıkarım.|Ayağa kalkarım.|“Raise your hand, please!” “Elini kaldır, lütfen!” demektir.
d|:teacher|Öğretmenin “Look at the board, please!” dedi. Ne yaparsın?|Tahtaya bakarım.|Tahtayı silerim.|Pencereye bakarım.|“Look at the board, please!” “Tahtaya bak, lütfen!” demektir.
d||Arkadaşın “Pass the pencil, please!” dedi. Ona hangisini verirsin?|:pencil|:book|:rubber|“Pass the pencil, please!” “Kalemi ver, lütfen!” demektir.
d|⏰~çalar saat|Derse geç kaldın. Öğretmenine ne dersin?|I’m sorry, I’m late.|Good night!|Well done!|“I’m sorry, I’m late.” “Özür dilerim, geç kaldım.” demektir.
f|Hangisi bir renk değildir?|+chair|+red|+blue|“Chair” sandalye demektir. Ötekiler renktir.
f|Hangisi bir renk değildir?|+pencil|+green|+yellow|“Pencil” kurşun kalem demektir. Ötekiler renktir.
f|Hangisi bir eşya değildir?|+pink|+book|+clock|“Pink” pembe demektir. Pembe bir renktir.
f|Hangisi ile yazı yazamazsın?|+scissors|+pencil|+chalk|“Scissors” makas demektir. Makasla kâğıt keseriz.
c|📕~kırmızı kitap|It is a red book.|It is a blue book.|It is a green book.|“Red” kırmızı demektir. Resimde kırmızı bir kitap var.
c|📘~mavi kitap|It is a blue book.|It is a red book.|It is a green book.|“Blue” mavi demektir. Resimde mavi bir kitap var.
c|📗~yeşil kitap|It is a green book.|It is a blue book.|It is a red book.|“Green” yeşil demektir. Resimde yeşil bir kitap var.
c|:clock|It is a clock.|It is a door.|It is a chair.|“It is a clock.” “O bir saat.” demektir.
c|:window|It is a window.|It is a desk.|It is a book.|“It is a window.” “O bir pencere.” demektir.
c|:table|It is a table.|It is a door.|It is a book.|“It is a table.” “O bir masa.” demektir.`,

  // Kişisel Yaşam: vücut, giysiler, günler, yaş ve doğum günü, hava durumu
  3: `
r|hand|nose|ear
r|eye|hand|mouth
r|nose|eye|leg
r|ear|arm|nose
r|mouth|ear|hand
r|hair|hand|leg
r|t-shirt|trousers|hat
r|dress|shoes|scarf
r|shoes|hat|gloves
r|glasses|scarf|coat
r|umbrella|glasses|gift
r|gift|umbrella|hat
b|leg|hand|eye
b|arm|ear|mouth
b|head|hand|leg
b|trousers|t-shirt|shoes
b|coat|dress|glasses
b|hat|scarf|shoes
b|scarf|gloves|t-shirt
b|gloves|hat|trousers
b|rainy|snowy|hot
b|snowy|rainy|hot
b|birthday|umbrella|shoes
a|body|hand|nose
a|Wednesday|Tuesday|Thursday
a|Saturday|Sunday|Monday
e|face|hand|ear
e|shirt|shoes|hat
e|Friday|Monday|Sunday
d||Annen “It’s cold.” dedi. Dışarı çıkarken ne giyersin?|+coat|+t-shirt|+glasses|“It’s cold.” “Hava soğuk.” demektir. Soğukta kaban giyeriz.
d||Baban “It’s raining.” dedi. Yanına ne alırsın?|+umbrella|+gift|+glasses|“It’s raining.” “Yağmur yağıyor.” demektir. Şemsiye bizi yağmurdan korur.
d||Arkadaşın “It’s snowing.” dedi. Ellerine ne takarsın?|+gloves|+shoes|+hat|“It’s snowing.” “Kar yağıyor.” demektir. Ellerimize eldiven takarız.
d||Annen “It’s hot.” dedi. Ne giyersin?|+t-shirt|+coat|+scarf|“It’s hot.” “Hava sıcak.” demektir. Sıcakta tişört giyeriz.
d|:birthday|Bugün arkadaşının doğum günü. Ona ne dersin?|Happy birthday!|Good night!|Goodbye!|“Happy birthday!” “Doğum günün kutlu olsun!” demektir.
d|:birthday=7 yaş|Ela 7 yaşında. “How old are you?” sorusuna ne der?|I’m seven.|I’m fine.|I’m Ali.|“How old are you?” “Kaç yaşındasın?” demektir. “Seven” yedi demektir.
d|@calendar~takvim|Pazartesiden sonra hangi gün gelir?|Tuesday|Friday|Sunday|Pazartesiden sonra salı gelir. Salı “Tuesday” demektir.
d|@calendar~takvim|Pazardan önce hangi gün gelir?|Saturday|Monday|Wednesday|Pazardan önce cumartesi gelir. Cumartesi “Saturday” demektir.
d||Öğretmenin “Point to your ear, please!” dedi. Nereni gösterirsin?|:ear|:nose|:hand|“Point to your ear!” “Kulağını göster!” demektir.
f|Hangisi bir giysi değildir?|+nose|+hat|+dress|“Nose” burun demektir. Ötekileri giyeriz.
f|Hangisi vücudumuzun bir parçası değildir?|+shoes|+hand|+eye|“Shoes” ayakkabı demektir. Ayakkabıyı giyeriz.
f|Hangisini ayağına giyersin?|+shoes|+hat|+gloves|“Shoes” ayakkabı demektir. Ayakkabı ayağa giyilir.
f|Hangisi bir gün adı değildir?|hand|Monday|Friday|“Hand” el demektir. “Monday” pazartesi, “Friday” cuma demektir.
c|:rainy|It’s rainy.|It’s snowy.|It’s hot.|“It’s rainy.” “Hava yağmurlu.” demektir.
c|:snowy|It’s snowy.|It’s hot.|It’s rainy.|“It’s snowy.” “Hava karlı.” demektir.
c|:hot|It’s hot.|It’s cold.|It’s snowy.|“It’s hot.” “Hava sıcak.” demektir.
c|:cold|It’s cold.|It’s hot.|It’s rainy.|“It’s cold.” “Hava soğuk.” demektir.
c|@longhair~uzun saçlı kız|She has got long hair.|She has got short hair.|She has got a hat.|“Long hair” uzun saç demektir.
c|@shorthair~kısa saçlı kız|She has got short hair.|She has got long hair.|She has got a hat.|“Short hair” kısa saç demektir.
c|🐘~fil|It is big.|It is small.|It is rainy.|“Big” büyük demektir. Fil büyük bir hayvandır.
c|🐜~karınca|It is small.|It is big.|It is snowy.|“Small” küçük demektir. Karınca küçük bir hayvandır.`,

  // Aile Yaşamı: aile üyeleri ve dış görünüş
  4: `
r|mother|father|grandfather
r|father|mother|baby
r|grandmother|baby|brother
r|grandfather|sister|mother
r|baby|father|grandmother
r|sister|father|brother
r|brother|mother|sister
r|family|baby|father
r|tall|short|baby
r|short|tall|baby
r|blond|dark|baby
b|mother|father|baby
b|father|grandfather|mother
b|grandmother|mother|sister
b|grandfather|father|brother
b|baby|sister|grandmother
b|sister|brother|father
b|brother|sister|mother
b|family|father|baby
b|tall|short|baby
b|short|tall|family
b|dark|blond|baby
g|:father=Ahmet + :mother=Zeynep + :sister=Ece + :baby=Can|Bu ailede **mother** kim?|Zeynep|Ahmet|Can|“Mother” anne demektir. Bu ailede anne Zeynep.
g|:father=Ahmet + :mother=Zeynep + :sister=Ece + :baby=Can|Bu ailede **father** kim?|Ahmet|Ece|Zeynep|“Father” baba demektir. Bu ailede baba Ahmet.
g|:father=Ahmet + :mother=Zeynep + :sister=Ece + :baby=Can|Bu ailede **baby** kim?|Can|Ece|Ahmet|“Baby” bebek demektir. Bu ailede bebek Can.
g|:grandfather=Hasan + :grandmother=Ayşe + :brother=Efe|Bu ailede **grandfather** kim?|Hasan|Efe|Ayşe|“Grandfather” dede demektir. Bu ailede dede Hasan.
g|:grandfather=Hasan + :grandmother=Ayşe + :brother=Efe|Bu ailede **grandmother** kim?|Ayşe|Hasan|Efe|“Grandmother” büyükanne demektir. Bu ailede büyükanne Ayşe.
a|mum|dad|baby
a|dad|mum|brother
a|son|daughter|father
a|beautiful|tall|short
a|family|friend|baby
a|grandmother|grandfather|mother
e|daughter|son|baby
e|handsome|short|blond
d|:father|Arkadaşına babanı tanıtıyorsun. Ne dersin?|This is my father.|This is my sister.|This is my mother.|“This is my father.” “Bu benim babam.” demektir.
d|:grandmother|Arkadaşına büyükanneni tanıtıyorsun. Ne dersin?|This is my grandmother.|This is my brother.|This is my father.|“This is my grandmother.” “Bu benim büyükannem.” demektir.
d||Annenin annesi senin neyin olur?|+grandmother|+sister|+baby|Annenin annesi büyükannendir. Büyükanne “grandmother” demektir.
d||Babanın babası senin neyin olur?|+grandfather|+brother|+baby|Babanın babası dedendir. Dede “grandfather” demektir.
d|:boy=Ali + :girl=Ada|Ada, Ali’nin kız kardeşi. Ali ne der?|I have got a sister.|I have got a dog.|I have got a baby.|“I have got a sister.” “Benim bir kız kardeşim var.” demektir.
f|Hangisi aileden biri değildir?|+teacher|+mother|+sister|“Teacher” öğretmen demektir. Ötekiler aile üyesidir.
f|Hangisi erkek değildir?|+grandmother|+father|+brother|“Grandmother” büyükanne demektir. Büyükanne kadındır.
f|Hangisi erkektir?|+grandfather|+mother|+sister|“Grandfather” dede demektir. Dede erkektir.
f|Ailenin en küçüğü hangisidir?|+baby|+father|+grandfather|“Baby” bebek demektir. Bebek en küçüktür.
c|:mother|This is my mother.|This is my father.|This is my baby.|“This is my mother.” “Bu benim annem.” demektir.
c|:grandfather|He is my grandfather.|She is my sister.|She is my mother.|“He is my grandfather.” “O benim dedem.” demektir.
c|:tall|He is tall.|He is short.|He is a baby.|“He is tall.” “O uzun boylu.” demektir.
c|:short|He is short.|He is tall.|He is a baby.|“He is short.” “O kısa boylu.” demektir.
c|:blond|She has got blond hair.|She has got dark hair.|She has got a hat.|“Blond hair” sarı saç demektir.
c|:dark|She has got dark hair.|She has got blond hair.|She has got a hat.|“Dark hair” koyu renk saç demektir.`,

  // Evimiz: evin bölümleri, mobilyalar, evcil hayvanlar
  5: `
r|bed|sofa|doorbell
r|sofa|bed|doorbell
r|cat|dog|bird
r|dog|rabbit|cat
r|rabbit|bird|goldfish
r|bird|cat|dog
r|goldfish|rabbit|bird
r|bathroom|kitchen|bedroom
r|bedroom|garden|bathroom
r|kitchen|bedroom|balcony
r|garden|kitchen|bathroom
r|balcony|bathroom|dining room
r|beak|tail|paw
b|cat|bird|rabbit
b|dog|cat|goldfish
b|rabbit|dog|bird
b|bird|goldfish|cat
b|goldfish|dog|rabbit
b|bed|sofa|doorbell
b|sofa|bed|coffee table
b|living room|bathroom|garden
b|bathroom|bedroom|living room
b|kitchen|garden|bathroom
b|paw|beak|tail
b|tail|beak|paw
a|pet|bed|garden
a|living room|kitchen|bedroom
r|whiskers|beak|tail
b|dining room|bathroom|balcony
e|doorbell|coffee table|sofa
e|coffee table|bed|balcony
d||Uykun geldi. Hangi odaya gidersin?|+bedroom|+kitchen|+garden|Yatak odasında uyuruz. Yatak odası “bedroom” demektir.
d||Dişlerini fırçalayacaksın. Nereye gidersin?|+bathroom|+bedroom|+balcony|Dişlerimizi banyoda fırçalarız. Banyo “bathroom” demektir.
d||Baban yemek pişiriyor. Evin neresindedir?|+kitchen|+bathroom|+bedroom|Yemek mutfakta pişer. Mutfak “kitchen” demektir.
d||Arkadaşın evinize geldi. Kapıda neye basar?|+doorbell|+bed|+sofa|Kapıda zile basarız. Kapı zili “doorbell” demektir.
d||Ağaçlar ve çiçekler nerede büyür?|+garden|+bathroom|+kitchen|Ağaçlar ve çiçekler bahçede büyür. Bahçe “garden” demektir.
d||Hangisi uçar?|+bird|+rabbit|+dog|“Bird” kuş demektir. Kuşlar uçar.
d||Hangisi suda yaşar?|+goldfish|+cat|+bird|“Goldfish” Japon balığı demektir. Balıklar suda yaşar.
f|Hangisi evcil hayvan değildir?|+sofa|+cat|+rabbit|“Sofa” kanepe demektir. Ötekiler hayvandır.
f|Hangisi evin bir odası değildir?|+dog|+bedroom|+kitchen|“Dog” köpek demektir. Ötekiler evin odasıdır.
f|Hangisi bir eşya değildir?|+bird|+bed|+sofa|“Bird” kuş demektir. Kuş bir hayvandır.
f|Hangisinin gagası vardır?|+bird|+cat|+dog|“Bird” kuş demektir. Kuşun gagası (beak) vardır.
f|Hangisinin tüyü yoktur?|+goldfish|+cat|+rabbit|“Goldfish” Japon balığı demektir. Balığın tüyü yoktur.
c|:cat|It is a cat.|It is a dog.|It is a bird.|“It is a cat.” “O bir kedi.” demektir.
c|:rabbit|I have got a rabbit.|I have got a bird.|I have got a cat.|“I have got a rabbit.” “Benim bir tavşanım var.” demektir.
c|:bird|It is a bird.|It is a rabbit.|It is a cat.|“It is a bird.” “O bir kuş.” demektir.
c|:goldfish|I have got a goldfish.|I have got a dog.|I have got a rabbit.|“I have got a goldfish.” “Benim bir Japon balığım var.” demektir.
c|:bedroom|This is a bedroom.|This is a kitchen.|This is a garden.|“This is a bedroom.” “Burası bir yatak odası.” demektir.
c|:bathroom|This is a bathroom.|This is a garden.|This is a kitchen.|“This is a bathroom.” “Burası bir banyo.” demektir.
c|:sofa|It is a sofa.|It is a bed.|It is a dog.|“It is a sofa.” “O bir kanepe.” demektir.`,

  // Yiyecekler: temel yiyecek ve içecekler, öğünler
  6: `
r|apple|banana|carrot
r|banana|orange|egg
r|orange|pear|bread
r|strawberry|potato|milk
r|grapes|cherries|potato
r|tomato|cucumber|banana
r|carrot|tomato|fish
r|milk|coffee|bread
r|egg|bread|apple
r|bread|meat|egg
r|fish|chicken|carrot
r|chicken|milk|pear
r|cucumber|grapes|egg
b|water|tea|bread
b|pear|apple|grapes
b|cherries|banana|carrot
b|potato|tomato|orange
b|meat|fish|bread
b|tea|milk|banana
b|pepper|potato|pear
b|broccoli|carrot|grapes
b|garlic|cucumber|apple
b|lettuce|strawberry|potato
b|apple|orange|banana
b|coffee|egg|fish
a|beans|potato|bread
a|lunch|breakfast|dinner
a|courgette|cucumber|pepper
e|spinach|carrot|garlic
e|cauliflower|lettuce|broccoli
e|dinner|breakfast|lunch
d|☀️~sabah güneşi|Sabah yediğimiz öğünün adı hangisi?|breakfast|lunch|dinner|Sabah kahvaltı yaparız. Kahvaltı “breakfast” demektir.
d||Çok susadın. Hangisini istersin?|+water|+bread|+egg|Susayınca su içeriz. Su “water” demektir.
d|:apple + 😋~mutlu yüz|Elmayı çok seviyorsun. Arkadaşın “Do you like apples?” dedi. Ne dersin?|Yes, I do.|No, I don’t.|Goodbye!|“Do you like apples?” “Elma sever misin?” demektir. Sevdiğin için “Yes, I do.” dersin.
d|:apple|Arkadaşın “Here you are!” dedi ve sana elma verdi. Ne dersin?|Thank you!|Good morning!|Good night!|“Here you are!” “Buyur, al!” demektir. Biz de “Thank you!” deriz.
d|:banana + 😋~mutlu yüz|Muzu çok seviyorsun. Ne dersin?|I like bananas.|I don’t like bananas.|I like eggs.|“I like bananas.” “Muz severim.” demektir.
d|:garlic + 😖~mutsuz yüz|Sarımsağı sevmiyorsun. Ne dersin?|I don’t like garlic.|I like garlic.|I like milk.|“I don’t like garlic.” “Sarımsak sevmem.” demektir.
d|🐔~tavuk|Tavuk bize hangisini verir?|+egg|+milk|+bread|Tavuk yumurtlar. Yumurta “egg” demektir.
d|🐮~inek|İnek bize hangisini verir?|+milk|+egg|+tea|İnek süt verir. Süt “milk” demektir.
d|:rabbit|Tavşan hangisini yemeyi sever?|+carrot|+fish|+meat|Tavşan havuç sever. Havuç “carrot” demektir.
f|Hangisi bir meyve değildir?|+carrot|+apple|+banana|“Carrot” havuç demektir. Havuç bir sebzedir.
f|Hangisi bir sebze değildir?|+milk|+carrot|+potato|“Milk” süt demektir. Süt bir içecektir.
f|Hangisi bir içecek değildir?|+bread|+milk|+water|“Bread” ekmek demektir. Ekmeği yeriz.
f|Hangisi bir yiyecek değildir?|+chair|+bread|+egg|“Chair” sandalye demektir. Sandalyeye otururuz.
f|Hangisinin rengi **yellow**?|+banana|+strawberry|+cucumber|“Yellow” sarı demektir. Muz sarıdır.
c|:apple + :apple + :apple|I can see three apples.|I can see one apple.|I can see two apples.|“Three” üç demektir. Resimde üç elma var.
c|:banana + :banana|I can see two bananas.|I can see one banana.|I can see three bananas.|“Two” iki demektir. Resimde iki muz var.
c|:bread|It is bread.|It is milk.|It is an egg.|“It is bread.” “O ekmek.” demektir.
c|:carrot|It is a carrot.|It is a tomato.|It is an apple.|“It is a carrot.” “O bir havuç.” demektir.
c|:strawberry|It is red.|It is blue.|It is black.|“Red” kırmızı demektir. Çilek kırmızıdır.`
};

const lex = {};
for (const line of LEX.trim().split('\n')) {
  const [key, tr, art, set] = line.split('|');
  if (lex[key]) throw new Error('sözlükte iki kez: ' + key);
  lex[key] = { en: key.replace(/ \(.*/, ''), tr, art, set };
}
const word = k => { if (!lex[k]) throw new Error('sözlükte yok: ' + k); return lex[k]; };
const drawn = k => { const w = word(k); if (!w.art) throw new Error('resmi yok: ' + k); return w; };
const cap = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

const picture = spec => !spec ? null : {
  kind: 'picture', items: spec.split(' + ').map(part => {
    const [head, label] = part.split('=');
    const [art, alt] = head[0] === ':' ? [drawn(head.slice(1)).art, drawn(head.slice(1)).tr] : head.split('~');
    if (!alt) throw new Error('resmin Türkçesi yok: ' + part);
    return label ? { art, alt, label } : { art, alt };
  })
};
const option = s => s[0] === ':' ? { text: drawn(s.slice(1)).tr, art: drawn(s.slice(1)).art }
  : s[0] === '+' ? { text: drawn(s.slice(1)).en, art: drawn(s.slice(1)).art, named: true } : { text: s };

const ASK = {
  topluluk: 'Bu resmin İngilizcesi hangisi?', kişi: 'Bu kişinin İngilizcesi hangisi?', aile: 'Bu aile üyesinin İngilizcesi hangisi?', yer: 'Bu yerin İngilizcesi hangisi?', eşya: 'Bu eşyanın İngilizcesi hangisi?',
  renk: 'Bu rengin İngilizcesi hangisi?', vücut: 'Vücudun bu parçasının İngilizcesi hangisi?', giysi: 'Bu giysinin İngilizcesi hangisi?', hayvan: 'Bu hayvanın İngilizcesi hangisi?',
  görünüş: 'Okla gösterilen kişi nasıl?', parça: 'Resimde gösterilen parçanın İngilizcesi hangisi?', yiyecek: 'Bu yiyeceğin İngilizcesi hangisi?', içecek: 'Bu içeceğin İngilizcesi hangisi?'
};
const TYPES = { picture: 'Resimden kelime', find: 'Kelimeden resme', meaning: 'Anlamını bul', daily: 'Günlük durumlar', odd: 'Farklı olan', sentence: 'Resme uygun cümle' };
const TAG = { r: 'picture', b: 'find', g: 'find', a: 'meaning', e: 'meaning', d: 'daily', f: 'odd', c: 'sentence' };

function read(line) {
  const [tag, ...f] = line.split('|');
  if (!TAG[tag]) throw new Error('bilinmeyen satır: ' + line);
  if ('rbae'.includes(tag)) {
    if (f.length !== 3) throw new Error('3 şık yok: ' + line);
    const w = word(f[0]), explain = `“${cap(w.en)}”, “${w.tr}” demektir.`;
    if (tag === 'r') { if (!ASK[w.set]) throw new Error('soru kalıbı yok: ' + line); return { visual: picture(':' + f[0]), stem: ASK[w.set], options: f.map(k => ({ text: word(k).en })), explain }; }
    if (tag === 'b') return { visual: null, stem: `Hangisi **${w.en}**?`, options: f.map(k => option(':' + k)), explain };
    if (tag === 'a') return { visual: null, stem: `**${w.en}** ne demek?`, options: f.map(k => ({ text: word(k).tr })), explain };
    return { visual: null, stem: `“${cap(w.tr)}” İngilizce nasıl söylenir?`, options: f.map(k => ({ text: word(k).en })), explain };
  }
  if (tag === 'c') f.splice(1, 0, 'Resme uygun cümle hangisi?');
  if (tag === 'f') f.unshift('');
  if (f.length !== 6 || f.slice(1).some(x => !x)) throw new Error('alan sayısı yanlış: ' + line);
  return { visual: picture(f[0]), stem: f[1], options: f.slice(2, 5).map(option), explain: f[5] };
}

function buildGrade2() {
  const questions = [], ids = new Set();
  for (const [t, text] of Object.entries(THEMES)) for (const line of text.trim().split('\n')) {
    const tag = line[0], { visual, stem, options, explain } = read(line), [ok, ...no] = options, i = questions.length;
    if (new Set(options.map(o => o.text)).size !== 3 || new Set(options.map(o => o.art || o.text)).size !== 3) throw new Error('3 farklı şık yok: ' + line);
    const id = `m2-t${t}-${G.hashStr(line).toString(36)}`;
    if (ids.has(id)) throw new Error('kimlik çakıştı: ' + line);
    ids.add(id);
    // Doğru şıkkın yeri A/B/C arasında dengeli döner ama düz sıra izlemez.
    const answer = (i + Math.floor(i / 3) * 2) % 3, rest = G.hashStr(line) % 2 ? no : no.slice().reverse();
    rest.splice(answer, 0, ok);
    questions.push({ id, source: 'maarif2', lang: 'tr', theme: +t, type: TAG[tag], tpl: tag, level: 1, stem, visual, options: rest, answer, explain, fixedOrder: true });
  }
  return { types: TYPES, questions };
}
module.exports = { buildGrade2 };
