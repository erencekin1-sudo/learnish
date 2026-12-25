/* Dilbilgisi başlıklarının soruları: cümlelerin tamamı bu proje için yazıldı. grammar.js çağırır.
 * Cümlede tek boşluk (----) vardır; // iki konuşmacıyı ayırır. Bağlam tek doğru şık bırakmalıdır.
 *   fill({cevap: 'cümle\ncümle'}, {cevap: [yanlışlar]}, {cevap: açıklama})   cümle | özel açıklama yazılabilir
 *   rows(açıklama, 'cümle|doğru|yanlış|yanlış|yanlış')                       satır başına ayrı şık */
'use strict';
const cap = s => s[0].toUpperCase() + s.slice(1);
const lines = s => s.trim().split('\n').map(x => x.trim());
const starts = s => /(^|\/\/|[.!?] )----/.test(s);

const fill = (groups, no, why) => Object.entries(groups).flatMap(([ok, text]) => lines(text).map(l => {
  const [s, own] = l.split('|'), f = starts(s) ? cap : x => x;
  return { s, ok: f(ok), no: no[ok].map(f), explain: own || why[ok], tpl: ok };
}));
const rows = (explain, text) => lines(text).map(l => {
  const [s, ok, ...no] = l.split('|');
  return { s, ok, no, explain: explain.replace('*', ok), tpl: ok };
});
const others = (list, extra = []) => Object.fromEntries(list.map(x => [x, list.filter(y => y !== x).concat(extra)]));

const articles = () => fill({
  a: `My sister is ---- nurse. She helps ill people.|Meslek söylerken isimden önce “a/an” gelir. “nurse” sessiz sesle başlar: “a”.
    There is ---- park near our school.
    Can I borrow ---- pencil, please? I haven’t got one.
    What ---- nice day! Let’s go for a walk.
    I brush my teeth twice ---- day.|“Günde iki kez” İngilizcede “twice a day” diye söylenir.
    Our dog has got ---- long tail.
    Is there ---- library in your town?
    My uncle is ---- farmer. He grows tomatoes.|Meslek söylerken isimden önce “a/an” gelir. “farmer” sessiz sesle başlar: “a”.
    I need ---- new bag. My old bag is too small.
    A whale is not a fish. It is ---- mammal.
    There is ---- university in this city.|“university” u harfiyle yazılır ama “yu” diye okunur. Sessiz sesle başladığı için “a” gelir.
    What’s in this box?//It’s ---- uniform for my doll.|“uniform” u harfiyle yazılır ama “yu” diye okunur. Sessiz sesle başladığı için “a” gelir.
    I’ve got ---- headache. I need some rest.
    Would you like ---- glass of milk?
    A snake is ---- reptile.
    There isn’t ---- computer in our classroom.
    He wants to be ---- pilot when he grows up.|Meslek söylerken isimden önce “a/an” gelir. “pilot” sessiz sesle başlar: “a”.
    Look! There is ---- spider on your shoulder.
    We go to the cinema once ---- month.|“Ayda bir kez” İngilizcede “once a month” diye söylenir.
    Have you got ---- brother?`,
  an: `I eat ---- apple every morning.
    My aunt is ---- engineer.
    There is ---- elephant at the zoo.
    I haven’t got ---- umbrella, and it’s raining.
    The eagle is ---- amazing bird.
    The film starts in ---- hour.|“hour” sözcüğünde h okunmaz; sözcük sesli sesle başlar. Bu yüzden “an” gelir.
    Is there ---- orange in the fridge?
    Our teacher is ---- honest person.|“honest” sözcüğünde h okunmaz; sözcük sesli sesle başlar. Bu yüzden “an” gelir.
    I have got ---- idea! Let’s play chess.
    Mr. Akın is ---- art teacher.
    A bee is ---- insect.
    There is ---- island in the middle of the lake.
    This is ---- old castle. It’s 600 years old.
    My brother is ---- actor. He works at the theatre.
    Would you like ---- ice cream?
    What ---- exciting match!
    There is ---- egg in the nest.
    We need ---- onion for this soup.
    I’ve got ---- English exam tomorrow.
    There is ---- empty chair next to me.`,
  the: `---- sun rises in the east.|Dünyada tek olan şeylerden önce “the” gelir: the sun.
    I can see ---- moon tonight. It’s very bright.|Tek olan şeylerden önce “the” gelir: the moon.
    There is a cat in our garden. ---- cat is black and white.
    This is ---- biggest room in our house.|“En büyük” derken sıfattan önce “the” gelir: the biggest.
    I’ve got a dog and a bird. ---- dog is two years old.
    Can you close ---- door, please? It’s cold in here.
    My mother plays ---- piano very well.|Çalgı çalmaktan söz ederken “the” kullanılır: play the piano.
    Ankara is ---- capital of Türkiye.|Bir ülkenin tek başkenti vardır; bu yüzden “the” gelir.
    We live on ---- second floor.|Sıra sayılarından önce “the” gelir: the second.
    A boy and a girl are at the door. ---- girl is my cousin.
    Where is ---- teachers’ room?
    She is ---- best student in our class.|“En iyi” derken sıfattan önce “the” gelir: the best.
    There is a book on the table. Please give me ---- book.
    ---- Earth goes around the Sun.|Tek olan şeylerden önce “the” gelir: the Earth.
    There is a new shop on our street. ---- shop sells toys.
    December is ---- last month of the year.|Yılın tek bir son ayı vardır; bu yüzden “the” gelir.
    Mount Everest is ---- highest mountain in the world.|“En yüksek” derken sıfattan önce “the” gelir: the highest.
    Look at ---- sky! There is a rainbow.|Tek olan şeylerden önce “the” gelir: the sky.
    Today is ---- first day of the school year.|Sıra sayılarından önce “the” gelir: the first.
    I’ve got a red pen and a blue pen. ---- red pen doesn’t write.`
}, others(['a', 'an', 'the'], ['some']), {
  a: 'Tek bir şeyden ilk kez söz ediliyor ve sonraki sözcük sessiz sesle başlıyor: “a”.',
  an: 'Tek bir şeyden söz ediliyor ve sonraki sözcük sesli sesle başlıyor: “an”.',
  the: 'Hangisinden söz edildiği belli. Bilinen ya da ikinci kez söylenen şeyden önce “the” gelir.'
});

