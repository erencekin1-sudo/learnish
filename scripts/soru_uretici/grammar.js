/* Dilbilgisi soruları: cümlelerin tamamı bu proje için yazıldı. build.js çağırır.
 * Her satırda tek boşluk (----) vardır ve bağlam tek doğru şık bırakır; cümle eklerken bunu koru. */
'use strict';
const G = require('./js/generator-engine.js');
const T = require('./grammar-topics.js');
const SENTENCE = 'Which of the following completes the sentence?', TALK = 'Which of the following completes the conversation?';
const text = t => ({ kind: 'situation', text: t });
const talk = (a, b) => ({ kind: 'bubbles', turns: [{ speaker: 'A', side: 'left', text: a }, { speaker: 'B', side: 'right', text: b }] });
const cap = s => s[0].toUpperCase() + s.slice(1);

function whichOne() {
  const one = [['scarf', 'red', 'blue'], ['mug', 'big', 'small'], ['kite', 'green', 'purple'], ['umbrella', 'yellow', 'black'], ['lamp', 'tall', 'short'], ['notebook', 'thick', 'thin'], ['bicycle', 'silver', 'orange'], ['cap', 'white', 'grey'], ['towel', 'pink', 'brown'], ['suitcase', 'heavy', 'light']];
  const many = [['gloves', 'woollen', 'leather'], ['socks', 'long', 'short'], ['boots', 'brown', 'black'], ['balloons', 'orange', 'blue'], ['stickers', 'round', 'square'], ['crayons', 'thick', 'thin'], ['trainers', 'white', 'red'], ['cushions', 'soft', 'hard'], ['marbles', 'big', 'small'], ['slippers', 'yellow', 'green']];
  const out = [];
  one.forEach(([n, x, y]) => {
    out.push({ tpl: 'which-one', visual: talk(`There is a ${x} ${n} and a ${y} ${n} here. ---- is yours?`, `The ${x} one.`), stem: TALK, ok: 'Which one', no: ['Which ones', 'Who', 'How many'], explain: `Tek bir eşya soruluyor ve fiil “is”. Bu yüzden “Which one” (Hangisi) deriz.` });
    out.push({ tpl: 'the-one', visual: talk(`Which ${n} do you like?`, `I like the ${y} ----.`), stem: TALK, ok: 'one', no: ['ones', 'it', 'them'], explain: `“${n}” tekil. Aynı ismi tekrar etmemek için “one” deriz.` });
  });
  many.forEach(([n, x, y]) => {
    out.push({ tpl: 'which-ones', visual: talk(`I can see some ${x} ${n} and some ${y} ${n}. ---- are yours?`, `The ${y} ones.`), stem: TALK, ok: 'Which ones', no: ['Which one', 'Who', 'How much'], explain: `Birden çok eşya soruluyor ve fiil “are”. Bu yüzden “Which ones” (Hangileri) deriz.` });
    out.push({ tpl: 'the-ones', visual: talk(`Which ${n} do you want?`, `I want the ${x} ----.`), stem: TALK, ok: 'ones', no: ['one', 'it', 'they'], explain: `“${n}” çoğul. Aynı ismi tekrar etmemek için “ones” deriz.` });
  });
  return out;
}

