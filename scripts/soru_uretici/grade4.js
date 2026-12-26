/* 4. sınıf soruları: 10 ünite x 40 resimli, Türkçe soru. Hepsi bu proje için yazıldı; build.js çağırır.
 * Her soru curriculum-data.js'teki bir kazanıma bağlıdır: "#S2" satırı, altındaki soruların kazanımını (E4.<ünite>.S2) söyler.
 * Dinleme kazanımları (L) sesli değil, kısa metin ve konuşma okuyarak çalışılır; bankada dinleme sorusu yoktur.
 * Ünite kelimelerinin çoğu planda tahminî olduğundan kelimeler işlevlerden ve kazanımlardan seçildi.
 * 'jeans' ile 'trousers', 'doctor' ile 'nurse' aynı resme uyar: aynı soruda olmaz. Satır biçimi picture-bank.js başındadır. */
'use strict';
const { buildBank } = require('./picture-bank.js');
const { LEX: BASE2 } = require('./grade2.js');
const { LEX: BASE3 } = require('./grade3.js');

const LEX = `
Be quiet!|Sessiz ol!|🤫|yönerge
Raise your hand!|Elini kaldır!|🙋|yönerge
Listen!|Dinle!|👂|yönerge
Write!|Yaz!|✍️|yönerge
Turn off the lights!|Işığı kapat!|💡|yönerge
eleven|on bir|11|sayı
twelve|on iki|12|sayı
thirteen|on üç|13|sayı
fourteen|on dört|14|sayı
fifteen|on beş|15|sayı
twenty|yirmi|20|sayı
twenty-five|yirmi beş|25|sayı
thirty|otuz|30|sayı
thirty-five|otuz beş|35|sayı
forty|kırk|40|sayı
fifty|elli|50|sayı
Türkiye|Türkiye|@tr|ülke
Britain|Britanya|@gb|ülke
America|Amerika|@us|ülke
Germany|Almanya|@de|ülke
Japan|Japonya|@jp|ülke
Russia|Rusya|@ru|ülke
Turkish|Türk|@tr|milliyet
British|Britanyalı|@gb|milliyet
American|Amerikalı|@us|milliyet
German|Alman|@de|milliyet
Japanese|Japon|@jp|milliyet
Russian|Rus|@ru|milliyet
Iranian|İranlı||milliyet
Iraqi|Iraklı||milliyet
Pakistani|Pakistanlı||milliyet
north|kuzey|@north|yön
south|güney|@south|yön
east|doğu|@east|yön
west|batı|@west|yön
carry|taşımak|🏋️|iş
catch|yakalamak|⚾🧤|iş
climb a tree|ağaca tırmanmak|🐒🌳|iş
dive|dalmak|🤿|iş
do puzzles|yapboz yapmak|🧩|iş
drive|araba sürmek|🚗|iş
jump|zıplamak|🦘|iş
fly|uçmak|🦅|iş
ride a horse|ata binmek|🏇|iş
take pictures|fotoğraf çekmek|📷|iş
sing|şarkı söylemek|🎤|iş
speak|konuşmak||iş
run|koşmak|🏃|iş
ball|top|⚽|eşya
car|araba|🚗|eşya
robot|robot|🤖|eşya
crown|taç|👑|eşya
bike|bisiklet|🚲|eşya
kite|uçurtma|🪁|eşya
teddy bear|oyuncak ayı|🧸|eşya
swimming|yüzmek|🏊|hobi
playing table tennis|masa tenisi oynamak|🏓|hobi
playing chess|satranç oynamak|@chess|hobi
playing marbles|misket oynamak|@marbles|hobi
reading comics|çizgi roman okumak|🦸📖|hobi
flying a kite|uçurtma uçurmak|🪁|hobi
colouring|boyama yapmak|🖍️🎨|hobi
drawing|resim çizmek|✏️🖼️|hobi
riding a bike|bisiklete binmek|🚴|hobi
watching cartoons|çizgi film izlemek|📺🐭|hobi
free time|boş zaman||hobi
hobby|hobi||hobi
homework|ödev||hobi
like|sevmek||iş
dislike|sevmemek||iş
love|bayılmak||iş
get dressed|giyinmek|👕👖|iş
wash my face|yüzümü yıkamak|@wash|iş
have lunch|öğle yemeği yemek|🍲🥗|iş
meet friends|arkadaşlarla buluşmak|👭|iş
morning|sabah|🌅|vakit
afternoon|öğleden sonra|☀️|vakit
evening|akşam|🌇|vakit
night|gece|🌙⭐|vakit
one o’clock|saat bir|🕐|saat
three o’clock|saat üç|🕒|saat
six o’clock|saat altı|🕕|saat
eight o’clock|saat sekiz|🕗|saat
nine o’clock|saat dokuz|🕘|saat
eleven o’clock|saat on bir|🕚|saat
cut|kesmek|✂️📄|iş
fold|katlamak|@fold|iş
mix|karıştırmak|🥣🥄|iş
melt|erimek|@melt|iş
freeze|dondurmak|🧊❄️|iş
plant|ekmek (toprağa)|🌱|iş
shake|çalkalamak|@shake|iş
scientist|bilim insanı|👩‍🔬|kişi
lab|laboratuvar|🔬🧪|yer
in the box|kutunun içinde|@posin|konum
behind the box|kutunun arkasında|@posbehind|konum
in front of the box|kutunun önünde|@posfront|konum
on the table|masanın üstünde|@poson|konum
under the table|masanın altında|@posunder|konum
next to the table|masanın yanında|@posnext|konum
behind|arkasında||konum
under|altında||konum
next to|yanında||konum
in front of|önünde||konum
doctor|doktor|👨‍⚕️|kişi
nurse|hemşire||kişi
dentist|diş hekimi|👨‍⚕️🦷|kişi
vet|veteriner|👩‍⚕️🐶|kişi
fireman|itfaiyeci|👨‍🚒|kişi
policeman|polis|👮|kişi
pilot|pilot|👨‍✈️|kişi
chef|aşçı|👨‍🍳|kişi
singer|şarkıcı|👩‍🎤|kişi
actor|oyuncu|🎭|kişi
taxi driver|taksi şoförü|🚕|kişi
hospital|hastane|🏥|yer
swimsuit|mayo|🩱|giysi
cloudy|bulutlu|☁️|hava
borrow|ödünç almak||iş
wear|giymek||iş
wash|yıkamak||iş
bald|kel|👨‍🦲|görünüş
slim|zayıf||görünüş
beard|sakal|🧔|tarif
moustache|bıyık|@moustache|tarif
headscarf|başörtüsü|🧕|tarif
my|benim||sahip
your|senin||sahip
his|onun (erkek)||sahip
honey|bal|🍯|yiyecek
yoghurt|yoğurt||yiyecek
marmalade|marmelat||yiyecek
fish and chips|balık ve patates|🐟🍟|yiyecek
lemonade|limonata|🍋🥤|içecek
hungry|aç|🍽️😋|duygu
sleepy|uykulu|😴|duygu
angry|kızgın|😠|duygu`;