const someAny = () => [...fill({
  some: `There are ---- apples in the basket.
    I’ve got ---- new stickers. Do you want to see them?
    There is ---- water in the bottle.
    We need ---- flour for the cake.
    Can I have ---- orange juice, please?|Bir şey isterken soru cümlesinde de “some” kullanılır.
    Would you like ---- tea?|Bir şey ikram ederken soru cümlesinde de “some” kullanılır.
    My mother is buying ---- tomatoes at the market.
    There are ---- children in the playground.
    I want to put ---- cheese on my toast.
    She has got ---- good friends in this town.
    There is ---- milk in the fridge, so we can make a milkshake.
    Let’s listen to ---- music.
    He is taking ---- photos of the birds.
    I have got ---- homework to do this evening.
    Look! There are ---- ducks on the lake.
    We are planting ---- flowers in the garden.`,
  any: `There isn’t ---- bread at home. Let’s go to the bakery.
    I haven’t got ---- money with me today.
    There aren’t ---- chairs in this room.
    We don’t need ---- eggs for this recipe.
    My brother doesn’t eat ---- vegetables.
    There aren’t ---- students in the classroom. It’s empty.
    Have you got ---- brothers or sisters?|Bir şeyin olup olmadığını sorarken “any” kullanılır.
    We haven’t got ---- homework today. Hooray!
    There isn’t ---- snow on the mountain in August.
    Don’t buy ---- potatoes. We have got a lot.
    She hasn’t got ---- pets.
    Are there ---- lions in this zoo?|Bir şeyin olup olmadığını sorarken “any” kullanılır.
    I can’t see ---- clouds in the sky today.
    There isn’t ---- ink in this pen. It doesn’t write.
    Is there ---- juice in the bottle, or is it empty?|Bir şeyin olup olmadığını sorarken “any” kullanılır.
    They don’t sell ---- newspapers here.`
}, others(['some', 'any'], ['a', 'an']), { some: 'Cümle olumlu. “Biraz, birkaç” anlamında “some” kullanılır.', any: 'Cümle olumsuz. Olumsuz cümlede “hiç” anlamında “any” kullanılır.' }),
  // Şıklar hep some / any / a lot of / a(n). Olumlu cümlede “some” da dilce mümkün olduğu için her cümlede miktarı belli eden bir ipucu bulunmalı.
  ...rows('Cümledeki ipucu miktarın çok olduğunu gösteriyor. “some” biraz, “*” ise çok, bir sürü demektir. Bu isim sayılamaz, “a / an” almaz.', `There is ---- salt in this soup, five big spoons!|a lot of|some|any|a
    My father drinks ---- tea, ten glasses a day!|a lot of|some|any|a
    There is ---- snow outside, almost one metre!|a lot of|some|any|a
    Don’t hurry! We have got ---- time. The film starts in three hours.|a lot of|some|any|a
    How much milk have we got?//We’ve got ---- milk, ten bottles!|a lot of|some|any|a
    Pandas eat ---- bamboo, about fifteen kilos a day!|a lot of|some|any|a
    This house costs ---- money, ten million liras!|a lot of|some|any|a
    There is ---- traffic this morning. All the roads are full!|a lot of|some|any|a
    There is ---- sugar in this tea, six spoons!|a lot of|some|any|a
    Mum is cooking for a hundred guests. She needs ---- rice.|a lot of|some|any|a`),
  ...rows('Cümledeki ipucu sayının çok olduğunu gösteriyor. “some” birkaç, “*” ise çok, bir sürü demektir. İsim çoğul olduğu için “a / an” gelmez.', `There are ---- people at the concert, about ten thousand!|a lot of|some|any|a
    My uncle has got ---- animals on his farm, more than three hundred!|a lot of|some|any|an
    My sister has got ---- books. Her room is full of them, from the floor to the ceiling!|a lot of|some|any|a
    Ada has got ---- friends. She is friends with everybody at school!|a lot of|some|any|a
    How many photos have you got?//I’ve got ---- photos, about two hundred!|a lot of|some|any|a
    There are ---- stars in the sky tonight. We can’t count them!|a lot of|some|any|a`),
  ...rows('Cümledeki ipucu miktarın az olduğunu gösteriyor. Olumlu cümlede “biraz, birkaç” için “*” kullanılır; “a lot of” çok demektir.', `There is ---- milk in the glass, but only a little.|some|a lot of|any|a
    I’ve got ---- coins in my pocket, only three or four.|some|a lot of|any|a
    There are ---- eggs in the fridge, just two or three.|some|a lot of|any|an
    There is ---- juice in the bottle, only one small glass.|some|a lot of|any|a`),
  ...rows('Cümle olumsuz ve hiç olmadığı anlatılıyor. Olumsuz cümlede “hiç” anlamında “*” kullanılır.', `The fridge is empty. There isn’t ---- food in it.|any|some|a lot of|a
    I haven’t got ---- money, not even one lira.|any|some|a lot of|a
    The box is empty. There aren’t ---- pencils in it.|any|some|a lot of|a
    Nil is an only child. She hasn’t got ---- brothers or sisters.|any|some|a lot of|a`),
  ...rows('İsim tekil ve sayılabilir; tek bir şeyden söz ediliyor. Önüne “*” gelir. “some” ve “a lot of” tekil sayılabilen isimle kullanılmaz.', `I’ve got only one pet. It is ---- rabbit.|a|some|any|a lot of
    There is ---- big clock on the wall.|a|some|any|a lot of
    There is ---- orange on the table, only one.|an|some|any|a lot of
    My aunt is eating ---- egg for breakfast.|an|some|any|a lot of`)
];

const muchMany = () => fill({
  many: `How ---- students are there in your class?
    How ---- brothers have you got?
    How ---- lemons are there in the bag?
    How ---- books do you read in a month?
    How ---- legs has an ant got?
    How ---- hours do you sleep at night?
    How ---- days are there in a week?
    How ---- languages does your aunt speak?
    There aren’t ---- people in the park today.
    I haven’t got ---- pencils. Can you give me two?
    How ---- floors does this building have?
    How ---- chairs do we need for the guests?
    There aren’t ---- trees on this street.
    How ---- cups of tea does your dad drink?
    She doesn’t have ---- toys, but she shares them.
    How ---- players are there in a basketball team?`,
  much: `How ---- water do you drink every day?
    How ---- milk is there in the glass?
    How ---- money have you got?
    How ---- is this T-shirt?|Fiyat sorarken “How much” kullanılır.
    How ---- sugar do you want in your tea?
    There isn’t ---- time. Hurry up!
    How ---- bread do we need?
    My mother doesn’t put ---- oil in the salad.
    How ---- salt is there in the soup?
    How ---- homework have you got today?
    There isn’t ---- snow in this city.
    How ---- rice do you want?
    How ---- are these shoes?|Fiyat sorarken “How much” kullanılır.
    We haven’t got ---- juice, only one glass.
    How ---- cheese is there on the pizza?
    How ---- paper do you need for the poster?`
}, others(['many', 'much'], ['a', 'an']), { many: 'Sonraki isim sayılabilir ve çoğul. Sayılabilen isimlerle “many” kullanılır.', much: 'Sonraki isim tek tek sayılamaz. Sayılamayan isimlerle “much” kullanılır.' });

const thereIs = () => fill({
  is: `There ---- a cat on the roof. Look, it’s black!
    There ---- a bank next to the hotel. You can get some money there.
    There ---- some milk in the glass. You can drink it.
    There ---- a new student in our class. Her name is Pera.
    There ---- a park near my house. I play there every day.
    There ---- a letter for you. Open it!
    There ---- only one window in this room.
    There ---- a lot of noise in here. I can’t hear you.`,
  are: `There ---- four seasons in a year.
    There ---- many people at the beach today. It’s very crowded.
    There ---- two parrots in the cage. They are talking.
    There ---- seven days in a week.
    There ---- some biscuits on the plate. Take one!
    There ---- thirty pupils in our class: fifteen girls and fifteen boys.
    There ---- twelve months in a year.
    There ---- a lot of toys on the floor. Be careful!`,
  'isn’t': `There ---- any water in the bottle. It’s empty.
    There ---- a cinema in our village. We watch films at home.
    There ---- any bread at home. Let’s buy some.
    There ---- a lift in this building. We must use the stairs.
    There ---- a computer in the room, so I can’t send an email.
    There ---- any sugar in my tea. It isn’t sweet.
    There ---- a teacher in the classroom. The children are alone.
    There ---- any snow outside. We can’t make a snowman.`,
  'aren’t': `There ---- any eggs in the fridge. We can’t make an omelette.
    There ---- any buses at this hour. Let’s take a taxi.
    There ---- any students at school today. It’s Sunday.
    There ---- any flowers in the garden in winter.
    There ---- any clouds. The sky is clear.
    There ---- any shops on this street. We can’t buy water here.
    There ---- any fish in this lake. The water is very dirty.
    There ---- enough chairs. Two people are standing.`
}, others(['is', 'are', 'isn’t', 'aren’t']), {
  is: 'Tekil ya da sayılamayan bir şeyin olduğu anlatılıyor: “There is”.', are: 'Birden çok şeyin olduğu anlatılıyor: “There are”.',
  'isn’t': 'Tekil ya da sayılamayan bir şeyin olmadığı anlatılıyor: “There isn’t”.', 'aren’t': 'Çoğul bir ismin olmadığı anlatılıyor: “There aren’t”.'
});

const thisThat = () => fill({
  this: `Look at ---- ring on my finger.
    Come here and taste ---- soup.
    ---- bag here is very heavy. Can you help me?
    I’m wearing ---- hat because it’s sunny.
    Hold ---- book for me, please. Here you are.
    ---- is my friend Ada. She is standing next to me.
    Is ---- your key? It’s here, under my foot.
    ---- pencil here in my hand is new.`,
  that: `Look at ---- plane in the sky!
    ---- house on the hill over there is very old.
    Can you see ---- boy at the end of the street?
    What is ---- over there, behind the trees? Is it a bear?
    ---- star up in the sky is very bright.
    Who is ---- man on the other side of the road?
    ---- boat far from the beach is my uncle’s.
    I like ---- mountain over there. There is snow on it.`,
  these: `---- shoes on my feet are new.
    Are ---- your glasses? I’ve got them here in my hand.
    Taste ---- cherries here. They are sweet.
    ---- are my cousins here next to me.
    I can’t carry ---- boxes. Can you come here and help me?
    Put on ---- gloves. Here you are.
    ---- flowers here in my hands are for you.
    Come and look at ---- photos here in my album.`,
  those: `Look at ---- birds high in the sky!
    ---- trees over there are very tall.
    Can you see ---- children on the other side of the river?
    Who are ---- people over there, near the bridge?
    ---- clouds up there are dark.
    ---- sheep on the far hill look very small.
    I can see ---- ships far away on the sea.
    What are ---- lights over there, on top of the mountain?`
}, others(['this', 'that', 'these', 'those']), {
  this: 'Yakındaki tek şey için “this” (bu) deriz.', that: 'Uzaktaki tek şey için “that” (şu, o) deriz.',
  these: 'Yakındaki birden çok şey için “these” (bunlar) deriz.', those: 'Uzaktaki birden çok şey için “those” (şunlar, onlar) deriz.'
});