function people() {
  const why = {
    someone: 'Kim olduğu belli olmayan bir kişiden söz ediliyor. Olumlu cümlede “someone” (birisi) deriz.',
    anyone: 'Cümle olumsuz (“not”). Olumsuz cümlede “anyone” (hiç kimse) deriz.',
    everyone: 'Bütün kişilerden söz ediliyor. “everyone” herkes demektir.',
    'no one': 'Hiç kimseden söz edilmiyor ama fiil olumlu. Bu yüzden “no one” (hiç kimse) deriz.'
  };
  const S = {
    someone: ['Listen! ---- is knocking on the door. Can you open it?', 'There is ---- in the garden. I can hear footsteps.', '---- left this umbrella on the bus. Let’s give it to the driver.', 'I can’t lift this box alone. I need ---- strong to help me.', '---- is calling you, Mert. It is your grandmother.', 'My ruler isn’t on my desk. ---- has got it, but I don’t know who.', 'I met ---- from Canada today. Her name is Olivia.', '---- ate my sandwich! Was it you, Kaan?'],
    anyone: ['It is very quiet. There isn’t ---- in the classroom.', 'This town is new for me. I don’t know ---- here, not even one person.', 'The park is empty. I can’t see ---- on the swings.', 'Ece didn’t talk to ---- at the party. She sat alone all evening.', 'The shop is closed. There isn’t ---- behind the counter.', 'Dad called us, but there wasn’t ---- at home to answer the phone.', 'Selin wants to do the puzzle alone. She doesn’t want ---- to help her, not even her brother.', 'We waited for an hour, but there wasn’t ---- at the bus stop except us.'],
    everyone: ['---- in our class likes the new teacher. All the students are happy.', 'The film was so funny that ---- laughed. All the seats were shaking!', 'All the chairs are full. ---- is here, so we can start.', 'Mum baked ten biscuits for ten children, so ---- got one.', '---- in our school is wearing a costume today, the teachers too.', 'It started to rain and ---- ran inside. The garden was empty in a minute.', '---- in my family loves fish: my mum, my dad, my brother and I.', 'There are twenty students and twenty books. ---- has got a book, so we can start reading.'],
    'no one': ['---- was at home, so the phone rang and rang.', 'The question was very hard. ---- knew the answer, not even the teacher.', 'The cake is still on the table. ---- ate it.', '---- lives in that old house. It is empty.', '---- likes this soup. All the bowls are still full.', 'It is midnight. ---- is in the street and it is very quiet.', '---- came to the picnic because of the storm. I was all alone there.', 'I asked for help, but ---- helped me. I did it all alone.']
  };
  const words = Object.keys(S);
  return words.flatMap(w => S[w].map(s => {
    const f = /(^|[.!?] )----/.test(s) ? cap : x => x;
    return { tpl: w, visual: text(s), stem: SENTENCE, ok: f(w), no: words.filter(x => x !== w).map(f), explain: why[w] };
  }));
}

function will() {
  const S = {
    will: ['Take your umbrella. The sky is dark and it ---- rain soon.', 'Don’t worry about the exam. You studied hard, so you ---- pass it.', 'This book is wonderful. I’m sure you ---- love it.', 'Wear your coat, or you ---- be cold outside.', 'Hurry up, or we ---- miss the bus!', 'Scientists are building new rockets. They believe people ---- travel to Mars one day.', 'Grandma is at the station now. She ---- be here in ten minutes.', 'Don’t leave the ice cream in the sun, or it ---- melt.', 'The baby is very tired. I’m sure she ---- fall asleep quickly.', 'You broke Mert’s toy! He ---- be sad when he sees it.', 'You look cold. A cup of hot soup ---- make you feel better.'],
    'won’t': ['It is sunny all week, so it ---- rain at our picnic.', 'I’ve got a new alarm clock now. I promise I ---- be late again.', 'This bag is very strong. It ---- break easily.', 'Elif is ill today, so she ---- come to school.', 'The shop closes at six and it’s seven now. It ---- be open.', 'Don’t be afraid of the dog. It ---- hurt you.', 'This test is easy. It ---- take a long time.', 'The door is locked. It ---- open without a key.', 'Kaan doesn’t like fish, so he ---- eat the tuna sandwich.', 'I’m writing your phone number down, so I ---- forget it.', 'Our cat is very old and slow. It ---- catch that bird.']
  };
  const why = { will: 'Gelecekte olacağı düşünülen bir şey anlatılıyor. Yalın fiilden önce “will” gelir.', 'won’t': 'Gelecekte olmayacak bir şey anlatılıyor. “won’t”, “will not” demektir.' };
  const out = Object.keys(S).flatMap(w => S[w].map(s => ({ tpl: w, visual: text(s), stem: SENTENCE, ok: w, no: [w === 'will' ? 'won’t' : 'will', 'is', 'are'], explain: why[w] })));
  // [durum, teklif, bu duruma da uyabilecek tekliflerin sırası]
  const offers = [
    ['It’s very hot in this room.', 'I’ll open the window.', [1]], ['I’m really thirsty.', 'I’ll get you a glass of water.', [6]], ['These bags are too heavy for me.', 'I’ll carry one for you.', []],
    ['The phone is ringing.', 'I’ll answer it.', []], ['I don’t understand this maths question.', 'I’ll explain it to you.', [3]], ['It’s very dark in here.', 'I’ll turn on the light.', [0]],
    ['I’m hungry and there is no bread.', 'I’ll go to the bakery.', [1]], ['I haven’t got a pencil.', 'I’ll lend you mine.', [9]], ['The plants are very dry.', 'I’ll water them.', [1, 2]], ['I can’t find my glasses.', 'I’ll help you look for them.', [5, 7]]
  ];
  offers.forEach(([a, b, clash], i) => {
    const no = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => (i + k * 3) % 10).filter(k => k !== i && !clash.includes(k)).slice(0, 3).map(k => offers[k][1]);
    out.push({ tpl: 'offer', visual: talk(a, '----'), stem: TALK, ok: b, no, explain: `Konuşurken karar verip yardım teklif ederken “I’ll” kullanırız. Bu duruma uyan teklif: “${b}”` });
  });
  return out;
}