const THEMES = {
  1: `
#L1
d||Arkadaşın “Can you give me your eraser, please?” dedi. Ona ne verirsin?|:eraser|:pencil case|:ruler|“Can you give me your eraser, please?” “Silgini verir misin, lütfen?” demektir.
d||Arkadaşın “Can you pass me the scissors, please?” dedi. Ona ne uzatırsın?|:scissors|:glue|:book|“Scissors” makas demektir. Arkadaşın makası istiyor.
d|:window|Öğretmenin “Can you open the window, please?” dedi. Senden ne istiyor?|Pencereyi açmanı|Pencereyi kapatmanı|Pencereyi silmeni|“Open” açmak, “window” pencere demektir.
d|:door|Öğretmenin “Can you close the door, please?” dedi. Senden ne istiyor?|Kapıyı kapatmanı|Kapıyı açmanı|Kapının yanında durmanı|“Close” kapatmak, “door” kapı demektir.
p|:girl|Excuse me, can you turn off the lights, please?|Kız senden ne istiyor?|Işığı kapatmanı|Işığı açmanı|Kapıyı kapatmanı|“Turn off the lights” ışığı kapatmak demektir.
#L2
d|:door|Ece kapıda “May I come in?” dedi. Ece ne istiyor?|İçeri girmek|Dışarı çıkmak|Kapıyı kapatmak|“May I come in?” “İçeri girebilir miyim?” demektir.
d|:teacher|“May I go out?” dedin. Öğretmenin “Yes, you can.” dedi. Ne yaparsın?|Dışarı çıkarım.|Yerimde otururum.|Tahtaya yazarım.|“Yes, you can.” “Evet, yapabilirsin.” demektir. Öğretmenin izin verdi.
d|:computer|“Can I use the computer?” dedin. Öğretmenin “No, you can’t.” dedi. Ne yaparsın?|Bilgisayarı kullanmam.|Bilgisayarı açarım.|Bilgisayarda oynarım.|“No, you can’t.” “Hayır, yapamazsın.” demektir. İzin yok.
d||Hangisi izin isteyen bir cümledir?|May I come in?|Sit down, please.|I am ten.|İzin isterken “May I…?” ya da “Can I…?” deriz.
p|:boy|Can I go to the library, please? I want to read a book.|Çocuk nereye gitmek için izin istiyor?|:library|:canteen|:garden|“Can I go to the library?” “Kütüphaneye gidebilir miyim?” demektir.
#L3
r|Be quiet!|Raise your hand!|Write!
r|Raise your hand!|Be quiet!|Turn off the lights!
r|Turn off the lights!|Listen!|Write!
b|Listen!|Write!|Be quiet!
b|Write!|Raise your hand!|Turn off the lights!
#L4
r|twelve|twenty|eleven
r|thirty|thirteen|forty
r|fourteen|forty|fifty
b|fifty|fifteen|forty
b|twenty-five|thirty-five|fifteen
#S1
k|:door|May I come in?//----|Yes, you can.|I’m ten.|Good night!|İçeri girmek için izin istiyor. “Yes, you can.” diyerek izin veririz.
k|:pencil|----//Yes, you can. Here is my pencil.|Can I use your pencil?|How old are you?|What’s your name?|Cevapta kalem veriliyor. Soru “Kalemini kullanabilir miyim?” olmalı.
d|:door|Sınıfa geç geldin, kapıdasın. İçeri girmek için ne dersin?|May I come in?|Stand up, please.|Good night!|“May I come in?” “İçeri girebilir miyim?” demektir.
d|🚰~çeşme|Su içmeye gitmek istiyorsun. Öğretmeninden nasıl izin istersin?|May I go out?|May I come in?|Clean the board.|“May I go out?” “Dışarı çıkabilir miyim?” demektir.
d|:ruler|Arkadaşın “Can I take your ruler?” dedi. İzin vermek istiyorsun. Ne dersin?|Yes, of course.|No, you can’t.|Goodbye!|“Yes, of course.” “Evet, tabii ki.” demektir.
#S2
d|:hot|Sınıf çok sıcak. Arkadaşından ne istersin?|Can you open the window, please?|Can you close the window, please?|Can you clean the board, please?|Hava almak için pencereyi açtırırız: “Can you open the window, please?”
d|:eraser|Silgiye ihtiyacın var. Arkadaşına ne dersin?|Can you give me an eraser, please?|Can you give me a ruler, please?|Can you give me a book, please?|“Eraser” silgi demektir.
d|💡~ışık|Sınıf karanlık. Arkadaşından ne istersin?|Can you turn on the lights, please?|Can you turn off the lights, please?|Can you close the door, please?|“Turn on” açmak, “turn off” kapatmak demektir.
d|📢~gürültü|Arkadaşların çok gürültü yapıyor. Onlardan ne istersin?|Can you be quiet, please?|Can you run, please?|Can you sing, please?|“Can you be quiet, please?” “Sessiz olur musunuz, lütfen?” demektir.
k||Can you help me, please?//----|Of course.|I’m from Türkiye.|It’s Monday.|Yardım isteyen birine “Of course.” (Tabii ki.) deriz.
#S3
d|:blackboard|Arkadaşına tahtayı silmesini söylüyorsun. Ne dersin?|Clean the board.|Open the book.|Close the window.|“Clean the board.” “Tahtayı sil.” demektir.
d|:book|Arkadaşına kitabını açmasını söylüyorsun. Ne dersin?|Open your book.|Close your book.|Close your bag.|“Open your book.” “Kitabını aç.” demektir.
d|:run|Arkadaşın sınıfta koşuyor. Ona ne dersin?|Don’t run, please.|Don’t write, please.|Don’t sit, please.|“Don’t run, please.” “Koşma, lütfen.” demektir.
d|:chair|Arkadaşına oturmasını söylüyorsun. Ne dersin?|Sit down, please.|Stand up, please.|Come in, please.|“Sit down, please.” “Otur, lütfen.” demektir.
f|Hangisi iyi bir sınıf kuralıdır?|Be quiet in class.|Eat in class.|Run in class.|“Be quiet in class.” “Sınıfta sessiz ol.” demektir.
#S4
d||Sayalım: ten, eleven, twelve, ---- Sırada hangisi var?|thirteen|thirty|fourteen|On, on bir, on iki, on üç. On üç “thirteen” demektir.
d||Onar onar sayalım: ten, twenty, thirty, ---- Sırada hangisi var?|forty|fourteen|fifty|On, yirmi, otuz, kırk. Kırk “forty” demektir.
d||Sayalım: twenty-eight, twenty-nine, ---- Sırada hangisi var?|thirty|thirteen|forty|Yirmi sekiz, yirmi dokuz, otuz. Otuz “thirty” demektir.
d|🖍️~boya kalemi=24 tane|Kutuda 24 boya kalemi var. Bu sayıyı nasıl söylersin?|twenty-four|forty-two|fourteen|24 “twenty-four” diye okunur: önce yirmi, sonra dört.
d|📖~kitap=36. sayfa|Kitabının 36. sayfasını açacaksın. Bu sayıyı nasıl söylersin?|thirty-six|sixty-three|thirteen|36 “thirty-six” diye okunur: önce otuz, sonra altı.`,

  2: `
#L1
p|:Japan|My name is Yuki. I am ten. I am from Japan.|Yuki nereli?|Japonya|Almanya|Rusya|“I am from Japan.” “Japonya’danım.” demektir.
p|:Germany|This is Max. He is from Germany. He is nine.|Max kaç yaşında?|9|10|8|“He is nine.” “O dokuz yaşında.” demektir.
p|:Britain|This is Emma. She is from Britain. She can speak English.|Emma hangi dili konuşuyor?|İngilizce|Japonca|Rusça|“She can speak English.” “O İngilizce konuşabilir.” demektir.
p|:Türkiye|Hello! I’m Elif. I’m from Türkiye. I live in İzmir.|Elif hangi şehirde yaşıyor?|İzmir|Ankara|Van|“I live in İzmir.” “İzmir’de yaşıyorum.” demektir.
p||Ivan is from Russia. His friend Ali is from Iran.|Ali nereli?|İran|Rusya|Irak|“Ali is from Iran.” “Ali İran’dan.” demektir. Rusya’dan olan Ivan.
k|:Germany|Where is she from?//----|She is from Germany.|She is from Japan.|She is from Russia.|Resimde Almanya’nın bayrağı var. Almanya “Germany” demektir.
k|:America|Where is he from?//----|He is from America.|He is from Britain.|He is from Türkiye.|Resimde Amerika’nın bayrağı var.
k|:Japan|Is she from Japan?//----|Yes, she is.|No, she isn’t.|She is nine.|Resimde Japonya’nın bayrağı var. Cevap olumlu: “Yes, she is.”
k|:Russia|Is he from Germany?//----|No, he isn’t.|Yes, he is.|He is ten.|Resimde Almanya’nın değil, Rusya’nın bayrağı var. Cevap olumsuz.
g|:Türkiye=Can + :Britain=Kate + :Japan=Ken|**She is from Britain.** Bu cümle kimi anlatır?|Kate|Can|Ken|“Britain” Britanya demektir. Britanya bayrağının altında Kate yazıyor.
#L2
r|Turkish|German|British
r|Japanese|Russian|American
r|German|British|Turkish
r|British|Japanese|German
r|American|Turkish|Russian
r|Russian|German|Japanese
a|Iranian|Iraqi|Pakistani
g|:Türkiye=Can + :Britain=Kate + :Japan=Ken|**He is Turkish.** Bu cümle kimi anlatır?|Can|Kate|Ken|“Turkish” Türk demektir. Türk bayrağının altında Can yazıyor.
g|:Germany=Max + :Russia=Olga + :America=Tom|**She is Russian.** Bu cümle kimi anlatır?|Olga|Max|Tom|“Russian” Rus demektir. Rusya bayrağının altında Olga yazıyor.
g|:Germany=Max + :Russia=Olga + :America=Tom|**He is American.** Bu cümle kimi anlatır?|Tom|Olga|Max|“American” Amerikalı demektir. Amerika bayrağının altında Tom yazıyor.
#S1
b|Germany|Japan|Russia
b|Britain|America|Türkiye
b|America|Germany|Japan
d|:Türkiye|Türkiye’densin. Kendini nasıl tanıtırsın?|I’m Turkish.|I’m German.|I’m Japanese.|“I’m Turkish.” “Ben Türk’üm.” demektir.
c|:Japan|She is Japanese.|She is British.|She is American.|Resimde Japonya’nın bayrağı var. Japon “Japanese” demektir.
k|:Germany|Are you German?//----|Yes, I’m German.|No, I’m Russian.|I’m nine years old.|Resimde Almanya’nın bayrağı var. Alman “German” demektir.
d||Hassan is from Iraq. He is ----. Boşluğa hangisi gelir?|Iraqi|Iranian|Russian|Irak’tan olan kişiye “Iraqi” denir.
d||Ayesha is from Pakistan. She is ----. Boşluğa hangisi gelir?|Pakistani|British|American|Pakistan’dan olan kişiye “Pakistani” denir.
f|Hangisi bir ülke adıdır?|Japan|Japanese|Turkish|“Japan” Japonya demektir. “Japanese” Japon, “Turkish” Türk demektir.
f|Hangisi bir kişinin milliyetini söyler?|Russian|Russia|Germany|“Russian” Rus demektir. “Russia” ve “Germany” ülke adıdır.
#S2
r|north|south|east
r|south|west|north
r|east|west|south
r|west|north|east
b|east|north|west
d||Sinop, Karadeniz kıyısındadır. Sinop is in the ---- of Türkiye.|north|south|east|Karadeniz ülkemizin kuzeyindedir. Kuzey “north” demektir.
d||Antalya, Akdeniz kıyısındadır. Antalya is in the ---- of Türkiye.|south|north|east|Akdeniz ülkemizin güneyindedir. Güney “south” demektir.
d||Van, ülkemizin doğusundadır. Van is in the ---- of Türkiye.|east|west|north|Doğu “east” demektir.
d||İzmir, Ege kıyısındadır. İzmir is in the ---- of Türkiye.|west|east|north|Ege Denizi ülkemizin batısındadır. Batı “west” demektir.
k||Where is Ankara?//----|It’s in the middle of Türkiye.|It’s in the east of Japan.|It’s nine o’clock.|Ankara ülkemizin ortasındadır. “In the middle of” “ortasında” demektir.`,

  3: `
#L1
p|:robot|Bobo is a robot. He can jump, but he can’t swim.|Bobo neyi yapamaz?|Yüzemez.|Zıplayamaz.|Konuşamaz.|“He can’t swim.” “O yüzemez.” demektir.
p|:robot|Bobo is very strong. He can carry big boxes.|Bobo ne yapabilir?|Büyük kutuları taşır.|Ağaca tırmanır.|Fotoğraf çeker.|“He can carry big boxes.” “Büyük kutuları taşıyabilir.” demektir.
p|🦅~kartal|Kiki is a big bird. She can fly, but she can’t drive a car.|Kiki ne yapabilir?|Uçabilir.|Araba sürebilir.|Kutu taşıyabilir.|“She can fly.” “O uçabilir.” demektir.
p|🐒~maymun|Momo is a little monkey. She can climb a tree.|Momo’nun yapabildiği iş hangisi?|:climb a tree|:swim|:drive|“Climb a tree” ağaca tırmanmak demektir.
p|🐟~balık|Fifi is a little fish. She can swim and dive.|Fifi’nin yapabildiği iş hangisi?|:dive|:fly|:ride a horse|“Dive” dalmak demektir.
r|climb a tree|do puzzles|drive
r|ride a horse|jump|dive
r|take pictures|fly|carry
b|do puzzles|catch|drive
b|catch|take pictures|fly
#L2
p|:crown|Princess Ada has got a crown and a white horse.|Ada’nın nesi var?|Tacı ve atı|Tacı ve kedisi|Şapkası ve atı|“Crown” taç, “horse” at demektir.
p|:robot|Bobo has got a red car. He hasn’t got a bike.|Bobo’nun nesi var?|:car|:bike|:horse|“He has got a red car.” “Onun kırmızı bir arabası var.” demektir.
p|🧙~büyücü|The wizard has got a big hat. He has got a black cat, too.|Büyücünün kedisi ne renk?|:black|:white|:brown|“A black cat” “siyah bir kedi” demektir.
p|:boy|This is Tom. He has got two balls and one kite.|Tom’un kaç topu var?|2|1|3|“Two balls” “iki top” demektir.
g|:crown=Ada + :bike=Bora + :balloon=Cem|**He has got a bike.** Bu cümle kimi anlatır?|Bora|Ada|Cem|“Bike” bisiklet demektir. Bisiklet Bora’nın.
g|:crown=Ada + :bike=Bora + :balloon=Cem|**She has got a crown.** Bu cümle kimi anlatır?|Ada|Bora|Cem|“Crown” taç demektir. Taç Ada’nın.
c|:umbrella|She has got an umbrella.|She has got a hat.|She has got a bag.|“She has got an umbrella.” “Onun bir şemsiyesi var.” demektir.
c|:cat + :dog|He has got a cat and a dog.|He has got a cat and a bird.|He has got a dog and a horse.|Resimde kedi (cat) ve köpek (dog) var.
b|crown|hat|umbrella
r|robot|crown|car
#S1
k|:bike|Have you got a bike?//----|Yes, I have.|No, I haven’t.|Yes, I can.|Resimde bisiklet var. “Have you got…?” sorusuna “Yes, I have.” diye cevap veririz.
k|:bag|----//Yes, I have. It’s brown.|Have you got a bag?|Can you swim?|Where are you from?|Cevap “Yes, I have.” Soru da “Have you got…?” ile başlamalı.
d|:dog|Bir köpeğin var. Bunu nasıl söylersin?|I have got a dog.|I haven’t got a dog.|I have got a cat.|“I have got a dog.” “Benim bir köpeğim var.” demektir.
d|:robot|Erkek kardeşinin bir robotu var. Bunu nasıl söylersin?|He has got a robot.|He hasn’t got a robot.|I have got a robot.|“He has got a robot.” “Onun bir robotu var.” demektir.
d|:bike|Bisikletin yok. Bunu nasıl söylersin?|I haven’t got a bike.|I have got a bike.|He has got a bike.|“I haven’t got a bike.” “Benim bisikletim yok.” demektir.
k|:crown|What has the queen got?//----|She has got a crown.|She can swim.|She is from Japan.|Kraliçenin neyi olduğu soruluyor. Resimde taç (crown) var.
k|:ball|Has he got a ball?//----|Yes, he has.|No, he hasn’t.|Yes, he is.|Resimde top var. “Has he got…?” sorusuna “Yes, he has.” deriz.
b|kite|balloon|ball
r|ball|balloon|kite
c|:ball + :ball + :ball|I have got three balls.|I have got two balls.|I have got four balls.|“Three” üç demektir. Resimde üç top var.
#S2
k|:swim|Can you swim?//----|Yes, I can.|Yes, I have.|Yes, I am.|“Can you…?” sorusuna “Yes, I can.” diye cevap veririz.
k|:cat|Can a cat fly?//----|No, it can’t.|Yes, it can.|No, it isn’t.|Kediler uçamaz. “Can…?” sorusuna “No, it can’t.” deriz.
c|:jump|It can jump.|It can fly.|It can drive.|“It can jump.” “O zıplayabilir.” demektir.
c|:sing|I can sing.|I can dive.|I can drive.|“I can sing.” “Şarkı söyleyebilirim.” demektir.
c|:take pictures|I can take pictures.|I can climb a tree.|I can ride a horse.|“I can take pictures.” “Fotoğraf çekebilirim.” demektir.
d|:run|Hızlı koşabiliyorsun. Bunu nasıl söylersin?|I can run fast.|I can’t run fast.|I can jump high.|“I can run fast.” “Hızlı koşabilirim.” demektir.
d|:drive|Araba süremiyorsun. Bunu nasıl söylersin?|I can’t drive a car.|I can drive a car.|I have got a car.|“I can’t drive a car.” “Araba süremem.” demektir.
d|:fly|Çizgi film kahramanın uçabiliyor ama yüzemiyor. Onu nasıl anlatırsın?|He can fly, but he can’t swim.|He can swim, but he can’t fly.|He can fly and swim.|“Can” yapabilmeyi, “can’t” yapamamayı anlatır.
a|carry|catch|jump
e|speak|sing|dive`,

  4: `
#L1
p|:swimming|Hi! I’m Deniz. I like swimming, but I don’t like drawing.|Deniz neyi sevmiyor?|Resim çizmeyi|Yüzmeyi|Satranç oynamayı|“I don’t like drawing.” “Resim çizmeyi sevmem.” demektir.
p|:girl|I’m Ece. I like reading comics and riding a bike.|Ece’nin sevdiği etkinlik hangisi?|:reading comics|:playing chess|:swimming|“Reading comics” çizgi roman okumak demektir.
p|:boy|Kerem likes flying a kite. He doesn’t like watching cartoons.|Kerem ne yapmayı seviyor?|:flying a kite|:watching cartoons|:drawing|“Flying a kite” uçurtma uçurmak demektir.
g|:swimming=Ali + :drawing=Su + :playing chess=Mert|**I like playing chess.** Bunu kim söyler?|Mert|Ali|Su|“Playing chess” satranç oynamak demektir. Satranç Mert’in resminde.
g|:swimming=Ali + :drawing=Su + :playing chess=Mert|**I like drawing.** Bunu kim söyler?|Su|Ali|Mert|“Drawing” resim çizmek demektir. Kalem ve resim Su’nun.
r|playing table tennis|swimming|reading comics
r|flying a kite|riding a bike|colouring
r|playing marbles|playing chess|drawing
b|riding a bike|watching cartoons|swimming
b|watching cartoons|colouring|flying a kite
#S1
d|:swimming + 😀~mutlu yüz|Yüzmeyi seviyorsun. Bunu nasıl söylersin?|I like swimming.|I don’t like swimming.|I can’t swim.|“I like swimming.” “Yüzmeyi severim.” demektir.
d|:playing marbles + 😖~mutsuz yüz|Misket oynamayı sevmiyorsun. Bunu nasıl söylersin?|I don’t like playing marbles.|I like playing marbles.|I like drawing.|“I don’t like playing marbles.” “Misket oynamayı sevmem.” demektir.
d|:reading comics + 😍~bayılan yüz|Çizgi roman okumaya bayılıyorsun. Bunu nasıl söylersin?|I love reading comics.|I don’t like reading comics.|I can’t read comics.|“Love” çok sevmek, bayılmak demektir.
c|:riding a bike|I like riding a bike.|I like flying a kite.|I like watching cartoons.|“I like riding a bike.” “Bisiklete binmeyi severim.” demektir.
c|:playing table tennis|He likes playing table tennis.|He likes playing chess.|He likes swimming.|“He likes playing table tennis.” “O masa tenisi oynamayı sever.” demektir.
c|:colouring|She likes colouring.|She likes swimming.|She likes playing marbles.|“She likes colouring.” “O boyama yapmayı sever.” demektir.
b|playing chess|playing marbles|drawing
a|free time|hobby|homework
a|dislike|like|love
e|colouring|drawing|swimming
#S2
k|:swimming + 😀~mutlu yüz|Do you like swimming?//----|Yes, I do.|No, I don’t.|Yes, I am.|“Do you like…?” sorusuna “Yes, I do.” diye cevap veririz.
k|:drawing + 😖~mutsuz yüz|Do you like drawing?//----|No, I don’t.|Yes, I do.|No, I’m not.|Resimdeki yüz mutsuz. “Do you like…?” sorusuna “No, I don’t.” deriz.
k|:playing chess|----//I like playing chess.|What do you like doing?|Where are you from?|What time is it?|Cevapta sevilen etkinlik var. Soru “Ne yapmayı seversin?” olmalı.
k|:riding a bike + 😀~mutlu yüz|Does Ela like riding a bike?//----|Yes, she does.|No, she doesn’t.|Yes, she is.|“Does she like…?” sorusuna “Yes, she does.” diye cevap veririz.
k||Does he like watching cartoons?//---- He likes reading books.|No, he doesn’t.|Yes, he does.|Yes, he is.|Çizgi film yerine kitap okumayı seviyor. Cevap olumsuz.
k|:flying a kite|I like flying a kite. And you?//----|I like it, too.|I’m nine.|It’s Monday.|“And you?” “Ya sen?” demektir. “I like it, too.” “Ben de severim.” demektir.
k|:reading comics|What’s your hobby?//----|Reading comics.|In the classroom.|At nine o’clock.|“Hobby” hobi demektir. Şıklarda etkinlik olan tek cevap “Reading comics.”
d|:swimming|Arkadaşının yüzmeyi sevip sevmediğini merak ediyorsun. Ne sorarsın?|Do you like swimming?|Do you like drawing?|Where are you from?|“Do you like swimming?” “Yüzmeyi sever misin?” demektir.
d|:playing chess|Ela’nın satranç oynamayı sevip sevmediğini merak ediyorsun. Ne sorarsın?|Does Ela like playing chess?|Is Ela nine?|Where is Ela?|“Does Ela like playing chess?” “Ela satranç oynamayı sever mi?” demektir.
d||Hava rüzgârlı, dışarıdasın. Hangisini yaparsın?|:flying a kite|:playing chess|:watching cartoons|Uçurtma rüzgârda uçar. Uçurtma uçurmak “flying a kite” demektir.
#S3
d|:teacher|Öğretmeninin söylediğini duymadın. Ona ne dersin?|Can you repeat that, please?|Thank you!|Goodbye!|“Can you repeat that, please?” “Tekrar eder misiniz, lütfen?” demektir.
d|🤔~düşünen yüz|Bir kelimenin anlamını bilmiyorsun. Ne sorarsın?|What does it mean?|How old are you?|What’s your name?|“What does it mean?” “Ne demek?” demektir.
d|🤔~düşünen yüz|Arkadaşın “Sorry, I don’t understand.” dedi. Ne demek istiyor?|Anlamadığını|Geç kaldığını|Acıktığını|“I don’t understand.” “Anlamıyorum.” demektir.
d||İngilizce konuşan biri çok hızlı konuşuyor. Ona ne dersin?|Can you speak slowly, please?|Can you run fast, please?|Can you sit down, please?|“Slowly” yavaşça demektir.
d|👂~kulak|Arkadaşın sana “Pardon?” dedi. Senden ne istiyor?|Söylediğini tekrar etmeni|Eve gitmeni|Şarkı söylemeni|Bir şeyi duymayınca “Pardon?” (Efendim?) deriz.
d|:kite|“Uçurtma”nın İngilizcesini öğrenmek istiyorsun. Ne sorarsın?|How do you say “uçurtma” in English?|Do you like “uçurtma”?|Where is “uçurtma”?|“How do you say … in English?” “… İngilizcede nasıl söylenir?” demektir.
d|:pencil|Arkadaşın “How do you spell it?” dedi. Neyi öğrenmek istiyor?|Nasıl yazıldığını|Ne renk olduğunu|Kaç tane olduğunu|“Spell” harf harf söylemek demektir.
k||I like origami.//----//It’s paper folding.|What is origami?|Where is origami?|Who is origami?|Cevapta origaminin ne olduğu anlatılıyor. Soru “Origami nedir?” olmalı.
k|:playing marbles|I like playing marbles.//Sorry? ----//I like playing marbles.|Can you say that again, please?|Can you swim?|Are you nine?|Cümle bir daha söyleniyor. Demek ki tekrar etmesi istendi.
k|:kite|What does “kite” mean?//----|It means “uçurtma”.|It’s nine o’clock.|Yes, I do.|“What does … mean?” “… ne demek?” demektir.`,

  5: `
#L1
p|:have breakfast|My name is Ege. I wake up at seven o’clock. I have breakfast at eight o’clock.|Ege saat sekizde ne yapıyor?|Kahvaltı yapıyor.|Uyanıyor.|Okula gidiyor.|“I have breakfast at eight o’clock.” “Saat sekizde kahvaltı yaparım.” demektir.
p|:girl|Sude goes to school in the morning. She does her homework in the evening.|Sude ödevini ne zaman yapıyor?|Akşam|Sabah|Öğleden sonra|“In the evening” akşamleyin demektir.
p||First, I wake up. Then, I wash my face. Then, I have breakfast.|İlk önce ne yapıyor?|:wake up|:wash my face|:have breakfast|“First” ilk önce demektir. “Wake up” uyanmak demektir.
p|:boy|Can goes swimming on Saturday. He meets his friends on Sunday.|Can hangi gün yüzmeye gidiyor?|Cumartesi|Pazar|Cuma|“On Saturday” cumartesi günü demektir.
p|:girl|Ada watches TV at eight o’clock. She goes to bed at nine o’clock.|Ada saat dokuzda ne yapıyor?|:go to bed|:watch TV|:do homework|“She goes to bed at nine o’clock.” “Saat dokuzda yatar.” demektir.
r|get dressed|wake up|go to school
r|wash my face|watch TV|get dressed
r|meet friends|go to bed|have lunch
b|do homework|watch TV|wake up
b|have lunch|get dressed|go to bed
#L2
s|7|0|Saat kaç?|It’s seven o’clock.|It’s eight o’clock.|It’s twelve o’clock.|Kısa kol yedide, uzun kol on ikide. Saat yedi: “seven o’clock”.
s|3|0|Saat kaç?|It’s three o’clock.|It’s twelve o’clock.|It’s four o’clock.|Kısa kol üçte, uzun kol on ikide. Saat üç: “three o’clock”.
s|10|0|Saat kaç?|It’s ten o’clock.|It’s two o’clock.|It’s eleven o’clock.|Kısa kol onda, uzun kol on ikide. Saat on: “ten o’clock”.
s|5|0|Saat kaç?|It’s five o’clock.|It’s seven o’clock.|It’s twelve o’clock.|Kısa kol beşte, uzun kol on ikide. Saat beş: “five o’clock”.
s|12|0|Saat kaç?|It’s twelve o’clock.|It’s eleven o’clock.|It’s one o’clock.|İki kol da on ikide. Saat on iki: “twelve o’clock”.
b|six o’clock|nine o’clock|three o’clock
b|eleven o’clock|one o’clock|eight o’clock
b|nine o’clock|six o’clock|three o’clock
p|:school|School starts at nine o’clock. We have lunch at twelve o’clock.|Okul saat kaçta başlıyor?|9.00|12.00|10.00|“School starts at nine o’clock.” “Okul saat dokuzda başlar.” demektir.
p|:mother|It’s four o’clock, Ela. Let’s go home!|Saat kaç?|4.00|5.00|2.00|“It’s four o’clock.” “Saat dört.” demektir.
#S1
d|:wake up=7.00|Sabah yedide uyanıyorsun. Bunu nasıl söylersin?|I wake up at seven o’clock.|I go to bed at seven o’clock.|I wake up at nine o’clock.|“Wake up” uyanmak, “seven” yedi demektir.
k|:have breakfast|What do you do in the morning?//----|I have breakfast.|I go to bed.|I’m from Türkiye.|“In the morning” sabahleyin demektir. Sabah kahvaltı yaparız.
k|:do homework|What do you do in the evening?//----|I do my homework.|I’m ten.|It’s Monday.|“In the evening” akşamleyin demektir. Resimde ödev var.
c|:go to school|He goes to school.|He goes to bed.|He watches TV.|“He goes to school.” “O okula gider.” demektir.
c|:get dressed|I get dressed.|I have lunch.|I go to bed.|“I get dressed.” “Giyinirim.” demektir.
c|:meet friends|I meet my friends.|I do my homework.|I wash my face.|“I meet my friends.” “Arkadaşlarımla buluşurum.” demektir.
d||Sabah ilk önce hangisini yaparsın?|:wake up|:go to school|:have breakfast|Önce uyanırız. Uyanmak “wake up” demektir.
r|morning|night|afternoon
r|night|morning|afternoon
a|evening|morning|afternoon
#S2
s|8|0|Arkadaşın “What time is it?” dedi. Ona ne dersin?|It’s eight o’clock.|It’s nine o’clock.|It’s Friday.|“What time is it?” “Saat kaç?” demektir. Saat sekizi gösteriyor.
s|1|0|Arkadaşın “What time is it?” dedi. Ona ne dersin?|It’s one o’clock.|It’s twelve o’clock.|It’s Sunday.|“What time is it?” “Saat kaç?” demektir. Saat biri gösteriyor.
k|:six o’clock|----//It’s six o’clock.|What time is it?|What day is it?|How old are you?|Cevapta saat var. Saati “What time is it?” ile sorarız.
k|@calendar~takvim=Cuma|What day is it today?//----|It’s Friday.|It’s Monday.|It’s five o’clock.|“What day is it today?” “Bugün günlerden ne?” demektir. Cuma “Friday” demektir.
k|:go to bed|What time do you go to bed?//----|At nine o’clock.|On Monday.|In the kitchen.|“What time” saati sorar. Saat söyleyen tek cevap “At nine o’clock.”
d|@calendar~takvim=Salı|Bugün salı. “What day is it today?” sorusuna ne dersin?|It’s Tuesday.|It’s Thursday.|It’s Sunday.|Salı “Tuesday” demektir.
d||Günleri sayalım: Monday, Tuesday, ---- Sırada hangisi var?|Wednesday|Friday|Sunday|Pazartesi, salı, çarşamba. Çarşamba “Wednesday” demektir.
d|@calendar~takvim|Hangi gün hafta sonudur?|Sunday|Monday|Thursday|Hafta sonu cumartesi ve pazardır. Pazar “Sunday” demektir.
g|:go to school=8.00 + :have lunch=12.00 + :go to bed=21.00|**It’s eight o’clock.** Şimdi ne zamanı?|Okula gitme|Öğle yemeği|Uyku|“Eight o’clock” saat sekiz demektir. Resimde 8.00’de okula gidiliyor.
g|:go to school=8.00 + :have lunch=12.00 + :go to bed=21.00|**It’s twelve o’clock.** Şimdi ne zamanı?|Öğle yemeği|Okula gitme|Uyku|“Twelve o’clock” saat on iki demektir. Resimde 12.00’de öğle yemeği var.`,

  6: `
#L1
d|:scientist|Öğretmenin “Cut the paper, please.” dedi. Ne yaparsın?|Kâğıdı keserim.|Kâğıdı katlarım.|Kâğıdı boyarım.|“Cut” kesmek demektir.
d|:lab|Öğretmenin “Mix the water and the sugar.” dedi. Ne yaparsın?|Suyla şekeri karıştırırım.|Suyu dondururum.|Şekeri yerim.|“Mix” karıştırmak demektir.
d|:coffee|Öğretmenin “Don’t touch the cup!” dedi. Ne yaparsın?|Fincana dokunmam.|Fincana dokunurum.|Fincanı yıkarım.|“Don’t touch!” “Dokunma!” demektir.
d|:scissors|Öğretmenin “Don’t cut it now!” dedi. Ne yaparsın?|Beklerim, kesmem.|Hemen keserim.|Makası yıkarım.|“Don’t cut it now!” “Şimdi kesme!” demektir.
r|cut|fold|mix
r|mix|melt|cut
b|fold|shake|cut
b|freeze|plant|mix
#L2
r|in the box|behind the box|in front of the box
r|under the table|on the table|next to the table
r|in front of the box|in the box|behind the box
b|on the table|under the table|next to the table
b|behind the box|in the box|in front of the box
b|next to the table|on the table|under the table
p||The plant is on the table. The cup is under the table.|Fincan nerede?|Masanın altında|Masanın üstünde|Masanın yanında|“The cup is under the table.” “Fincan masanın altında.” demektir.
p||The cat is in the box. The ball is next to the box.|Kutunun içinde ne var?|:cat|:ball|:dog|“The cat is in the box.” “Kedi kutunun içinde.” demektir.
#S1
d|:fold|Arkadaşına kâğıdı katlamasını söylüyorsun. Ne dersin?|Fold the paper.|Cut the paper.|Take the paper.|“Fold” katlamak demektir.
d|:shake|Arkadaşına şişeyi çalkalamasını söylüyorsun. Ne dersin?|Shake the bottle.|Open the bottle.|Wash the bottle.|“Shake” çalkalamak, sallamak demektir.
d|:plant|Arkadaşına tohumu ekmesini söylüyorsun. Ne dersin?|Plant the seed.|Eat the seed.|Cut the seed.|“Plant” ekmek, “seed” tohum demektir.
d|:freeze|Arkadaşına suyu dondurmasını söylüyorsun. Ne dersin?|Freeze the water.|Drink the water.|Mix the water.|“Freeze” dondurmak demektir.
d|⚠️~uyarı|Bardak çok sıcak. Arkadaşını nasıl uyarırsın?|Don’t touch it!|Touch it!|Drink it!|“Don’t touch it!” “Ona dokunma!” demektir.
c|:melt|The ice melts.|The ice dances.|The ice sings.|“Melt” erimek demektir. Buz güneşte erir.
c|💦🌱~sulanan fide|Water the plant.|Cut the plant.|Fold the paper.|“Water the plant.” “Bitkiyi sula.” demektir.
e|shake|cut|plant
#S2
k|:under the table|Where is the ball?//----|It’s under the table.|It’s on the table.|It’s next to the table.|“Under” altında demektir. Top masanın altında.
k|:in the box|Where is the ball?//----|It’s in the box.|It’s behind the box.|It’s in front of the box.|“In” içinde demektir. Top kutunun içinde.
c|:on the table|The ball is on the table.|The ball is under the table.|The ball is next to the table.|“On” üstünde demektir. Top masanın üstünde.
c|:behind the box|The ball is behind the box.|The ball is in the box.|The ball is in front of the box.|“Behind” arkasında demektir. Top kutunun arkasında.
c|:next to the table|The ball is next to the table.|The ball is on the table.|The ball is under the table.|“Next to” yanında demektir. Top masanın yanında.
k|:pencil|----//It’s on the desk.|Where is my pencil?|What colour is it?|Who is she?|Cevapta yer var. Yeri “Where” ile sorarız.
a|behind|under|next to
e|in front of|behind|under
#S3
k|🧲~mıknatıs|What is this?//----|It’s a magnet.|It’s Monday.|I’m fine.|“What is this?” “Bu nedir?” demektir. Mıknatıs “magnet” demektir.
k|:scissors|Do we cut the paper now?//---- First, fold it.|No, we don’t.|Yes, we do.|Yes, we are.|“First, fold it.” “Önce katla.” demektir. Demek ki şimdi kesmiyoruz.
k|:scientist|Is she a scientist?//----|Yes, she is.|No, she isn’t.|Yes, she can.|“Scientist” bilim insanı demektir. Resimde bir bilim insanı var.
k|:lab|Where do scientists work?//----|In a lab.|In a barn.|In a kitchen.|Bilim insanları laboratuvarda çalışır. Laboratuvar “lab” demektir.
k||Is the ball in the box?//---- It’s on the table.|No, it isn’t.|Yes, it is.|No, I’m not.|Top masanın üstünde. Kutunun içinde olmadığı için “No, it isn’t.” deriz.
d|🤔~düşünen yüz|Deneyde sırada ne olduğunu bilmiyorsun. Ne sorarsın?|What do we do now?|How are you?|What’s your name?|“What do we do now?” “Şimdi ne yapıyoruz?” demektir.
r|scientist|farmer|waiter
b|lab|barn|kitchen`,

  7: `
#L1
r|doctor|pilot|farmer
r|fireman|policeman|chef
r|policeman|fireman|singer
r|pilot|chef|vet
r|chef|waiter|doctor
r|vet|farmer|teacher
r|singer|actor|pilot
b|farmer|fireman|doctor
b|dentist|pilot|chef
b|taxi driver|policeman|singer
b|hospital|school|farmhouse
b|actor|farmer|doctor
p|:vet|My mum is a vet. She likes animals.|Annesi neyi seviyor?|Hayvanları|Arabaları|Çiçekleri|“She likes animals.” “O hayvanları sever.” demektir.
p|:pilot|Mr Kaya is a pilot. He flies a plane. He likes reading books.|Bay Kaya ne yapmayı seviyor?|Kitap okumayı|Yüzmeyi|Resim çizmeyi|“He likes reading books.” “O kitap okumayı sever.” demektir.
p||My uncle works in a restaurant. He cooks food.|Amcasının işi ne?|:chef|:farmer|:pilot|Restoranda yemek pişiren kişi aşçıdır. Aşçı “chef” demektir.
p||I work in a school. I teach children.|Bu kişinin işi ne?|:teacher|:fireman|:vet|Okulda çocuklara ders anlatan kişi öğretmendir.
p||My dad works on a farm. He has got ten cows.|Babasının işi ne?|:farmer|:doctor|:policeman|Çiftlikte (farm) çalışan kişi çiftçidir. Çiftçi “farmer” demektir.
g|:doctor=Ali + :singer=Ayla + :fireman=Murat|**She is a singer.** Bu cümle kimi anlatır?|Ayla|Ali|Murat|“Singer” şarkıcı demektir. Şarkıcı Ayla.
g|:doctor=Ali + :singer=Ayla + :fireman=Murat|**He works in a hospital.** Bu cümle kimi anlatır?|Ali|Murat|Ayla|“Hospital” hastane demektir. Hastanede çalışan doktor Ali.
g|:doctor=Ali + :singer=Ayla + :fireman=Murat|**He drives a fire engine.** Bu cümle kimi anlatır?|Murat|Ali|Ayla|“Fire engine” itfaiye aracı demektir. İtfaiyeci Murat.
#S1
k|:doctor|What does he do?//----|He is a doctor.|He is a pilot.|He is ten.|“What does he do?” “O ne iş yapar?” demektir.
k|:teacher|What’s her job?//----|She is a teacher.|She is a farmer.|She is from Britain.|“Job” iş, meslek demektir. Resimde bir öğretmen var.
k|:vet|Where does a vet work?//----|At a clinic.|On a plane.|At a restaurant.|Veteriner klinikte çalışır. Klinik “clinic” demektir.
k|:fireman|Is he a fireman?//----|Yes, he is.|No, he isn’t.|Yes, he can.|“Fireman” itfaiyeci demektir. Resimde bir itfaiyeci var.
k|:singer|Does she like singing?//----|Yes, she does.|Yes, she is.|Yes, she has.|“Does she like…?” sorusuna “Yes, she does.” diye cevap veririz.
k||----//I’m a nurse.|What do you do?|Where are you?|How old are you?|Cevapta meslek var. Mesleği “What do you do?” ile sorarız.
d||A ---- helps ill people. Boşluğa hangisi gelir?|+doctor|+pilot|+farmer|Doktor hasta insanlara yardım eder.
d||A ---- flies a plane. Boşluğa hangisi gelir?|+pilot|+chef|+waiter|Uçağı pilot uçurur. “Plane” uçak demektir.
d||A ---- grows vegetables. Boşluğa hangisi gelir?|+farmer|+actor|+policeman|Sebzeyi çiftçi yetiştirir. “Vegetables” sebzeler demektir.
d||A ---- cooks food. Boşluğa hangisi gelir?|+chef|+vet|+singer|Yemeği aşçı pişirir. “Cook” yemek pişirmek demektir.
c|:policeman|He is a policeman.|He is a singer.|He is a farmer.|“He is a policeman.” “O bir polis.” demektir.
c|:farmer|He works on a farm.|He works in a hospital.|He works on a plane.|Çiftçi çiftlikte çalışır. Çiftlik “farm” demektir.
c|:chef|He works in a kitchen.|He works in a school.|He works on a farm.|Aşçı mutfakta çalışır. Mutfak “kitchen” demektir.
d|:pilot|Büyüyünce pilot olmak istiyorsun. Bunu nasıl söylersin?|I want to be a pilot.|I want to be a chef.|I want to be a vet.|“I want to be a pilot.” “Pilot olmak istiyorum.” demektir.
d|🔥~ateş|Yangın çıktı. Kim yardıma gelir?|+fireman|+singer|+waiter|Yangını itfaiyeci söndürür. İtfaiyeci “fireman” demektir.
d|:dog|Köpeğin hasta. Onu kime götürürsün?|+vet|+pilot|+chef|Hayvanları veteriner iyileştirir. Veteriner “vet” demektir.
d|:tooth|Dişin ağrıyor. Kime gidersin?|+dentist|+farmer|+pilot|Dişlere diş hekimi bakar. Diş hekimi “dentist” demektir.
f|Hangisi bir meslek değildir?|+hospital|+pilot|+farmer|“Hospital” hastane demektir. Hastane bir yerdir.
f|Hangisi havada çalışır?|+pilot|+taxi driver|+chef|Pilot uçakla havada çalışır.
a|nurse|fireman|policeman`,

  8: `
#L1
p|:rainy|It is rainy today. Take your umbrella with you.|Yanına ne almalısın?|:umbrella|:sunglasses|:ball|“Take your umbrella.” “Şemsiyeni al.” demektir.
p||It’s sunny and hot today. I wear a T-shirt and sunglasses.|Hava nasıl?|Güneşli ve sıcak|Yağmurlu ve soğuk|Karlı ve soğuk|“Sunny” güneşli, “hot” sıcak demektir.
p|:snowy|It’s very cold. Put on your coat.|Ne giymelisin?|:coat|:t-shirt|:swimsuit|“Put on your coat.” “Kabanını giy.” demektir.
p||It is snowy in Erzurum. It is sunny in Antalya.|Antalya’da hava nasıl?|:sunny|:snowy|:rainy|“It is sunny in Antalya.” “Antalya’da hava güneşli.” demektir.
g|:sunny=İzmir + :rainy=Rize + :snowy=Kars|**It’s snowy.** Bu cümle hangi şehri anlatır?|Kars|İzmir|Rize|“Snowy” karlı demektir. Kar Kars’ta.
g|:sunny=İzmir + :rainy=Rize + :snowy=Kars|**It’s rainy.** Bu cümle hangi şehri anlatır?|Rize|Kars|İzmir|“Rainy” yağmurlu demektir. Yağmur Rize’de.
d|:windy|Annen “It’s windy. Put on your jacket.” dedi. Ne yaparsın?|Ceketimi giyerim.|Ceketimi çıkarırım.|Ceketimi yıkarım.|“Put on your jacket.” “Ceketini giy.” demektir.
#L2
r|trousers|t-shirt|socks
r|sunglasses|scarf|gloves
r|spring|winter|autumn
b|jeans|skirt|shoes
b|coat|dress|boots
b|winter|summer|autumn
b|scarf|gloves|hat
#S1
c|:sunny|It is sunny.|It is rainy.|It is snowy.|“It is sunny.” “Hava güneşli.” demektir.
c|:windy|It is windy.|It is sunny.|It is rainy.|“It is windy.” “Hava rüzgârlı.” demektir.
c|:cloudy|It is cloudy.|It is sunny.|It is snowy.|“It is cloudy.” “Hava bulutlu.” demektir.
k|:rainy|What’s the weather like?//----|It’s rainy.|It’s sunny.|It’s Monday.|“What’s the weather like?” “Hava nasıl?” demektir. Resimde yağmur var.
k|:cold|Is it hot today?//----|No, it’s cold.|Yes, it’s hot.|It’s Friday.|Resimdeki yüz üşüyor. Soğuk “cold” demektir.
d|:hot|Hava çok sıcak. Bunu nasıl söylersin?|It’s very hot.|It’s very cold.|It’s snowy.|“Hot” sıcak demektir.
r|cloudy|sunny|windy
#S2
r|autumn|spring|summer
r|summer|winter|autumn
d||Mevsimleri sayalım: spring, summer, autumn, ---- Sırada hangisi var?|winter|Friday|morning|İlkbahar, yaz, sonbahar, kış. Kış “winter” demektir.
d|🌸~çiçek|Ağaçlar çiçek açıyor. Hangi mevsimdeyiz?|spring|winter|autumn|Ağaçlar ilkbaharda çiçek açar. İlkbahar “spring” demektir.
d|:school|Yaz tatili bitti, okullar açıldı. Hangi mevsimdeyiz?|autumn|summer|winter|Okullar eylülde, sonbaharda açılır. Sonbahar “autumn” demektir.
k|⛄~kardan adam|What season is it?//----|It’s winter.|It’s summer.|It’s nine o’clock.|“Season” mevsim demektir. Kardan adam kışın yapılır.
#S3
k|:winter|What do you wear in winter?//----|I wear a coat.|I wear a swimsuit.|I like Maths.|Kışın kaban giyeriz. Kaban “coat” demektir.
k|:summer|What do you wear in summer?//----|I wear a T-shirt.|I wear gloves.|I wear a scarf.|Yazın tişört giyeriz.
k|:rainy|What do you need today?//----|I need an umbrella.|I need sunglasses.|I need a swimsuit.|Yağmurda şemsiye gerekir. Şemsiye “umbrella” demektir.
k|:snowy|----//It’s cold and snowy.|What’s the weather like?|What’s your name?|Where is my coat?|Cevapta hava durumu var. Havayı “What’s the weather like?” ile sorarız.
k|:sunny|Is it sunny?//----|Yes, it is.|No, it isn’t.|Yes, I do.|Resimde güneş var. “Is it…?” sorusuna “Yes, it is.” deriz.
d|:cold|Ellerin üşüyor. Neye ihtiyacın var?|+gloves|+sunglasses|+dress|Üşüyen ellere eldiven takarız. Eldiven “gloves” demektir.
f|Hangisini yazın takmayız?|+scarf|+sunglasses|+hat|“Scarf” atkı demektir. Atkıyı kışın takarız.
#S4
k|:umbrella|Can I borrow your umbrella?//----|Yes, here you are.|It’s rainy.|I’m fine.|Ödünç isteyen birine “Yes, here you are.” (Evet, buyur.) deriz.
k|:gloves|It’s cold. ----//Of course. Here you are.|Can I borrow your gloves?|Can you swim?|How old are you?|Arkadaşı bir şey veriyor. Demek ki ödünç istedi.
d|:scarf|Arkadaşının atkısını ödünç almak istiyorsun. Ne dersin?|Can I borrow your scarf, please?|Can you wash your scarf, please?|I have got a scarf.|“Borrow” ödünç almak demektir.
d|:coat|Arkadaşın “Can I borrow your coat?” dedi. Ne istiyor?|Kabanını ödünç almak|Sana kaban vermek|Kaban satın almak|“Can I borrow your coat?” “Kabanını ödünç alabilir miyim?” demektir.
d|:hat|Arkadaşın şapkanı ödünç istedi ama şapka sana da lazım. Ne dersin?|Sorry, I need it.|Yes, here you are.|Thank you!|“Sorry, I need it.” “Üzgünüm, bana lazım.” demektir.
a|borrow|wear|wash`,

  9: `
#L1
p|:beard|My uncle is tall. He has got a beard.|Dayısında ne var?|Sakal|Bıyık|Gözlük|“Beard” sakal demektir.
p|:girl|My friend Ela is short. She has got long hair.|Ela’nın saçı nasıl?|Uzun|Kısa|Kıvırcık|“Long hair” uzun saç demektir. Kısa olan boyu.
p|:grandfather|Look at Mr Demir. He is old. He has got glasses and a moustache.|Bay Demir’de hangisi yok?|Sakal|Gözlük|Bıyık|Gözlük (glasses) ve bıyık (moustache) var; sakal yazmıyor.
g|:bald=Cem + :beard=Okan + :moustache=Tarık|**He is bald.** Bu cümle kimi anlatır?|Cem|Okan|Tarık|“Bald” kel demektir.
g|:bald=Cem + :beard=Okan + :moustache=Tarık|**He has got a moustache.** Bu cümle kimi anlatır?|Tarık|Okan|Cem|“Moustache” bıyık demektir. Okan’da sakal da var; yalnız bıyığı olan Tarık.
g|:straight=Sena + :curly=Ece + :headscarf=Nur|**She has got curly hair.** Bu cümle kimi anlatır?|Ece|Sena|Nur|“Curly hair” kıvırcık saç demektir.
g|:straight=Sena + :curly=Ece + :headscarf=Nur|**She has got a headscarf.** Bu cümle kimi anlatır?|Nur|Ece|Sena|“Headscarf” başörtüsü demektir.
r|headscarf|crown|beard
#L2
p|:boy|My friend Mete has got a blue bike. He has got a red ball, too.|Mete’nin bisikleti ne renk?|:blue|:red|:green|“A blue bike” “mavi bir bisiklet” demektir. Kırmızı olan top.
p|:girl|Selin has got two rabbits. She hasn’t got a cat.|Selin’in kaç tavşanı var?|2|1|3|“Two rabbits” “iki tavşan” demektir.
p|:bag|The red bag is Ece’s. The blue bag is Can’s.|Mavi çanta kimin?|Can’ın|Ece’nin|Öğretmenin|“The blue bag is Can’s.” “Mavi çanta Can’ın.” demektir.
p||My sister has got a teddy bear. She hasn’t got a robot.|Kız kardeşinin nesi var?|:teddy bear|:robot|:kite|“Teddy bear” oyuncak ayı demektir.
g|:kite=Ali + :robot=Su + :ball=Efe|**She has got a robot.** Bu cümle kimi anlatır?|Su|Ali|Efe|“Robot” Su’nun resminde.
c|:glasses|He has got glasses.|He has got a hat.|He has got a scarf.|“He has got glasses.” “Onun gözlüğü var.” demektir.
c|:bag|It is her bag.|It is her ball.|It is her hat.|“It is her bag.” “O, onun çantası.” demektir.
a|my|your|his
#S1
c|:beard|He has got a beard.|He has got long hair.|He is bald.|“He has got a beard.” “Onun sakalı var.” demektir.
c|:bald|He is bald.|He has got long hair.|He has got a headscarf.|“He is bald.” “O kel.” demektir.
c|:headscarf|She has got a headscarf.|She has got glasses.|She is bald.|“She has got a headscarf.” “Onun başörtüsü var.” demektir.
c|:curly|She has got curly hair.|She has got straight hair.|She has got a hat.|“Curly hair” kıvırcık saç demektir.
c|:tall|He is tall.|He is short.|He is a baby.|Ok uzun boylu kişiyi gösteriyor. Uzun boylu “tall” demektir.
d|👩~kadın|Ablan çok güzel. Onu nasıl anlatırsın?|She is beautiful.|She is short.|He is handsome.|“Beautiful” güzel demektir. Kızlar için “she” deriz.
a|handsome|bald|short
a|slim|tall|old
#S2
k|:tall|Is he tall?//----|Yes, he is.|No, he isn’t.|Yes, he has.|Ok uzun boylu kişiyi gösteriyor. “Is he…?” sorusuna “Yes, he is.” deriz.
k|:short|Is he tall?//----|No, he is short.|Yes, he is tall.|No, he can’t.|Ok kısa boylu kişiyi gösteriyor. Kısa boylu “short” demektir.
k|:blond|What colour is her hair?//----|It’s blonde.|It’s black.|It’s Monday.|Resimdeki kızın saçı sarı. Sarı saç “blonde hair” demektir.
k|:moustache|Has he got a beard?//----|No, he hasn’t.|Yes, he has.|Yes, he is.|Resimdeki kişinin bıyığı var, sakalı yok.
k||----//She is tall and slim.|What does she look like?|Where is she?|How old is she?|Cevapta dış görünüş var. “What does she look like?” “Neye benziyor?” demektir.
k|:straight|Has she got long hair?//----|Yes, she has.|No, she hasn’t.|Yes, she can.|Resimdeki kızın saçı uzun. “Has she got…?” sorusuna “Yes, she has.” deriz.
d|:curly|Arkadaşının saç rengini merak ediyorsun. Ne sorarsın?|What colour is your hair?|How old are you?|What time is it?|“What colour is your hair?” “Saçın ne renk?” demektir.
b|moustache|bald|headscarf
#S3
k|:kite|Whose kite is this?//----|It’s my kite.|It’s windy.|I’m nine.|“Whose” “kimin” demektir. “It’s my kite.” “O benim uçurtmam.” demektir.
k|:dog|Have you got a pet?//----|Yes, I have got a dog.|Yes, I have got a bird.|Yes, I can.|“Pet” evcil hayvan demektir. Resimde köpek var.
k|:umbrella|Is this your umbrella?//----|Yes, it is.|Yes, I am.|Yes, I can.|“Is this…?” sorusuna “Yes, it is.” diye cevap veririz.
d|:teddy bear|Oyuncak ayı senin. Bunu nasıl söylersin?|This is my teddy bear.|This is your teddy bear.|This is his teddy bear.|“My” benim demektir.
d|:bag|Çanta Ela’nın. Ela bir kız. Bunu nasıl söylersin?|This is her bag.|This is his bag.|This is my bag.|Kızlar için “onun” derken “her” kullanırız.
d|:bike|Bisiklet Can’ın. Can bir erkek. Bunu nasıl söylersin?|This is his bike.|This is her bike.|This is my bike.|Erkekler için “onun” derken “his” kullanırız.
c|:cat + :cat|I have got two cats.|I have got one cat.|I have got three cats.|“Two” iki demektir. Resimde iki kedi var.
b|teddy bear|robot|ball`,

  10: `
#L1
r|honey|butter|milk
r|lemonade|coffee|soup
r|fish and chips|salad|pasta
b|bread|cheese|honey
b|butter|egg|salad
b|coffee|lemonade|milk
a|yoghurt|honey|butter
a|marmalade|lemonade|cheese
#L2
d|:lemonade|Arkadaşın “Do you want some lemonade?” dedi. Ne yapıyor?|Limonata ikram ediyor.|Limonata istiyor.|Limonatayı beğenmiyor.|“Do you want some lemonade?” “Biraz limonata ister misin?” demektir.
d|:salad|Can’a salata verdin. Can “No, thank you.” dedi. Can ne diyor?|İstemediğini|Çok istediğini|Çok sevdiğini|“No, thank you.” “Hayır, teşekkür ederim.” demektir.
k|:tea|Would you like some tea?//----|Yes, please.|Yes, I can.|Good night!|Bir ikramı kabul ederken “Yes, please.” deriz.
k|:honey|Do you want some honey?//---- I don’t like honey.|No, thanks.|Yes, please.|Yes, I am.|Balı sevmiyor. İstemeyince “No, thanks.” deriz.
k|:milk|Do you want some milk?//----|Yes, please.|It’s Monday.|I’m from Iran.|Bir ikramı kabul ederken “Yes, please.” deriz.
p||Are you hungry? Have some soup.|Sana ne ikram ediliyor?|:soup|:milk|:cake|“Have some soup.” “Biraz çorba al.” demektir.
p||It’s very hot today. Let’s drink some lemonade.|Ne içecekler?|:lemonade|:tea|:coffee|“Let’s drink some lemonade.” “Hadi limonata içelim.” demektir.
p||Do you want some bread and cheese, Ada?|Ada’ya ne ikram ediliyor?|Ekmek ve peynir|Ekmek ve bal|Süt ve peynir|“Bread” ekmek, “cheese” peynir demektir.
#L3
p|:boy|Ali is hungry. He wants a sandwich.|Ali nasıl?|Aç|Susamış|Uykulu|“Hungry” aç demektir.
p|:girl|Ece is thirsty. She needs some water.|Ece’nin neye ihtiyacı var?|:water|:bread|:honey|“She needs some water.” “Onun suya ihtiyacı var.” demektir.
p|:girl|It’s ten o’clock. Ada is sleepy. She goes to bed.|Ada nasıl?|Uykulu|Kızgın|Aç|“Sleepy” uykulu demektir.
g|:happy=Efe + :sad=Can + :angry=Mert|**He is sad.** Bu cümle kimi anlatır?|Can|Efe|Mert|“Sad” üzgün demektir.
g|:happy=Efe + :sad=Can + :angry=Mert|**He is angry.** Bu cümle kimi anlatır?|Mert|Efe|Can|“Angry” kızgın demektir.
r|angry|happy|sleepy
r|sleepy|hungry|angry
b|happy|sad|angry
#S1
d|:hungry|Karnın aç. Bunu nasıl söylersin?|I’m hungry.|I’m thirsty.|I’m sleepy.|“I’m hungry.” “Karnım aç.” demektir.
d|:water|Çok susadın. Bunu nasıl söylersin?|I’m thirsty.|I’m hungry.|I’m happy.|“I’m thirsty.” “Susadım.” demektir.
d|:cold|Üşüyorsun. Bunu nasıl söylersin?|I’m cold.|I’m hot.|I’m happy.|“I’m cold.” “Üşüyorum.” demektir.
k|:pasta|Are you hungry?//---- I want some pasta.|Yes, I am.|No, I’m not.|Yes, I can.|Makarna istiyor. Demek ki aç: “Yes, I am.”
k|:sandwich|What do you want?//----|I want a sandwich.|I want some milk.|I’m ten.|“What do you want?” “Ne istersin?” demektir. Resimde sandviç var.
c|:milk + :honey|I want some milk and honey.|I want some milk and bread.|I want some tea and honey.|Resimde süt (milk) ve bal (honey) var.
c|:coffee + :cake|I want coffee and cake.|I want coffee and bread.|I want milk and cake.|Resimde kahve (coffee) ve pasta (cake) var.
b|fish and chips|honey|soup
#S2
c|:angry|He is angry.|He is happy.|He is sleepy.|“He is angry.” “O kızgın.” demektir.
c|:sleepy|She is sleepy.|She is hungry.|She is angry.|“She is sleepy.” “Onun uykusu var.” demektir.
d|:baby|Bebek ağlıyor, süt istiyor. Onu nasıl anlatırsın?|The baby is hungry.|The baby is happy.|The baby is tall.|“Hungry” aç demektir.
d|:run|Ela çok koştu, su istiyor. Onu nasıl anlatırsın?|She is thirsty.|She is cold.|She is sad.|“Thirsty” susamış demektir.
d|:gift|Can hediye aldı, gülüyor. Onu nasıl anlatırsın?|He is happy.|He is sad.|He is angry.|“Happy” mutlu demektir.
k|:sad|How does he feel?//----|He is sad.|He is happy.|He is a doctor.|“How does he feel?” “Nasıl hissediyor?” demektir. Resimdeki yüz üzgün.
k|:cold|Is she cold?//---- She needs a coat.|Yes, she is.|No, she isn’t.|Yes, she can.|Kabana ihtiyacı var. Demek ki üşüyor.
k|:hungry|Is he hungry?//---- He needs some food.|Yes, he is.|No, he isn’t.|Yes, he can.|“He needs some food.” “Yiyeceğe ihtiyacı var.” demektir. Demek ki aç.`
};

const buildGrade4 = () => buildBank({ grade: 4, lexicons: [BASE2, BASE3, LEX], themes: THEMES, outcomePrefix: 'E4' });
module.exports = { buildGrade4 };