const subject = () => fill({
  he: `My father is a cook. ---- works at a big hotel.
    My uncle lives in Van. ---- has got two horses.
    This boy is new. ---- is from Syria.
    Mr. Kurt is our coach. ---- is very kind.
    My brother can’t find his shoes. ---- is late.
    The king is angry. ---- is shouting.`,
  she: `My aunt is a doctor. ---- helps ill people.
    Look at that girl. ---- is riding a horse.
    Mrs. Şen isn’t at school today. ---- is ill.
    My grandmother is eighty. ---- still swims every day.
    The queen lives in a castle. ---- wears a crown.`,
  it: `I’ve got a new phone. ---- is black.
    My cat is hungry. ---- wants some milk.
    Look outside! ---- is raining.
    This book is great. ---- has got 200 pages.
    The bus is late. ---- always comes at eight.`,
  we: `Ece and I are good friends. ---- go to school together.
    My brother and I love football. ---- play every day.
    My family and I live in İzmir. ---- have got a small flat.
    You and I are in the same team. ---- are going to win!
    My classmates and I are tired. ---- want to go home.`,
  they: `My parents are at work. ---- come home at six.
    The children are outside. ---- are playing tag.
    Look at those flowers! ---- are beautiful.
    Ali and Su are twins. ---- are ten years old.
    My shoes are dirty. ---- need a wash.`,
  I: `Hello! ---- am your new neighbour.
    ---- am eleven years old. What about you?
    My name is Rana. ---- am in class 5-C.`,
  you: `Are ---- ready, children? Let’s start!
    ---- are my best friend, Ege. Thank you!
    Where are ---- from, Olga?`
}, { he: ['she', 'it', 'they'], she: ['he', 'it', 'they'], it: ['they', 'we', 'I'], we: ['he', 'she', 'it'], they: ['he', 'she', 'it'], I: ['he', 'she', 'they'], you: ['he', 'she', 'it'] }, {
  he: 'Bir erkekten söz ediliyor: “he”.', she: 'Bir kadından ya da kızdan söz ediliyor: “she”.', it: 'Bir eşya, hayvan ya da hava durumundan söz ediliyor: “it”.',
  we: '“… and I” ben ve başkaları demektir: “we” (biz).', they: 'Birden çok kişi ya da şeyden söz ediliyor: “they” (onlar).', I: 'Konuşan kişi kendinden söz ediyor; “am” yalnız “I” ile kullanılır.', you: 'Konuşulan kişiye sesleniliyor: “you” (sen, siz).'
});

const object = () => fill({
  him: `My brother is ill. I’m making some soup for ----.
    Mr. Acar is our teacher. We like ---- very much.
    That boy is lost. Let’s help ----.
    My grandfather lives alone. I visit ---- every weekend.
    My uncle is on the phone. Do you want to talk to ----?`,
  her: `My sister loves music. This guitar is for ----.
    Mrs. Işık is my neighbour. I often see ---- at the market.
    Where is Grandma? I can’t find ----.
    That girl is new here. Do you know ----?
    My aunt is coming today. I’m waiting for ----.`,
  it: `This is my new kite. Do you like ----?
    I can’t open the door. Can you open ---- for me?
    Where is my pen? I need ----.
    This cake is delicious. Try ----!
    The window is dirty. Please clean ----.`,
  us: `We are lost. Can you help ----?
    We are hungry. Please give ---- some food.
    My friends and I are here. Come and sit with ----.
    We are good students. Our teacher likes ----.
    We love our grandparents and they love ----.`,
  them: `These shoes are old. I don’t wear ----.
    My parents are in Ankara. I miss ----.
    I’ve got two rabbits. I feed ---- every morning.
    The children are noisy. Please talk to ----.
    Where are my keys? I can’t find ----.`,
  me: `I’m thirsty. Can you give ---- some water?
    I’m over here! Can you see ----?
    It’s my birthday. This present is for ----.
    I don’t understand. Please help ----.`,
  you: `Happy birthday, Lara! This card is for ----.
    Are you thirsty, Kerem? I can give ---- some juice.
    I can’t hear ----. Please speak up.`
}, { him: ['he', 'his', 'her'], her: ['she', 'him', 'they'], it: ['them', 'him', 'they'], us: ['we', 'our', 'they'], them: ['they', 'it', 'their'], me: ['I', 'my', 'he'], you: ['your', 'he', 'she'] }, {
  him: 'Fiilden ya da “for, to” gibi sözcüklerden sonra “he” yerine “him” gelir.', her: 'Fiilden ya da “for, to” gibi sözcüklerden sonra “she” yerine “her” gelir.', it: 'Tek bir eşyadan söz ediliyor: “it” (onu).',
  us: 'Fiilden ya da “with” gibi sözcüklerden sonra “we” yerine “us” gelir.', them: 'Birden çok kişi ya da şeyden söz ediliyor: “them” (onları, onlara).', me: 'Fiilden ya da “for” sözcüğünden sonra “I” yerine “me” gelir.', you: 'Konuşulan kişiden söz ediliyor: “you” (seni, sana).'
});

const possessive = () => fill({
  his: `My brother is cleaning ---- room.
    Mr. Tan is washing ---- car.
    This is my friend Ali. ---- sister is a nurse.
    That man can’t find ---- glasses.
    My grandfather loves ---- old radio.`,
  her: `My mother is looking for ---- handbag.
    Look at that girl! ---- hair is very long.
    My aunt lives with ---- two cats.
    Mrs. Polat loves ---- job.
    The princess is wearing ---- new shoes.`,
  its: `The cat is playing with ---- tail.
    This town is famous for ---- old bridge.
    The bird is sitting in ---- nest.
    I like this phone, but ---- screen is small.
    The dog is eating ---- food.`,
  our: `We love ---- new school.
    My sister and I share ---- toys.
    We are in the garden with ---- grandparents.
    We can’t play. ---- ball is under the car.
    My friends and I are doing ---- project.`,
  their: `The children are putting on ---- coats.
    My parents are in ---- room.
    Elif and Naz are doing ---- homework.
    Birds build ---- nests in spring.
    My cousins love ---- dog.`,
  my: `I can’t find ---- backpack.
    I’m Toprak and this is ---- family.
    I always do ---- homework before dinner.
    I can’t come. I must help ---- dad.`,
  your: `What’s ---- name?//I’m Bora.
    Put on ---- coat, Selim. It’s cold.
    Open ---- books, please, children.`
}, { his: ['he', 'him', 'its'], her: ['she', 'hers', 'its'], its: ['it', 'it’s', 'they'], our: ['we', 'us', 'ours'], their: ['they', 'them', 'theirs'], my: ['I', 'me', 'mine'], your: ['you', 'yours', 'you’re'] }, {
  his: 'Bir erkeğe ait olduğunu söylerken isimden önce “his” (onun) gelir.', her: 'Bir kadına ya da kıza ait olduğunu söylerken isimden önce “her” (onun) gelir.', its: 'Hayvana ya da eşyaya ait olduğunu söylerken “its” (onun) gelir. “it’s” ise “it is” demektir.',
  our: 'Bize ait olduğunu söylerken isimden önce “our” (bizim) gelir.', their: 'Onlara ait olduğunu söylerken isimden önce “their” (onların) gelir.', my: 'Bana ait olduğunu söylerken isimden önce “my” (benim) gelir.', your: 'Sana ya da size ait olduğunu söylerken isimden önce “your” gelir.'
});