function tags() {
  const S = [
    ['Your brother plays the drums', 'doesn’t', 'he'], ['This bus goes to the city centre', 'doesn’t', 'it'], ['Defne speaks three languages', 'doesn’t', 'she'], ['Your grandfather lives in a village', 'doesn’t', 'he'],
    ['Penguins eat fish', 'don’t', 'they'], ['You walk to school', 'don’t', 'you'], ['Your cousins like pizza', 'don’t', 'they'], ['We need more paint', 'don’t', 'we'],
    ['Leo doesn’t eat meat', 'does', 'he'], ['Your sister doesn’t like spiders', 'does', 'she'], ['This shop doesn’t open on Sundays', 'does', 'it'],
    ['You don’t drink coffee', 'do', 'you'], ['Snakes don’t have legs', 'do', 'they'], ['They don’t live here', 'do', 'they'],
    ['It is a beautiful day', 'isn’t', 'it'], ['Your teacher is from Ankara', 'isn’t', 'she'], ['The museum is near the station', 'isn’t', 'it'],
    ['These shoes are expensive', 'aren’t', 'they'], ['You are in the chess club', 'aren’t', 'you'], ['The children are in the garden', 'aren’t', 'they'],
    ['The water isn’t cold', 'is', 'it'], ['Your friends aren’t tired', 'are', 'they'], ['Dolphins can jump high', 'can’t', 'they'], ['Your little brother can’t swim', 'can', 'he'],
    ['Your mother makes great cakes', 'doesn’t', 'she'], ['We don’t have a test today', 'do', 'we'], ['Your uncle can drive a bus', 'can’t', 'he'], ['Elephants can’t fly', 'can', 'they'],
    ['You aren’t angry', 'are', 'you'], ['This bag isn’t heavy', 'is', 'it'], ['Cats like milk', 'don’t', 'they'], ['The sun is very hot', 'isn’t', 'it']
  ];
  const other = { 'doesn’t': ['does', 'don’t', 'isn’t'], 'don’t': ['do', 'doesn’t', 'aren’t'], does: ['doesn’t', 'do', 'is'], do: ['don’t', 'does', 'are'], 'isn’t': ['is', 'doesn’t', 'aren’t'], 'aren’t': ['are', 'don’t', 'isn’t'], is: ['isn’t', 'does', 'are'], are: ['aren’t', 'do', 'is'], 'can’t': ['can', 'don’t', 'aren’t'], can: ['can’t', 'does', 'is'] };
  return S.map(([s, ok, p]) => ({ tpl: 'tag-' + ok, visual: text(`${s}, ---- ${p}?`), stem: SENTENCE, ok, no: other[ok],
    explain: /’t$/.test(ok) ? `Cümle olumlu. Bu yüzden sonuna olumsuz “${ok} ${p}?” gelir.` : `Cümle olumsuz. Bu yüzden sonuna olumlu “${ok} ${p}?” gelir.` }));
}

