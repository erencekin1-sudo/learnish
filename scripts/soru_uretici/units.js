/* Ünite soruları ve temalara ek sorular: cümlelerin tamamı bu proje için yazıldı. build.js çağırır.
 * Satır biçimi (alanlar | ile, konuşma/satır/hücre dizileri // ve ; ile ayrılır):
 *   w|cümle|doğru|yanlış|yanlış|yanlış|açıklama          boşluk doldurma
 *   d|A der//B der|doğru|...                              diyalog tamamlama
 *   p|başlık|metin   t|başlık|sütunlar|satırlar   n|satırlar   c|saat|dakika|alt yazı   görsel
 *   q|soru|doğru|...                                      bir üstteki görselin sorusu
 * Bağlam tek doğru şık bırakmalıdır; soru eklerken bunu koru. */
'use strict';
const G = require('./js/generator-engine.js');

const UNITS = {
  'Hello!': `
w|Kenji is from Tokyo. He is ----.|Japanese|Japan|Italian|Spanish|Tokyo Japonya’dadır. Kişinin milliyeti “Japanese” olur; “Japan” ülkenin adıdır.
w|Chiara lives in Rome. Her country is ----.|Italy|Italian|France|Greece|Roma İtalya’dadır. Ülkenin adı “Italy”; “Italian” milliyet ya da dildir.
w|People in Brazil speak Portuguese, but people in Mexico speak ----.|Spanish|Spain|Mexico|Russian|Meksika’da İspanyolca konuşulur. Dilin adı “Spanish”; “Spain” ise ülkedir.
w|We learn about rivers, mountains and maps in our ---- class.|geography|music|PE|maths|Nehirler, dağlar ve haritalar coğrafya (geography) dersinin konusudur.
w|Mr Demir shows us how to add and divide numbers. He is our ---- teacher.|maths|art|English|music|Sayıları toplamak ve bölmek matematik (maths) dersinde öğretilir.
w|We wear trainers and run in the gym. It is time for ----.|PE|science|history|art|Spor ayakkabısı giyip koşulan ders beden eğitimidir (PE).
w|Derya paints flowers and trees very well. Her best class is ----.|art|PE|maths|music|Resim yapmak görsel sanatlar (art) dersiyle ilgilidir.
w|In ---- class, we learn about old kings and old wars.|history|science|PE|maths|Eski krallar ve savaşlar tarih (history) dersinde anlatılır.
w|Omar can ---- three languages: Arabic, French and English.|speak|do|play|draw|Dil konuşmak “speak a language” diye söylenir.
w|My ---- class starts at 10:00. We look at plants under a microscope.|science|music|Turkish|history|Bitkileri mikroskopla incelemek fen bilimleri (science) dersinde yapılır.
w|Lena is German. She ---- from Berlin.|is|are|am|do|“She” ile “is” kullanılır: She is from Berlin.
w|My brother likes music, but he ---- like history.|doesn’t|don’t|isn’t|aren’t|“He” ile olumsuz cümlede “doesn’t like” deriz.
w|We sing songs and play the flute in our ---- lesson.|music|maths|geography|science|Şarkı söyleyip flüt çaldığımız ders müziktir (music).
w|I ---- maths! The problems are fun, and I solve them all day.|love|hate|don’t like|dislike|Soruları eğlenceli buluyor ve bütün gün çözüyor. Demek ki matematiği çok seviyor (love).
d|Hello! What’s your name?//----|My name’s Duru.|I’m from Bursa.|I’m ten years old.|I’m fine, thanks.|“What’s your name?” adını sorar.
d|----//I’m from Egypt.|Where are you from?|How are you?|How old are you?|What’s your name?|Cevapta ülke var. Nereli olduğunu “Where are you from?” ile sorarız.
d|How many languages can you speak?//----|Two. Turkish and English.|Yes, I can.|I like languages.|My language teacher is kind.|“How many” sayı sorar; cevap “Two” ile başlar.
d|----//She is eleven years old.|How old is your sister?|How is your sister?|Who is your sister?|Where is your sister?|Cevapta yaş var. Yaşı “How old” ile sorarız.
d|Do you like science?//----. The experiments are great.|Yes, I do|No, I don’t|Yes, I am|No, I’m not|“Do you…?” sorusuna olumlu kısa cevap “Yes, I do” olur. Deneyleri de beğeniyor.
d|What’s your favourite class?//----|It’s social studies.|It’s nine o’clock.|It’s in Room 5.|It’s my classmate.|En sevdiği ders soruluyor. Şıklarda ders adı yalnızca “social studies”.
d|Good morning! How are you today?//----|I’m great, thank you.|I’m twelve.|I’m Canadian.|I’m in class 5-B.|“How are you?” nasıl olduğunu sorar.
d|This is my friend Marta.//----|Nice to meet you, Marta.|See you tomorrow, Marta.|You’re welcome, Marta.|Good night, Marta.|Biriyle yeni tanışınca “Nice to meet you” deriz.
p|ME AND MY SCHOOL|Hi! I am Aslan. I am eleven years old and I am from Kazakhstan. I live in Ankara now. I can speak Kazakh, Turkish and a little English. I have six lessons a day. I really like science and PE, but I don’t like art because I can’t draw well.
q|Where does Aslan live now?|In Ankara|In Kazakhstan|In England|In a village|Metinde “I live in Ankara now” diyor. Kazakistan geldiği ülkedir.
q|Why doesn’t Aslan like art?|He isn’t good at drawing.|He doesn’t like his teacher.|The lesson is very long.|He has art every day.|“because I can’t draw well” diyor; yani iyi çizemiyor.
q|Which question does NOT have an answer in the text?|What is the name of Aslan’s teacher?|How old is Aslan?|How many lessons does Aslan have a day?|Which classes does Aslan like?|Metinde yaşı, ders sayısı ve sevdiği dersler var; öğretmeninin adı yok.
t|WHO LIKES WHICH CLASS?|Student;Maths;Music;Science;PE|Ece;✔;✘;✔;✘//Bora;✘;✔;✔;✔//Nil;✔;✔;✘;✘//Can;✘;✘;✘;✔
q|Who likes only one class?|Can|Ece|Bora|Nil|Can’ın satırında tek ✔ var: PE.
q|Which sentence is NOT correct?|Nil likes science.|Ece likes maths.|Bora doesn’t like maths.|Can doesn’t like music.|Nil’in satırında “Science” sütunu ✘. Yani Nil feni sevmiyor.
q|Which two students like music?|Bora and Nil|Ece and Can|Ece and Nil|Bora and Can|“Music” sütununda ✔ olanlar Bora ve Nil.
t|NEW STUDENTS|Student;Country;Age|Mateo;Argentina;11//Yuki;Japan;10//Hans;Germany;12//Amira;Iraq;11
q|Which sentence is correct?|Hans is German. He is twelve.|Yuki is Chinese. She is ten.|Mateo is Spanish. He is eleven.|Amira is Iraqi. She is ten.|Hans Almanya’dan (Germany), yani German; yaşı da 12.
q|Which two students are the same age?|Mateo and Amira|Yuki and Hans|Hans and Mateo|Yuki and Amira|Mateo da Amira da 11 yaşında.`,

  'My Town': `
w|You can buy bread, cakes and cookies at the ----.|bakery|pharmacy|library|bank|Ekmek, pasta ve kurabiye fırında (bakery) satılır.
w|I need some medicine for my cough. I must go to the ----.|pharmacy|bookshop|butcher’s|toy shop|İlaç (medicine) eczaneden (pharmacy) alınır.
w|My mother puts her money in the ---- near our house.|bank|bakery|cinema|museum|Para bankaya (bank) yatırılır.
w|Defne borrows two story books every week. She goes to the ----.|library|post office|theatre|grocery|Kitap ödünç almak (borrow) için kütüphaneye (library) gidilir.
w|My dad buys meat from the ----.|butcher’s|barber’s|stationery shop|bakery|Et (meat) kasapta (butcher’s) satılır.
w|People watch films on a big screen at the ----.|cinema|hospital|bank|pharmacy|Film büyük ekranda sinemada (cinema) izlenir.
w|You can see things from ancient times at the ----.|museum|barber’s|bus stop|butcher’s|Çok eski zamanlardan kalan eşyalar müzede (museum) sergilenir.
w|My aunt is a nurse. She helps ill people at the ----.|hospital|cinema|toy shop|library|Hemşire hastanede (hospital) çalışır.
w|The school is on the left of the bank, and the park is on the right. The bank is ---- them.|between|under|behind|opposite|Banka ikisinin arasında: “between”.
w|You can’t see the car park from the street because it is ---- the hotel.|behind|in front of|on|between|Sokaktan görünmüyorsa otelin arkasındadır: “behind”.
w|The cinema is ---- the café. They face each other across the street.|opposite|next to|behind|under|Karşılıklı duran iki yer için “opposite” deriz.
w|---- are three parks in our town.|There|Where|It|This|Bir yerde bulunan çoğul şeyler için “There are” kullanılır.
w|Do not turn left or right. Just go ----.|straight ahead|back home|to the left|around the corner|Sağa sola dönmeden dümdüz gitmek “go straight ahead” demektir.
w|Walk to the traffic lights and ---- right.|turn|take|buy|open|Sağa dönmek “turn right” diye söylenir.
d|Excuse me, how can I get to the museum?//----|Go along this street and turn left.|It opens at nine o’clock.|The museum is very old.|Yes, I like museums.|“How can I get to…?” yol sorar; cevapta yol tarifi olmalı.
d|----//It’s on Lale Street, next to the bank.|Where is the post office?|What time is it?|How is the post office?|When do you go there?|Cevapta yer var. Yeri “Where” ile sorarız.
d|Is there a pharmacy near here?//----|Yes, there is one on the corner.|Yes, I can.|No, it isn’t open.|No, I don’t.|“Is there…?” sorusu “there is” ile cevaplanır.
d|Thank you for your help.//----|You’re welcome.|Excuse me.|I’m sorry.|Nice to meet you.|Teşekkür edene “You’re welcome” (Rica ederim) deriz.
d|Why are you at the stationery shop?//I need ----.|two notebooks|some milk|a haircut|some fish|Kırtasiyede (stationery shop) defter satılır.
d|Where is your mother?//She is at the greengrocer’s. She needs ----.|tomatoes and apples|a birthday card|a pair of shoes|two stamps|Manavda (greengrocer’s) sebze ve meyve satılır.
d|Is the train station far from here?//----. It’s only five minutes on foot.|No, it isn’t|Yes, it is|No, there isn’t|Yes, there is|Yürüyerek beş dakika, yani uzak değil. “Is it…?” sorusuna “No, it isn’t” deriz.
d|----, where is the bus stop?//It’s over there, in front of the library.|Excuse me|You’re welcome|Goodbye|Well done|Tanımadığımız birine soru sorarken “Excuse me” deriz.
p|OUR STREET|There are five buildings on Çınar Street. The bakery is the first building. The bank is next to the bakery. The cinema is between the bank and the toy shop. The pharmacy is the last building. There is a park behind the cinema.
q|Which building is in the middle of the street?|The cinema|The bank|The toy shop|The bakery|Sıra: bakery, bank, cinema, toy shop, pharmacy. Ortadaki sinema.
q|Where is the toy shop?|Between the cinema and the pharmacy|Between the bank and the bakery|Behind the park|Next to the bakery|Sıra: bakery, bank, cinema, toy shop, pharmacy. Oyuncakçı sinema ile eczanenin arasında.
q|Which sentence is NOT correct?|The pharmacy is next to the bank.|The park is behind the cinema.|The bakery is next to the bank.|The cinema is next to the toy shop.|Eczane en sonda, banka ikinci sırada; yan yana değiller.
p|A MESSAGE FROM EFE|Hi Mia! My house is easy to find. Get off the bus at the library. Walk past the supermarket. Then take the second right. My house is opposite a small park. It has a blue door. See you at four!
q|What does Mia do after the supermarket?|She takes the second right.|She gets on a bus.|She goes into the library.|She turns left.|Mesajda süpermarketten sonra “take the second right” diyor.
q|Which question does NOT have an answer in the message?|How many rooms does the house have?|What colour is the door?|Where does Mia get off the bus?|What is opposite the house?|Kapının rengi, inilecek yer ve evin karşısı yazıyor; oda sayısı yazmıyor.
t|SHOPPING LIST|Person;Needs|Tuna;a loaf of bread//Selin;two stamps//Arda;a dictionary//Lara;some pills
q|Who goes to the post office?|Selin|Tuna|Arda|Lara|Pul (stamp) postanede satılır; pul isteyen Selin.
q|Which matching is NOT correct?|Arda – bakery|Lara – pharmacy|Tuna – bakery|Selin – post office|Arda sözlük istiyor; sözlük fırında satılmaz.
n|Thanks a lot.//Go past the bank. It’s on your left.//Excuse me, where is the stadium?//Not at all. Have a nice day!
q|Which is the correct order of the dialogue?|III – II – I – IV|I – II – III – IV|III – I – II – IV|II – III – IV – I|Önce soru, sonra yol tarifi, sonra teşekkür, en son “Not at all” gelir.`,

  'Games and Hobbies': `
w|Two players move kings and queens on a board. They are playing ----.|chess|hopscotch|tag|dodgeball|Şah ve vezirle tahta üzerinde oynanan oyun satrançtır (chess).
w|Nehir draws squares on the ground and jumps on them. Her favourite game is ----.|hopscotch|chess|hangman|checkers|Yere çizilen karelerde zıplanan oyun sek sektir (hopscotch).
w|In ----, you close your eyes and count, and your friends hide.|hide and seek|table tennis|chess|origami|Gözünü kapatıp sayılan, arkadaşların saklandığı oyun saklambaçtır (hide and seek).
w|Kaan makes birds and boats from paper. His hobby is ----.|origami|fishing|cycling|camping|Kâğıttan şekil yapma sanatı “origami”dir.
w|My uncle sits by the lake with a rod for hours. He loves ----.|fishing|skating|sculpting|running|Göl kenarında oltayla (rod) balık tutulur: “fishing”.
w|We sleep in a tent and sing by the fire. We enjoy ----.|camping|swimming|drawing|skating|Çadırda (tent) uyumak kamp yapmaktır (camping).
w|I have an album with 200 stamps from many countries. I like ---- stamps.|collecting|playing|riding|reading|Pul biriktirmek “collecting stamps” diye söylenir.
w|You guess the word letter by letter before the drawing is complete. This game is ----.|hangman|tag|dodgeball|hopscotch|Harf harf kelime tahmin edilen oyun adam asmacadır (hangman).
w|In blind man’s buff, one player can’t ---- because there is a scarf over his eyes.|see|hear|speak|jump|Gözleri bağlı olan oyuncu göremez (can’t see).
w|My little sister is one year old. She ---- ride a bike.|can’t|can|isn’t|don’t|Bir yaşındaki çocuk bisiklete binemez: “can’t”.
w|Fish ---- swim, but they can’t walk.|can|can’t|are|is|“but” ile zıt bir durum veriliyor: yüzebilirler, yürüyemezler.
w|Mina can ---- the guitar very well.|play|plays|playing|to play|“can” sözcüğünden sonra fiil yalın gelir: “can play”.
w|My brother hates ---- volleyball, so he never comes to our matches.|playing|plays|play|played|“hate” sözcüğünden sonra fiile “-ing” gelir: “hates playing”.
w|Emir runs after his friends and touches one of them. They are playing ----.|tag|chess|checkers|hangman|Koşup birine dokunulan oyun ebelemecedir (tag).
d|Can you play the piano?//----. But I want to learn.|No, I can’t|Yes, I can|No, I don’t|Yes, I do|“But I want to learn” diyor; demek ki çalamıyor. “Can you…?” sorusuna “No, I can’t” deriz.
d|What do you do in your free time?//----|I take photos of birds.|I’m in the fifth grade.|It’s Sunday today.|I’m fine, thanks.|Boş zamanda ne yaptığı soruluyor; cevapta bir etkinlik olmalı.
d|----//I like playing checkers.|Which game do you like?|Where do you play?|Who is your friend?|How old are you?|Cevapta sevdiği oyun var. Soru “Which game…?” olmalı.
d|Do you enjoy skating?//----. I think it’s dangerous.|No, I don’t|Yes, I do|No, I’m not|Yes, I am|Tehlikeli buluyor, yani hoşlanmıyor. “Do you…?” sorusuna “No, I don’t” deriz.
d|Let’s play hide and seek!//----! You count first.|Great idea|No, thanks|I’m sorry|Goodbye|“You count first” (Önce sen say) diyor; demek ki öneriyi kabul ediyor.
d|Does your sister like drawing?//----. She draws every day.|Yes, she does|Yes, she is|No, she doesn’t|Yes, she can|Her gün çiziyor, yani seviyor. “Does she…?” sorusuna “Yes, she does” deriz.
d|How many people can play this game?//----|Four players.|On Saturdays.|In the garden.|It’s easy.|“How many people” kaç kişi olduğunu sorar.
d|Are you good at table tennis?//----. I win every match!|Yes, I am|No, I’m not|Yes, I do|No, I can’t|Her maçı kazanıyor. “Are you…?” sorusuna “Yes, I am” deriz.
p|THE GAME CLUB|Welcome to our school game club! We meet on Tuesdays and Fridays after school in Room 12. On Tuesdays, we play chess and checkers. On Fridays, we go to the garden and play dodgeball or tag. Wear your trainers on Fridays. Ten students are in the club now, and we want more friends!
q|What do the students play in the garden?|Dodgeball or tag|Chess or checkers|Hangman|Hide and seek|Metinde cuma günleri bahçede “dodgeball or tag” oynandığı yazıyor.
q|When do the students wear trainers?|On Fridays|On Tuesdays|Every day|At weekends|“Wear your trainers on Fridays” diyor.
q|Which question does NOT have an answer in the text?|Who is the club teacher?|Where does the club meet?|How many students are in the club?|Which days does the club meet?|Yer, öğrenci sayısı ve günler yazıyor; kulübün öğretmeni yazmıyor.
t|WHAT CAN THEY DO?|Name;ride a bike;swim;play chess;ski|Ali;✔;✔;✘;✘//Zoe;✔;✘;✔;✘//Umut;✘;✔;✔;✔//Eda;✔;✔;✔;✘
q|Which sentence is correct?|Umut can ski, but he can’t ride a bike.|Zoe can swim, but she can’t play chess.|Ali can swim and play chess.|Eda can’t ride a bike.|Umut’un satırında “ski” ✔, “ride a bike” ✘.
q|Who can do three activities, but can’t ski?|Eda|Umut|Ali|Zoe|Eda bisiklet, yüzme ve satrançta ✔ almış; “ski” sütunu ✘.
q|Which activity can only one student do?|Skiing|Swimming|Playing chess|Riding a bike|“ski” sütununda yalnızca Umut’ta ✔ var.
n|My hobby is taking photos.//I have a small camera.//My cousin’s birthday is in May.//I take pictures of flowers and animals.
q|Which sentence does NOT fit the text?|III|I|II|IV|Metin fotoğraf çekme hobisini anlatıyor. Kuzenin doğum günü bu konuyla ilgisiz.
p|MEET RÜZGAR|I like outdoor games because I love running. I don’t like board games, and I don’t like word games.
q|Which game is the best for Rüzgar?|Tag|Chess|Checkers|Hangman|Rüzgar açık havada koşmayı seviyor. Ebelemece (tag) koşarak oynanır.`,

  'My Daily Routine': `
w|I ---- my teeth after breakfast every morning.|brush|comb|read|wear|Diş fırçalamak “brush my teeth” diye söylenir.
w|Tolga ---- up at seven o’clock on weekdays.|gets|get|getting|to get|“Tolga” tekil (he) olduğu için fiil “-s” alır: “gets up”.
w|My parents ---- work at half past eight.|start|starts|starting|to start|“My parents” çoğul (they) olduğu için fiil yalın kalır: “start”.
w|The clock says 10:30. It is half past ----.|ten|eleven|thirty|nine|10.30 “half past ten” diye okunur.
w|My lesson starts at 09:15. It starts at ---- nine.|quarter past|quarter to|half past|half to|Dokuzu çeyrek geçe: “quarter past nine”.
w|The film finishes at 20:45. It finishes at quarter to ----.|nine|eight|ten|seven|20.45, dokuza çeyrek var demektir: “quarter to nine”.
w|After school, Irmak ---- her homework and then plays outside.|does|makes|do|plays|Ödev yapmak “do homework”tür; Irmak (she) ile “does” olur.
w|My hair is very untidy. I must ---- it.|comb|drink|eat|read|Dağınık saç taranır: “comb”.
w|My sister ---- drink milk in the evenings. She drinks tea.|doesn’t|don’t|isn’t|aren’t|“She” ile olumsuz geniş zamanda “doesn’t” kullanılır.
w|Forty-five plus ten is ----.|fifty-five|sixty-five|fifteen|thirty-five|45 + 10 = 55: “fifty-five”.
w|My grandmother is 78. She is ---- years old.|seventy-eight|eighty-seven|sixty-eight|eighteen|78 “seventy-eight” diye okunur.
w|We have lunch at the school ----.|canteen|gate|library|bus|Okulda yemek yenen yer kantindir (canteen).
w|I’m tired in the evenings, so I ---- to bed early.|go|have|take|do|Yatmaya gitmek “go to bed” diye söylenir.
w|First I take a shower. ---- I get dressed.|Then|Because|What|Where|İşlerin sırasını anlatırken “First…, Then…” kullanılır.
d|What time do you get up?//----|At quarter to seven.|In my bedroom.|On Mondays.|With my brother.|“What time” saati sorar.
d|----//I go to school on foot.|How do you go to school?|When do you go to school?|Where is your school?|Who is at school?|“on foot” (yürüyerek) nasıl gidildiğini söyler; soru “How” ile başlar.
d|What time is it?//It’s ----. My watch says 15:30.|half past three|half past four|three o’clock|quarter past three|15.30, üç buçuk demektir: “half past three”.
d|Does your father watch TV in the evenings?//----. He reads the newspaper.|No, he doesn’t|Yes, he does|No, he isn’t|No, I don’t|Televizyon yerine gazete okuyor. “Does he…?” sorusuna “No, he doesn’t” deriz.
d|What do you do after dinner?//----|I listen to music.|At seven o’clock.|In the kitchen.|It’s very delicious.|“What do you do” ne yaptığını sorar; cevapta bir etkinlik olmalı.
d|When do you visit your grandparents?//----|On Sundays.|By bus.|In their village.|They’re fine.|“When” zaman sorar.
d|Do you have breakfast at home?//----. I eat at school.|No, I don’t|Yes, I do|No, I’m not|Yes, I am|Okulda yiyor, yani evde değil. “Do you…?” sorusuna “No, I don’t” deriz.
d|----//He goes to bed at ten o’clock.|What time does Ozan go to bed?|Where does Ozan sleep?|What does Ozan have for dinner?|How old is Ozan?|Cevapta yatma saati var; soru “What time…?” olmalı.
p|LIYA’S SUNDAY|On Sundays, Liya gets up at nine o’clock. She has breakfast with her family at half past nine. After breakfast, she helps her mother in the garden. At two o’clock, she meets her friends at the park and they ride their bikes. She comes home at five. In the evening, she reads a book and goes to bed at ten.
q|What does Liya do at half past nine?|She has breakfast.|She gets up.|She works in the garden.|She meets her friends.|Metinde “She has breakfast… at half past nine” yazıyor.
q|Where does Liya go in the afternoon?|To the park|To school|To the cinema|To the library|Saat ikide arkadaşlarıyla parkta buluşuyor.
q|Which is the correct order of Liya’s day?|breakfast – garden – park – book|garden – breakfast – park – book|breakfast – park – garden – book|park – breakfast – book – garden|Önce kahvaltı, sonra bahçe, öğleden sonra park, akşam kitap.
q|Which question does NOT have an answer in the text?|What does Liya eat for breakfast?|What time does Liya get up?|Who does Liya meet at the park?|When does Liya go to bed?|Kalkma saati, buluştuğu kişiler ve yatma saati yazıyor; kahvaltıda ne yediği yazmıyor.
t|MERT’S AFTERNOONS|Day;16:00;18:00|Monday;guitar course;homework//Tuesday;football;dinner with Grandpa//Wednesday;homework;TV//Thursday;football;homework
q|What does Mert do at six o’clock on Wednesdays?|He watches TV.|He does his homework.|He plays football.|He goes to his guitar course.|Çarşamba satırında 18.00 sütununda “TV” yazıyor.
q|Which sentence is correct?|Mert plays football two days a week.|Mert has a guitar course on Thursdays.|Mert does his homework on Tuesdays.|Mert plays football at six o’clock.|Futbol salı ve perşembe günleri, yani haftada iki gün var.
c|4|45|The clock in the kitchen
q|Look at the clock. What time is it?|It’s quarter to five.|It’s quarter past five.|It’s quarter to four.|It’s half past four.|Uzun kol 9’da: çeyrek var. Kısa kol 5’e yaklaşmış: “quarter to five”.
c|7|30|The school bus comes at this time.
q|What time does the school bus come?|At half past seven|At half past six|At half past eight|At quarter past seven|Uzun kol 6’da: buçuk. Kısa kol 7 ile 8 arasında: “half past seven”.`,

  'Health': `
w|I can’t eat ice cream because my tooth hurts. I have a ----.|toothache|backache|cough|broken arm|Diş ağrısı “toothache” demektir.
w|My back hurts when I sit for a long time. I have a ----.|backache|headache|stomachache|sore throat|Sırt ağrısı “backache” demektir.
w|Pelin eats too many sweets, and now her tummy hurts. She has a ----.|stomachache|headache|sore throat|cough|Karın ağrısı “stomachache” demektir.
w|His temperature is 39 degrees. He has a ----.|fever|cut|broken leg|backache|Vücut sıcaklığı 39 derece; yani ateşi (fever) var.
w|You ---- drink cold water. You have a sore throat.|shouldn’t|should|can|must|Boğazı ağrıyan kişi soğuk su içmemeli: “shouldn’t”.
w|You look very tired. You ---- go to bed early.|should|shouldn’t|mustn’t|can’t|Yorgun birine öğüt veriyoruz: “should” (-meli).
w|Take one ---- after breakfast and one after dinner. The doctor says so.|pill|blanket|bed|fever|Doktorun söylediği, yemeklerden sonra alınan şey haptır (pill).
w|Barış has red spots all over his body. He has the ----.|measles|toothache|broken arm|cough|Vücuttaki kırmızı lekeler kızamığın (measles) belirtisidir.
w|I feel very cold. Give me a ----, please.|blanket|fizzy drink|pill|fever|Üşüyen kişi battaniye (blanket) ister.
w|There is a small cut on Oya’s finger. She needs a ----.|plaster|blanket|hot tea|toothbrush|Küçük bir kesiğe yara bandı (plaster) yapıştırılır.
w|My ear hurts. I have an ----.|earache|toothache|backache|headache|Kulak ağrısı “earache” demektir ve “an” ile kullanılır.
w|Do you have a cold? Drink some hot herbal ----.|tea|pizza|bread|soap|“herbal tea” bitki çayı demektir.
w|My tooth hurts a lot. I should see the ----.|dentist|teacher|vet|chef|Diş ağrısı için diş hekimine (dentist) gidilir.
w|Our hands are dirty. We should ---- them before lunch.|wash|comb|read|drink|Kirli eller yemekten önce yıkanır: “wash”.
d|What’s the matter?//----|I have a headache.|I’m eleven years old.|I’m from Van.|It’s Tuesday.|“What’s the matter?” (Neyin var?) sorusuna sağlık sorunu söylenir.
d|I have a bad cold.//----|Get well soon!|Congratulations!|Happy birthday!|Have fun!|Hasta birine “Get well soon!” (Geçmiş olsun) deriz.
d|I have a fever and I’m very tired.//----|You should stay in bed.|You should play football.|You should go swimming.|You should carry heavy bags.|Ateşi olan ve yorgun kişi yatakta dinlenmeli.
d|----//I feel much better, thank you.|How do you feel today?|What do you need?|Where is the doctor?|What’s your name?|Cevapta nasıl hissettiği var; soru “How do you feel?” olmalı.
d|I need some medicine.//Let’s go to the ----.|pharmacy|bakery|cinema|stadium|İlaç (medicine) eczaneden (pharmacy) alınır.
d|My leg is broken. Can I play basketball today?//----|No, you should rest.|Yes, you should run.|Yes, let’s play now.|No, you should jump.|Bacağı kırık olan kişi dinlenmeli: “should rest”.
d|I can’t stop sneezing.//----|You need some tissues.|You need a football.|You need a map.|You need a new bag.|Hapşıran (sneeze) kişinin mendile (tissues) ihtiyacı vardır.
d|Should I eat chips every day?//----. They aren’t healthy.|No, you shouldn’t|Yes, you should|No, you aren’t|Yes, you do|Sağlıklı değil. “Should I…?” sorusuna “No, you shouldn’t” deriz.
p|DOCTOR LEYLA’S ADVICE|Do you want to be healthy? Sleep for nine hours at night. Drink a lot of water, not fizzy drinks. Eat fruit and vegetables every day. Walk or ride a bike for an hour. Brush your teeth twice a day. Don’t sit in front of the computer for a long time!
q|Which child follows the doctor’s advice?|Su drinks water and eats carrots.|Kuzey sleeps for five hours.|Işıl brushes her teeth once a week.|Taha plays computer games all day.|Doktor su içmeyi ve sebze yemeyi öneriyor; Su bunları yapıyor.
q|Which one is NOT in Doctor Leyla’s advice?|Taking vitamins|Drinking water|Sleeping well|Walking|Metinde su, uyku ve yürüyüş var; vitamin almak yok.
q|How often should we brush our teeth?|Twice a day|Once a day|Every hour|Once a week|“Brush your teeth twice a day” günde iki kez demektir.
t|AT THE SCHOOL NURSE’S ROOM|Student;Problem;Need|Yağız;a sore throat;hot soup//Melis;a cut;a plaster//Alp;a fever;rest//Ceren;a toothache;a dentist
q|What is the matter with Alp?|He has a fever.|He has a sore throat.|He has a toothache.|He has a cut.|Alp’in satırında “a fever” (ateş) yazıyor.
q|Who needs something hot to eat?|Yağız|Melis|Alp|Ceren|Yağız’ın ihtiyacı “hot soup” (sıcak çorba).
q|Which sentence is NOT correct?|Melis should see a dentist.|Ceren’s tooth hurts.|Alp should rest.|Yağız should have some soup.|Melis’in kesiği var, ona yara bandı gerekli. Diş hekimine gitmesi gereken Ceren.
n|Your throat is red. Drink warm tea and rest.//Good morning. What’s the matter?//Thank you, doctor.//I can’t eat. My throat hurts.
q|Which is the correct order of the dialogue?|II – IV – I – III|IV – II – III – I|II – I – IV – III|III – IV – I – II|Doktor sorununu sorar, hasta anlatır, doktor öğüt verir, hasta teşekkür eder.
p|HELP A FRIEND|Your friend Aras has a broken arm. He can’t write in class. You want to help him.
q|What do you say to Aras?|“I can write your notes for you.”|“You should play volleyball.”|“You shouldn’t see a doctor.”|“Happy birthday, Aras!”|Aras yazamıyor; onun yerine not tutmayı teklif etmek yardımdır.`,

  'Movies': `
w|I laugh a lot when I watch ---- films.|comedy|horror|war|crime|Komedi (comedy) filmleri insanı güldürür.
w|This film is about a boy in a spaceship in the year 3000. It is a ---- film.|science fiction|western|war|romantic|Uzay gemisi ve gelecek zaman bilim kurgu (science fiction) filmlerinde olur.
w|The monster in this film is very ----. The children close their eyes.|frightening|boring|funny|friendly|Çocuklar gözlerini kapatıyor; demek ki canavar korkutucu (frightening).
w|The film is three hours long and nothing happens. It is really ----.|boring|exciting|funny|frightening|Hiçbir şey olmayan uzun film sıkıcıdır (boring).
w|My little cousin loves ----. All the characters are drawings.|cartoons|horror films|war films|westerns|Bütün karakterleri çizim olan filmler çizgi filmdir (cartoons).
w|The hero isn’t afraid of anything. He is very ----.|brave|evil|lazy|ugly|Hiçbir şeyden korkmayan kişi cesurdur (brave).
w|The witch is ----. She wants to hurt the princess.|evil|kind|helpful|friendly|Prensese zarar vermek isteyen cadı kötüdür (evil).
w|The film starts ---- half past six.|at|on|in|of|Saatlerden önce “at” kullanılır.
w|We go to the cinema ---- Saturdays.|on|at|in|of|Günlerden önce “on” kullanılır.
w|Can I have two ---- for the seven o’clock film, please?|tickets|screens|actors|doors|Sinemaya girmek için bilet (ticket) alınır.
w|---- do you think about this film? I think it is wonderful.|What|Who|When|Where|Birinin fikrini “What do you think about…?” ile sorarız.
w|What ---- of films do you like? I like action films.|kind|time|colour|name|Film türünü “What kind of films…?” ile sorarız.
w|A superhero can ---- people from danger.|save|eat|watch|draw|Süper kahraman insanları tehlikeden kurtarır: “save”.
w|I ---- this actor is great. I have all his films.|think|thinks|thinking|to think|Fikrimizi söylerken “I think…” deriz.
d|Let’s watch a horror film!//----. They scare me.|No, thanks|Great idea|Yes, please|Of course|Korku filmleri onu korkutuyor; öneriyi kibarca reddediyor.
d|----//It’s about a lost dog.|What’s the film about?|What time is the film?|Who is the actor?|Where is the cinema?|Cevap filmin konusunu söylüyor: “What’s the film about?”
d|What time is the film on?//----|At quarter past eight.|At the cinema.|It’s funny.|On the big screen.|“What time” saati sorar.
d|Who is your favourite character?//----. He is funny and clever.|The little robot|An action film|At the cinema|Half past two|En sevdiği karakter soruluyor; “He” ile anlatılan bir karakter olmalı.
d|What do you think about musicals?//----|I think they are fun.|They start at six.|I’m in the cinema.|Yes, I am.|Fikrini söylerken “I think…” ile başlarız.
d|Would you like to see the new cartoon?//----. What time is it on?|Sounds great|No, I can’t|I’m busy|I hate cartoons|Saatini soruyor; demek ki gitmeyi kabul ediyor.
d|What is the hero like?//----|He is strong and honest.|He likes popcorn.|He is at home.|He is watching TV.|“What is he like?” nasıl biri olduğunu sorar; cevapta özellikleri olmalı.
d|Do you like action films?//----. I think they are exciting.|Yes, I do|No, I don’t|Yes, I am|No, they aren’t|Heyecanlı buluyor, yani seviyor. “Do you…?” sorusuna “Yes, I do” deriz.
p|FILM CLUB|“The Blue Island” is our film this week. It is an adventure film about two sisters, Ada and Deniz. Ada is brave and strong. Deniz is shy, but she is very clever. They look for their father on an island. The film is ninety minutes long. You can watch it on Friday at four o’clock in the school hall.
q|What is Deniz like?|Shy but clever|Brave and strong|Evil and lazy|Funny but weak|Metinde Deniz için “shy, but… very clever” yazıyor. Cesur ve güçlü olan Ada.
q|What kind of film is it?|An adventure film|A horror film|A war film|A western|“It is an adventure film” yazıyor.
q|Which question does NOT have an answer in the text?|How much is the ticket?|Where can we watch the film?|How long is the film?|What is the film about?|Yer, süre ve konu yazıyor; bilet fiyatı yazmıyor.
t|STAR CINEMA: TODAY|Film;Kind;Time|Captain Cat;animation;14:15//The Old House;horror;21:30//Love in İzmir;romantic;19:00//Uncle Pickles;comedy;16:45
q|Which film starts at quarter to five?|Uncle Pickles|Captain Cat|The Old House|Love in İzmir|16.45, beşe çeyrek var demektir: “quarter to five”.
q|Defne is six years old and she loves cartoons. Which film is the best for her?|Captain Cat|The Old House|Love in İzmir|Uncle Pickles|“Captain Cat” bir animasyon; çizgi film seven çocuğa en uygunu.
q|Which sentence is NOT correct?|“Love in İzmir” starts at quarter past seven.|“The Old House” is a horror film.|“Captain Cat” starts at quarter past two.|“Uncle Pickles” is a comedy.|“Love in İzmir” 19.00’da, yani “seven o’clock”ta başlıyor.
n|My favourite film is a comedy.//I brush my teeth at night.//It is about a funny teacher.//I laugh every time I watch it.
q|Which sentence does NOT fit the text?|II|I|III|IV|Metin sevilen bir filmi anlatıyor. Diş fırçalamak bu konuyla ilgisiz.
n|OK! What about a comedy?//Let’s watch a film tonight.//Perfect. I love funny films.//Good idea, but I don’t like action films.
q|Which is the correct order of the dialogue?|II – IV – I – III|II – I – IV – III|I – II – III – IV|IV – II – I – III|Öneri, koşullu kabul, yeni öneri (komedi), en son onay gelir.`,

  'Party Time': `
w|We put eleven ---- on the cake because Nisan is eleven today.|candles|balloons|invitations|hats|Pastanın üstüne yaş sayısı kadar mum (candle) konur.
w|I write the date and the place of the party on the ---- cards.|invitation|credit|playing|memory|Partinin tarihi ve yeri davetiyeye (invitation card) yazılır.
w|Everybody wants a big slice of the birthday ----.|cake|balloon|present|candle|Dilim (slice) hâlinde yenen şey pastadır (cake).
w|You ---- tell Mina about the party. It’s a surprise!|mustn’t|must|can|should|Sürpriz olduğu için söylememelisin: “mustn’t” yasak bildirir.
w|The floor is dirty. We ---- clean it before the guests come.|must|mustn’t|can’t|shouldn’t|Misafir gelmeden temizlemek zorundayız: “must”.
w|My birthday is ---- 8 March.|on|in|at|of|Belirli bir tarihten önce “on” kullanılır.
w|Our school party is ---- June.|in|on|at|of|Aylardan önce “in” kullanılır.
w|December is the ---- month of the year.|twelfth|twelve|second|tenth|Aralık on ikinci aydır; sıra sayısı “twelfth” olur.
w|Today is Thursday. Tomorrow is ----.|Friday|Wednesday|Saturday|Monday|Perşembeden sonra cuma (Friday) gelir.
w|The month before August is ----.|July|June|September|April|Ağustostan önceki ay temmuzdur (July).
w|Let’s ---- the room with balloons and colourful paper.|decorate|invite|drink|wear|Odayı balonlarla süslemek “decorate” demektir.
w|I want to ---- all my classmates to my party.|invite|decorate|order|read|Partiye davet etmek “invite” demektir.
w|Everybody gives Deniz a ---- in a colourful box.|present|candle|guest|month|Renkli kutuda verilen şey hediyedir (present).
w|We have orange juice and lemonade. The ---- are ready.|drinks|sandwiches|balloons|candles|Portakal suyu ve limonata içecektir (drinks).
d|Can I have a birthday party at home, Mum?//----. You can invite ten friends.|Of course|I’m afraid not|No, you can’t|Sorry, not now|On arkadaş çağırabilirsin diyor; demek ki izin veriyor.
d|This present is for you.//----|Thank you. It’s lovely!|You’re welcome.|I’m sorry.|See you later.|Hediye alınca teşekkür ederiz.
d|Thank you for the present!//----|You’re welcome.|Happy birthday to me.|Yes, please.|No, it isn’t.|Teşekkür edene “You’re welcome” deriz.
d|When is your birthday?//----|It’s on 14 October.|It’s at my house.|It’s a chocolate cake.|I’m eleven.|“When” zaman sorar; cevap bir tarih olmalı.
d|Can I open the window?//----. It’s very cold outside.|Sorry, you can’t|Sure|Of course, you can|Yes, you can|Dışarısı çok soğuk; bu yüzden izin vermiyor.
d|It’s nine o’clock. I must go home now.//----|See you tomorrow!|Nice to meet you.|Welcome!|Come in, please.|Ayrılan birine “See you tomorrow!” deriz.
d|Would you like to come to my party on Saturday?//----. I must visit my aunt.|Sorry, I can’t|I’d love to|Yes, that’s great|Sure, see you there|Teyzesini ziyaret etmek zorunda; bu yüzden daveti reddediyor.
d|Hello, Buse! ----//Thanks! Where can I put this present?|Welcome to my party!|Goodbye!|Get well soon!|Good night!|Partiye gelen misafire “Welcome!” (Hoş geldin) deriz.
p|PARTY INVITATION|Dear Toprak,\\nIt’s my birthday party! Come and have fun with us.\\nDay: Sunday, 5 May\\nTime: 3 o’clock in the afternoon\\nPlace: Cherry Café, next to the library\\nWe have music, games and a big strawberry cake. You must wear a funny hat! Please call me before Friday.\\nNehir
q|Where is the party?|At a café|At the library|At school|At Nehir’s house|“Place: Cherry Café” yazıyor. Kütüphane yalnızca kafenin yanında.
q|What must Toprak wear?|A funny hat|A red shirt|A costume|New shoes|“You must wear a funny hat!” yazıyor.
q|Which question does NOT have an answer in the invitation?|How many people are at the party?|What time does the party start?|What kind of cake is there?|When must Toprak call Nehir?|Saat, pastanın türü ve arama zamanı yazıyor; kişi sayısı yazmıyor.
t|JOBS FOR THE PARTY|Name;Job;Day|Ilgın;make the cake;Saturday//Koray;buy balloons;Thursday//Sena;write the invitations;Monday//Emre;choose the music;Friday
q|Whose job is on the first day of the weekend?|Ilgın’s|Koray’s|Sena’s|Emre’s|Hafta sonunun ilk günü cumartesidir (Saturday); o satırda Ilgın var.
q|What must Koray do?|He must buy balloons.|He must make the cake.|He must choose the music.|He must write the invitations.|Koray’ın satırında “buy balloons” yazıyor.
t|BIRTHDAYS|Name;Date|Kaya;3 April//Miray;21 January//Onur;30 September//Asya;12 July
q|Whose birthday is in the ninth month of the year?|Onur’s|Kaya’s|Miray’s|Asya’s|Dokuzuncu ay eylüldür (September); o ayda doğan Onur.
q|Whose birthday is in winter?|Miray’s|Kaya’s|Onur’s|Asya’s|Ocak (January) bir kış ayıdır; ocakta doğan Miray.
n|OK! See you on Friday.//Can you come to my party on Friday?//At five o’clock. Please bring your guitar.//Of course! What time does it start?
q|Which is the correct order of the dialogue?|II – IV – III – I|II – III – IV – I|IV – II – III – I|I – II – IV – III|Davet, kabul ve saat sorusu, saatin söylenmesi, en son vedalaşma gelir.`,

  'Fitness': `
w|Two players hit a small yellow ball over a net with rackets. They are playing ----.|tennis|football|basketball|volleyball|Raket (racket) ve küçük sarı top tenis için gerekir.
w|We wear helmets and go up high rocks with ropes. We love ----.|climbing|swimming|bowling|sailing|Kaskla ve iple kayalara çıkmak tırmanıştır (climbing).
w|Yunus goes ---- in the pool twice a week.|swimming|hiking|skiing|cycling|Havuzda (pool) yüzülür: “swimming”.
w|We walk in the mountains with big bags on our backs. We go ----.|hiking|surfing|bowling|skating|Dağda uzun yürüyüş “hiking” demektir.
w|You throw a heavy ball at ten pins. This sport is ----.|bowling|tennis|fishing|jogging|Ağır topla lobut (pin) devrilen spor bowlingdir.
w|There is a lot of snow on the mountain today. Let’s go ----.|skiing|surfing|sailing|swimming|Karda yapılan spor kayaktır (skiing).
w|---- about riding our bikes on Sunday?|How|Who|When|Let’s|Öneri yaparken “How about + -ing” kullanılır.
w|---- go jogging in the park.|Let’s|How about|What about|Would you like|Öneride “Let’s” sözcüğünden sonra fiil yalın gelir: “Let’s go”.
w|Would you like ---- basketball with us?|to play|playing|play|plays|“Would you like” kalıbından sonra “to + fiil” gelir.
w|I’m interested ---- martial arts.|in|on|at|of|“interested in” ilgi duymak demektir; “in” ile kullanılır.
w|I can’t come to the match because I ---- help my dad.|must|can’t|mustn’t|am|Gelemiyor, çünkü babasına yardım etmek zorunda: “must”.
w|Do exercise three times a week. It makes your body ----.|strong|weak|lazy|ill|Egzersiz vücudu güçlendirir (strong).
w|My favourite ---- is running. I run every morning.|exercise|food|colour|film|Koşmak bir egzersizdir (exercise).
w|Sorry, I don’t understand. Can you ---- that, please?|repeat|play|open|jump|Anlamayınca karşımızdakinden tekrar etmesini (repeat) isteriz.
d|How about going camping this weekend?//----. I love nature!|That’s a good idea|Sorry, I can’t|I don’t want to|No, thanks|Doğayı sevdiğini söylüyor; öneriyi kabul ediyor.
d|Let’s go sailing.//----. I’m afraid of the sea.|No, thanks|Great|OK, let’s go|That sounds fun|Denizden korkuyor; bu yüzden öneriyi reddediyor.
d|Would you like to play volleyball with us?//----. I have a broken arm.|I’m sorry, I can’t|Sure|Of course|Yes, I’d love to|Kolu kırık; bu yüzden oynayamaz.
d|What’s your favourite sport?//----|It’s basketball.|It’s Friday.|It’s in the gym.|It’s a red ball.|En sevdiği spor soruluyor; şıklarda spor adı yalnızca basketbol.
d|The match is at quarter past ten.//----//It’s at quarter past ten.|Sorry, can you say that again?|How are you today?|What’s your name?|Where is the match?|A aynı bilgiyi tekrarlıyor; demek ki B tekrar etmesini istemiş.
d|----//Twice a week.|How often do you go to the gym?|Where do you do sports?|Who is your coach?|Which sport do you like?|“Twice a week” ne kadar sık olduğunu söyler: “How often…?”
d|Can you skate?//----. I skate every weekend.|Yes, I can|No, I can’t|Yes, I am|No, I’m not|Her hafta sonu kayıyor. “Can you…?” sorusuna “Yes, I can” deriz.
d|How about playing tennis tomorrow?//I’m sorry, I can’t. ----|I must study for my exam.|I love tennis a lot.|I have two rackets.|I’m free tomorrow.|Reddederken neden gelemediğini söyler: sınavına çalışmak zorunda.
p|GREEN PARK SPORTS DAY|Come and join us on Saturday!\\n09:00 jogging\\n10:30 cycling\\n12:00 picnic\\n14:00 climbing wall\\nChildren under ten can’t use the climbing wall. Bring your own bike and a bottle of water. It’s free!
q|What do you need for the activity at half past ten?|A bike|A racket|A ball|A rope|10.30’da bisiklet (cycling) var; “Bring your own bike” yazıyor.
q|Kemal is eight. Which activity can’t he do?|Climbing|Jogging|Cycling|Having a picnic|On yaşından küçükler tırmanma duvarını kullanamıyor.
q|Which question does NOT have an answer on the poster?|What is the coach’s name?|How much is it?|What time does cycling start?|Which day is the sports day?|Ücretsiz olduğu, saat ve gün yazıyor; antrenörün adı yazmıyor.
t|LIKES AND DISLIKES|Name;Likes;Doesn’t like|Ateş;team sports;water sports//Beren;winter sports;running//Cem;water sports;cycling//Duygu;cycling;team sports
q|You want to go sailing. Who is the best person to ask?|Cem|Ateş|Beren|Duygu|Yelken (sailing) su sporudur; su sporlarını seven Cem.
q|“Let’s play basketball!” Who says “No, thanks”?|Duygu|Ateş|Beren|Cem|Basketbol takım sporudur; takım sporlarını sevmeyen Duygu.
q|Which suggestion is the best for Beren?|Let’s go skiing.|Let’s go jogging.|How about sailing?|How about playing football?|Beren kış sporlarını seviyor; kayak bir kış sporudur.
n|OK. What about going to the gym?//Let’s go sailing this afternoon.//Great! See you there.//I’m afraid I can’t. It’s very windy.
q|Which is the correct order of the dialogue?|II – IV – I – III|II – I – IV – III|I – IV – II – III|IV – II – III – I|İlk öneri, ret, yeni öneri, en son kabul gelir.
p|MEET UMAY|Umay likes being alone. She doesn’t like team games. She loves nature and long walks.
q|Which activity is the best for Umay?|Hiking|Volleyball|Football|Basketball|Doğayı ve uzun yürüyüşleri seviyor; diğer üçü takım oyunu.`,

  'The Animal Shelter': `
w|The vet is ---- the puppy because it has a bad leg.|examining|riding|reading|painting|Veteriner hasta hayvanı muayene eder: “examine”.
w|Look! The kitten ---- the tree.|is climbing|climb|are climbing|climbing|“Look!” şu anı gösterir. Tekil özneyle “is + -ing” kullanılır.
w|The birds ---- in the sky now.|are flying|is flying|flies|am flying|“now” şu anı gösterir. Çoğul özneyle “are + -ing” kullanılır.
w|Sude is giving water to the dogs because they are ----.|thirsty|sleepy|clean|noisy|Su verildiğine göre köpekler susamış (thirsty).
w|This farm animal gives us wool. It is a ----.|sheep|horse|duck|rooster|Yün (wool) koyundan (sheep) elde edilir.
w|This farm bird lays eggs, and we eat them for breakfast. It is a ----.|hen|parrot|owl|pigeon|Yumurtasını yediğimiz çiftlik kuşu tavuktur (hen).
w|It has long ears and a short tail. It eats carrots. It is a ----.|rabbit|turtle|snake|parrot|Uzun kulaklı, havuç yiyen hayvan tavşandır (rabbit).
w|Shh! The baby cat ----. Don’t wake it up.|is sleeping|is running|is playing|is eating|“Don’t wake it up” (Uyandırma) diyor; demek ki uyuyor.
w|We want to ---- a dog from the shelter and give it a home.|adopt|teach|draw|visit|Barınaktan hayvan sahiplenmek “adopt” demektir.
w|I can’t talk now. I ---- giving the rabbits some lettuce.|am|is|are|do|“now” şu anı gösterir. “I” ile “am + -ing” kullanılır.
w|An animal ---- is a safe home for street animals.|shelter|doctor|food|toy|Hayvan barınağı “animal shelter” demektir.
w|Can I ---- some money to the shelter? I want to help.|donate|adopt|feed|walk|Para bağışlamak “donate money” diye söylenir.
w|My turtle needs ten minutes to cross the room. It is very ----.|slow|quick|tall|noisy|Odayı on dakikada geçen kaplumbağa yavaştır (slow).
w|Listen! The dog is ----. There is somebody at the door.|barking|flying|singing|reading|Köpeğin havlaması “bark” demektir.
d|What are you doing?//----|I’m cleaning the doghouse.|I clean it on Fridays.|Yes, I am.|I’m eleven.|Şu anda ne yaptığı soruluyor; cevap “I’m + -ing” ile verilir.
d|Can I hold the kitten?//----. But be careful.|Yes, you can|No, you can’t|Not now|I’m afraid not|“But be careful” (Ama dikkat et) diyor; demek ki izin veriyor.
d|Is the rabbit eating?//----. It’s sleeping in its box.|No, it isn’t|Yes, it is|No, it doesn’t|Yes, it does|Uyuyor, yani yemiyor. “Is it…?” sorusuna “No, it isn’t” deriz.
d|Where is Kayra?//She is outside. She ---- the dog.|is walking|walk|are walking|walking|“She” ile şimdiki zamanda “is + -ing” kullanılır.
d|What’s the matter with this bird?//----|Its wing is broken.|It can sing well.|It is yellow.|It’s in the tree.|“What’s the matter?” sorunun ne olduğunu sorar: kanadı kırık.
d|Who is feeding the cats?//----|İlayda is.|In the garden.|Fish and milk.|Yes, she is.|“Who” kim olduğunu sorar.
d|Can we adopt this puppy, Dad?//----. Our flat is very small.|I’m sorry, we can’t|Sure|Of course|Yes, we can|Ev çok küçük; bu yüzden izin vermiyor.
d|Are the ducks swimming?//----. Look, they are on the lake.|Yes, they are|No, they aren’t|Yes, they do|No, they can’t|Göldeler, yani yüzüyorlar. “Are they…?” sorusuna “Yes, they are” deriz.
p|A BUSY MORNING|It is Saturday morning and everybody is busy at the Happy Paws Shelter. Mr Aksoy is painting the gate. Naz and Ege are washing a big brown dog. The dog doesn’t like water, so it is barking. The vet is looking at a cat’s ear. I am writing names on the new boxes. The rabbits are eating lettuce.
q|Why is the dog barking?|It doesn’t like water.|It is hungry.|It is ill.|It sees a cat.|“The dog doesn’t like water, so it is barking” yazıyor.
q|What is Mr Aksoy doing?|He is painting the gate.|He is washing a dog.|He is writing names.|He is feeding the rabbits.|“Mr Aksoy is painting the gate” yazıyor.
q|Which sentence is NOT correct?|Naz is washing a cat.|The rabbits are eating.|The vet is helping a cat.|Ege is helping Naz.|Naz ve Ege bir köpeği yıkıyor, kediyi değil.
t|OUR ANIMALS|Name;Animal;Age;Food|Pamuk;cat;2;fish//Çakıl;dog;5;meat//Bulut;rabbit;1;carrots//Limon;parrot;3;seeds
q|How old is the dog?|Five years old|Two years old|One year old|Three years old|Köpek Çakıl’ın yaş sütununda 5 yazıyor.
q|Which animal eats vegetables?|Bulut|Pamuk|Çakıl|Limon|Havuç (carrot) sebzedir; havuç yiyen Bulut.
q|Which sentence is correct?|Limon is a bird and it eats seeds.|Pamuk is a dog and it eats meat.|Bulut is three years old.|Çakıl eats fish.|Limon bir papağan (parrot), yani kuş; tohum (seeds) yiyor.
n|It’s three months old.//Can I see the puppies?//How old is the black one?//Sure. They are in this room.
q|Which is the correct order of the dialogue?|II – IV – III – I|II – III – IV – I|IV – II – I – III|III – I – II – IV|Önce izin istenir ve verilir; sonra yaş sorulur ve söylenir.
p|AT THE SHELTER|You are at the shelter with your mother. A small dog is looking at you. You want to give it some food, so you ask for permission.
q|What do you say?|“Can I feed the dog?”|“The dog is eating.”|“Do you like dogs?”|“Feed the dog, Mum!”|İzin isterken “Can I…?” kullanırız.`,

  'Festivals': `
w|In Türkiye, we celebrate National Sovereignty and Children’s Day on 23 ----.|April|May|October|August|Ulusal Egemenlik ve Çocuk Bayramı 23 Nisan’dadır (April).
w|We celebrate Republic Day on 29 ----.|October|April|May|March|Cumhuriyet Bayramı 29 Ekim’dedir (October).
w|On New Year’s Eve, people watch the ---- in the night sky.|fireworks|costumes|candles|desserts|Gece gökyüzünde izlenen şey havai fişektir (fireworks).
w|The folk dancers wear colourful ---- at the festival.|costumes|parades|lanterns|songs|Giyilen (wear) şey kostümdür (costume).
w|On the first day of the Ramadan Feast, children visit their grandparents and ---- their hands.|kiss|sing|decorate|wear|Bayramda büyüklerin eli öpülür: “kiss”.
w|Hundreds of people walk and play music in the street ----.|parade|present|dessert|lantern|Sokakta müzikle yapılan yürüyüş geçit törenidir (parade).
w|350 is three hundred and ----.|fifty|fifteen|five|thirty|350 “three hundred and fifty” diye okunur.
w|Our school has 718 students. It has ---- students.|seven hundred and eighteen|seven hundred and eighty|eight hundred and seventeen|seventy-eight|718 “seven hundred and eighteen” diye okunur.
w|Nine hundred plus one hundred is one ----.|thousand|hundred|million|ten|900 + 100 = 1000: “one thousand”.
w|Two hundred plus four hundred is ----.|six hundred|sixty|eight hundred|six thousand|200 + 400 = 600: “six hundred”.
w|At Chinese New Year, parents ---- red envelopes to their children.|give|gives|giving|is giving|“parents” çoğul; geniş zamanda fiil yalın kalır: “give”.
w|My aunt ---- delicious baklava for every feast.|makes|make|making|are making|“My aunt” tekil; geniş zamanda fiil “-s” alır: “makes”.
w|Before Republic Day, we ---- our classroom with red and white balloons.|decorate|eat|sing|invite|Sınıfı balonlarla süslemek “decorate” demektir.
w|New Year’s Day is in ----.|January|December|June|May|Yılbaşı günü 1 Ocak’tır (January).
d|When is Youth and Sports Day?//----|On 19 May.|At the stadium.|With flags.|Every student.|“When” zaman sorar; cevap bir tarih olmalı.
d|----//We sing songs and dance.|What do you do at the festival?|When is the festival?|Where is the festival?|How old is the festival?|Cevapta yapılan işler var; soru “What do you do…?” olmalı.
d|Happy New Year!//----|Thank you. The same to you!|Get well soon.|Goodbye.|I’m eleven.|Kutlama sözüne “The same to you!” (Sana da) diye karşılık veririz.
d|How many people come to the festival?//----|About nine hundred.|In the summer.|By train.|From Spain.|“How many people” kişi sayısını sorar.
d|Does your family cook special food?//----. We always make sarma.|Yes, we do|No, we don’t|Yes, we are|No, we aren’t|Her zaman sarma yapıyorlar. Geniş zaman sorusuna “Yes, we do” deriz.
d|----//In Rio de Janeiro, Brazil.|Where is the carnival?|When is the carnival?|Who dances at the carnival?|How long is the carnival?|Cevapta yer var; soru “Where” ile başlar.
d|How long is the festival?//----|It takes three days.|It’s in Adana.|It’s colourful.|Two hundred people.|“How long” ne kadar sürdüğünü sorar.
d|Do children have lessons on Republic Day?//----. It’s a holiday.|No, they don’t|Yes, they do|No, they aren’t|No, he doesn’t|Tatil olduğu için ders yapılmaz. “Do they…?” sorusuna “No, they don’t” deriz.
p|THE KITE FESTIVAL|Every September there is a kite festival in our town. It takes two days. About 800 people come every year. Some kites look like birds or fish. Children paint small kites in the morning, and everybody flies them on the beach in the afternoon. In the evening, we listen to music and eat corn.
q|What do children do in the morning?|They paint kites.|They fly kites.|They listen to music.|They eat corn.|“Children paint small kites in the morning” yazıyor. Uçurma öğleden sonra.
q|How many people come to the festival every year?|About eight hundred|About eighty|About eighteen|About eight thousand|800 “eight hundred” diye okunur.
q|Which question does NOT have an answer in the text?|How much is a kite?|When is the festival?|How long is the festival?|Where do people fly the kites?|Ay, süre ve uçurma yeri yazıyor; uçurtmanın fiyatı yazmıyor.
t|THE FESTIVAL SHOP|Item;Price (₺)|flag;50//lantern;120//mask;200//costume;650
q|Aylin buys a mask and a lantern. How much does she pay?|Three hundred and twenty liras|Two hundred and twenty liras|Three hundred and two liras|One hundred and twenty liras|200 + 120 = 320: “three hundred and twenty”.
q|Which matching is correct?|costume – six hundred and fifty|lantern – one hundred and twelve|flag – fifteen|mask – twenty|Kostüm 650 lira: “six hundred and fifty”.
t|NATIONAL DAYS|Day;Date|Children’s Day;23 April//Youth and Sports Day;19 May//Victory Day;30 August//Republic Day;29 October
q|Which day is in summer?|Victory Day|Children’s Day|Youth and Sports Day|Republic Day|Ağustos bir yaz ayıdır; Zafer Bayramı (Victory Day) 30 Ağustos’ta.
q|Which day is in autumn?|Republic Day|Children’s Day|Youth and Sports Day|Victory Day|Ekim bir sonbahar ayıdır; Cumhuriyet Bayramı 29 Ekim’de.
n|I love the spring festival in my city.//We wear flowers in our hair.//We dance in the streets until evening.//My father works at a bank.
q|Which sentence does NOT fit the text?|IV|I|II|III|Metin bahar festivalini anlatıyor. Babanın işi bu konuyla ilgisiz.`,

  '2–4. Sınıf Tekrarı': `
w|It’s snowing. Put on your coat, your scarf and your ----.|gloves|sandals|shorts|sunglasses|Karlı havada eldiven (gloves) giyilir; diğerleri yaz içindir.
w|It’s very sunny today. I need my ----.|sunglasses|gloves|raincoat|scarf|Güneşli havada güneş gözlüğü (sunglasses) takılır.
w|The season after winter is ----.|spring|summer|autumn|January|Kıştan sonraki mevsim ilkbahardır (spring).
w|My cousin always tells jokes and makes us laugh. She is ----.|funny|angry|shy|sad|Şaka yapıp güldüren kişi komiktir (funny).
w|My brother ---- got short black hair.|has|have|is|does|“My brother” tekil olduğu için “has got” kullanılır.
w|A ---- grows fruit and vegetables.|farmer|driver|singer|dentist|Meyve ve sebze yetiştiren kişi çiftçidir (farmer).
w|My mother drives a bus. She is a ----.|driver|waitress|cook|writer|Otobüs süren kişi şofördür (driver).
w|I ---- at home yesterday.|was|were|am|is|“yesterday” geçmişi gösterir. “I” ile “was” kullanılır.
w|We ---- at the beach last summer.|were|was|are|is|“last summer” geçmişi gösterir. “We” ile “were” kullanılır.
w|Last week, we ---- our uncle in Antalya.|visited|visit|visits|visiting|“Last week” geçmişi gösterir. Düzenli fiil “-ed” alır: “visited”.
w|Yesterday, I ---- a dolphin in the sea.|saw|see|sees|seeing|“Yesterday” geçmişi gösterir. “see” fiilinin geçmiş hâli “saw” olur.
w|Eat more ----. It’s healthy.|spinach|candy|ice cream|chips|Ispanak (spinach) sağlıklıdır; diğerleri sağlıksız yiyeceklerdir.
w|We can see lions and monkeys at the ----.|zoo|bank|post office|bakery|Aslan ve maymun hayvanat bahçesinde (zoo) görülür.
w|This animal has a hard shell and swims in the sea. It is a ----.|sea turtle|jellyfish|dolphin|parrot|Sert kabuğu (shell) olan deniz hayvanı deniz kaplumbağasıdır (sea turtle).
w|Crabs walk on the sand, but fish ----.|swim|run|climb|fly|Balıklar yüzer: “swim”.
w|We use headphones to ---- to music.|listen|look|write|speak|Müzik dinlemek “listen to music” diye söylenir.
w|You wear ---- on your feet when you do sports.|trainers|gloves|hats|scarves|Spor yaparken ayağa spor ayakkabısı (trainers) giyilir.
d|What does your father look like?//----|He is tall and he has a beard.|He likes football.|He is a cook.|He is at work.|“What does he look like?” dış görünüşü sorar.
d|What is your teacher like?//----|She is kind and helpful.|She likes tea.|She is in the classroom.|She is from Bursa.|“What is she like?” kişilik özelliklerini sorar.
d|What does your aunt do?//----|She is a dentist.|She is thirty.|She is at home.|She is very friendly.|“What does she do?” mesleğini sorar.
d|Where were you last night?//----|I was at the cinema.|I am at school.|It was a good film.|I was tired.|“Where were you” geçmişteki yeri sorar; cevap “I was at…” olur.
d|Can dolphins fly?//----, but they can jump high.|No, they can’t|Yes, they can|No, they aren’t|Yes, they do|Yunuslar uçamaz. “Can they…?” sorusuna “No, they can’t” deriz.
d|What is the weather like today?//----|It’s windy and cold.|It’s Monday.|It’s ten o’clock.|It’s my coat.|“What is the weather like?” hava durumunu sorar.
d|Where can I buy stamps?//----|At the post office.|At the zoo.|At the cinema.|At the hospital.|Pul (stamp) postanede (post office) satılır.
p|OUR TRIP TO THE SEASIDE|Last weekend, I was in Ayvalık with my parents and my little brother. The weather was hot and sunny. On Saturday, we swam in the sea and saw two crabs on the rocks. On Sunday, we collected plastic bottles on the beach with other families. In the evening, we were tired but happy.
q|What was the weather like?|Hot and sunny|Cold and rainy|Windy|Snowy|Metinde “The weather was hot and sunny” yazıyor.
q|What did the family do on Sunday?|They collected plastic bottles.|They swam in the sea.|They saw two crabs.|They went to the cinema.|Pazar günü plastik şişe topladılar. Yüzmek ve yengeçler cumartesi günüydü.
q|How many people from the writer’s family were on the trip?|Four|Three|Two|Five|Yazar, annesi, babası ve küçük kardeşi: dört kişi.
t|HEALTHY OR UNHEALTHY?|Name;Breakfast;Snack|Ada;eggs and milk;an apple//Çınar;chocolate;chips//Lina;yogurt and fruit;sweets//Poyraz;candy;nuts
q|Who eats only healthy food?|Ada|Çınar|Lina|Poyraz|Yumurta, süt ve elma sağlıklıdır. Diğerlerinin satırında şekerli ya da yağlı bir yiyecek var.
q|Which healthy food does Poyraz eat?|Nuts|Candy|Eggs|Yogurt|Poyraz’ın satırında sağlıklı olan yalnızca “nuts” (kuruyemiş).
q|Çınar wants to be healthy. Which snack is good for him?|A banana|An ice cream|A bar of chocolate|A bag of chips|Muz meyvedir ve sağlıklıdır; diğerleri sağlıksızdır.`
};