const whose = () => [
  ...rows('Bir şeyin kime ait olduğunu söylerken isme “’s” eklenir: *.', `This is ---- bag. Her name is on it.|Elif’s|Elif|Elifs|She
    My ---- room is next to mine.|brother’s|brother|brothers|he
    The ---- tail is very long.|cat’s|cat|cats|it
    ---- car is red.|Mr. Er’s|Mr. Er|He|Him
    This is my ---- scooter. She rides it to work.|aunt’s|aunt|aunts|she
    My ---- name is Zehra.|mother’s|mother|mothers|she
    ---- birthday is in May.|Kaan’s|Kaan|Kaans|He
    Where is the ---- toy? It is crying.|baby’s|baby|babies|it
    My ---- house has got a big garden. I visit him every summer.|grandfather’s|grandfather|grandfathers|him
    This is ---- notebook, not Lara’s.|Duru’s|Duru|Durus|she
    The ---- ears are very big.|elephant’s|elephant|elephants|it
    My ---- job is difficult. He is a firefighter.|father’s|father|fathers|he`),
  ...rows('Cevap bir şeyin sahibini söylüyor. Kimin olduğunu “Whose” ile sorarız.', `---- jacket is this?//It’s Umut’s.|Whose|Who|Where|When
    ---- shoes are these?//They’re my sister’s.|Whose|Who|Where|When
    ---- phone is ringing?//It’s Dad’s phone.|Whose|Who|Where|Why
    ---- turn is it?//It’s my turn.|Whose|Who|Where|Why
    ---- pencil is on the floor?//It’s Defne’s.|Whose|Who|Where|When
    ---- idea is this?//It’s our teacher’s idea.|Whose|Who|Where|When
    ---- dog is that?//It’s my neighbour’s dog.|Whose|Who|Where|Why
    ---- gloves are on the desk?//They are Aslı’s.|Whose|Who|Where|Why`),
  ...rows('Boşluktan sonra isim yok. İsim yokken sahipliği “*” ile söyleriz.', `This isn’t your ruler. It’s ----. My name is on it.|mine|my|me|I
    I’ve got my book. Is this one ----, Arda?|yours|your|you|he
    This is not my brother’s bike. ---- is blue.|His|He|Him|Her
    My bag is green and Ayla’s bag is red. The red one is ----.|hers|her|she|mine
    We live here. This house is ----.|ours|our|us|we
    My cousins have got a dog. That dog is ----.|theirs|their|them|they
    Don’t eat that sandwich! It’s ----, not yours.|mine|my|me|I
    These aren’t our seats. ---- are at the front.|Ours|Our|Us|We
    That coat isn’t mine. Is it ----, Nil?|yours|your|you|she
    My brother has got a new ball. This ball is ----.|his|he|him|her
    Su and Cem have got a tent. This tent is ----.|theirs|their|they|them
    My sister wants her pen back. This pen is ----.|hers|her|she|him`)
];

const haveGot = () => fill({
  have: `I ---- got two brothers. Their names are Ali and Efe.
    We ---- got a test today, so I’m studying.
    They ---- got a swimming pool. They swim every morning.
    My parents ---- got a red car. Look, it’s over there.
    You ---- got a lovely smile! I like it.
    Rabbits ---- got long ears.
    I ---- got a stomachache. I want to lie down.
    We ---- got enough eggs, so we can make a cake.`,
  has: `My sister ---- got a cat. Its name is Boncuk.
    A giraffe ---- got a very long neck.
    Our school ---- got a big library. We read there every Friday.
    He ---- got a fever. He must stay in bed.
    My uncle ---- got a farm. He lives there.
    This phone ---- got a good camera. The photos are great.
    Derin ---- got curly hair. It’s very pretty.
    An elephant ---- got two big ears.`,
  'haven’t': `I ---- got a pen. Can I use yours?
    We ---- got any milk. Let’s buy some.
    Snakes ---- got legs.
    They ---- got a car, so they go everywhere by bus.
    I ---- got any brothers. I’m an only child.
    My cousins ---- got a garden. They live in a flat.
    You ---- got your coat! It’s cold outside. Go back and get it.
    We ---- got time. We are very late.`,
  'hasn’t': `My brother ---- got a bike. He wants one for his birthday.
    She ---- got an umbrella, so she is wet.
    Our flat ---- got a balcony. We sit inside.
    A fish ---- got legs.
    My grandfather ---- got much hair. He wears a hat.
    This room ---- got a window. It’s very dark.
    He ---- got any money, so he can’t buy a ticket.
    Melis ---- got a sister, only a brother.`
}, others(['have', 'has', 'haven’t', 'hasn’t']), {
  have: 'Özne “I, you, we, they” grubundan ve sahip olduğu anlatılıyor: “have got”.', has: 'Özne “he, she, it” grubundan ve sahip olduğu anlatılıyor: “has got”.',
  'haven’t': 'Özne “I, you, we, they” grubundan ve sahip olmadığı anlatılıyor: “haven’t got”.', 'hasn’t': 'Özne “he, she, it” grubundan ve sahip olmadığı anlatılıyor: “hasn’t got”.'
});

const toBe = () => fill({
  am: `I ---- in the garden.
    I ---- very tired today.
    I ---- not hungry now.
    ---- I late for the lesson?
    I ---- a member of the chess club.
    My name is Ada and I ---- ten years old.
    I ---- from Trabzon.
    I ---- good at drawing.`,
  is: `My father ---- at work.
    It ---- very cold today.
    ---- your sister at home?
    The museum ---- closed on Mondays.
    Selim ---- my best friend.
    This book ---- very interesting.
    Where ---- my school bag?
    Our teacher ---- very kind.
    She ---- not at school today.
    The milk ---- in the fridge.
    What ---- your favourite colour?
    My cat ---- two years old.`,
  are: `My parents ---- doctors.
    You ---- a great friend!
    We ---- in the same class.
    ---- you ready for the game?
    The books ---- on the desk.
    They ---- from Brazil.
    Where ---- my shoes?
    Ece and Mira ---- sisters.
    Lions ---- wild animals.
    My sister and I ---- in the kitchen.
    These apples ---- very sweet.
    How ---- you today?`
}, others(['am', 'is', 'are'], ['do']), { am: '“I” ile yalnızca “am” kullanılır.', is: 'Özne tekil (he, she, it): “is” kullanılır.', are: 'Özne “you” ya da çoğul (we, they): “are” kullanılır.' });

const simplePresent = () => [
  ...rows('Özne “he, she, it” grubundan. Geniş zamanda fiil “-s / -es” alır: “*”.', `My sister ---- the violin every day.|plays|play|playing|to play
    My father ---- coffee in the morning.|drinks|drink|drinking|to drink
    Water ---- at 100 degrees.|boils|boil|boiling|to boil
    Our cat ---- on my bed every night.|sleeps|sleep|sleeping|to sleep
    Ege ---- TV after dinner every evening.|watches|watch|watching|to watch
    My mother ---- to work by train.|goes|go|going|to go
    Lale ---- English on Tuesdays.|studies|study|studying|to study
    The shop ---- at nine every day.|opens|open|opening|to open`),
  ...rows('Özne “I, you, we, they” grubundan. Geniş zamanda fiil yalın kalır: “*”.', `We ---- breakfast at half past seven every day.|have|has|having|to have
    My cousins ---- in Germany.|live|lives|living|to live
    They ---- football at weekends.|play|plays|playing|to play
    I ---- my grandparents every Sunday.|visit|visits|visiting|to visit
    Cows ---- grass.|eat|eats|eating|to eat
    You ---- very fast, Kaya!|run|runs|running|to run
    My friends and I ---- to school together.|walk|walks|walking|to walk
    Birds ---- in the sky.|fly|flies|flying|to fly`),
  ...rows('Geniş zamanda olumsuz cümle “don’t” (I, you, we, they) ya da “doesn’t” (he, she, it) ile kurulur. Burada “*” gelir.', `My brother ---- like onions. He never eats them.|doesn’t|don’t|isn’t|aren’t
    I ---- drink coffee. I’m only eleven.|don’t|doesn’t|am not|isn’t
    We ---- go to school on Sundays.|don’t|doesn’t|aren’t|isn’t
    This shop ---- sell bread. Go to the bakery.|doesn’t|don’t|isn’t|aren’t
    Penguins ---- live in the desert.|don’t|doesn’t|aren’t|isn’t
    My grandmother ---- use a computer. She writes letters.|doesn’t|don’t|isn’t|aren’t
    They ---- eat meat. They love vegetables.|don’t|doesn’t|aren’t|isn’t
    It ---- snow here in summer.|doesn’t|don’t|isn’t|aren’t`),
  ...rows('Geniş zamanda soru “do” (I, you, we, they) ya da “does” (he, she, it) ile kurulur. Burada “*” gelir.', `---- you live near the school?|Do|Does|Are|Is
    ---- your father work in a bank?|Does|Do|Is|Are
    ---- they play tennis on Saturdays?|Do|Does|Are|Is
    What time ---- the film start?|does|do|is|are
    Where ---- your cousins live?|do|does|are|is
    ---- this bus go to the stadium?|Does|Do|Is|Are
    What ---- you do after school?|do|does|are|is
    How ---- she go to work?|does|do|is|are`)
];