function perfect() {
  const S = {
    have: ['I ---- finished my homework, so I can watch TV now.', 'My parents ---- bought a new car. It is red and very fast.', 'We ---- cleaned the classroom. Look, it’s shining!', 'I ---- lost my keys. Can you help me find them?', 'The children ---- eaten all the biscuits. The plate is empty.', 'You ---- won the race! Congratulations!', 'We ---- found a small cat. It is in our kitchen now.', 'My friends ---- made a snowman. It’s in the garden.'],
    has: ['Elif ---- broken her arm. She can’t write today.', 'The train ---- left. We must wait for the next one.', 'My brother ---- washed the dishes, so the kitchen is clean.', 'The cat ---- drunk all the milk. Its bowl is empty.', 'It ---- stopped raining. We can go outside now.', 'Dad ---- cooked dinner. It’s ready on the table.', 'Ada ---- drawn a picture for you. Here it is.', 'The bus ---- arrived. Let’s get on!'],
    'haven’t': ['I ---- seen this film, so please don’t tell me the end.', 'We ---- started the match yet. We are waiting for two players.', 'My cousins ---- arrived yet. Their plane is late.', 'I ---- met your new neighbour yet. What is her name?', 'You ---- opened your present yet! Don’t you want to see it?', 'They ---- been to İzmir before. This is their first visit.', 'We ---- had lunch yet. We are very hungry.', 'I ---- washed my hands yet. They are still dirty.'],
    'hasn’t': ['Mert ---- found his glasses yet. He is still looking for them.', 'The bus ---- come yet. People are still waiting at the stop.', 'My sister ---- done her homework, so she can’t come out to play.', 'Grandpa ---- read today’s newspaper yet. It’s still in his bag.', 'The baby ---- slept today, so she is very tired.', 'Yusuf ---- watered the flowers this week. They are dry.', 'The film ---- finished yet. There are ten more minutes.', 'Duru ---- packed her suitcase yet. It’s still empty.']
  };
  const words = Object.keys(S);
  return words.flatMap(w => S[w].map(s => ({ tpl: w, visual: text(s), stem: SENTENCE, ok: w, no: words.filter(x => x !== w),
    explain: `Özne ${/^has/.test(w) ? 'tekil (he, she, it), bu yüzden “has”' : '“I, you, we, they” grubundan, bu yüzden “have”'} kullanılır. ${/’t$/.test(w) ? 'İş yapılmamış, cümle olumsuz.' : 'İş yapılmış, cümle olumlu.'}` })));
}

function passives() {
  const S = {
    is: ['Honey ---- made by bees.', 'Football ---- played in many countries.', 'English ---- spoken in Australia.', 'This museum ---- visited by many tourists every summer.', 'Paper ---- made from trees.', 'Our school garden ---- watered every morning.', 'Cheese ---- made from milk.', 'Our post ---- brought to the house at ten o’clock.', 'Tea ---- grown in Rize.', 'This old bridge ---- used by hundreds of people every day.', 'Chocolate ---- made from cocoa.', 'Rice ---- eaten in many countries.', 'The office ---- cleaned every evening.', 'This song ---- known by everybody.', 'Breakfast ---- served at eight o’clock.', 'Basketball ---- played with a big ball.'],
    are: ['Many films ---- made in Hollywood.', 'Olives ---- grown near the Aegean Sea.', 'The stairs ---- cleaned after school every day.', 'These toys ---- made of wood.', 'Wild penguins ---- found in Antarctica.', 'Letters ---- carried by postal workers.', 'Stamps ---- sold at the post office.', 'The winners ---- chosen by the teachers every year.', 'Old bottles ---- recycled in this factory.', 'These songs ---- sung on Children’s Day.', 'Shirts ---- sold in this shop.', 'The lights ---- turned off at night.', 'Carrots ---- grown under the ground.', 'Cars ---- made in this factory.', 'Our exams ---- checked by the teacher.', 'The cows ---- milked every morning.']
  };
  return Object.keys(S).flatMap(w => S[w].map(s => ({ tpl: w, visual: text(s), stem: SENTENCE, ok: w, no: [w === 'is' ? 'are' : 'is', 'do', 'does'],
    explain: `İşi kimin yaptığı değil, neye yapıldığı önemli. Özne ${w === 'is' ? 'tekil' : 'çoğul'} olduğu için “${w} + fiilin üçüncü hâli” kullanılır.` })));
}