// Maarif temalarına eklenen sorular: şablon motorunun yazmadığı türler (boşluk doldurma, okuma parçası, ayrıntılı tablo).
const THEMES = {
  1: `
w|The ---- stands at the school gate and checks the visitors.|security guard|nurse|cook|librarian|Okul kapısında gelenleri kontrol eden kişi güvenlik görevlisidir (security guard).
w|Our ---- cleans the classrooms and mends the broken chairs.|caretaker|coach|secretary|headmaster|Sınıfları temizleyen ve kırılanları onaran kişi hizmetlidir (caretaker).
w|Mrs. Aydın answers the phone and prepares student documents. She is the school ----.|secretary|cook|coach|nurse|Telefona bakan ve belge hazırlayan kişi sekreterdir (secretary).
w|I don’t feel well. I want to see the school ----.|nurse|librarian|coach|cook|Kendini iyi hissetmeyen öğrenci okul hemşiresine (nurse) gider.
w|The cook makes soup and rice for us in the ----.|canteen|corridor|library|science lab|Aşçı yemekleri kantinde (canteen) yapar.
w|We watch the school play in the ----. It has three hundred seats.|conference hall|corridor|science lab|administration department|Üç yüz koltuklu yer konferans salonudur (conference hall).
w|Nil and I ---- members of the chess club.|are|is|am|be|“Nil and I” biz (we) demektir; “are” kullanılır.
w|My friend Diego ---- from Mexico, and he is new here.|is|are|am|do|“Diego” tekil (he); “is” kullanılır.
w|I ---- in Year 5 this year.|am|is|are|does|“I” ile “am” kullanılır.
w|You ---- run on the stairs. It’s dangerous.|mustn’t|must|can|are|Tehlikeli bir şey yasaktır: “mustn’t”.
w|Goggles and a lab coat protect you in the science lab, so you ---- wear them.|must|mustn’t|can’t|aren’t|Önlük ve gözlük bizi korur; bu yüzden giymek zorunludur: “must”.
w|---- late for school! The first lesson starts at half past eight.|Don’t be|Be|Not|Aren’t|“Geç kalma!” demek için “Don’t be late!” deriz.
w|Mr. Arslan is ---- art teacher at our school.|an|a|are|two|“art” sesli harfle başlar; önüne “an” gelir.
w|There is ---- big garden behind our school.|a|an|two|many|Tek bir bahçe var ve “big” sessiz harfle başlıyor: “a”.
w|---- Selin like folk dances?|Does|Do|Is|Are|“Selin” tekil (she); “like” ile soru “Does” ile başlar.
w|I enjoy ---- trees with the environment club.|planting|plant|plants|planted|“enjoy” sözcüğünden sonra fiile “-ing” gelir: “planting”.
w|Ela likes designing robots and writing code. The ---- club is great for her.|technology|ballet|chess|environment|Robot ve kodlama teknoloji kulübünün (technology club) işidir.
w|Tuna knows every move of the king and the queen. He is in the ---- club.|chess|music|film|art|Şah ve vezir satranç (chess) taşlarıdır.
w|We ---- Republic Day on 29 October.|celebrate|borrow|follow|solve|Bayram kutlamak “celebrate” demektir.
w|Everybody must ---- the school rules.|follow|draw|visit|cook|Kurallara uymak “follow the rules” diye söylenir.
w|The art club wants to ---- the corridors with colourful pictures.|decorate|join|solve|fight|Koridoru resimlerle süslemek “decorate” demektir.
w|Do you want to ---- our music club? We need a singer.|join|solve|wear|arrive|Kulübe katılmak “join a club” diye söylenir.
w|Berlin is the capital of ----.|Germany|France|Italy|Spain|Berlin, Almanya’nın (Germany) başkentidir.
w|My pen friend lives in Beijing. She is from ----.|China|Australia|Russia|the USA|Pekin (Beijing) Çin’dedir (China).
w|Eid al-Fitr comes after the holy month of ----.|Ramadan|April|September|January|Eid al-Fitr, yani Ramazan Bayramı, ramazan ayından sonra gelir.
w|Don’t ---- in the library. People are reading.|shout|read|sit|study|Kütüphanede bağırmak (shout) okuyanları rahatsız eder.
d|----//He is our new coach.|Who is that man?|Where is that man?|How old is that man?|What time is it?|Cevap kim olduğunu söylüyor; soru “Who” ile başlar.
d|Where are you from, Olga?//----|I’m from Russia.|I’m in Year 5.|I’m at the library.|I’m fine, thanks.|“Where are you from?” hangi ülkeden olduğunu sorar.
d|Can I use my phone in class?//----. It’s one of our rules.|No, you mustn’t|Yes, you must|No, I’m not|Yes, I do|Sınıfta telefon kullanmamak bir kural: “No, you mustn’t”.
d|Do you like our school?//----. Everybody is very friendly.|Yes, I do|No, I don’t|Yes, I am|No, I can’t|Herkesi cana yakın buluyor, yani okulu seviyor. “Do you…?” sorusuna “Yes, I do” deriz.
d|Which club are you in?//----|I’m in the film club.|I’m in the corridor.|I’m in Year 5.|I’m in a hurry.|Hangi kulüpte olduğu soruluyor; şıklarda kulüp adı yalnızca “film club”.
d|Is there a gym at your school?//----. We do sports there.|Yes, there is|No, there isn’t|Yes, it does|No, it isn’t|Orada spor yapıyorlar, yani salon var. “Is there…?” sorusuna “Yes, there is” deriz.
d|Where is Mr. Toprak?//----|He is in the administration department.|He is the headmaster.|He is forty years old.|He is very kind.|“Where” yer sorar; cevapta bir yer olmalı.
d|Hi, I’m Ines. I’m new here.//----|Welcome to our school!|See you tomorrow!|Well done!|You’re welcome!|Yeni gelen birine “Welcome!” (Hoş geldin) deriz. “You’re welcome” ise “Rica ederim” demektir.
d|When is National Sovereignty and Children’s Day?//----|It’s on 23 April.|It’s in the conference hall.|It’s very exciting.|It’s for all children.|“When” zaman sorar; cevapta tarih olmalı.
d|What do you do in the environment club?//----|We plant trees and collect rubbish.|We play the guitar and sing.|We watch films and talk about them.|We play chess.|Çevre kulübü (environment club) ağaç diker ve çöp toplar.
d|Don’t run in the corridor, please!//----|Sorry, sir.|You’re welcome.|Good idea!|Nice to meet you.|Uyarılınca özür dileriz: “Sorry”.
d|Let’s join the ballet club together.//----. I don’t like dancing.|No, thanks|Great idea|Sure|I’d love to|Dans etmeyi sevmiyor; bu yüzden öneriyi reddediyor.
p|A NEW STUDENT|Hi! My name is Matteo and I’m eleven. I come from Italy, and my home is in İzmir now. My new school has three floors. The canteen and the gym are on the first floor. My classroom is on the second floor, next to the library. The science lab and the art room are on the third floor. I’m in the chess club, and we meet in the library on Thursdays.
q|Where is the science lab?|On the third floor|On the first floor|On the second floor|Next to the library|“The science lab and the art room are on the third floor” yazıyor.
q|Matteo is hungry at lunchtime. Where does he go?|To the first floor|To the second floor|To the third floor|To the garden|Yemek kantinde yenir; kantin birinci katta (first floor).
q|Which question does NOT have an answer in the text?|How many students are there in the school?|When does the chess club meet?|Where is Matteo from?|How many floors does the school have?|Kulüp günü, ülkesi ve kat sayısı yazıyor; öğrenci sayısı yazmıyor.
p|RULES FOR CLASS 5-D|• Come to lessons on time.\\n• Raise your hand before you speak.\\n• Don’t eat in the library.\\n• Walk in the corridors. Don’t run!\\n• Put your rubbish in the bin.
q|Which student follows the rules?|Ali puts his empty bottle in the bin.|Ece eats a sandwich in the library.|Berk runs to the canteen in the corridor.|Su comes to the lesson ten minutes late.|Çöpü kutuya atmak listedeki son kuraldır. Diğer üçü kurallara uymuyor.
q|Which rule is NOT on the list?|Wear your school uniform.|Be on time for lessons.|Don’t run in the corridors.|Don’t eat in the library.|Listede okul forması (uniform) ile ilgili bir kural yok.
q|Nehir wants to ask a question in the lesson. What must she do first?|Raise her hand|Shout|Go to the library|Run to the teacher|“Raise your hand before you speak” kuralına göre önce elini kaldırmalı.
p|A COLOURFUL DAY|Today is 23 April and our school is full of colours. Red and white balloons are in every classroom. At ten o’clock, the folk dance club dances in the garden. Then the music club sings in the conference hall. Our guests from Spain and Egypt watch the shows with our parents. After lunch, we play games on the sports field.
q|Where does the music club sing?|In the conference hall|In the garden|On the sports field|In the classrooms|“the music club sings in the conference hall” yazıyor.
q|Which activity is the first?|The folk dance show|The songs of the music club|The games on the sports field|Lunch|Saat onda halk dansları var; şarkılar, öğle yemeği ve oyunlar ondan sonra geliyor.
q|Where are the guests from?|Spain and Egypt|Italy and Egypt|Spain and Germany|China and Italy|“Our guests from Spain and Egypt” yazıyor.
p|JOIN THE FILM CLUB!|Day: Every Wednesday\\nPlace: Room 14\\nThis week’s film: “The Brave Penguin”\\nDon’t forget: Bring your student card!
q|There is NO information about the ----.|time of the meeting|name of the film|place of the meeting|day of the meeting|Filmin adı, yeri ve günü yazıyor; saati yazmıyor.
q|What must the students bring?|Their student card|A film|Some popcorn|A notebook|“Bring your student card!” yazıyor.
p|WHO AM I?|I work at a school, but I’m not a teacher. I love quiet places. I help students find storybooks, and I put the books back on the shelves.
q|Who is talking?|The librarian|The cook|The coach|The nurse|Öğrencilere kitap bulan ve rafları düzenleyen kişi kütüphanecidir (librarian).
t|CLUB DAYS|Club;Day;Place|Art Club;Monday;art room//Science Club;Tuesday;science lab//Drama Club;Thursday;conference hall//Sports Club;Friday;sports field
q|Ekin likes acting on stage. Which day is good for Ekin?|Thursday|Monday|Tuesday|Friday|Sahnede oynamak drama kulübünün işidir; drama kulübü perşembe günü toplanıyor.
q|Which club meets outside?|Sports Club|Art Club|Science Club|Drama Club|Spor sahası (sports field) dışarıdadır.
q|Which sentence is NOT correct?|The art club meets on Fridays.|The science club meets in the lab.|The drama club meets on Thursdays.|The sports club meets on the sports field.|Resim kulübü cuma değil, pazartesi günü toplanıyor.
t|FAVOURITE PLACES AT SCHOOL|Place;Number of students|library;12//garden;25//canteen;8//gym;20
q|Twenty-five students like the same place. Which place is it?|The garden|The library|The canteen|The gym|Tabloda 25 sayısı “garden” satırında.
q|How many students like the gym?|Twenty|Twelve|Eight|Twenty-five|“gym” satırında 20 yazıyor: “twenty”.
t|INTERNATIONAL CLASS|Name;Country;Club|Liam;the UK;music//Chen;China;chess//Sofia;Italy;art//Omar;Egypt;sports
q|Which sentence is correct?|Sofia is from Italy. She is in the art club.|Chen is from Egypt. He is in the chess club.|Liam is from the UK. He is in the art club.|Omar is from China. He is in the sports club.|Sofia’nın satırında “Italy” ve “art” yazıyor; diğer cümlelerin bir bölümü yanlış.
q|Who plays the guitar with friends at the club?|Liam|Chen|Sofia|Omar|Gitar müzik kulübünde çalınır; müzik kulübündeki öğrenci Liam.
n|Yes, I am. I’m from France.//Hello! Are you new here?//I’m Kaya. Welcome to our school!//Nice to meet you, Kaya. I’m Camille.
q|Which is the correct order of the dialogue?|II – I – III – IV|II – III – I – IV|I – II – IV – III|IV – II – I – III|Selam ve soru, cevap, tanışma, en son “Nice to meet you” gelir.
n|Good idea! Where do they meet?//I love doing experiments.//In the science lab, every Tuesday.//Then join the science club!
q|Which is the correct order of the dialogue?|II – IV – I – III|IV – II – III – I|II – III – I – IV|I – III – IV – II|Önce ilgisini söyler, arkadaşı kulübü önerir, yerini sorar, en son yer ve gün söylenir.
n|Our school library is on the second floor.//It has two thousand books.//We are very quiet there.//My brother plays football on Sundays.
q|Which sentence does NOT fit the text?|IV|I|II|III|Metin okul kütüphanesini anlatıyor. Kardeşin futbolu bu konuyla ilgisiz.`,

  2: `
w|What is our next lesson? Let’s look at the ----.|timetable|rubber|scissors|glue|Sıradaki ders, ders programında (timetable) yazar.
w|This word is wrong. I need a ---- to erase it.|rubber|ruler|bookshelf|seat|Yanlış yazılan şey silgiyle (rubber) silinir.
w|We cut the coloured paper with ----.|scissors|glue|rubbers|rulers|Kâğıt makasla (scissors) kesilir.
w|Use the ---- to stick the picture in your notebook.|glue|scissors|board marker|dictionary|Resim yapıştırıcıyla (glue) yapıştırılır.
w|What does “brave” mean? Look it up in the ----.|dictionary|pencil case|rubbish bin|timetable|Sözcüğün anlamına sözlükten (dictionary) bakılır.
w|My pens and pencils are in my ----.|pencil case|timetable|dictionary|smart board|Kalemler kalem kutusunda (pencil case) durur.
w|There ---- a map on the wall.|is|are|am|has|Tek bir harita var: “There is”.
w|There ---- twenty-six desks in our classroom.|are|is|am|have|Birden çok sıra var: “There are”.
w|There ---- a computer in our classroom. We use the computers in the IT room.|isn’t|is|are|aren’t|Bilgisayarı başka odada kullanıyorlar; yani sınıfta yok. Tekil olduğu için “isn’t”.
w|Our first lesson is ---- nine o’clock.|at|on|in|to|Saatlerden önce “at” kullanılır.
w|We have Art ---- Wednesdays.|on|at|in|of|Günlerden önce “on” kullanılır.
w|I do my homework ---- the evening.|in|at|on|to|“in the morning, in the evening” diye söylenir.
w|The Music lesson is from ten o’clock ---- twenty to eleven.|to|at|on|in|Başlangıç ve bitiş “from … to …” ile söylenir.
w|These are my crayons, but you can use ----.|them|it|him|her|“crayons” çoğul; yerine “them” gelir.
w|My brother doesn’t have a ruler. Please give ---- your ruler.|him|her|them|it|“My brother” erkek ve tekil; yerine “him” gelir.
w|Where is Mrs. Kaya? I want to ask ---- a question.|her|him|them|it|“Mrs. Kaya” kadın; yerine “her” gelir.
w|We don’t understand this question. Can you help ----, please?|us|we|our|they|“help” fiilinden sonra “we” yerine “us” kullanılır.
w|My sister ---- five English lessons a week.|has|have|is|does|“My sister” tekil (she); “has” kullanılır.
w|I ---- a new pencil case. It’s blue.|have|has|am|is|“I” ile “have” kullanılır.
w|---- your hand before you answer the question.|Raise|Hang|Throw|Open|El kaldırmak “raise your hand” diye söylenir.
w|The classroom is warm. ---- your coat behind the door, please.|Hang|Write|Read|Raise|Palto asmak “hang your coat” diye söylenir.
w|There are books and papers all over your desk. ---- it up, please.|Tidy|Wake|Hurry|Stand|Dağınık masayı toplamak “tidy up” demektir.
w|We use microscopes in our ---- lessons.|Science|Music|P.E.|Turkish|Mikroskop fen bilimleri (Science) dersinde kullanılır.
w|We learn about computers and the internet in our ---- lessons.|IT|Art|Music|P.E.|Bilgisayar ve internet bilişim (IT) dersinin konusudur.
w|Ninety-nine plus one is ----.|a hundred|ninety|nineteen|a thousand|99 + 1 = 100: “a hundred”.
w|There are 68 students in the canteen. We read this number as ----.|sixty-eight|eighty-six|sixteen|fifty-eight|68 “sixty-eight” diye okunur.
w|Can I ---- your dictionary? I can give it back tomorrow.|borrow|lend|forget|throw|Ödünç almak “borrow”, ödünç vermek “lend” demektir. Burada ödünç almak istiyor.
w|This bottle is empty. Put it in the ----, please.|rubbish bin|bookshelf|pencil case|dictionary|Boş şişe çöp kutusuna (rubbish bin) atılır.
d|What time does the Science lesson start?//----|At twenty past ten.|On the third floor.|With Mr. Demir.|It’s very interesting.|“What time” saati sorar.
d|Can you lend me a pencil?//----|Sure, here you are.|Yes, it is.|At half past two.|You’re welcome.|Bir şey verirken “Here you are” (Buyur) deriz.
d|How many lessons do you have on Fridays?//----|Six.|At nine o’clock.|In Room 8.|English and Art.|“How many” sayı sorar.
d|What’s your favourite lesson?//----. I love painting.|It’s Art|It’s P.E.|It’s Maths|It’s Science|Resim yapmayı seviyor; en sevdiği ders görsel sanatlar (Art).
d|Is there a smart board in your classroom?//----. We watch videos on it.|Yes, there is|No, there isn’t|Yes, it has|No, it doesn’t|Videoları onda izliyorlar, yani akıllı tahta var. “Is there…?” sorusuna “Yes, there is” deriz.
d|Where is the bookshelf?//----|It’s next to the window.|It’s very old.|It’s on Monday.|It has forty books.|“Where” yer sorar.
d|Does Umut have Music today?//----. His next Music lesson is on Friday.|No, he doesn’t|Yes, he does|No, he isn’t|Yes, he has|Sıradaki müzik dersi cuma günü; yani bugün yok. “Does he…?” sorusuna “No, he doesn’t” deriz.
d|I’m sorry I’m late, teacher.//----|That’s OK. Come in, please.|Happy birthday!|Congratulations!|Good night.|Öğretmen özrü kabul edip içeri çağırıyor.
d|I have a Maths exam tomorrow and I’m nervous.//----|Don’t worry! You can do it.|Congratulations!|Thank you very much.|Happy birthday!|Heyecanlı birini “Don’t worry! You can do it” diyerek rahatlatırız.
d|----//It’s quarter to one.|What time is it?|What day is it today?|How much is it?|How old is it?|Cevap saati söylüyor: “What time is it?”
d|What day is it today?//----|It’s Tuesday.|It’s half past two.|It’s sunny.|It’s in May.|“What day” günü sorar.
d|This box is very heavy. Can you give me a hand?//----|Of course. Where do we take it?|No, it’s my left hand.|Yes, I have two hands.|Raise your hand, please.|“Give me a hand” yardım istemek demektir.
p|ELA’S CLASSROOM|My classroom is small but tidy. There are eighteen desks and a smart board. Our bookshelf is next to the door, and there are sixty-five books on it. My seat is near the window. There are four posters on the wall: three English posters and a Science poster. We don’t have a computer in the classroom.
q|How many books are there on the bookshelf?|Sixty-five|Fifty-six|Eighteen|Four|“there are sixty-five books on it” yazıyor.
q|Which object is NOT in Ela’s classroom?|A computer|A smart board|A bookshelf|A poster|“We don’t have a computer in the classroom” yazıyor.
q|Where does Ela sit?|Near the window|Next to the door|Next to the bookshelf|Near the posters|“My seat is near the window” yazıyor.
p|A MESSAGE FROM LALE|Hi Bora! Are you feeling better? We have an English quiz tomorrow at 11:15. It’s about classroom objects and numbers. Bring your dictionary because we can use it. Don’t bring your phone! After the quiz, we have P.E., so wear your trainers. See you tomorrow!
q|What time does the quiz start?|At quarter past eleven|At quarter to eleven|At half past eleven|At quarter past ten|11.15 “quarter past eleven” diye okunur.
q|What mustn’t Bora bring to school tomorrow?|His phone|His dictionary|His trainers|His books|“Don’t bring your phone!” yazıyor.
q|Which lesson is after the quiz?|P.E.|English|Maths|Art|“After the quiz, we have P.E.” yazıyor.
p|LOST AND FOUND|These things are in the box today:\\n• a red pencil case with two rubbers in it\\n• a blue school bag with a Science book in it\\n• a pair of small scissors\\n• a green notebook with the name “Deren” on it
q|What is in the blue bag?|A Science book|Two rubbers|A notebook|A pair of scissors|“a blue school bag with a Science book in it” yazıyor.
q|Which object is NOT in the box?|A ruler|A notebook|A pencil case|A school bag|Listede cetvel (ruler) yok.
p|OUR CLASS RULES|RULE 1: Keep your desk tidy.\\nRULE 2: Listen when your friend is speaking.\\nRULE 3: Ask before you use your friend’s things.\\nRULE 4: Don’t write on the walls.
q|Nil takes Ege’s rubber, but she doesn’t ask him. Which rule does she break?|Rule 3|Rule 1|Rule 2|Rule 4|Arkadaşının eşyasını kullanmadan önce sormalı: 3. kural.
q|Mert laughs and talks when Ada is telling a story to the class. Which rule does he break?|Rule 2|Rule 1|Rule 3|Rule 4|Arkadaşı konuşurken dinlemeli: 2. kural.
t|DORUK’S TIMETABLE|Day;09:00;09:50;10:40|Monday;Maths;Turkish;Science//Tuesday;English;Maths;IT//Wednesday;Science;P.E.;P.E.//Thursday;Maths;Music;Turkish//Friday;Art;English;Maths
q|How many Maths lessons does Doruk have in a week?|Four|Three|Two|Five|Matematik pazartesi, salı, perşembe ve cuma günleri birer ders: toplam dört.
q|On which day does Doruk need his trainers?|Wednesday|Monday|Tuesday|Friday|Beden eğitimi (P.E.) çarşamba günü.
q|Which lesson does Doruk have at ten to ten on Thursdays?|Music|Maths|Turkish|P.E.|“ten to ten” 09.50 demektir. Perşembe 09.50’de müzik var.
q|Which sentence is NOT correct?|Doruk has English on Thursdays.|Doruk has IT on Tuesdays.|Doruk’s first lesson on Wednesday is Science.|Doruk has Art at nine o’clock on Friday.|İngilizce salı ve cuma günleri var, perşembe günü yok.
t|IN OUR CLASSROOMS|Object;Class 5-A;Class 5-B|desks;20;24//posters;6;3//dictionaries;15;15//computers;1;0
q|Which sentence is correct?|There are three posters in Class 5-B.|There are twenty-four desks in Class 5-A.|There isn’t a computer in Class 5-A.|There are fifty dictionaries in Class 5-B.|“posters” satırında 5-B sütununda 3 yazıyor.
q|Which object has the same number in the two classes?|Dictionaries|Desks|Posters|Computers|İki sınıfta da 15 sözlük (dictionary) var.
c|8|15|School starts at this time.
q|What time does school start?|At quarter past eight|At quarter to eight|At half past eight|At quarter past nine|Uzun kol 3’te: çeyrek geçiyor. Kısa kol 8’i biraz geçmiş: “quarter past eight”.
c|3|40|The last lesson finishes at this time.
q|What time does the last lesson finish?|At twenty to four|At twenty past four|At twenty to three|At twenty past three|Uzun kol 8’de: yirmi var. Kısa kol 4’e yaklaşmış: “twenty to four”.
n|Here you are. Don’t forget to bring it back!//Can I borrow your ruler, Mina?//OK. Thank you!//Of course. It’s in my pencil case.
q|Which is the correct order of the dialogue?|II – IV – I – III|II – III – IV – I|IV – II – I – III|I – II – III – IV|Önce istek, sonra kabul, cetveli verme ve en son teşekkür gelir.
n|We have Science at eleven o’clock.//We do experiments in the lab.//I like this lesson very much.//My grandmother makes good cakes.
q|Which sentence does NOT fit the text?|IV|I|II|III|Metin fen dersini anlatıyor. Büyükannenin kekleri bu konuyla ilgisiz.`,

  3: `
w|We hear with our ----.|ears|eyes|knees|hands|Kulaklarımızla (ears) duyarız.
w|When we sit, our legs bend at the ----.|knees|ears|teeth|fingers|Otururken bacaklarımız dizden (knee) bükülür.
w|There are five fingers on each ----.|hand|foot|leg|ear|Parmaklar (fingers) elde bulunur; ayak parmağına “toe” denir.
w|My grandfather doesn’t have any ---- on his head. He wears a hat in winter.|hair|feet|arms|teeth|Başta bulunan şey saçtır (hair).
w|Elif’s hair isn’t straight. It’s ----.|curly|tall|slim|oval|Düz (straight) olmayan saç kıvırcıktır (curly).
w|He can touch the basket easily because he is very ----.|tall|short|blond|square|Potaya kolayca dokunabilen kişi uzun boyludur (tall).
w|Ada always shares her food with her friends. She is ----.|kind|rude|lazy|angry|Yiyeceğini paylaşan kişi naziktir (kind).
w|It’s raining. Take your ----.|umbrella|sunglasses|shorts|flip-flops|Yağmurda şemsiye (umbrella) alınır.
w|My neck is cold. I need a ----.|scarf|belt|watch|ring|Boynu üşüyen kişi atkı (scarf) takar.
w|These trousers fall down when I walk. I need a ----.|belt|necklace|scarf|cap|Düşen pantolon için kemer (belt) takılır.
w|What time is it? Look at your ----.|watch|ring|belt|necklace|Saate kol saatinden (watch) bakılır.
w|In ----, leaves turn yellow and fall from the trees.|autumn|summer|spring|July|Yapraklar sonbaharda (autumn) sararıp düşer.
w|This jumper is too small for me. Can I ---- a bigger one, please?|try on|draw|read|brush|Mağazada giysi denemek “try on” demektir.
w|This jumper is made of ----. It keeps me warm in winter.|wool|glass|paper|plastic|Kışın sıcak tutan kazak yünden (wool) yapılır.
w|I ---- got green eyes and wavy hair.|have|has|am|do|“I” ile “have got” kullanılır.
w|Melis ---- her teeth twice a day.|brushes|brush|brushing|to brush|“Melis” tekil (she); geniş zamanda fiil “-es” alır: “brushes”.
w|My parents ---- drink coffee in the evening. They prefer tea.|don’t|doesn’t|aren’t|isn’t|“My parents” çoğul (they); olumsuz geniş zamanda “don’t” kullanılır.
w|---- your sister wear glasses?|Does|Do|Is|Has|“your sister” tekil (she); “wear” ile soru “Does” ile başlar.
w|Kerem goes jogging every single day. He ---- goes jogging.|always|never|sometimes|today|Her gün yapılan iş “always” (her zaman) ile anlatılır.
w|I hate cold water, so I ---- swim in winter.|never|always|often|usually|Soğuk sudan nefret ediyor; kışın hiç (never) yüzmüyor.
w|You like music, ---- you?|don’t|doesn’t|do|aren’t|Cümle olumlu ve “you” ile kurulmuş; soru eki “don’t you?” olur.
w|Nil doesn’t eat meat, ---- she?|does|doesn’t|is|do|Cümle olumsuz (doesn’t); soru eki olumlu olur: “does she?”
w|They live in Adana, don’t ----?|they|we|he|them|Soru ekinde özne tekrar edilir: “don’t they?”
w|This is my uncle. ---- name is Onur.|His|Her|He|Him|“my uncle” erkek; “onun adı” için “His name” deriz.
w|My sister is very happy with ---- new dress.|her|she|hers|it|“onun yeni elbisesi” için isimden önce “her” gelir.
w|We have a cat. ---- tail is very long.|Its|It|They|Them|“onun kuyruğu” için isimden önce “Its” gelir.
w|At weekends, I wear ---- clothes, like jeans and a T-shirt.|casual|wet|square|round|Kot ve tişört günlük (casual) giysidir.
w|We ---- the stars in the sky on summer nights.|watch|wear|comb|spend|Yıldızları izlemek “watch the stars” demektir.
w|I ---- a lot of money on books.|spend|wear|draw|sleep|Para harcamak “spend money” diye söylenir.
w|The queen has a gold ---- on her finger.|ring|belt|scarf|cap|Parmağa yüzük (ring) takılır.
d|What does your cousin look like?//----|She has long dark hair.|She is very helpful.|She likes reading.|She is at home.|“What does she look like?” dış görünüşü sorar. “helpful” kişilik özelliğidir.
d|What is your best friend like?//----|He is funny and honest.|He is tall and slim.|He likes football.|He is in the garden.|“What is he like?” kişiliği sorar. “tall and slim” dış görünüştür.
d|How often do you go to the cinema?//----|Once a month.|At seven o’clock.|With my father.|It’s a great film.|“How often” ne kadar sık olduğunu sorar.
d|Whose bag is it?//----|It’s Aylin’s bag.|It’s on the chair.|It’s a blue bag.|It’s very heavy.|“Whose” kimin olduğunu sorar.
d|You play chess, don’t you?//----. I play every Sunday.|Yes, I do|No, I don’t|Yes, I am|No, I’m not|Her pazar oynuyor. Geniş zaman sorusuna “Yes, I do” deriz.
d|What do you wear on rainy days?//----|A raincoat and boots.|Shorts and sandals.|A swimsuit.|Sunglasses and a T-shirt.|Yağmurlu günde yağmurluk ve bot giyilir.
d|Do I look good in this jacket?//----|Yes, it’s very stylish.|It’s in the shop.|Yes, I can.|I’m very cold.|Ceketin yakışıp yakışmadığı soruluyor: “stylish” (şık).
d|Umut and I are angry with each other.//---- Go and talk to him.|Sort out the problem!|Happy birthday!|Good night!|Have fun!|“Sort out the problem” sorunu çözmek demektir.
d|----//I usually go to bed at half past nine.|What time do you go to bed?|Where do you sleep?|Who goes to bed early?|Do you like your bed?|Cevapta saat var; soru “What time…?” olmalı.
d|----//In my bedroom.|Where do you listen to music?|When do you listen to music?|What music do you like?|Do you like music?|Cevapta yer var; soru “Where” ile başlar.
d|Do you sometimes eat chocolate?//----. I don’t like it.|No, never|Yes, always|Yes, often|Yes, every day|Çikolatayı sevmiyor; yani hiç yemiyor: “never”.
d|My favourite season is winter.//Why?//----|Because I love playing in the snow.|Because it’s very hot.|Because I swim in the sea.|Because the flowers open.|Kışın kar yağar; diğer nedenler ilkbahar ve yaz içindir.
p|MY COUSIN DEFNE|Defne is twelve years old. She is of medium height and she has long wavy hair. She wears glasses. She loves casual clothes, so she usually wears jeans and a jumper. She never wears skirts. Defne is friendly, but she is a little shy. In her free time, she draws pictures and creates her own T-shirts.
q|What does Defne look like?|She has long wavy hair.|She has short curly hair.|She is very tall.|She has straight blond hair.|“she has long wavy hair” yazıyor; boyu ise orta.
q|Which clothes does Defne never wear?|Skirts|Jeans|Jumpers|T-shirts|“She never wears skirts” yazıyor.
q|Which question does NOT have an answer in the text?|Where does Defne live?|How old is Defne?|What does Defne do in her free time?|What is Defne like?|Yaşı, boş zamanı ve kişiliği yazıyor; nerede yaşadığı yazmıyor.
p|A SNOWY MORNING|It’s snowing in Erzurum. Burak is ready for school. He has a thick coat, a blue scarf and a wool hat. He has boots on his feet, but he can’t find his gloves. His mother says, “They are in your backpack!” Burak smiles and goes out.
q|What is in Burak’s backpack?|His gloves|His scarf|His hat|His boots|Annesi eldivenler (gloves) için “They are in your backpack” diyor.
q|What season is it in the text?|Winter|Spring|Summer|Autumn|Kar yağıyor ve kalın giysiler var: kış (winter).
q|Where is Burak going?|To school|To the park|To bed|To a shop|“Burak is ready for school” yazıyor.
p|WHERE IS MY BROTHER?|My little brother is somewhere in this park. He is short and he has straight dark hair. He has a red cap on his head.
q|Which boy is the writer’s brother?|A short boy with a red cap|A tall boy with a red cap|A short boy with curly hair|A tall boy with a blue cap|Kardeşi kısa boylu, düz saçlı ve kırmızı şapkalı.
p|ASYA’S BLOG|My favourite outfit is not new or expensive. It’s my grandmother’s old blue jacket! It’s made of cotton, and it has big round buttons. I wear it in spring because it’s thin and light. My friends think it’s old-fashioned, but I love it.
q|Whose jacket is it?|Her grandmother’s old jacket|Her friend’s new jacket|Her mother’s blue jacket|Her sister’s cotton jacket|“It’s my grandmother’s old blue jacket!” yazıyor.
q|What do Asya’s friends think about the jacket?|It’s old-fashioned.|It’s too thick.|It’s expensive.|It’s trendy.|“My friends think it’s old-fashioned” yazıyor.
t|HOW OFTEN?|Name;read a book;go jogging;watch TV|Efe;always;never;sometimes//Lara;often;sometimes;never//Taha;never;always;usually
q|Who never watches TV?|Lara|Efe|Taha|Efe and Taha|“watch TV” sütununda “never” Lara’nın satırında.
q|Which sentence is correct?|Taha always goes jogging.|Efe sometimes goes jogging.|Lara never reads a book.|Taha always reads a book.|Taha’nın satırında “go jogging” sütununda “always” yazıyor.
q|Which sentence is NOT correct?|Efe usually watches TV.|Lara often reads a book.|Taha never reads a book.|Lara sometimes goes jogging.|Efe televizyonu “usually” değil, “sometimes” izliyor.
t|WHAT DO THEY LOOK LIKE?|Name;Height;Hair;Glasses|Mira;tall;curly;✔//Jale;short;straight;✘//Suat;tall;straight;✘//Okan;short;curly;✔
q|“I’m tall and I don’t wear glasses.” Who says this?|Suat|Mira|Jale|Okan|Uzun boylu (tall) olup gözlük takmayan kişi Suat.
q|Which two people have curly hair?|Mira and Okan|Jale and Suat|Mira and Suat|Jale and Okan|“curly” Mira’nın ve Okan’ın satırında yazıyor.
t|CLOTHES AND SEASONS|Clothes;Season|swimsuit;winter//gloves;summer//raincoat;autumn//thin jacket;spring
q|There are two mistakes in the table. Which two words should change places?|winter and summer|winter and autumn|summer and spring|autumn and spring|Mayo yazın, eldiven kışın kullanılır; “winter” ile “summer” yer değiştirmeli.
n|She has a warm smile and curly hair.//My aunt is my favourite person.//The bus stop is next to the bank.//She is kind and she always helps me.
q|Which sentence does NOT fit the text?|III|I|II|IV|Metin teyzeyi/halayı anlatıyor. Otobüs durağının yeri bu konuyla ilgisiz.
n|Really? What does he look like?//There is a new boy in our class.//He is tall and he has blond hair.//OK, I see him now! He is near the door.
q|Which is the correct order of the dialogue?|II – I – III – IV|II – III – I – IV|IV – I – II – III|I – III – II – IV|Önce yeni öğrenci haber verilir, görünüşü sorulur ve söylenir, en son onu görür.
n|Then I have breakfast with my family.//Finally, I go to school.//First, I get up and wash my face.//After breakfast, I brush my teeth.
q|Which is the correct order of the morning routine?|III – I – IV – II|III – IV – I – II|I – III – II – IV|II – I – III – IV|“First”, “Then”, “After breakfast” ve “Finally” sırayı gösterir.`,

  4: `
w|My mother’s sister is my ----.|aunt|uncle|cousin|niece|Annenin kız kardeşi teyzedir (aunt).
w|My uncle’s daughter is my ----.|cousin|sister|aunt|grandmother|Amcanın ya da dayının kızı kuzendir (cousin).
w|My father’s father is my ----.|grandfather|uncle|nephew|brother|Babanın babası büyükbabadır (grandfather).
w|My mother and father are my ----.|parents|children|cousins|grandparents|Anne ve babaya birlikte “parents” denir.
w|Mr. Öz has one daughter and two ----. The boys’ names are Emre and Kaan.|sons|sisters|wives|aunts|Erkek çocuklar “son” sözcüğüyle söylenir.
w|My uncle’s ---- is my aunt.|wife|daughter|mother|son|Amcanın ya da dayının eşi (wife) de “aunt” olur.
w|Be quiet, please. The baby ---- now.|is sleeping|sleeps|sleep|are sleeping|“now” şu anı gösterir. Tekil özneyle “is + -ing” kullanılır.
w|My parents ---- the car at the moment.|are washing|is washing|wash|washes|“at the moment” şu anı gösterir. Çoğul özneyle “are + -ing” kullanılır.
w|Look! Grandpa ---- a kite with my brother.|is flying|fly|are flying|flying|“Look!” şu anı gösterir. “Grandpa” tekil: “is flying”.
w|I ---- not watching TV now. I’m studying.|am|is|are|do|“I” ile “am” kullanılır: “I am not watching”.
w|---- your sister cooking dinner now?|Is|Does|Do|Are|Şimdiki zamanda “your sister” (she) ile soru “Is” ile başlar.
w|We usually eat at home, but tonight we ---- at a restaurant.|are eating|eats|is eating|eating|“tonight” bu akşama özel bir durumu anlatır. “we” ile “are eating” kullanılır.
w|My father usually ---- to work by bus, but today he is cycling.|goes|is going|go|going|“usually” alışkanlık bildirir; “My father” (he) ile “goes” kullanılır.
w|Your brother is playing the guitar, ---- he?|isn’t|is|doesn’t|aren’t|Cümle olumlu ve “is” ile kurulmuş; soru eki “isn’t he?” olur.
w|Your parents aren’t sleeping, ---- they?|are|aren’t|do|is|Cümle olumsuz (aren’t); soru eki olumlu olur: “are they?”
w|This pencil case has my name on it. It’s ----.|mine|my|me|I|Arkasında isim yokken “benimki” için “mine” deriz.
w|These shoes are too small for me. Are they ----, Ege?|yours|your|you|he|Arkasında isim yokken “seninki” için “yours” deriz.
w|Every evening, I ---- my cat and give it some water.|feed|ride|wear|read|Hayvana yiyecek vermek “feed” demektir.
w|We ---- in a tent when we go camping.|sleep|swim|cycle|fish|Çadırda (tent) uyunur.
w|Dad is grilling meat in the garden. We are having a ----.|barbecue|shower|lesson|headache|Bahçede et ızgara yapmak “have a barbecue” demektir.
w|I write about my day in my ---- every night.|diary|camera|scooter|tent|Günü anlattığımız defter günlüktür (diary).
w|Aunt Sevil is taking photos with her new ----.|camera|guitar|brush|tent|Fotoğraf makineyle (camera) çekilir.
w|We are eating sandwiches on the grass in the park. We are having a ----.|picnic|shower|lesson|cold|Parkta çimlerin üstünde yemek yemek pikniktir (picnic).
w|My brother and I never fight. We ---- well.|get on|get up|get dressed|get off|İyi anlaşmak “get on well” diye söylenir.
w|Can you lend me a ----? These boxes are heavy.|hand|foot|head|hair|“lend a hand” yardım etmek demektir.
w|Is your sister ---- the piano now?|playing|plays|play|played|Şimdiki zamanda fiil “-ing” alır: “Is she playing…?”
w|My sister ---- a shower now. You can’t use the bathroom.|is taking|takes|take|are taking|“now” şu anı gösterir. “My sister” tekil: “is taking”.
w|My little cousin can’t sleep without his ----. It’s soft and brown.|teddy bear|camera|guitar|scooter|Yumuşak ve kahverengi uyku arkadaşı oyuncak ayıdır (teddy bear).
w|“---- are you laughing?” “Because this cartoon is funny.”|Why|Where|Who|When|Cevap “Because” ile başlıyor; soru “Why” olmalı.
d|What is your father doing now?//----|He is washing the car.|He washes the car on Sundays.|He is a driver.|He likes cars.|“doing now” şu anda yaptığı işi sorar; cevap “is + -ing” ile verilir.
d|Is your mother reading a book?//----. She is talking on the phone.|No, she isn’t|Yes, she is|No, she doesn’t|Yes, she does|Telefonda konuşuyor. “Is she…?” sorusuna “No, she isn’t” deriz.
d|Whose scooter is this?//----|It’s mine.|It’s me.|It’s fast.|It’s in the garage.|“Whose” kimin olduğunu sorar: “mine” (benim).
d|Where are your cousins?//----|They are in the garden.|They are ten and twelve.|They are very friendly.|They like swimming.|“Where” yer sorar.
d|----//I’m making a birthday cake.|What are you doing?|What do you do every day?|Where are you?|Who are you?|Cevap şu anda yapılan işi söylüyor: “What are you doing?”
d|Can you lend your sister a hand?//----. What can I do for her?|Of course|No, I can’t|I’m busy|Sorry, not now|“What can I do for her?” diyor; demek ki yardım etmeyi kabul ediyor.
d|Who is that woman next to your father?//----|She is my aunt.|She is in the garden.|She is cooking.|She is fine.|“Who” kim olduğunu sorar.
d|What does your brother do after dinner?//----|He plays video games.|He is playing now.|He is twelve.|He is in his room.|“What does he do” alışkanlığı sorar; cevap geniş zamanla verilir.
d|When are you having the party?//----|Tonight at eight.|In the garden.|With my family.|Because it’s my birthday.|“When” zaman sorar.
d|Why are you wearing old clothes?//----|Because I’m painting my room.|At the moment.|In the garage.|With my brother.|“Why” neden sorar; cevap “Because” ile başlar.
d|Your cousins are coming today, aren’t they?//----. I’m very happy.|Yes, they are|No, they aren’t|Yes, they do|No, they don’t|Mutlu, çünkü kuzenleri geliyor. “aren’t they?” sorusuna “Yes, they are” deriz.
d|Who is the baby in this photo?//----//Really? You are so cute!|It’s me!|It’s my uncle.|It’s my camera.|It’s my grandmother.|A “You are so cute!” (Çok tatlısın) diyor; demek ki bebek B’nin kendisi.
p|SUNDAY AT THE LAKE|It’s Sunday and the Kaplan family is at the lake. Mr. Kaplan is fishing with his son, Mete. Mrs. Kaplan is reading a magazine under a tree. Grandma is making sandwiches. The twins, Işık and Ilgaz, are flying a kite. Their dog, Fındık, is sleeping next to Grandma.
q|Who is fishing?|Mr. Kaplan and Mete|The twins|Mrs. Kaplan and Grandma|Mete and Işık|“Mr. Kaplan is fishing with his son, Mete” yazıyor.
q|What is Grandma doing?|She is making sandwiches.|She is reading a magazine.|She is sleeping.|She is flying a kite.|“Grandma is making sandwiches” yazıyor.
q|Which sentence is NOT correct?|The dog is playing with the twins.|The family is at the lake.|Mrs. Kaplan is reading.|Ilgaz is flying a kite.|Köpek oynamıyor, büyükannenin yanında uyuyor.
p|A DIFFERENT DAY|My name is Pelin. I usually get up at seven and go to school by bus. But today is different. It’s snowing and there is no school! Now I’m at home with my brother. We are making a snowman in the garden. My mother usually works in an office, but today she is working at home.
q|How does Pelin usually go to school?|By bus|On foot|By car|By bike|“I usually… go to school by bus” yazıyor.
q|Why isn’t Pelin at school today?|Because it’s snowing.|Because she is ill.|Because it’s Sunday.|Because she is late.|“It’s snowing and there is no school!” yazıyor.
q|What is Pelin doing now?|She is making a snowman.|She is going to school.|She is working in an office.|She is getting up.|“We are making a snowman in the garden” yazıyor.
p|OUR HOME TASKS|In our house, everybody has a task. My father cooks dinner. My mother waters the flowers. My sister Esin feeds the cat, and I wash the plates. On Saturdays, we clean the house together and listen to music.
q|Who feeds the cat?|Esin|The writer|The mother|The father|“My sister Esin feeds the cat” yazıyor.
q|What does the family do together?|They clean the house.|They cook dinner.|They water the flowers.|They feed the cat.|“we clean the house together” yazıyor. Diğer işleri tek kişi yapıyor.
p|A NOTE FOR MUM|Hi Mum! I’m at Aunt Gül’s house. We are practising a song for Grandpa’s party. My homework is on my desk. Please check it. I’m coming home at six. Kıvanç
q|Where is Kıvanç now?|At Aunt Gül’s house|At home|At Grandpa’s house|At school|“I’m at Aunt Gül’s house” yazıyor.
q|There is NO information about the ----.|name of the song|place of the homework|name of the aunt|time he is coming home|Ödevin yeri, halanın/teyzenin adı ve dönüş saati yazıyor; şarkının adı yazmıyor.
t|USUALLY AND TODAY|Who?;Usually;Today|Father;drives to work;is walking to work//Sister;plays tennis;is reading a book//Grandma;drinks tea;is drinking coffee
q|Which sentence is correct?|The father is walking to work today.|The sister is playing tennis today.|Grandma usually drinks coffee.|The father usually walks to work.|“Today” sütununda babanın yürüdüğü yazıyor.
q|What does the sister usually do?|She plays tennis.|She reads a book.|She drinks tea.|She walks to work.|“Usually” sütununda “plays tennis” yazıyor. Kitap okumak bugüne özel.
t|AYBARS’S FAMILY|Name;Who?;Hobby|Nurten;grandmother;gardening//Vedat;uncle;golf//Selma;mother;dancing//Koray;cousin;origami
q|Who makes animals from paper?|Koray|Vedat|Nurten|Selma|Kâğıttan şekil yapma sanatı “origami”dir; bu Koray’ın hobisi.
q|Which present is the best for Aybars’s grandmother?|A small rose tree|A golf ball|Dancing shoes|Coloured paper|Büyükannenin hobisi bahçe işleri (gardening); ona gül fidanı uygundur.
q|Whose hobby is a sport with a small white ball?|His uncle’s|His mother’s|His cousin’s|His grandmother’s|Küçük beyaz topla golf oynanır; golf dayının/amcanın (uncle) hobisi.
n|He is in the garage.//Where is Dad, Mum?//He is repairing your bike.//What is he doing there?
q|Which is the correct order of the dialogue?|II – I – IV – III|II – III – IV – I|I – II – III – IV|IV – I – II – III|Önce yer sorulur ve söylenir; sonra ne yaptığı sorulur ve söylenir.
n|We are at a campsite in the forest.//Our school starts at nine o’clock.//My father is putting up the tent.//My mother is cooking soup on the fire.
q|Which sentence does NOT fit the text?|II|I|III|IV|Metin kamp yapan aileyi anlatıyor. Okulun saati bu konuyla ilgisiz.
n|Put the plates on the table, please.//Sure. What can I do?//Selim, can you lend me a hand?//OK, Mum.
q|Which is the correct order of the dialogue?|III – II – I – IV|III – I – II – IV|I – II – III – IV|II – III – IV – I|Yardım istenir, ne yapacağı sorulur, iş söylenir, en son “OK” gelir.
w|My nephew is my sister’s ----.|son|daughter|husband|father|Kız kardeşin oğlu erkek yeğendir (nephew).`,

  5: `
w|You can see beautiful paintings at the ----.|art gallery|gym|shoe shop|sports centre|Tablolar (paintings) sanat galerisinde (art gallery) sergilenir.
w|There are slides and swings in the ----. Children love it.|playground|library|mosque|museum|Kaydırak ve salıncak oyun parkında (playground) olur.
w|My sister wants new trainers. Let’s go to the ----.|shoe shop|art gallery|castle|cinema|Spor ayakkabısı ayakkabıcıda (shoe shop) satılır.
w|This building has eighty floors. It’s a ----.|skyscraper|caravan|tiny house|garage|Seksen katlı bina gökdelendir (skyscraper).
w|Our house has wheels. We travel and sleep in it. It’s a ----.|caravan|skyscraper|castle|flat|Tekerlekli ev karavandır (caravan).
w|My father is making soup in the ----.|kitchen|bathroom|bedroom|garage|Çorba mutfakta (kitchen) yapılır.
w|We keep milk and cheese cold in the ----.|fridge|oven|wardrobe|bookcase|Süt ve peynir buzdolabında (fridge) soğuk kalır.
w|My mother bakes cakes in the ----.|oven|fridge|dishwasher|bookcase|Kek fırında (oven) pişer.
w|My shirts and trousers are in the ----.|wardrobe|fridge|dishwasher|oven|Giysiler gardıropta (wardrobe) durur.
w|It’s dark in here. Turn on the ----, please.|lamp|pillow|shelf|table|Karanlıkta lamba (lamp) yakılır.
w|We live on the tenth floor, so we usually take the ----.|lift|garage|roof|sofa|Onuncu kata asansörle (lift) çıkılır.
w|We eat soup with a ----.|spoon|fork|knife|plate|Çorba kaşıkla (spoon) içilir.
w|We cut bread with a ----.|knife|spoon|pillow|plate|Ekmek bıçakla (knife) kesilir.
w|The plates are dirty. Put them in the ----.|dishwasher|bookcase|wardrobe|lamp|Kirli tabaklar bulaşık makinesine (dishwasher) konur.
w|A bus is ---- than a car.|bigger|big|the biggest|more big|İki şeyi karşılaştırırken kısa sıfat “-er” alır: “bigger than”.
w|My bed is ---- than this sofa.|more comfortable|comfortable|the most comfortable|comfortabler|Uzun sıfatlarda karşılaştırma “more” ile yapılır: “more comfortable than”.
w|There is no noise in our street. It is ---- than the main square.|quieter|noisier|more crowded|quiet|Gürültü olmayan yer daha sessizdir: “quieter than”.
w|The red chair is 500 liras and the blue chair is 800 liras. The red chair is ----.|cheaper|more expensive|bigger|older|500 lira 800 liradan azdır; kırmızı sandalye daha ucuz (cheaper).
w|Your idea is ---- than my idea. Let’s do it your way!|better|good|the best|gooder|“good” sıfatının karşılaştırma hâli “better” olur.
w|The sea is ---- than the pool. I like warm water, so I’m going to the pool.|colder|warmer|hotter|cold|Sıcak suyu seviyor ve havuzu seçiyor; demek ki deniz daha soğuk (colder).
w|This is my ---- room. Her books are on the shelf.|sister’s|sister|sisters|she|“kız kardeşimin odası” için isme “-’s” eklenir: “sister’s room”.
w|There ---- two bathrooms in our flat.|are|is|am|has|“two bathrooms” çoğul: “There are”.
w|---- there a balcony in your house?|Is|Are|Do|Does|“a balcony” tekil; soru “Is there” ile başlar.
w|The gym is ---- to the cinema.|next|between|opposite|behind|“to” ile kullanılan yer sözcüğü “next”: “next to”.
w|Go straight ahead and ---- left at the museum.|turn|sit|open|climb|Sola dönmek “turn left” diye söylenir.
w|Excuse me, where is the ---- bus stop? I don’t want to walk a lot.|nearest|highest|oldest|tallest|Çok yürümek istemeyen kişi en yakın (nearest) durağı sorar.
w|This castle is 900 years old. It’s very ----.|ancient|modern|brand-new|plastic|900 yıllık kale çok eskidir (ancient).
w|Hundreds of people walk in the square at the weekend. It’s very ----.|crowded|quiet|empty|small|Yüzlerce insanın olduğu yer kalabalıktır (crowded).
w|Don’t ---- photographs in the museum, please.|take|make|do|write|Fotoğraf çekmek “take a photograph” diye söylenir.
w|This table comes from an old tree. It is ----.|wooden|glass|metal|plastic|Ağaçtan yapılan eşya ahşaptır (wooden).
d|Excuse me, where is the art gallery?//----|It’s opposite the town hall.|It’s very beautiful.|It’s on Monday.|It’s my favourite gallery.|“Where” yer sorar.
d|Where do you live?//----|In a flat on the third floor.|With my family.|At half past six.|By bus.|“Where do you live?” yaşanan yeri sorar.
d|Is your new house bigger than the old one?//----. It has got two more rooms.|Yes, it is|No, it isn’t|Yes, it does|No, it doesn’t|İki odası daha fazla, yani daha büyük. “Is it…?” sorusuna “Yes, it is” deriz.
d|How many rooms are there in your flat?//----|There are four.|They are big.|It’s on the second floor.|Yes, there are.|“How many” sayı sorar.
d|Which is cheaper, the lamp or the pillow?//----|The pillow is cheaper.|The lamp is in the bedroom.|I like the lamp.|They are new.|İki eşyadan hangisinin daha ucuz olduğu soruluyor.
d|----//They watch films under the stars.|What do people do at the open-air cinema?|Where is the open-air cinema?|When does the film start?|How much is the ticket?|Cevap yapılan işi söylüyor; soru “What do people do…?” olmalı.
d|Can we play football in the living room?//----. Go to the playground.|No, you can’t|Yes, you can|Sure|Of course|Onları oyun parkına gönderiyor; demek ki izin vermiyor.
d|Whose house is this?//----|It’s my uncle’s.|It’s on Rose Street.|It’s very old.|It’s a tiny house.|“Whose” kimin olduğunu sorar.
d|What do you think about our new flat?//----|It’s wonderful. I love the terrace.|It’s on Sunday.|It’s half past nine.|Yes, I do.|Fikri soruluyor; “wonderful” (harika) bir görüştür.
d|Are there any shops near your house?//----. There is a market and a bakery.|Yes, there are|No, there aren’t|Yes, there is|No, they aren’t|Market ve fırın var. “Are there…?” sorusuna “Yes, there are” deriz.
d|How can we get to the castle?//----|Take the first street on the left.|It closes at five.|It’s 300 years old.|I like castles.|“How can we get to…?” yol sorar.
d|What’s in the cupboard?//----|Some plates and glasses.|In the kitchen.|Next to the fridge.|It’s white.|“What’s in…?” içinde ne olduğunu sorar.
p|OUR TINY HOUSE|We live in a tiny house near the forest. It is wooden and eco-friendly. There are only two rooms in it: a small bathroom and a big room. We cook, eat and sleep in the big room. My bed is at the top of the stairs. We don’t have a garage, but we have a large garden. Our old flat in the city was bigger, but this house is more peaceful.
q|How many rooms are there in the house?|Two|Three|One|Four|“There are only two rooms in it” yazıyor.
q|Where is the writer’s bed?|At the top of the stairs|In the garden|In the bathroom|Next to the garage|“My bed is at the top of the stairs” yazıyor.
q|Which sentence is correct?|The tiny house is more peaceful than the old flat.|The tiny house is bigger than the old flat.|The tiny house is in the city.|The tiny house has a garage.|Son cümlede “this house is more peaceful” yazıyor.
p|A DAY IN LALE TOWN|Welcome to Lale Town! Start your tour at the old tower. Then walk to the street fair in the main square. You can buy handmade bags there. For lunch, try the fish restaurant on the coast. In the afternoon, visit the museum. It’s closed on Mondays. At night, there is a film at the open-air cinema.
q|Where can you buy a handmade bag?|At the street fair|At the museum|At the tower|On the coast|“street fair… You can buy handmade bags there” yazıyor.
q|Which place can’t you visit on Mondays?|The museum|The tower|The square|The restaurant|Müze için “It’s closed on Mondays” yazıyor.
q|What is the last activity of the day?|Watching a film|Eating fish|Visiting the museum|Going to the tower|“At night, there is a film” yazıyor; gece son etkinliktir.
p|FLAT FOR RENT|• 3 bedrooms, 1 living room\\n• 2 balconies\\n• New kitchen with a dishwasher and an oven\\n• Fifth floor, no lift\\n• Next to Palm Park
q|This flat is NOT good for one of these people. Which one?|Mrs. Er can’t climb stairs.|Mr. Su loves parks.|Ayla wants a balcony.|Bülent likes new kitchens.|Daire beşinci katta ve asansör yok; merdiven çıkamayan biri için uygun değil.
q|There is NO information about the ----.|price of the flat|floor of the flat|number of the bedrooms|place of the flat|Kat, yatak odası sayısı ve yeri yazıyor; fiyatı yazmıyor.
p|WHICH ROOM?|There is a big sofa, two armchairs and a bookcase in this room. In the evening, we sit here, drink tea and talk.
q|Which room is it?|The living room|The bathroom|The kitchen|The garage|Kanepe, koltuk ve kitaplık oturma odasında (living room) olur.
t|THREE HOMES|Home;Age;Rooms;Price|Blue House;10 years;4;₺3 million//Stone House;120 years;6;₺9 million//Green Flat;2 years;3;₺2 million
q|Which sentence is correct?|The Stone House is older than the Blue House.|The Green Flat has more rooms than the Blue House.|The Blue House is more expensive than the Stone House.|The Green Flat is older than the Stone House.|Taş ev 120, mavi ev 10 yaşında; taş ev daha eski.
q|Which sentence is NOT correct?|The Blue House is cheaper than the Green Flat.|The Stone House has six rooms.|The Green Flat is newer than the Blue House.|The Stone House is more expensive than the Green Flat.|Mavi ev 3 milyon, yeşil daire 2 milyon lira; mavi ev daha ucuz değil.
t|WHERE ARE THEY?|Person;Activity|Nur;buying shoes//Ozan;looking at paintings//Sibel;watching a film//Tarık;doing exercise
q|Who is at the gym?|Tarık|Nur|Ozan|Sibel|Spor salonunda (gym) egzersiz yapılır; egzersiz yapan Tarık.
q|Where is Ozan?|At the art gallery|At the cinema|At the shoe shop|At the gym|Tablolara (paintings) sanat galerisinde bakılır.
t|THINGS IN THE HOUSE|Kitchen;Bedroom|oven;pillow//fridge;wardrobe//bed;dishwasher//cooker;lamp
q|Two words are in the wrong columns. Which ones?|bed and dishwasher|oven and pillow|fridge and wardrobe|cooker and lamp|Yatak yatak odasında, bulaşık makinesi mutfakta olur; ikisi yer değiştirmeli.
n|Thank you very much!//Excuse me, is there a market near here?//You’re welcome.//Yes, it’s on the corner, next to the gym.
q|Which is the correct order of the dialogue?|II – IV – I – III|II – I – IV – III|IV – II – III – I|I – III – II – IV|Soru, yer tarifi, teşekkür ve en son “You’re welcome” gelir.
n|Our new flat has a wide balcony.//We can see the sea from there.//My cousin speaks French.//We have breakfast on the balcony in summer.
q|Which sentence does NOT fit the text?|III|I|II|IV|Metin yeni evin balkonunu anlatıyor. Kuzenin Fransızcası bu konuyla ilgisiz.
n|Wow! It’s very bright.//Yes, it is. I love it!//Come in! This is my new room.//Is it bigger than your old room?
q|Which is the correct order of the dialogue?|III – I – IV – II|III – II – I – IV|I – III – II – IV|IV – II – III – I|Odayı gösterir, arkadaşı beğenir, karşılaştırma sorar, en son cevap gelir.
w|My bed and my wardrobe are in my ----.|bedroom|kitchen|bathroom|garage|Yatak ve gardırop yatak odasında (bedroom) olur.`,

  6: `
w|Flour, eggs and sugar are the ---- of this cake.|ingredients|utensils|customers|waiters|Un, yumurta ve şeker kekin malzemeleridir (ingredients).
w|Potatoes have brown skin. ---- them with a knife before you fry them.|Peel|Drink|Pour|Order|Kabuğu bıçakla soymak “peel” demektir.
w|---- the milk into the glass slowly.|Pour|Cut|Peel|Fry|Sıvıyı bardağa dökmek “pour” demektir.
w|---- the pasta in hot water for ten minutes.|Boil|Fry|Slice|Peel|Makarna sıcak suda haşlanır: “boil”.
w|Use a knife to ---- the tomatoes.|slice|boil|pour|stir|Domatesi bıçakla dilimlemek “slice” demektir.
w|Can I have a ---- of water, please? I’m thirsty.|glass|plate|slice|fork|Su bardakla içilir: “a glass of water”.
w|I need two ---- of biscuits for the party.|packets|glasses|bottles|spoons|Bisküvi paketle alınır: “a packet of biscuits”.
w|How ---- eggs do you need for the omelette?|many|much|old|long|“eggs” sayılabilir; miktarı “How many” ile sorarız.
w|How ---- sugar is there in the bowl?|much|many|often|old|“sugar” sayılamaz; miktarı “How much” ile sorarız.
w|There ---- some cheese in the fridge.|is|are|am|have|“cheese” sayılamaz; “There is” kullanılır.
w|There aren’t ---- mushrooms at home.|any|some|much|a|Olumsuz cümlede “any” kullanılır.
w|We’ve got ---- olives for breakfast, but we haven’t got any cheese.|some|any|much|an|Olumlu cümlede “some” kullanılır.
w|My mother ---- got a new recipe for apple pie.|has|have|is|does|“My mother” tekil (she); “has got” kullanılır.
w|---- you got any lemons?|Have|Has|Do|Are|“you” ile soru “Have you got…?” olur.
w|This soup is very ----. There is too much salt in it.|salty|sweet|empty|fizzy|Çok tuz varsa çorba tuzludur (salty).
w|Honey and candy are ----.|sweet|salty|spicy|grilled|Bal ve şeker tatlıdır (sweet).
w|I’d like lentil soup as a ---- and grilled fish as a main course.|starter|dessert|drink|tip|Ana yemekten önce yenen çorba başlangıçtır (starter).
w|We eat ---- at the end of the meal. My favourite one is cheesecake.|dessert|starter|salad|soup|Yemeğin sonunda tatlı (dessert) yenir.
w|The ---- cooks the food in a restaurant.|chef|customer|waiter|farmer|Restoranda yemeği aşçı (chef) pişirir.
w|The ---- takes our orders and brings our food.|waiter|chef|customer|farmer|Siparişi alıp yemeği getiren kişi garsondur (waiter).
w|This restaurant is always full. We must ---- a table before we go.|book|boil|taste|pour|Masa ayırtmak “book a table” demektir.
w|Can I pay ---- card?|by|in|at|on|“pay by card” (kartla) ve “pay in cash” (nakit) diye söylenir.
w|You ---- use my kitchen, but please clean it later.|can|can’t|mustn’t|don’t|Sonra temizlemesini istiyor; demek ki izin veriyor: “can”.
w|Eat fruit and vegetables every day. They are ----.|healthy|unhealthy|fatty|plastic|Meyve ve sebze sağlıklıdır (healthy).
w|Risotto and gelato come from ----.|Italy|Japan|Mexico|Egypt|Risotto ve gelato İtalyan mutfağındandır.
w|Put the meat over the fire and ---- it for ten minutes.|grill|pour|peel|drink|Eti ateşin üstünde ızgara yapmak “grill” demektir.
w|We make a ---- with milk, bananas and strawberries.|smoothie|meatball|soda water|green salad|Süt ve meyveyle smoothie yapılır.
w|I don’t want to cook tonight. Let’s eat ---- at a restaurant.|out|of|at|for|Dışarıda yemek “eat out” diye söylenir.
w|Stir the soup with a ----.|spoon|plate|glass|napkin|Çorba kaşıkla (spoon) karıştırılır.
d|May I take your order?//----|Yes, grilled chicken, please.|Yes, it’s delicious.|No, I’m a waiter.|The menu is on the table.|Garson siparişi soruyor; cevapta yemek adı olmalı.
d|What would you like as a drink?//----|A glass of lemonade, please.|A bowl of soup, please.|Cheesecake, please.|By card, please.|İçecek (drink) soruluyor; şıklarda içecek yalnızca limonata.
d|Can I see the menu, please?//----|Sure. Here you are.|It’s very tasty.|Yes, I’m hungry.|You’re welcome.|Bir şey verirken “Here you are” (Buyurun) deriz.
d|How is your meal, sir?//----|It’s delicious, thank you.|It’s on Friday.|It’s 200 liras.|I’m fine, thanks.|Yemeğin nasıl olduğu soruluyor: “delicious” (lezzetli).
d|How many apples do you need?//----|I need four apples.|They are red.|I love apples.|In the kitchen.|“How many” sayı sorar.
d|----//There is only a little flour.|How much flour is there?|How many eggs are there?|Where is the flour?|Do you like bread?|Cevap un miktarını söylüyor; “flour” sayılamaz: “How much…?”
d|Can I pay in cash?//----. Our card machine isn’t working today.|Of course|No, you can’t|I’m afraid not|Sorry, only by card|Kart makinesi çalışmıyor; nakit ödemeyi kabul ediyor.
d|Have you got a reservation?//----. My name is Aylin Er.|Yes, I have|No, I haven’t|Yes, I do|No, I’m not|Adını söylüyor, yani yer ayırtmış. “Have you got…?” sorusuna “Yes, I have” deriz.
d|Would you like some dessert?//----. I’m full.|No, thank you|Yes, please|I’d love some|Great|“I’m full” (Doydum) diyor; bu yüzden istemiyor.
d|What is in this salad?//----|Tomatoes, cucumbers and olives.|On the table.|It’s 90 liras.|With a fork.|Salatanın içindekiler soruluyor.
d|----//The chef’s special is very good today.|What do you recommend?|Where is the chef?|How much is it?|What time is dinner?|Garson bir yemek öneriyor; soru “What do you recommend?” (Ne önerirsiniz?) olmalı.
d|I don’t know this soup. Is it good?//---- It’s really tasty.|Give it a try.|Don’t eat it.|Wash your hands.|Close the window.|“Give it a try” (Bir dene) diyerek tatmasını öneriyor.
p|BANANA PANCAKES|You need two bananas, two eggs, a cup of flour and a glass of milk.\\n1. Mash the bananas in a bowl.\\n2. Add the eggs, the milk and the flour. Mix well.\\n3. Heat some butter in a pan.\\n4. Pour the mixture and cook each side for two minutes.
q|What do you do first?|Mash the bananas|Heat the butter|Add the eggs|Pour the mixture|1. adımda muzlar eziliyor: “Mash the bananas”.
q|How much milk do you need?|A glass|A cup|Two glasses|A packet|“a glass of milk” yazıyor. “A cup” un içindir.
q|Which food is NOT in the recipe?|Sugar|Butter|Flour|Eggs|Tarifte yumurta, un ve tereyağı var; şeker yok.
p|FRIDAY DINNER|It’s Friday evening. Ceyda and her parents are at a restaurant. Ceyda would like tomato soup and pasta. Her father wants grilled fish with salad. Her mother doesn’t eat meat or fish, so she orders mushroom risotto. For dessert, they share a big cheesecake. Her father pays by card.
q|What does Ceyda’s mother order?|Mushroom risotto|Grilled fish|Tomato soup|Meatballs|“she orders mushroom risotto” yazıyor; et ve balık yemiyor.
q|How does the father pay?|By card|In cash|He doesn’t pay.|With a gift ticket|“Her father pays by card” yazıyor.
q|Which question does NOT have an answer in the text?|How much is the dinner?|What does Ceyda eat?|When are they at the restaurant?|What is the dessert?|Ceyda’nın yemeği, gün ve tatlı yazıyor; yemeğin fiyatı yazmıyor.
p|SUNNY CAFÉ MENU|Starters: lentil soup ₺80, green salad ₺90\\nMain courses: meatballs ₺240, tuna pasta ₺210\\nDesserts: apple tart ₺110, ice cream ₺70\\nDrinks: lemonade ₺50, water ₺20
q|Arın has ₺100 and he wants a dessert. What can he buy?|Ice cream|Apple tart|Green salad|Lentil soup|Tatlılardan 100 liraya yeten yalnızca dondurma (₺70). Salata ve çorba tatlı değil.
q|How much are the meatballs and a lemonade?|₺290|₺260|₺240|₺310|240 + 50 = 290 lira.
q|Which one is a main course?|Tuna pasta|Lentil soup|Apple tart|Green salad|“Main courses” satırında köfte ve ton balıklı makarna var.
p|WHO IS TALKING?|“Good evening and welcome! Here is the menu. Our soup of the day is mushroom soup. Are you ready to order?”
q|Who says these sentences?|A waiter|A customer|A farmer|A student|Menüyü verip siparişi soran kişi garsondur (waiter).
t|WHAT IS IN THE KITCHEN?|Food;We have got;We need|eggs;6;4//lemons;1;3//tomatoes;5;5//potatoes;2;6
q|Which two things must we buy?|Lemons and potatoes|Eggs and lemons|Tomatoes and potatoes|Eggs and tomatoes|Limon (1 var, 3 gerekli) ve patates (2 var, 6 gerekli) yetmiyor.
q|How many more potatoes do we need?|Four|Two|Six|Eight|6 gerekli, 2 var: 6 − 2 = 4.
t|WHAT DO THEY EAT?|Name;Breakfast;Lunch|Alya;eggs and cheese;fish and salad//Batu;chips;a hamburger//Cenk;fruit and yogurt;chips//Dilay;candy;vegetable soup
q|Who eats soup for lunch?|Dilay|Alya|Batu|Cenk|“Lunch” sütununda “vegetable soup” Dilay’ın satırında.
q|Which sentence is correct?|Cenk has a healthy breakfast.|Batu has a healthy lunch.|Dilay has a healthy breakfast.|Alya eats chips for lunch.|Cenk kahvaltıda meyve ve yoğurt yiyor; ikisi de sağlıklı.
t|FOOD FROM DIFFERENT COUNTRIES|Food;Country|churros;Spain//gelato;Italy//croissant;France//baklava;Türkiye
q|Paolo wants some Italian ice cream. What does he order?|Gelato|Churros|A croissant|Baklava|Tabloda İtalya’nın karşısında “gelato” var; İtalyan dondurmasıdır.
q|Which sentence is NOT correct?|Croissants are from Spain.|Churros are from Spain.|Gelato is from Italy.|Baklava is from Türkiye.|Tabloya göre kruvasan İspanya’dan değil, Fransa’dan.
n|A glass of water, please.//Welcome! What would you like to eat?//Meatballs and salad, please.//Of course. And to drink?
q|Which is the correct order of the dialogue?|II – III – IV – I|II – I – IV – III|III – II – I – IV|IV – I – II – III|Garson yemeği sorar, müşteri söyler; sonra içeceği sorar, müşteri su ister.
n|Put the cheese and tomatoes on one slice.//Enjoy your sandwich!//First, cut two slices of bread.//Then close the sandwich with the other slice.
q|Which is the correct order of the recipe?|III – I – IV – II|III – IV – I – II|I – III – II – IV|II – I – III – IV|Önce ekmek kesilir, malzeme konur, sandviç kapatılır ve en son yenir.
n|My grandmother makes great soup.//She uses fresh vegetables.//She adds a little salt and some lemon.//The bus comes at half past eight.
q|Which sentence does NOT fit the text?|IV|I|II|III|Metin büyükannenin çorbasını anlatıyor. Otobüsün saati bu konuyla ilgisiz.`,

  7: `
w|Eagles have got big ----, so they can fly very high.|wings|tusks|paws|flippers|Kuşlar kanatlarıyla (wings) uçar.
w|An elephant has got two long white ----.|tusks|wings|feathers|flippers|Filin iki uzun beyaz dişine “tusk” denir.
w|A tiger has got black ---- on its body.|stripes|feathers|wings|tusks|Kaplanın vücudunda siyah çizgiler (stripes) vardır.
w|Penguins are birds, but they ---- fly.|can’t|can|must|aren’t|Penguenler kuştur, ama uçamaz: “can’t”.
w|A monkey ---- climb trees very well.|can|can’t|is|has|Maymun ağaca çok iyi tırmanabilir: “can”.
w|Snakes and crocodiles are ----.|reptiles|mammals|insects|birds|Yılan ve timsah sürüngendir (reptile).
w|Bees and butterflies are ----.|insects|reptiles|mammals|fish|Arı ve kelebek böcektir (insect).
w|Parrots, eagles and seagulls are ----.|birds|fish|insects|reptiles|Papağan, kartal ve martı kuştur (bird).
w|Whales live in the ----.|ocean|desert|jungle|mountains|Balinalar okyanusta (ocean) yaşar.
w|Lions and giraffes live in the ----. It is hot there, and there is a lot of grass.|savanna|ocean|sky|river|Aslan ve zürafa sıcak ve otlarla kaplı savanada (savanna) yaşar.
w|Camels can live without water for many days in the ----.|desert|ocean|river|sky|Develer susuz çölde (desert) yaşayabilir.
w|A turtle is ---- than a rabbit.|slower|faster|slow|the slowest|Kaplumbağa tavşandan yavaştır; “than” ile “slower” kullanılır.
w|The cheetah is the ---- animal on land.|fastest|faster|fast|most fast|En üstünlükte kısa sıfat “-est” alır: “the fastest”.
w|The blue whale is ---- animal in the world.|the biggest|bigger|big|the smallest|Mavi balina dünyanın en büyük hayvanıdır: “the biggest”.
w|Giraffes are ---- than zebras.|taller|tall|the tallest|shorter|Zürafa zebradan uzundur; “than” ile “taller” kullanılır.
w|I think the shark is the ---- dangerous animal in the ocean.|most|more|much|many|Uzun sıfatlarda en üstünlük “the most” ile yapılır.
w|Wild animals need our help. We ---- protect them.|must|mustn’t|can’t|aren’t|Yardımımıza ihtiyaçları var; onları korumalıyız: “must”.
w|You ---- feed the animals in the national park. Our food makes them ill.|mustn’t|must|can|are|Yiyeceğimiz onları hasta ediyor; bu yüzden yasak: “mustn’t”.
w|We mustn’t ---- rubbish into the river.|throw|drink|read|wear|Çöp atmak “throw rubbish” diye söylenir.
w|A wolf ---- other animals for food.|hunts|barks|swings|flies|Kurt yemek için avlanır: “hunt”.
w|“---- do gorillas live?” “In the jungle.”|Where|What|Who|When|Cevapta yer var; soru “Where” ile başlar.
w|Our dog ---- when it hears a stranger at the door.|barks|flies|waddles|swings|Köpek havlar: “bark”.
w|Seals swim very fast with their ----.|flippers|wings|tusks|feathers|Foklar yüzgeçleriyle (flippers) yüzer.
w|Birds have got ---- on their bodies.|feathers|stripes|tusks|flippers|Kuşların vücudu tüylerle (feathers) kaplıdır.
w|A mouse is very small, but an elephant is ----.|enormous|tiny|short|weak|“but” zıt bir durum verir: fil çok büyüktür (enormous).
w|Lions are strong, but rabbits are ----.|weak|heavy|dangerous|huge|“but” zıt bir durum verir: güçlünün (strong) zıttı “weak”.
w|The bear is sleeping. Be ----!|quiet|loud|noisy|hungry|Uyuyan ayıyı uyandırmamak için sessiz (quiet) olunur.
w|Monkeys ---- from tree to tree with their long arms.|swing|swim|bark|waddle|Maymunlar ağaçtan ağaca sallanarak geçer: “swing”.
w|Bears ---- fish in the river with their big paws.|catch|wear|cook|draw|Ayılar pençeleriyle balık yakalar: “catch”.
w|A lion’s baby drinks its mother’s milk. Lions are ----.|mammals|reptiles|insects|birds|Yavrusunu sütle besleyen hayvanlar memelidir (mammal).
d|What kind of animal is a whale?//----|It’s a mammal.|It lives in the ocean.|It’s very big.|It eats small fish.|“What kind of animal” hayvan türünü sorar.
d|Can a penguin swim?//----. It’s a great swimmer.|Yes, it can|No, it can’t|Yes, it is|No, it doesn’t|Çok iyi yüzüyor. “Can it…?” sorusuna “Yes, it can” deriz.
d|Where do camels live?//----|In the desert.|They are brown.|With their long legs.|Every summer.|“Where” yer sorar.
d|Is a tiger slower than a turtle?//----. Tigers are very fast.|No, it isn’t|Yes, it is|No, it doesn’t|Yes, it can|Kaplan çok hızlı. “Is it…?” sorusuna “No, it isn’t” deriz.
d|What does a giraffe look like?//----|It has a long neck and brown spots.|It eats leaves.|It lives in the savanna.|It likes water.|“What does it look like?” dış görünüşü sorar.
d|----//They eat grass.|What do zebras eat?|Where do zebras live?|How fast can zebras run?|What do zebras look like?|Cevap ne yediklerini söylüyor: “What do zebras eat?”
d|Can I touch the lion?//----! It’s very dangerous.|No, you can’t|Of course|Yes, you can|Good idea|Tehlikeli olduğu için izin vermiyor.
d|What is your favourite animal?//----//Why?//It is clever and it can talk like us.|The parrot.|The shark.|The spider.|The snake.|Konuşabilen hayvan papağandır (parrot).
d|Which animal is the tallest?//----|The giraffe is.|In the savanna.|Yes, it is.|It can run.|“Which animal” hangi hayvan olduğunu sorar.
d|What must we do in a national park?//----|We must keep it clean.|We must make noise.|We must catch the birds.|We must pick the flowers.|Millî parkta doğayı temiz tutmalıyız; diğerleri doğaya zarar verir.
d|How many legs has a spider got?//----|Eight.|Black.|In the garden.|Every night.|“How many” sayı sorar; örümceğin sekiz bacağı vardır.
d|Why do some birds fly to warm countries in autumn?//----|Because winter is very cold here.|With their wings.|In September.|They are small birds.|“Why” neden sorar; cevap “Because” ile başlar.
p|LIFE ON THE ICE|Penguins live in very cold places. They are birds, but they can’t fly. They have got flippers, so they are excellent swimmers. On land, they waddle slowly. Penguins eat fish. They live in big groups, and we call these groups “colonies”. Mother and father penguins take care of their babies together.
q|Why can penguins swim well?|Because they have got flippers.|Because they can fly.|Because they live in groups.|Because they eat fish.|“They have got flippers, so they are excellent swimmers” yazıyor.
q|What is a “colony”?|A big group of penguins|A baby penguin|A cold place|A kind of fish|Büyük penguen gruplarına “colony” dendiği yazıyor.
q|Which sentence is correct?|Penguins are slow on land.|Penguins are fish.|Only mother penguins take care of the babies.|Penguins live in hot places.|“On land, they waddle slowly” yazıyor.
p|IN THE NATIONAL PARK|• Stay on the path.\\n• Don’t feed the animals.\\n• Take your rubbish home.\\n• Don’t pick the flowers.\\n• Be quiet. Some animals are sleeping!
q|Which visitor follows the rules?|Sude puts her empty bottle in her bag.|Kaan gives bread to a bear.|Rana picks yellow flowers for her mother.|Cem sings loudly near the trees.|Çöpü yanında götürmek kurala uygundur. Diğerleri kurallara uymuyor.
q|Which rule is NOT on the list?|Don’t swim in the lake.|Don’t give food to the animals.|Don’t make noise.|Walk on the path.|Listede gölde yüzmekle ilgili bir kural yok.
p|GUESS THE ANIMAL|I am a big mammal. I’ve got grey skin, large ears and a long nose. I drink a lot of water and eat plants. I’m heavier than a lion.
q|Which animal is talking?|The elephant|The wolf|The bear|The shark|Gri derisi, büyük kulakları ve uzun burnu olan hayvan fildir (elephant).
p|THE CHEETAH|The cheetah lives in the savanna. It is a wild cat with black spots. It can run at 110 kilometres an hour, but only for a short time. Then it must rest. Cheetahs can’t roar like lions. They hunt in the morning or in the evening. Today there aren’t many cheetahs in the wild, so we must protect them.
q|Where do cheetahs live?|In the savanna|In the ocean|In the mountains|On the coast|“The cheetah lives in the savanna” yazıyor.
q|What can’t a cheetah do?|Roar like a lion|Run fast|Hunt in the morning|Hunt in the evening|“Cheetahs can’t roar like lions” yazıyor.
q|Which question does NOT have an answer in the text?|How many babies has a cheetah got?|How fast can a cheetah run?|When do cheetahs hunt?|What does a cheetah look like?|Hızı, avlanma zamanı ve görünüşü yazıyor; yavru sayısı yazmıyor.
t|ANIMALS AND NUMBERS|Animal;Weight;Speed|lion;190 kg;80 km/h//wolf;40 kg;60 km/h//bear;300 kg;50 km/h//zebra;350 kg;65 km/h
q|Which animal is the heaviest?|The zebra|The bear|The lion|The wolf|En büyük ağırlık 350 kg; bu zebranın ağırlığı.
q|Which sentence is correct?|The wolf is faster than the bear.|The zebra is faster than the lion.|The lion is heavier than the bear.|The bear is lighter than the wolf.|Kurt saatte 60, ayı 50 km koşuyor; kurt daha hızlı.
q|Which animal is the slowest?|The bear|The wolf|The zebra|The lion|En düşük hız 50 km; bu ayının hızı.
t|WHAT CAN THEY DO?|Animal;fly;swim;climb|eagle;✔;✘;✘//shark;✘;✔;✘//monkey;✘;✔;✔//parrot;✔;✘;✔
q|Which animal can fly and climb?|The parrot|The eagle|The shark|The monkey|“fly” ve “climb” sütunlarının ikisinde de ✔ olan hayvan papağan.
q|Which sentence is NOT correct?|The monkey can’t swim.|The eagle can fly.|The shark can’t climb.|The parrot can’t swim.|Maymunun “swim” sütununda ✔ var; tabloya göre yüzebiliyor.
t|ANIMAL GROUPS|Mammals;Reptiles|whale;snake//crocodile;gorilla//bear;turtle
q|Two animals are in the wrong group. Which ones?|crocodile and gorilla|whale and snake|bear and turtle|whale and turtle|Timsah sürüngen, goril memelidir; ikisi yer değiştirmeli.
n|It’s a snake! Don’t touch it.//Dad, there is something in the grass.//Yes, it is. It’s long and green.//Really? Is it moving?
q|Which is the correct order of the dialogue?|II – IV – III – I|II – III – IV – I|IV – II – I – III|I – II – III – IV|Çocuk haber verir, babası sorar, çocuk anlatır, en son babası uyarır.
n|My bedroom is next to the kitchen.//Dolphins are very clever animals.//They can jump high.//They talk to each other with special sounds.
q|Which sentence does NOT fit the text?|I|II|III|IV|Metin yunusları anlatıyor. Yatak odasının yeri bu konuyla ilgisiz.
n|Which one?//The big one on the rock.//I see it now! It’s an eagle.//Look at that bird!
q|Which is the correct order of the dialogue?|IV – I – II – III|IV – II – I – III|I – IV – III – II|II – III – IV – I|Kuşu gösterir, arkadaşı hangisi olduğunu sorar, yeri söylenir, en son görür.`,

  8: `
w|Tomorrow, we ---- visit the museum.|are going to|is going to|going to|goes to|“we” ile gelecek planı “are going to” ile söylenir.
w|I ---- going to swim with dolphins this summer.|am|is|are|do|“I” ile “am going to” kullanılır.
w|My father isn’t going ---- work next week. He is on holiday.|to|for|at|in|Kalıp “be going to + fiil” biçimindedir.
w|---- your cousins going to come to the beach with us?|Are|Is|Do|Does|“your cousins” çoğul; soru “Are” ile başlar.
w|She is going to ---- a postcard to her friend.|send|sends|sending|sent|“going to” kalıbından sonra fiil yalın gelir: “send”.
w|It’s very sunny at the beach. Put on your ----.|sunscreen|scarf|gloves|coat|Güneşli plajda güneş kremi (sunscreen) sürülür.
w|We are going to sleep in a ---- in the forest.|tent|tower|bridge|fountain|Ormanda çadırda (tent) uyunur.
w|I’m going to swim, but I can’t find my ----.|swimsuit|scarf|umbrella|jumper|Yüzerken mayo (swimsuit) giyilir.
w|The children are building a ---- on the beach.|sandcastle|snowman|canyon|valley|Plajda kumdan kale (sandcastle) yapılır.
w|There is a lot of sand and very little water in a ----.|desert|lake|river|ocean|Kumu çok, suyu az olan yer çöldür (desert).
w|Cyprus has the sea on all sides. It is ----.|an island|a desert|a river|a lake|Dört yanı denizle çevrili yer adadır (island).
w|Asia, Africa and Europe are ----.|continents|islands|rivers|valleys|Asya, Afrika ve Avrupa kıtadır (continent).
w|We can see colourful fish near the ---- under the sea.|coral reef|sand dune|tower|fountain|Denizin altında renkli balıkların yaşadığı yer mercan resifidir (coral reef).
w|Don’t forget to ---- your suitcase. We are leaving tomorrow.|pack|climb|swim|build|Bavul hazırlamak “pack” demektir.
w|I want to ---- a room at a hotel near the sea.|book|swim|wear|collect|Otelde oda ayırtmak “book a room” demektir.
w|My uncle loves snow, so he is going to go ----.|skiing|snorkelling|scuba diving|swimming|Kar seven kişi kayağa (skiing) gider.
w|People throw coins into the ---- and make a wish.|fountain|tent|sandcastle|museum|Dilek tutup para atılan yer çeşme ya da havuzdur (fountain).
w|This amusement park is great! I’m going to ride a ----.|roller coaster|sandcastle|sand dune|tent|Lunaparkta hız trenine (roller coaster) binilir.
w|I remember every minute of my holiday. It was ----.|unforgettable|boring|tiring|ordinary|Her dakikası hatırlanan tatil unutulmazdır (unforgettable).
w|The village is quiet and calm. It’s a ---- place for a holiday.|peaceful|crowded|noisy|scary|Sessiz ve sakin yer huzurludur (peaceful).
w|In İstanbul, we are going to cross the ---- over the sea.|bridge|tent|valley|desert|Denizin üstünden köprüyle (bridge) geçilir.
w|“---- are you going to go on holiday?” “To Muğla.”|Where|When|Who|What|Cevapta yer var; soru “Where” ile başlar.
w|“---- are you going to travel?” “By train.”|How|Where|Who|Why|Cevap ulaşım aracını söylüyor; soru “How” ile başlar.
w|I like ---- seashells on the beach.|collecting|packing|riding|climbing|Deniz kabuğu toplamak “collect seashells” demektir.
w|The temperature is minus five degrees. The weather is very ----.|cold|hot|warm|cosy|Eksi beş derecede hava soğuktur (cold).
w|In the desert, we are going to ---- a camel.|ride|pack|collect|build|Deveye binmek “ride a camel” diye söylenir.
w|Let’s take a ---- along the seaside. I want to walk a little.|stroll|shower|taxi|test|Kısa ve sakin yürüyüşe “take a stroll” denir.
w|The sun ---- in the east every morning.|rises|packs|swims|builds|Güneş doğar: “the sun rises”.
w|We are going to climb up the tower and enjoy the ----.|view|tent|suitcase|season|Kulenin tepesinden manzaranın (view) tadı çıkarılır.
d|What are you going to do at the weekend?//----|I’m going to visit my grandparents.|I go to school every day.|I’m in the garden.|I was ill.|Gelecek planı soruluyor; cevap “I’m going to…” ile verilir.
d|When is Defne going to come back?//----|Next Sunday.|By plane.|From Antalya.|With her family.|“When” zaman sorar.
d|Are you going to stay at a hotel?//----. We have a tent.|No, we aren’t|Yes, we are|No, we don’t|Yes, we do|Çadırları var, yani otelde kalmayacaklar. “Are you…?” sorusuna “No, we aren’t” deriz.
d|Why are you going to go to Cappadocia?//----|Because I want to ride in a balloon.|Next month.|With my uncle.|By bus.|“Why” neden sorar; cevap “Because” ile başlar.
d|----//We’re going to go to Trabzon.|Where are you going to go?|When are you going to go?|How are you going to go?|Who is going to go?|Cevapta yer var; soru “Where” ile başlar.
d|We’re going to go on holiday tomorrow!//----|Have a nice trip!|Get well soon!|Happy birthday!|Welcome home!|Yolculuğa çıkacak kişiye “Have a nice trip!” (İyi yolculuklar) deriz.
d|What do we need for the beach?//----|Sunscreen, a towel and a swimsuit.|Gloves and a scarf.|A board marker and a rubber.|A fork and a knife.|Plajda güneş kremi, havlu ve mayo gerekir.
d|Is Yağmur going to go skiing?//----. She hates cold weather.|No, she isn’t|Yes, she is|No, she doesn’t|Yes, she does|Soğuktan nefret ediyor. “Is she…?” sorusuna “No, she isn’t” deriz.
d|How long are you going to stay there?//----|For a week.|At a hotel.|In July.|By car.|“How long” ne kadar süreceğini sorar.
d|Which place do you recommend in the city?//----|The old tower. The view is amazing.|I’m going to pack.|It’s very cold today.|Yes, I do.|Gezilecek yer önerisi isteniyor; cevapta bir yer olmalı.
d|Would you like to come camping with us?//----! I love sleeping in a tent.|I’d love to|No, thanks|I’m afraid I can’t|Sorry, I’m busy|Çadırda uyumayı seviyor; daveti kabul ediyor.
d|Who is going to take the photos?//----|My sister is.|At the museum.|Tomorrow morning.|With a camera.|“Who” kim olduğunu sorar.
p|HALF-TERM PLANS|Hi! I’m Rüya. My half-term holiday starts on Monday. On Tuesday, my father and I are going to go to Konya by train. We are going to stay at my aunt’s house for three days. We are going to visit a museum and try the local food. On Saturday, I’m going to meet my friends at the amusement park. I’m very excited!
q|How is Rüya going to go to Konya?|By train|By bus|By car|By plane|“go to Konya by train” yazıyor.
q|Where is Rüya going to stay in Konya?|At her aunt’s house|At a hotel|In a tent|At her friend’s house|“We are going to stay at my aunt’s house” yazıyor.
q|What is Rüya going to do on Saturday?|Go to the amusement park|Visit a museum|Travel to Konya|Try the local food|Cumartesi arkadaşlarıyla lunaparkta (amusement park) buluşacak.
p|BLUE BAY SUMMER CAMP|When: 10–17 July\\nWhere: Blue Bay Beach\\nActivities: snorkelling, hiking, sandcastle competition\\nBring: a swimsuit, sunscreen and a hat\\nAges: 10–14
q|What can’t you do at this camp?|Go skiing|Go snorkelling|Go hiking|Build a sandcastle|Etkinliklerde kayak (skiing) yok; kamp yazın ve plajda.
q|Who can join the camp?|İpek is twelve.|Doruk is eight.|Esra is sixteen.|Toprak is nine.|Kamp 10–14 yaş için; bu aralıkta olan yalnızca İpek.
q|There is NO information about the ----.|price of the camp|date of the camp|place of the camp|activities at the camp|Tarih, yer ve etkinlikler yazıyor; fiyat yazmıyor.
p|A FAMOUS PLACE|This place is in the USA. It is a giant canyon with red and orange rocks. A long river runs through it. Millions of people visit it every year. You can walk on the paths, ride a horse or watch the sunrise. In summer it is very hot, so take a lot of water with you.
q|What must visitors take with them in summer?|A lot of water|A thick coat|A horse|A tent|“In summer it is very hot, so take a lot of water” yazıyor.
q|Which activity is NOT in the text?|Skiing|Horse riding|Walking|Watching the sunrise|Yürüyüş, ata binme ve gün doğumunu izleme yazıyor; kayak yazmıyor.
p|A POSTCARD|Dear Grandma,\\nWe are in Norway. It’s very cold here, but the view is magical. Tonight, we are going to watch the green lights in the sky. Tomorrow, we are going to take a boat trip. See you next week!\\nLove, Tibet
q|What is Tibet going to do tonight?|Watch the lights in the sky|Take a boat trip|Go home|Visit Grandma|“Tonight, we are going to watch the green lights in the sky” yazıyor.
q|Who is the postcard for?|Tibet’s grandmother|Tibet’s teacher|Tibet’s friend|Tibet’s sister|Kart “Dear Grandma” diye başlıyor.
t|HOLIDAY PLANS|Name;Where?;What?|Bilge;Palandöken;go skiing//Sarp;Fethiye;go scuba diving//Melek;the Sahara Desert;ride a camel//Ufuk;Ankara;visit museums
q|Who is going to need a warm coat and boots?|Bilge|Sarp|Melek|Ufuk|Kayak karda yapılır; kalın giysi Bilge’ye gerekli.
q|Which sentence is correct?|Melek is going to go to a desert.|Sarp is going to visit museums.|Ufuk is going to ride a camel.|Bilge is going to go to Fethiye.|Melek’in satırında “the Sahara Desert” yazıyor.
q|Who is going to have a sightseeing holiday?|Ufuk|Bilge|Sarp|Melek|Müze gezmek şehir gezisi (sightseeing) tatilidir; müzeleri Ufuk gezecek.
t|WEATHER NEXT WEEK|City;Weather;Temperature|Antalya;sunny;31°C//Rize;rainy;18°C//Kars;cloudy;9°C//Mersin;sunny;28°C
q|Which city is going to be the coldest?|Kars|Rize|Antalya|Mersin|En düşük sıcaklık 9 derece; bu Kars’ın sıcaklığı.
q|You are going to go to Rize next week. What do you need?|An umbrella|A swimsuit|Sunscreen|Sunglasses|Rize yağmurlu (rainy) olacak; şemsiye gerekir.
n|Great! When are we going to leave?//We’re going to go to Bodrum this summer.//On 5 July.//I can’t wait!
q|Which is the correct order of the dialogue?|II – I – III – IV|II – III – I – IV|I – III – IV – II|IV – I – II – III|Tatil haberi verilir, zamanı sorulur ve söylenir, en son sevinç gelir.
n|Next summer, we are going to go camping.//We are going to sleep in a tent.//My teacher has got brown hair.//We are going to cook on the fire.
q|Which sentence does NOT fit the text?|III|I|II|IV|Metin kamp planını anlatıyor. Öğretmenin saçı bu konuyla ilgisiz.
n|I’m going to stay for five days.//Are you going to go on holiday?//How long are you going to stay there?//Yes, I am. I’m going to go to Bursa.
q|Which is the correct order of the dialogue?|II – IV – III – I|II – III – IV – I|IV – II – I – III|I – III – II – IV|Tatil sorulur, yer söylenir, süre sorulur ve en son süre söylenir.
w|Only fifty people live in this small ---- in the mountains.|village|continent|ocean|season|Az kişinin yaşadığı küçük yer köydür (village).`
};