const frequency = () => fill({
  always: `Mete drinks milk every single morning. He ---- drinks milk in the morning.
    The sun ---- rises in the east.
    Our teacher is never late. She ---- comes on time.
    I love my dog. I ---- feed it, every single day.
    My mother ---- locks the door at night. She never forgets it.
    Seven days a week, Nur gets up at six. She ---- gets up early.
    Ada goes to school on foot five days out of five. She ---- walks to school.
    My grandfather ---- tells the truth. He never lies.
    It ---- snows here in January, every year.
    Our dog ---- barks at the postman. It happens every day.`,
  never: `I ---- eat meat. I’m a vegetarian.
    Elif can’t swim, so she ---- goes into deep water.
    My brother hates coffee. He ---- drinks it.
    We ---- go to school on Sundays. The school is closed.
    Penguins ---- fly.
    I’m afraid of snakes, so I ---- touch them.
    My father ---- smokes. He says it is very bad for you.
    Our cat is very quiet. It ---- makes any noise.
    It ---- snows in the Sahara in summer.
    Demir is a good friend. He ---- tells my secrets to other people.`,
  sometimes: `I walk to school on Mondays, but I take the bus on other days. I ---- walk to school.
    My sister cooks two or three times a month. She ---- cooks.
    We eat out on some Saturdays, not on all of them. We ---- eat out.
    Berk usually plays football, but on some days he plays tennis. He ---- plays tennis.
    It rains on some days in July, not on all days. It ---- rains in July.
    Some evenings I read, and some evenings I watch TV. I ---- read in the evening.`,
  'how often': `---- do you play tennis?//Twice a week.
    ---- does your mother go shopping?//Every Saturday.
    ---- do you visit your aunt?//Once a month.
    ---- does Kerem wash his car?//Never!
    ---- do they go camping?//Three times a year.
    ---- do you wash your hair?//Every two days.`
}, { always: ['never', 'sometimes', 'today'], never: ['always', 'usually', 'often'], sometimes: ['always', 'never', 'every'], 'how often': ['how old', 'how many', 'how much'] }, {
  always: 'İş her seferinde yapılıyor: “always” (her zaman).', never: 'İş hiç yapılmıyor: “never” (asla). “never” ile fiil olumlu kalır.', sometimes: 'İş ara sıra yapılıyor: “sometimes” (bazen).', 'how often': 'Cevap ne kadar sık yapıldığını söylüyor. Sıklığı “How often” ile sorarız.'
});

const NOW = 'Şu anda olan bir iş anlatılıyor. Şimdiki zaman “am / is / are + fiil-ing” ile kurulur: “*”.';
const progressive = () => [
  ...rows(NOW, `Look! The baby ---- at you.|is smiling|smile|are smiling|smiling
    I ---- my homework now.|am doing|do|is doing|doing
    My parents ---- dinner at the moment.|are cooking|cooks|is cooking|cooking
    Listen! Somebody ---- at the door.|is knocking|knock|are knocking|knocking
    We ---- a film now. Please be quiet.|are watching|watches|is watching|watching
    The dog ---- in the garden now.|is running|run|are running|running
    They ---- football at the moment.|are playing|plays|is playing|playing
    Look at Ege! He ---- a tree.|is climbing|climb|are climbing|climbing
    It ---- now. Take your umbrella.|is raining|rain|are raining|raining
    My sister ---- on the phone right now.|is talking|talk|are talking|talking`),
  ...rows('Fiil “-ing” almış; şimdiki zamanda önüne özneye uygun “am / is / are” gelir. Burada “*” gelir.', `I ---- reading a magazine now.|am|is|are|do
    ---- you listening to me?|Are|Is|Do|Does
    What ---- your brother doing?|is|are|does|do
    The children ---- sleeping now.|are|is|do|does
    She ---- wearing a red coat today.|is|are|does|do
    We ---- not playing now. We are resting.|are|is|do|does
    ---- it snowing outside?|Is|Are|Does|Do
    Where ---- they going?|are|is|do|does
    The birds ---- singing in the tree.|are|is|do|does
    ---- your mother working today?|Is|Are|Does|Do`),
  ...rows('“am / is / are” sözcüğünden sonra fiil “-ing” alır. Doğru yazılışı “*”.', `Grandpa is ---- a letter.|writing|writes|write|writeing
    My friends are ---- in the pool.|swimming|swims|swim|swiming
    Look! The cat is ---- the milk.|drinking|drinks|drink|drinkking
    We are ---- a cake for Dad.|making|makes|make|makeing
    The bus is ----. Let’s run!|coming|comes|come|comeing
    Aslı is ---- her bike in the park.|riding|rides|ride|rideing
    They are ---- on the beach.|running|runs|run|runing
    Dad is ---- the car.|washing|washes|wash|washeing`),
  ...rows('Şimdiki zamanda olumsuz cümle “am not / isn’t / aren’t” ile kurulur. Burada “*” gelir.', `My brother ---- studying. He is playing a game.|isn’t|aren’t|doesn’t|don’t
    I ---- watching TV. You can turn it off.|am not|isn’t|don’t|aren’t
    They ---- working today. It’s a holiday.|aren’t|isn’t|don’t|doesn’t
    It ---- raining now. We can go out.|isn’t|aren’t|doesn’t|don’t`)
];

const presentMix = () => [
  ...rows('“now, look, at the moment” gibi sözler işin şu anda yapıldığını gösterir. Şimdiki zaman kullanılır: “*”.', `Look! Grandma ---- in the sea.|is swimming|swims|swim|are swimming
    Where is Ali?//He ---- to school now.|is going|goes|go|are going
    I can’t talk now. We ---- dinner.|are eating|eat|eats|is eating
    Look out of the window! It ----.|is snowing|snows|snow|are snowing
    My father is busy. He ---- the car at the moment.|is washing|washes|wash|are washing
    I ---- a blue shirt today.|am wearing|wear|wears|is wearing
    Shh! They ---- chess right now.|are playing|play|plays|is playing
    Speak quietly. Your grandfather ---- now.|is sleeping|sleeps|sleep|are sleeping
    Look at that lion! It ---- a bone.|is eating|eats|eat|are eating
    What ---- now, Efe?|are you doing|do you do|does he do|is he doing
    Where is Mrs. Tan?//She ---- class 5-A at the moment.|is teaching|teaches|teach|are teaching
    My parents can’t hear you. They ---- the news right now.|are watching|watch|watches|is watching
    She usually drinks tea, but now she ---- milk.|is drinking|drinks|drink|are drinking
    Look! Two birds ---- a nest in our tree.|are building|build|builds|is building
    Hurry up! Look, the bus ---- without us!|is leaving|leaves|leave|are leaving
    Look! My sister ---- towards us.|is coming|comes|come|are coming`),
  ...rows('“every day, usually, always” gibi sözler alışkanlığı gösterir. Genel gerçekler de geniş zamanla söylenir: “*”.', `Grandma ---- in the sea every summer.|swims|is swimming|swim|are swimming
    My brother ---- to school by bus every day.|goes|is going|go|are going
    We always ---- pizza on Fridays.|eat|are eating|eats|is eating
    It usually ---- in April.|rains|is raining|rain|are raining
    My father ---- the car every Sunday.|washes|is washing|wash|are washing
    I ---- a uniform at school every day.|wear|am wearing|wears|is wearing
    They often ---- chess after school.|play|are playing|plays|is playing
    The baby always ---- after lunch.|sleeps|is sleeping|sleep|are sleeping
    Lions ---- meat.|eat|are eating|eats|is eating
    What ---- every Sunday, Efe?|do you do|are you doing|does you do|is he doing
    Mrs. Tan ---- maths at our school every Monday.|teaches|is teaching|teach|are teaching
    My parents ---- the news every night.|watch|are watching|watches|is watching
    She usually ---- tea, but today she is drinking coffee.|drinks|is drinking|drink|are drinking
    Birds ---- nests in spring every year.|build|are building|builds|is building
    The Earth ---- around the Sun.|goes|is going|go|are going
    My sister never ---- late.|comes|is coming|come|are coming`)
];