// Ekrandaki sıra bu sıradır. Dördüncü alan başlığın ilk adıdır: kimlik ondan türer, “görüldü” kaydı kaybolmaz.
const HEADINGS = [
  ['İsimler ve miktarlar', 'A / An / The', T.articles], ['İsimler ve miktarlar', 'Some / Any / A lot of', T.someAny, 'Some / Any'], ['İsimler ve miktarlar', 'Much / Many', T.muchMany],
  ['İsimler ve miktarlar', 'There is / There are', T.thereIs], ['İsimler ve miktarlar', 'This / That / These / Those', T.thisThat],
  ['İsimler ve miktarlar', 'Which one / Which ones', whichOne], ['İsimler ve miktarlar', 'Someone, anyone, everyone, no one', people],
  ['Zamirler ve sahiplik', 'I, you, he, she, it, we, they', T.subject], ['Zamirler ve sahiplik', 'Me, you, him, her, it, us, them', T.object], ['Zamirler ve sahiplik', 'My, your, his, her, its, our, their', T.possessive],
  ['Zamirler ve sahiplik', 'Whose, ’s, mine, yours', T.whose], ['Zamirler ve sahiplik', 'Have got / Has got', T.haveGot],
  ['Zamanlar', 'Am / Is / Are', T.toBe], ['Zamanlar', 'Simple present (geniş zaman)', T.simplePresent], ['Zamanlar', 'Always, sometimes, never', T.frequency],
  ['Zamanlar', 'Present progressive (şimdiki zaman)', T.progressive], ['Zamanlar', 'Geniş zaman mı, şimdiki zaman mı?', T.presentMix], ['Zamanlar', 'Be going to', T.goingTo],
  ['Zamanlar', 'Will / Won’t', will], ['Zamanlar', 'Present perfect (have / has done)', perfect, 'Present perfect'],
  ['Yardımcı fiiller ve emirler', 'Can / Can’t', T.can], ['Yardımcı fiiller ve emirler', 'Must / Mustn’t', T.must], ['Yardımcı fiiller ve emirler', 'Should / Shouldn’t', T.should], ['Yardımcı fiiller ve emirler', 'Emir cümleleri (imperatives)', T.imperatives],
  ['Sorular', 'What, who, where, when, why, how', T.questions], ['Sorular', 'Tag questions (isn’t it?)', tags, 'Tag questions'],
  ['Karşılaştırma ve edatlar', 'Comparatives (bigger than)', T.comparatives], ['Karşılaştırma ve edatlar', 'Superlatives (the biggest)', T.superlatives], ['Karşılaştırma ve edatlar', 'In / On / At (zaman)', T.timeWords], ['Karşılaştırma ve edatlar', 'In, on, under, next to (yer)', T.placeWords],
  ['Diğer yapılar', 'Like, love, hate + -ing', T.likeIng], ['Diğer yapılar', 'Passives (is made, are made)', passives, 'Passives']
];
const row = r => r.visual ? r : { ...r, visual: r.s.includes('//') ? talk(...r.s.split('//')) : text(r.s), stem: r.s.includes('//') ? TALK : SENTENCE };

function buildGrammar() {
  const out = [], ids = new Set(), sentences = new Set();
  for (const [group, topic, make, key = topic] of HEADINGS) make().map(row).forEach((r, i) => {
    const body = JSON.stringify(r.visual), id = 'm5-g-' + G.hashStr(key + body).toString(36), h = G.hashStr(body + 'slot');
    if ((body.match(/----/g) || []).length !== 1) throw new Error('tek boşluk yok: ' + body);
    if (r.no.length !== 3 || new Set([r.ok, ...r.no]).size !== 4) throw new Error('4 farklı şık yok: ' + body);
    if (ids.has(id) || sentences.has(body)) throw new Error('soru tekrar ediyor: ' + body);
    ids.add(id); sentences.add(body);
    // Cevap yeri i ile döner, 4'lük her öbekte bir kaydırılır: A/B/C/D dengeli ama düz sırada değil.
    const answer = (i * 3 + (i >> 2)) % 4, k = h % 3, options = r.no.slice(k).concat(r.no.slice(0, k));
    options.splice(answer, 0, r.ok);
    out.push({ id, source: 'maarif5', theme: null, topic, group, tpl: r.tpl, stem: r.stem, visual: r.visual, options: options.map(t => ({ text: t })), answer, explain: r.explain, fixedOrder: true });
  });
  return { questions: out };
}
module.exports = { buildGrammar };