const list = s => s.split('//');
const VISUAL = {
  w: ([text]) => ({ kind: 'situation', text }),
  d: ([turns]) => ({ kind: 'bubbles', turns: list(turns).map((text, i) => ({ speaker: 'AB'[i % 2], side: i % 2 ? 'right' : 'left', text })) }),
  p: ([title, text]) => ({ kind: 'passage', title, text: text.replace(/\\n/g, '\n') }),
  t: ([title, headers, rows]) => ({ kind: 'table', title, headers: headers.split(';'), rows: list(rows).map(r => r.split(';')) }),
  n: ([lines]) => ({ kind: 'numbered_lines', title: null, lines: list(lines).map((text, i) => ({ badge: ['I', 'II', 'III', 'IV'][i], text })) }),
  c: ([h, m, caption]) => ({ kind: 'clock_svg', h: +h, m: +m, caption })
};
const STEM = { w: 'Which of the following completes the sentence?', d: 'Which of the following completes the conversation?' };

// Satırları soruya çevirir; scope soruya tema ya da ünite alanlarını, prefix kimliğin başını verir.
function parse(blocks, scope, prefix) {
  const out = [], ids = new Set();
  let i = 0;
  for (const [key, text] of Object.entries(blocks)) {
    let visual = null, tpl = '';
    for (const line of text.trim().split('\n')) {
      const [tag, ...f] = line.split('|');
      if (!VISUAL[tag] && tag !== 'q') throw new Error('bilinmeyen satır: ' + line);
      if (tag !== 'q') { visual = VISUAL[tag](f); tpl = tag; }
      if (!STEM[tag] && tag !== 'q') continue;
      const [ok, ...rest] = f.slice(1).map(s => s.trim()), no = rest.slice(0, 3), explain = rest[3];
      if (rest.length !== 4 || !explain || new Set([ok, ...no]).size !== 4) throw new Error('4 farklı şık ve açıklama yok: ' + line);
      if (STEM[tag] && f[0].split('----').length !== 2) throw new Error('tek boşluk yok: ' + line);
      const stem = STEM[tag] || f[0], id = prefix(key) + G.hashStr(key + JSON.stringify(visual) + stem).toString(36), k = G.hashStr(line) % 3;
      if (ids.has(id)) throw new Error('kimlik çakıştı: ' + line);
      ids.add(id);
      // Cevap yeri grammar.js ile aynı düzende döner: A/B/C/D dengeli ama düz sırada değil.
      const answer = (i * 3 + (i >> 2)) % 4, options = no.slice(k).concat(no.slice(0, k));
      options.splice(answer, 0, ok); i++;
      out.push({ id, source: 'maarif5', ...scope(key, tpl), stem, visual, options: options.map(t => ({ text: t })), answer, explain, fixedOrder: true });
    }
  }
  return out;
}
const buildUnits = () => ({ questions: parse(UNITS, (topic, tpl) => ({ theme: null, topic, group: 'unit', tpl }), () => 'm5-u-') });

const TYPE = { w: 'cloze', d: 'dialogue', p: 'reading', t: 'table', n: 'ordering', c: 'poster' };
const LEVEL = { w: 1, d: 1, c: 1, p: 2, t: 2, n: 2 };
const buildThemeExtras = () => ({
  types: { cloze: 'Boşluk doldurma', reading: 'Okuma parçası' },
  questions: parse(THEMES, (t, tpl) => ({ theme: +t, type: TYPE[tpl], tpl: 'ek_' + TYPE[tpl], level: LEVEL[tpl] }), t => `m5-t${t}-`)
});
module.exports = { buildUnits, buildThemeExtras };