const goingTo = () => [
  ...rows('Gelecek planı “am / is / are + going to” ile söylenir. Bu özneyle “*” kullanılır.', `I ---- going to visit my aunt tomorrow.|am|is|are|do
    We ---- going to have a picnic on Sunday.|are|is|am|do
    My brother ---- going to buy a new bike.|is|are|am|does
    They ---- going to stay at a hotel next week.|are|is|am|do
    ---- you going to come to my party?|Are|Is|Do|Does
    ---- Ece going to sing tonight?|Is|Are|Does|Do
    It’s very cloudy. It ---- going to rain.|is|are|am|does
    What ---- you going to do at the weekend?|are|is|do|does
    When ---- he going to call us?|is|are|does|do
    My parents ---- going to paint the kitchen next month.|are|is|am|do
    Where ---- they going to meet tomorrow?|are|is|do|does
    The shop ---- going to close in ten minutes.|is|are|am|does`),
  ...rows('“going to” kalıbından sonra fiil yalın gelir: “*”.', `I’m going to ---- a cake tomorrow.|make|makes|making|to make
    She is going to ---- her friends after school.|meet|meets|meeting|to meet
    We are going to ---- a film tonight.|watch|watches|watching|to watch
    He is going to ---- tennis on Saturday.|play|plays|playing|to play
    They are going to ---- to Rome next summer.|fly|flies|flying|to fly
    Are you going to ---- this book?|read|reads|reading|to read
    My father is going to ---- dinner tonight.|cook|cooks|cooking|to cook
    I’m going to ---- a letter to my grandmother.|write|writes|writing|to write`),
  ...rows('Plan yaptığımız bir işi “be going to + fiil” ile söyleriz; “to” unutulmaz.', `We are ---- travel by train next week.|going to|go to|going|goes to
    Mert is ---- learn French next year.|going to|goes to|go|going
    I’m ---- clean my room this afternoon.|going to|go to|going|goes to
    Are they ---- play outside?|going to|go to|going|goes to`),
  ...rows('Bir şeyin yapılmayacağını “am not / isn’t / aren’t + going to” ile söyleriz. Burada “*” gelir.', `I ---- going to eat this soup. It’s too salty.|am not|isn’t|aren’t|don’t
    My sister ---- going to come with us. She is ill.|isn’t|aren’t|doesn’t|don’t
    We ---- going to swim today. The water is cold.|aren’t|isn’t|don’t|doesn’t
    It ---- going to rain. The sky is clear.|isn’t|aren’t|doesn’t|don’t`),
  ...rows('Soru “am / is / are” ile başlayınca kısa cevap da onunla biter: “*”.', `Are you going to study tonight?//Yes, I ----.|am|do|are|is
    Is he going to help us?//Yes, he ----.|is|does|are|do
    Are they going to leave now?//No, they ----.|aren’t|don’t|isn’t|doesn’t
    Is it going to snow?//No, it ----.|isn’t|doesn’t|aren’t|don’t`)
];

const can = () => fill({
  can: `Dolphins ---- swim very fast.
    My sister is only three, but she ---- count to a hundred!
    I speak German, so I ---- help the German tourists.
    Eagles ---- fly very high.
    You ---- use my pen. Here you are.
    Cem is a good cook. He ---- make delicious pasta.
    Kangaroos ---- jump very high.
    Yes, you ---- go out, but come back at six.
    My grandmother ---- play the violin. I love her music.
    A cheetah ---- run very fast.
    You ---- sit here. This chair is empty.
    Parrots ---- talk like people.
    The door isn’t locked. We ---- go in.
    I’ve got a car, so I ---- take you home.
    Of course you ---- borrow my book. Take it!
    Don’t worry, I ---- carry this bag. It isn’t heavy.`,
  'can’t': `Fish ---- walk.
    I ---- reach the top shelf. It’s too high.
    My baby brother ---- talk. He is only six months old.
    Ostriches are birds, but they ---- fly.
    You ---- park here. Look at the sign!
    Where are my keys? I ---- find them.
    He has a broken leg, so he ---- run.
    It’s very dark. I ---- see anything.
    You ---- go out now. It’s too late.
    This box is too heavy. She ---- lift it.
    We ---- hear you. Please speak up.
    Elephants are very heavy. They ---- jump.
    Sorry, I ---- come to your party. I’m ill.
    Cats ---- read.
    You ---- take photos here. It isn’t allowed.
    My grandfather ---- read without his glasses. He needs them.`
}, others(['can', 'can’t'], ['is', 'are']), { can: 'Yapabildiği ya da izin verildiği anlatılıyor: “can”.', 'can’t': 'Yapamadığı ya da izin verilmediği anlatılıyor: “can’t”.' });

const must = () => fill({
  must: `You ---- stop at the red light.
    Students ---- wear a uniform at this school. It’s a rule.
    We ---- wash our hands before meals.
    You ---- wear a helmet when you ride a motorbike.
    It’s late. I ---- go home now.
    You ---- be quiet in the hospital.
    The baby is hungry. We ---- feed her.
    We ---- protect nature.
    I have an exam tomorrow. I ---- study.
    You ---- drink a lot of water on hot days.
    Drivers ---- be careful near schools.
    The room is very dirty. We ---- clean it.
    You ---- brush your teeth before bed.
    We ---- buy a ticket before we get on the train.
    You’re very ill. You ---- see a doctor.
    You ---- tell the truth. Don’t lie to your parents.`,
  'mustn’t': `You ---- touch the hot oven!
    We ---- throw rubbish on the ground.
    You ---- eat in the library.
    You ---- cross the road when the light is red.
    We ---- waste water.
    You ---- play with fire. It’s dangerous.
    Visitors ---- feed the animals at the zoo.
    You ---- be late for the exam.
    You ---- use your phone in the cinema.
    We ---- pick the flowers in the park.
    You ---- swim here. There are sharks!
    We ---- make fun of other people.
    You ---- open this letter. It isn’t yours.
    Children ---- drive cars.
    You ---- shout in the museum.
    Drivers ---- use their phones in traffic.`
}, others(['must', 'mustn’t'], ['is', 'are']), { must: 'Yapılması gereken bir şey ya da kural anlatılıyor: “must”.', 'mustn’t': 'Yasak ya da yapılmaması gereken bir şey anlatılıyor: “mustn’t”.' });

const should = () => fill({
  should: `You look sleepy. You ---- get some rest.
    It’s cold outside. You ---- wear a coat.
    Your hair is too long. You ---- go to the barber.
    He has a toothache. He ---- see a dentist.
    You ---- eat more fruit. It’s good for you.
    We ---- help old people.
    The film is great. You ---- see it!
    Your room is a mess. You ---- tidy it.
    You are ill. You ---- drink a lot of water.
    She wants to speak English well. She ---- practise every day.
    It’s a long trip. We ---- take some sandwiches.
    Your sister is crying because of you. You ---- say sorry.
    Your shoes are old. You ---- buy new ones.
    We are lost. We ---- ask for help.
    The sun is strong. We ---- use sunscreen.
    He is always late. He ---- get up earlier.`,
  'shouldn’t': `You ---- eat so many sweets. They are bad for your teeth.
    You have a cold. You ---- go swimming.
    We ---- watch TV all day.
    This cake is for our guests. He ---- eat it now.
    You ---- stay up late. You have school tomorrow.
    She has a sore throat. She ---- shout.
    You ---- read in the dark. It’s bad for your eyes.
    We ---- laugh at people.
    Your back hurts. You ---- carry that heavy bag.
    You ---- drink cola every day. It isn’t healthy.
    It’s raining. We ---- walk without an umbrella.
    You ---- skip breakfast. It’s an important meal.
    He ---- drive so fast. It’s dangerous.
    You ---- be rude to your friends.
    The soup is very hot. You ---- drink it now.
    You ---- spend all your money in one day.`
}, others(['should', 'shouldn’t'], ['is', 'are']), { should: 'Yapılması iyi olan bir şey öneriliyor: “should” (-meli, -malı).', 'shouldn’t': 'Yapılmaması iyi olan bir şey söyleniyor: “shouldn’t” (-memeli, -mamalı).' });

const imperatives = () => [
  ...rows('Birine ne yapacağını söylerken cümle yalın fiille başlar: “*”.', `---- the door, please. It’s cold.|Close|Closes|Closing|To close
    ---- your hand before you speak.|Raise|Raises|Raising|To raise
    ---- quiet! The baby is sleeping.|Be|Is|Are|Being
    ---- your coat. It’s snowing.|Put on|Puts on|Putting on|To put on
    ---- your homework before dinner.|Do|Does|Doing|To do
    ---- to your teacher, please.|Listen|Listens|Listening|To listen
    ---- careful! The floor is wet.|Be|Is|Are|Being
    ---- left at the bank.|Turn|Turns|Turning|To turn
    ---- me your name, please.|Tell|Tells|Telling|To tell
    ---- your books to page ten.|Open|Opens|Opening|To open
    ---- your hands. They are dirty.|Wash|Washes|Washing|To wash
    ---- up! We are late.|Hurry|Hurries|Hurrying|To hurry
    ---- the answer on the board, Nil.|Write|Writes|Writing|To write
    ---- down, please. The lesson is starting.|Sit|Sits|Sitting|To sit
    ---- this medicine twice a day.|Take|Takes|Taking|To take
    ---- for me! I’m coming.|Wait|Waits|Waiting|To wait`),
  ...lines(`run|---- in the corridor! Walk slowly.
    shout|---- here! The baby is asleep.
    touch|---- the dog. It bites!
    be|---- late. The bus leaves at eight.
    forget|---- your umbrella. It’s raining.
    walk|---- on the grass. Look at the sign!
    drink|---- that water. It’s dirty.
    be|---- afraid. The dog is friendly.
    leave|---- your bag on the stairs. Somebody can fall.
    drive|---- so fast, Dad. It’s dangerous.
    eat|---- this cake now. It’s for our guests.
    open|---- the window. It’s very cold.
    write|---- on the walls. It’s forbidden.
    throw|---- rubbish out of the window. Use the bin.
    take|---- my pencil without asking. I don’t like it.
    play|---- with matches. It’s dangerous.`).map(l => {
    const [v, s] = l.split('|');
    return { s, ok: `Don’t ${v}`, no: [cap(v), `Doesn’t ${v}`, `Not ${v}`], explain: `Birine bir şeyi yapmamasını söylerken cümle “Don’t + yalın fiil” ile başlar: “Don’t ${v}”.`, tpl: 'don’t' };
  })
];

const questions = () => fill({
  what: `---- is your favourite colour?//It’s green.
    ---- do you do at weekends?//I ride my bike.
    ---- is in your bag?//A book and an apple.
    ---- are you eating?//A cheese sandwich.
    ---- does your father do?//He is a pilot.`,
  who: `---- is that girl?//She is my cousin.
    ---- is your English teacher?//Mrs. Aksu.
    ---- is knocking on the door?//It’s Grandpa.
    ---- do you live with?//With my parents.
    ---- can open this jar?//I can!`,
  where: `---- is the post office?//It’s next to the bank.
    ---- do you live?//In Eskişehir.
    ---- are my shoes?//Under your bed.
    ---- does your aunt work?//At a hospital.
    ---- are you going?//To the library.`,
  when: `---- is your birthday?//It’s in June.
    ---- do the schools open?//In September.
    ---- do you play tennis?//On Fridays.
    ---- is the concert?//On Saturday evening.
    ---- are you going to visit us?//Next week.`,
  why: `---- are you crying?//Because my toy is broken.
    ---- is she at home today?//Because she is ill.
    ---- do you like winter?//Because I love snow.
    ---- are you running?//Because I’m late.
    ---- is the shop closed?//Because it’s Sunday.`,
  how: `---- do you go to school?//By bus.
    ---- are you today?//I’m fine, thanks.
    ---- old is your brother?//He is six.
    ---- many pets have you got?//Two.`,
  'what time': `---- do you get up?//At seven o’clock.
    ---- does the lesson start?//At ten past nine.
    ---- is it?//It’s half past four.`
}, { what: ['who', 'where', 'when'], who: ['where', 'when', 'how'], where: ['who', 'when', 'why'], when: ['where', 'who', 'why'], why: ['when', 'where', 'who'], how: ['what', 'who', 'when'], 'what time': ['how many', 'how often', 'whose'] }, {
  what: 'Cevap bir şeyi ya da yapılan işi söylüyor: “What” (Ne).', who: 'Cevap bir kişiyi söylüyor: “Who” (Kim).', where: 'Cevap bir yeri söylüyor: “Where” (Nerede, nereye).', when: 'Cevap bir zamanı söylüyor: “When” (Ne zaman).',
  why: 'Cevap “Because” ile başlıyor ve nedeni söylüyor: “Why” (Neden).', how: 'Nasıl olduğu, yaş ya da sayı “How” ile sorulur: How, How old, How many.', 'what time': 'Cevap saati söylüyor: “What time” (Saat kaç, saat kaçta).'
});

const likeIng = () => [
  ...lines(`I like ---- in the sea.|swimming|swim|swims
    My brother loves ---- chess.|playing|play|plays
    We enjoy ---- songs together.|singing|sing|sings
    She hates ---- early.|getting up|get up|gets up
    My father likes ---- pasta.|cooking|cook|cooks
    They love ---- their bikes in the park.|riding|ride|rides
    Do you like ---- pictures?|drawing|draw|draws
    I don’t like ---- the dishes.|washing|wash|washes
    My sister enjoys ---- to music.|listening|listen|listens
    Ege dislikes ---- vegetables.|eating|eat|eats
    We love ---- in the forest.|camping|camp|camps
    My grandparents like ---- in the garden.|working|work|works
    Does she like ---- tea?|drinking|drink|drinks
    I hate ---- for the bus.|waiting|wait|waits
    Our cat loves ---- on my bed.|sleeping|sleep|sleeps
    He enjoys ---- photos of birds.|taking|take|takes
    My cousins like ---- films.|watching|watch|watches
    I love ---- my grandmother.|visiting|visit|visits
    Mira doesn’t like ---- alone.|being|be|is
    They enjoy ---- in the snow.|running|run|runs`).map(l => {
    const [s, ok, base, third] = l.split('|');
    return { s, ok, no: [base, third, 'to ' + ok], explain: `“like, love, enjoy, hate” sözcüklerinden sonra gelen fiil “-ing” alır: “${ok}”.`, tpl: 'ing' };
  }),
  ...rows('Sevip sevmediğimizi geniş zamanla söyleriz; fiil özneye göre değişir. Burada “*” gelir.', `My sister ---- dancing.|likes|like|liking|to like
    I ---- getting wet. I always take an umbrella.|hate|hates|hating|to hate
    ---- you like skating?|Do|Does|Are|Is
    ---- your brother enjoy fishing?|Does|Do|Is|Are
    We ---- like shopping. It’s boring.|don’t|doesn’t|aren’t|isn’t
    Kerem ---- like singing. He is shy.|doesn’t|don’t|isn’t|aren’t
    My friends ---- playing hide and seek.|love|loves|loving|to love
    Ada ---- writing poems. She writes every day.|enjoys|enjoy|enjoying|to enjoy
    Do you like painting?//Yes, I ----.|do|am|does|is
    Does he like running?//No, he ----.|doesn’t|don’t|isn’t|aren’t
    What ---- you like doing at weekends?|do|does|are|is
    My parents ---- travelling by train.|like|likes|liking|to like`)
];

const comparatives = () => [
  ...rows('“than” iki şeyin karşılaştırıldığını gösterir. Kısa sıfatlar “-er” alır, uzun sıfatların önüne “more” gelir: “*”.', `My father is ---- than my mother.|taller|tall|tallest|more tall
    A horse is ---- than a dog.|bigger|big|biggest|more big
    Summer is ---- than spring.|hotter|hot|hottest|more hot
    This exercise is ---- than the last one.|easier|easy|easiest|easyer
    Gold is ---- than silver.|more expensive|expensive|most expensive|expensiver
    My new bed is ---- than my old bed.|softer|soft|softest|more soft
    A plane is ---- than a train.|faster|fast|fastest|more fast
    This film is ---- than that one.|more interesting|interesting|most interesting|interestinger
    My grandfather is ---- than my father.|older|old|oldest|more old
    The red box is ---- than the blue box.|heavier|heavy|heaviest|heavyer
    A snail is ---- than a cat.|slower|slow|slowest|more slow
    This dress is ---- than the other one.|more beautiful|beautiful|most beautiful|beautifuler
    Our flat is ---- than your house.|smaller|small|smallest|more small
    Maths is ---- than art for me.|more difficult|difficult|most difficult|difficulter
    The city is ---- than the village.|noisier|noisy|noisiest|noisyer
    January is ---- than April.|colder|cold|coldest|more cold
    My hair is ---- than my sister’s hair.|longer|long|longest|more long
    Walking is ---- than driving.|healthier|healthy|healthiest|healthyer
    The shopping centre is ---- than the small shop.|more crowded|crowded|most crowded|crowdeder
    This clown is ---- than that one.|funnier|funny|funniest|funnyer
    This road is ---- than that one. Two buses can pass.|wider|wide|widest|more wide
    Ada is ten and Ege is eight. Ege is ---- than Ada.|younger|young|youngest|more young
    Lions are ---- than rabbits.|more dangerous|dangerous|most dangerous|dangerouser
    My knife is ---- than yours.|sharper|sharp|sharpest|more sharp`),
  ...rows('Bazı sıfatlar kurala uymaz: good → better, bad → worse. Burada “*” gelir.', `Your English is ---- than mine.|better|good|best|gooder
    Today’s weather is ---- than yesterday’s. It’s raining a lot.|worse|bad|worst|badder`),
  ...rows('Karşılaştırırken “-den, -dan” anlamında “than” kullanılır.', `A lion is stronger ---- a wolf.|than|then|that|from
    My bag is newer ---- your bag.|than|then|that|from
    Tea is cheaper ---- coffee here.|than|then|that|of
    The sea is more beautiful ---- the pool.|than|then|that|of
    My mum is younger ---- my dad.|than|then|that|from
    This book is thicker ---- that one.|than|then|from|of`)
];

const superlatives = () => [
  ...rows('Bir grubun içinde “en …” olan anlatılıyor. Kısa sıfatlar “the …-est”, uzun sıfatlar “the most …” olur: “*”.', `My uncle is ---- person in our family.|the tallest|taller|tall|the most tall
    August is ---- month of the year here.|the hottest|hotter|hot|the most hot
    This is ---- hotel in the city.|the most expensive|more expensive|expensive|the expensivest
    The elephant is ---- animal on land.|the heaviest|heavier|heavy|the heavyest
    The Nile is one of ---- rivers in the world.|the longest|longer|long|the most long
    February is ---- month of the year.|the shortest|shorter|short|the most short
    This is ---- question in the exam. Nobody can answer it.|the most difficult|more difficult|difficult|the difficultest
    My grandmother is ---- person in my family. She is 92.|the oldest|older|old|the most old
    Vatican City is ---- country in the world.|the smallest|smaller|small|the most small
    The turtle is ---- animal in this race.|the slowest|slower|slow|the most slow
    This is ---- park in our town. Everybody loves it.|the most beautiful|more beautiful|beautiful|the beautifulest
    Mert is ---- boy in the class. He always makes us laugh.|the funniest|funnier|funny|the funnyest
    This is ---- shop in our street. A pen is only five liras.|the cheapest|cheaper|cheap|the most cheap
    The lion is ---- animal in the zoo.|the most dangerous|more dangerous|dangerous|the dangerousest
    Which is ---- mountain in Türkiye?//Mount Ağrı.|the highest|higher|high|the most high
    My baby brother is ---- person at home. He is only one.|the youngest|younger|young|the most young
    This is ---- book in the library. It has 1,500 pages.|the thickest|thicker|thick|the most thick
    The café is ---- place in the town. It’s always full.|the most crowded|more crowded|crowded|the crowdedest
    Today is ---- day of the year. It’s minus fifteen degrees!|the coldest|colder|cold|the most cold
    She is ---- runner in the school. Nobody can catch her.|the fastest|faster|fast|the most fast
    This is ---- exercise in the book. I can do it in a minute.|the easiest|easier|easy|the easyest
    She is ---- singer in the country. Everybody knows her.|the most famous|more famous|famous|the famousest`),
  ...rows('Bazı sıfatlar kurala uymaz: good → the best, bad → the worst. Burada “*” gelir.', `Duru is ---- player in our team.|the best|better|good|the goodest
    This is ---- day of my life! I’m so sad.|the worst|worse|bad|the baddest`),
  ...rows('“of all” ya da “of the five” bir grubun tamamını gösterir; “en …” anlamında “the *” deriz.', `My sister is the ---- of the four children.|tallest|taller|tall|most tall
    This pizza is the ---- of all!|best|better|good|goodest
    Which planet is the ---- of all?|biggest|bigger|big|most big
    Of the three bags, the red one is the ----.|lightest|lighter|light|most light
    This story is the ---- of all.|most interesting|more interesting|interesting|interestingest
    Ali is the ---- of the five brothers.|oldest|older|old|most old
    Of all the rooms, this one is the ----.|darkest|darker|dark|most dark
    The blue dress is the ---- of all.|most stylish|more stylish|stylish|stylishest`)
];

const timeWords = () => fill({
  in: `My birthday is ---- July.
    It snows ---- winter.
    We drink tea ---- the morning.
    The school opens ---- September.
    I was born ---- 2015.
    Flowers open ---- spring.
    They watch TV ---- the evening.
    We go to the beach ---- summer.
    The shop is closed ---- the afternoon.
    Republic Day is ---- October.
    This castle is very old. They built it ---- 1450.`,
  on: `We have PE ---- Monday.
    The party is ---- 5 May.
    I don’t get up early ---- Sundays.
    My exam is ---- Thursday morning.
    Children’s Day is ---- 23 April.
    She goes to the dentist ---- Friday.
    We give flowers to our mothers ---- Mother’s Day.
    The film is ---- Saturday evening.
    Our trip is ---- 12 June.
    I visit my aunt ---- Tuesdays.
    They have a picnic ---- sunny days.`,
  at: `The lesson starts ---- nine o’clock.
    I go to bed ---- half past nine.
    We eat lunch ---- noon.
    The stars shine ---- night.
    The train leaves ---- 10:45.
    My father comes home ---- six o’clock.
    The baby wakes up ---- midnight.
    School finishes ---- quarter past three.
    What are you doing ---- the moment?
    We have a break ---- ten to eleven.`
}, others(['in', 'on', 'at'], ['of']), { in: 'Ay, mevsim, yıl ve günün bölümlerinden (morning, evening) önce “in” gelir.', on: 'Gün ve tarihlerden önce “on” gelir.', at: 'Saatlerden ve “night, noon, midnight, the moment” sözcüklerinden önce “at” gelir.' });

const placeWords = () => fill({
  in: `The milk is cold because it is ---- the fridge.
    The fish is swimming ---- the water.
    Open your bag. Your book is ---- it.
    There is a letter ---- the envelope. Open it and read.`,
  on: `The picture is hanging ---- the wall.
    Put the plates ---- the table. We are going to eat.
    The cat is sitting ---- the roof.
    There is a big hat ---- his head.`,
  under: `The dog is hiding ---- the bed. I can only see its tail.
    The boat is going ---- the bridge.
    My slippers are ---- the chair, on the floor.
    It’s raining. Let’s stand ---- that umbrella.`,
  'next to': `My best friend sits ---- me in class. We share a desk.
    The bakery is ---- the bank. They are side by side.
    Come and sit ---- me, please. There is a free chair here.
    My chair is ---- my sister’s chair. We sit side by side.`,
  between: `B is ---- A and C in the alphabet.
    The number eight is ---- seven and nine.
    I’m sitting ---- my mother and my father.
    Our house is ---- the bank and the school.`,
  behind: `I can’t see the sun. It is ---- the clouds.
    The boy is hiding ---- the door. Nobody can see him.
    We can’t see the garden from the street because it is ---- the house.
    There is a tall man in front of me, so I am ---- him.`,
  'in front of': `I can’t see the board. A tall boy is sitting ---- me.
    The teacher is standing ---- the class. All the students can see her.
    I am behind you in the queue, so you are ---- me.
    Dad parks the car ---- the house, not behind it.`,
  opposite: `The school is ---- the park. They face each other across the road.
    We sit face to face at the table. She sits ---- me.
    The shop is on the other side of the street. It is ---- my house.
    The two hotels look at each other across the square. The Star Hotel is ---- the Moon Hotel.`
}, { in: ['on', 'between', 'opposite'], on: ['in', 'between', 'opposite'], under: ['on', 'between', 'opposite'], 'next to': ['in', 'on', 'between'], between: ['on', 'under', 'in'], behind: ['in front of', 'on', 'between'], 'in front of': ['behind', 'under', 'between'], opposite: ['in', 'on', 'between'] }, {
  in: 'Bir şeyin içinde olduğu anlatılıyor: “in”.', on: 'Bir yüzeyin üstünde olduğu anlatılıyor: “on”.', under: 'Altında olduğu anlatılıyor: “under”.', 'next to': 'Yanında olduğu anlatılıyor: “next to”.',
  between: 'İki şeyin arasında olduğu anlatılıyor: “between … and …”.', behind: 'Arkasında olduğu anlatılıyor: “behind”.', 'in front of': 'Önünde olduğu anlatılıyor: “in front of”.', opposite: 'Karşısında olduğu anlatılıyor: “opposite”.'
});

module.exports = { articles, someAny, muchMany, thereIs, thisThat, subject, object, possessive, whose, haveGot, toBe, simplePresent, frequency, progressive, presentMix, goingTo, can, must, should, imperatives, questions, likeIng, comparatives, superlatives, timeWords, placeWords };
