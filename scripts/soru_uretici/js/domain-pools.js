/* 5. Sınıf MEB Maarif Modeli (TYMM) — Tematik Anlamsal Havuzlar (100% 5. Sınıf Düzeyi) */
(function (root) {
  'use strict';

  var POOLS = {
    students: [
      { name: 'Defne', gender: 'F', tr: true },
      { name: 'Kerem', gender: 'M', tr: true },
      { name: 'Zeynep', gender: 'F', tr: true },
      { name: 'Emre', gender: 'M', tr: true },
      { name: 'Selin', gender: 'F', tr: true },
      { name: 'Mert', gender: 'M', tr: true },
      { name: 'Elif', gender: 'F', tr: true },
      { name: 'Arda', gender: 'M', tr: true },
      { name: 'Ece', gender: 'F', tr: true },
      { name: 'Kaan', gender: 'M', tr: true },
      { name: 'Asel', gender: 'F', tr: true },
      { name: 'Yiğit', gender: 'M', tr: true },
      { name: 'Mia', gender: 'F', tr: false },
      { name: 'Lucas', gender: 'M', tr: false },
      { name: 'Emma', gender: 'F', tr: false },
      { name: 'Leo', gender: 'M', tr: false },
      { name: 'Sofia', gender: 'F', tr: false },
      { name: 'Liam', gender: 'M', tr: false },
      { name: 'Kenji', gender: 'M', tr: false },
      { name: 'Bianca', gender: 'F', tr: false }
    ],

    teachers: [
      'Mr. Davis', 'Ms. Brown', 'Mr. Carter', 'Mrs. Yılmaz', 'Ms. Rose', 'Mr. Adams', 'Mrs. Demir'
    ],

    // ================= THEME 1: SCHOOL LIFE =================
    countries: [
      { country: 'Türkiye', nationality: 'Turkish', langs: ['Turkish', 'English'], city: 'Ankara' },
      { country: 'Spain', nationality: 'Spanish', langs: ['Spanish', 'English'], city: 'Madrid' },
      { country: 'Italy', nationality: 'Italian', langs: ['Italian', 'English'], city: 'Rome' },
      { country: 'Japan', nationality: 'Japanese', langs: ['Japanese', 'English'], city: 'Tokyo' },
      { country: 'Canada', nationality: 'Canadian', langs: ['English', 'French'], city: 'Ottawa' },
      { country: 'Germany', nationality: 'German', langs: ['German', 'English'], city: 'Berlin' },
      { country: 'Brazil', nationality: 'Brazilian', langs: ['Portuguese', 'English'], city: 'Brasília' },
      { country: 'France', nationality: 'French', langs: ['French', 'English'], city: 'Paris' },
      { country: 'Egypt', nationality: 'Egyptian', langs: ['Arabic', 'English'], city: 'Cairo' },
      { country: 'Azerbaijan', nationality: 'Azerbaijani', langs: ['Azerbaijani', 'Turkish'], city: 'Baku' },
      { country: 'South Korea', nationality: 'Korean', langs: ['Korean', 'English'], city: 'Seoul' },
      { country: 'England', nationality: 'English', langs: ['English'], city: 'London' }
    ],

    schoolStaff: [
      { role: 'headmaster', label: 'a headmaster', place: 'administration department', duty: 'manages the school and holds meetings with teachers', quote: 'Welcome to our school! Every student must follow our school rules.' },
      { role: 'assistant to the headmaster', label: 'an assistant to the headmaster', place: 'administration department', duty: 'helps the headmaster and organises school schedules', quote: 'Please bring your student forms to my office next to the headmaster’s room.' },
      { role: 'coach', label: 'a coach', place: 'sports field', duty: 'trains the school teams and organises sports tournaments', quote: 'Run faster and pass the ball! Our tournament is on Friday!' },
      { role: 'librarian', label: 'a librarian', place: 'library', duty: 'helps students find and borrow books quietly', quote: 'Please be quiet here and return your storybooks on Monday.' },
      { role: 'secretary', label: 'a secretary', place: 'administration department', duty: 'answers phone calls and prepares school documents', quote: 'Good morning! How can I help you at the school office today?' },
      { role: 'science teacher', label: 'a science teacher', place: 'science lab', duty: 'teaches science and does experiments with microscopes', quote: 'Put on your goggles and lab coats before we start the experiment!' },
      { role: 'cook', label: 'a cook', place: 'canteen', duty: 'prepares healthy lunch and snacks for students', quote: 'Today we have lentil soup, grilled fish, and fresh salad for lunch.' },
      { role: 'cleaner', label: 'a cleaner', place: 'corridor', duty: 'keeps the classrooms, corridors, and common areas clean', quote: 'Please throw your rubbish in the bin and keep our corridors clean.' }
    ],

    schoolPlaces: [
      { place: 'science lab', activity: 'do experiments and use microscopes', rule: 'Wear your lab coat and goggles', forbidden: 'You mustn’t touch chemicals without gloves.' },
      { place: 'library', activity: 'read and borrow books quietly', rule: 'Be quiet and return books on time', forbidden: 'You mustn’t shout or make noise in the library.' },
      { place: 'sports field', activity: 'train for football matches and run races', rule: 'Wear trainers and play safe', forbidden: 'You mustn’t push your friends during the game.' },
      { place: 'canteen', activity: 'buy healthy snacks and have lunch', rule: 'Line up politely and keep tables clean', forbidden: 'You mustn’t leave rubbish on the tables.' },
      { place: 'conference hall', activity: 'watch school plays and celebrate national days', rule: 'Sit in your seat and listen to the speakers', forbidden: 'You mustn’t run on the stage.' },
      { place: 'administration department', activity: 'meet the headmaster or get student documents', rule: 'Knock on the door before entering', forbidden: 'You can’t enter the office without permission.' },
      { place: 'gym', activity: 'play basketball and volleyball indoors', rule: 'Bring clean sports shoes', forbidden: 'You mustn’t wear muddy boots in the gym.' }
    ],

    schoolClubs: [
      { club: 'Music Club', activity: 'playing the guitar and singing songs', verbIng: 'playing musical instruments', item: 'a guitar and piano notes', dislikeReason: 'I can’t play any instruments' },
      { club: 'Science Club', activity: 'doing experiments and learning about space', verbIng: 'doing science experiments', item: 'goggles and a microscope', dislikeReason: 'I don’t enjoy lab work' },
      { club: 'Art Club', activity: 'drawing pictures and painting canvases', verbIng: 'drawing and painting pictures', item: 'coloured pencils and paintbrushes', dislikeReason: 'I am not good at drawing' },
      { club: 'Chess Club', activity: 'solving strategy puzzles and joining chess tournaments', verbIng: 'playing board games', item: 'a chessboard', dislikeReason: 'sitting quietly for hours is boring for me' },
      { club: 'Drama Club', activity: 'acting on stage and wearing theatre costumes', verbIng: 'acting in school plays', item: 'a theatre script and masks', dislikeReason: 'I feel shy on stage' },
      { club: 'Environment Club', activity: 'planting trees and recycling plastic bottles', verbIng: 'protecting nature and recycling', item: 'recycling bins and tree seeds', dislikeReason: 'I prefer indoor technology clubs' },
      { club: 'Folk Dance Club', activity: 'performing traditional dances on national days', verbIng: 'performing traditional dances', item: 'traditional dance costumes', dislikeReason: 'I can’t dance well' },
      { club: 'Film Club', activity: 'watching short movies and taking photos', verbIng: 'making short films', item: 'a video camera', dislikeReason: 'I don’t like watching long films' },
      { club: 'Origami Club', activity: 'folding colourful paper to make animal shapes', verbIng: 'folding paper shapes', item: 'colourful origami paper', dislikeReason: 'folding tiny paper is difficult for me' },
      { club: 'Technology Club', activity: 'coding simple robots and learning how computers work', verbIng: 'coding and designing robots', item: 'a laptop and robot kit', dislikeReason: 'I don’t like working on screens' }
    ],

    nationalDays: [
      { name: 'Republic Day', date: '29 October', month: 'October', activity: 'decorate our school with flags and read poems about the Republic' },
      { name: 'National Sovereignty and Children’s Day', date: '23 April', month: 'April', activity: 'perform folk dances and welcome children from different countries' },
      { name: 'Commemoration of Atatürk, Youth and Sports Day', date: '19 May', month: 'May', activity: 'organise sports shows and stadium ceremonies' },
      { name: 'Victory Day', date: '30 August', month: 'August', activity: 'watch parades and honour our national victory' },
      { name: '15 July Democracy and National Unity Day', date: '15 July', month: 'July', activity: 'remember our national unity and democracy heroes' }
    ],

    // ================= THEME 2: CLASSROOM LIFE =================
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    subjects: [
      { name: 'Maths', activity: 'solving number problems', need: 'a ruler and a notebook', icon: 'ruler' },
      { name: 'Science', activity: 'doing experiments in the lab', need: 'goggles and a science book', icon: 'flask' },
      { name: 'Art', activity: 'drawing and colouring pictures', need: 'crayons and a paintbrush', icon: 'palette' },
      { name: 'English', activity: 'learning new words and speaking dialogues', need: 'an English dictionary', icon: 'book' },
      { name: 'P.E.', activity: 'playing basketball and running in the gym', need: 'trainers and a tracksuit', icon: 'ball' },
      { name: 'Music', activity: 'singing songs and playing the flute', need: 'a music notebook', icon: 'music' },
      { name: 'IT', activity: 'using computers and learning coding', need: 'a laptop and headphones', icon: 'laptop' },
      { name: 'Social Studies', activity: 'reading maps and learning history', need: 'an atlas and a map', icon: 'globe' },
      { name: 'Drama', activity: 'acting out short stories with classmates', need: 'a role-play script', icon: 'mask' }
    ],

    times: [
      { digital: '07:00', h: 7, m: 0, text: 'seven o’clock', trap: 'half past seven' },
      { digital: '07:15', h: 7, m: 15, text: 'quarter past seven', trap: 'quarter to seven' },
      { digital: '07:30', h: 7, m: 30, text: 'half past seven', trap: 'half past eight' },
      { digital: '07:45', h: 7, m: 45, text: 'quarter to eight', trap: 'quarter past seven' },
      { digital: '08:00', h: 8, m: 0, text: 'eight o’clock', trap: 'quarter past eight' },
      { digital: '08:15', h: 8, m: 15, text: 'quarter past eight', trap: 'quarter to eight' },
      { digital: '08:30', h: 8, m: 30, text: 'half past eight', trap: 'eight o’clock' },
      { digital: '08:45', h: 8, m: 45, text: 'quarter to nine', trap: 'quarter to eight' },
      { digital: '09:10', h: 9, m: 10, text: 'ten past nine', trap: 'ten to nine' },
      { digital: '09:50', h: 9, m: 50, text: 'ten to ten', trap: 'ten past nine' },
      { digital: '10:05', h: 10, m: 5, text: 'five past ten', trap: 'five to ten' },
      { digital: '10:20', h: 10, m: 20, text: 'twenty past ten', trap: 'twenty to ten' },
      { digital: '11:25', h: 11, m: 25, text: 'twenty-five past eleven', trap: 'twenty-five to eleven' },
      { digital: '11:40', h: 11, m: 40, text: 'twenty to twelve', trap: 'twenty past eleven' },
      { digital: '01:30', h: 1, m: 30, text: 'half past one', trap: 'half past two' },
      { digital: '02:15', h: 2, m: 15, text: 'quarter past two', trap: 'quarter to two' },
      { digital: '02:55', h: 2, m: 55, text: 'five to three', trap: 'five past two' },
      { digital: '12:30', h: 12, m: 30, text: 'half past twelve', trap: 'quarter past twelve' },
      { digital: '03:15', h: 3, m: 15, text: 'quarter past three', trap: 'quarter to three' },
      { digital: '04:45', h: 4, m: 45, text: 'quarter to five', trap: 'quarter past four' },
      { digital: '05:20', h: 5, m: 20, text: 'twenty past five', trap: 'twenty to five' }
    ],

    classroomObjects: [
      'dictionary', 'board marker', 'crayon', 'eraser', 'glue', 'ruler', 'pencil sharpener', 'notebook', 'pencil case'
    ],

    classroomRules: [
      { pos: 'Raise your hand before you speak.', neg: 'Don’t interrupt your classmates.', place: 'classroom' },
      { pos: 'Bring your dictionary to English class.', neg: 'Don’t forget your school materials.', place: 'classroom' },
      { pos: 'Tidy up your desk before you leave.', neg: 'Don’t leave paper on the floor.', place: 'classroom' },
      { pos: 'Listen to your teacher carefully.', neg: 'Don’t talk loudly during the lesson.', place: 'classroom' },
      { pos: 'Walk slowly in the corridor.', neg: 'Don’t run in the corridor.', place: 'corridor' }
    ],

    // ================= THEME 3: PERSONAL LIFE =================
    appearances: [
      { height: 'tall', build: 'slim', hair: 'long curly brown hair', eyes: 'green eyes', acc: 'glasses' },
      { height: 'of medium height', build: 'slim', hair: 'short straight dark hair', eyes: 'brown eyes', acc: 'a blue cap' },
      { height: 'short', build: 'of medium weight', hair: 'wavy blond hair', eyes: 'blue eyes', acc: 'a red backpack' },
      { height: 'tall', build: 'well-built', hair: 'short curly black hair', eyes: 'hazel eyes', acc: 'a black watch' },
      { height: 'of medium height', build: 'thin', hair: 'long straight blond hair', eyes: 'blue eyes', acc: 'a pink headband' },
      { height: 'short', build: 'slim', hair: 'curly ginger hair', eyes: 'green eyes', acc: 'glasses and a yellow hat' }
    ],

    hairs: ['long curly brown hair', 'short straight dark hair', 'wavy blond hair', 'short curly black hair', 'long straight blond hair', 'curly red hair', 'long wavy dark hair', 'short brown hair'],
    eyes: ['green eyes', 'brown eyes', 'blue eyes', 'dark eyes'],

    personalities: [
      { adj: 'funny and clever', clue: 'makes everyone laugh and solves difficult puzzles easily' },
      { adj: 'helpful and kind', clue: 'always helps classmates with their homework and shares crayons' },
      { adj: 'friendly and outgoing', clue: 'loves meeting new friends and talking to everyone' },
      { adj: 'hardworking and polite', clue: 'always finishes projects on time and says “please” and “thank you”' },
      { adj: 'calm and patient', clue: 'never gets angry and listens carefully to friends' },
      { adj: 'brave', clue: 'isn’t afraid of the dark or big animals' },
      { adj: 'shy', clue: 'doesn’t like speaking in front of many people' },
      { adj: 'honest', clue: 'always tells the truth' }
    ],

    seasonalClothes: [
      { season: 'Winter', weather: 'cold and snowy', items: ['a thick coat', 'gloves', 'a woollen scarf', 'boots', 'a warm jumper'], unsuitable: ['shorts', 'flip-flops', 'a sun hat', 'a swimsuit'], activity: 'make a snowman' },
      { season: 'Summer', weather: 'hot and sunny', items: ['shorts', 'a cotton T-shirt', 'flip-flops', 'sunglasses', 'a sun hat'], unsuitable: ['a thick coat', 'gloves', 'a woollen scarf', 'boots'], activity: 'swim in the sea' },
      { season: 'Autumn', weather: 'cool, windy, and rainy', items: ['a raincoat', 'an umbrella', 'a cardigan', 'jeans', 'trainers'], unsuitable: ['flip-flops', 'a swimsuit', 'a sun hat', 'shorts'], activity: 'walk among yellow leaves' },
      { season: 'Spring', weather: 'warm and pleasant', items: ['a light jacket', 'a cotton shirt', 'comfortable trainers', 'a cap'], unsuitable: ['a thick coat', 'gloves', 'a woollen scarf', 'snow boots'], activity: 'have a picnic in the park' }
    ],

    frequencies: [
      { adv: 'always', pct: 'every day (7 days a week)', rank: 5 },
      { adv: 'usually', pct: 'five or six days a week', rank: 4 },
      { adv: 'often', pct: 'three or four times a week', rank: 3 },
      { adv: 'sometimes', pct: 'once or twice a week', rank: 2 },
      { adv: 'never', pct: 'zero days (not at all)', rank: 0 }
    ],

    // ================= THEME 4: FAMILY LIFE =================
    familyMembers: [
      { rel: 'father', label: 'My dad', pron: 'He', poss: 'His', def: 'your mother’s husband' },
      { rel: 'mother', label: 'My mum', pron: 'She', poss: 'Her', def: 'your female parent' },
      { rel: 'uncle', label: 'My uncle', pron: 'He', poss: 'His', def: 'your mother’s or father’s brother' },
      { rel: 'aunt', label: 'My aunt', pron: 'She', poss: 'Her', def: 'your mother’s or father’s sister' },
      { rel: 'cousin', label: 'My cousin', pron: 'He', poss: 'His', def: 'your aunt’s or uncle’s child' },
      { rel: 'grandfather', label: 'My grandpa', pron: 'He', poss: 'His', def: 'your father’s or mother’s father' },
      { rel: 'grandmother', label: 'My grandma', pron: 'She', poss: 'Her', def: 'your father’s or mother’s mother' },
      { rel: 'sister', label: 'My sister', pron: 'She', poss: 'Her', def: 'your female sibling' },
      { rel: 'brother', label: 'My brother', pron: 'He', poss: 'His', def: 'your male sibling' }
    ],

    familyActions: [
      { now: 'washing the car in the garage', routine: 'washes the car at the weekend', place: 'garage', item: 'a sponge and water bucket' },
      { now: 'preparing a green salad in the kitchen', routine: 'cooks dinner every evening', place: 'kitchen', item: 'fresh tomatoes and a bowl' },
      { now: 'watering the flowers in the garden', routine: 'goes for a walk every morning', place: 'garden', item: 'a watering can' },
      { now: 'feeding the puppy on the balcony', routine: 'brushes the dog after school', place: 'balcony', item: 'pet food' },
      { now: 'having a barbecue in the backyard', routine: 'goes shopping on Sundays', place: 'garden', item: 'a grill and some meat' },
      { now: 'tidying up the bedroom', routine: 'makes the bed before breakfast', place: 'bedroom', item: 'clean bed sheets' },
      { now: 'reading a magazine on the sofa', routine: 'watches documentaries at night', place: 'living room', item: 'reading glasses' },
      { now: 'riding a scooter in the park', routine: 'rides a bicycle on weekdays', place: 'park', item: 'a helmet' },
      { now: 'playing chess in the living room', routine: 'plays board games at the weekend', place: 'living room', item: 'a chessboard' },
      { now: 'making a birthday cake in the kitchen', routine: 'bakes biscuits on Saturdays', place: 'kitchen', item: 'flour, eggs and an oven' },
      { now: 'taking photos of birds in the forest', routine: 'takes photos on Sundays', place: 'forest', item: 'a camera' }
    ],

    // ================= THEME 5: NEIGHBOURHOOD & CITY =================
    cityPlaces: [
      { place: 'bakery', purpose: 'buy fresh bread and warm bagels', rule: 'Wait in line politely' },
      { place: 'library', purpose: 'borrow storybooks and study quietly', rule: 'Do not talk loudly' },
      { place: 'art gallery', purpose: 'see famous paintings and sculptures', rule: 'Do not touch the paintings' },
      { place: 'amusement park', purpose: 'ride the Ferris wheel and roller coaster', rule: 'Fasten your safety belt' },
      { place: 'market', purpose: 'buy fresh fruit, vegetables, milk, and eggs', rule: 'Bring reusable shopping bags' },
      { place: 'cinema', purpose: 'watch a new animation film on a big screen', rule: 'Turn off your mobile phone' },
      { place: 'ancient site', purpose: 'explore historical ruins and old stone theatres', rule: 'Do not climb on ancient walls' },
      { place: 'museum', purpose: 'learn about history and see old coins', rule: 'Do not take flash photographs' },
      { place: 'pharmacy', purpose: 'buy medicine and plasters', rule: 'Show your prescription' },
      { place: 'bookshop', purpose: 'buy dictionaries, comics, and notebooks', rule: 'Handle the books carefully' }
    ],

    houseTypes: [
      { type: 'skyscraper flat', desc: 'a modern apartment on the 25th floor of a very tall city building', adj: 'tall and modern' },
      { type: 'caravan', desc: 'a small home on wheels that can travel to beaches and forests', adj: 'mobile and cosy' },
      { type: 'tiny house', desc: 'a very small wooden house with clever cupboards in nature', adj: 'small and peaceful' },
      { type: 'regular house', desc: 'a comfortable two-storey family home with a green garden and garage', adj: 'wide and quiet' },
      { type: 'farmhouse', desc: 'a traditional house in the countryside near fields and farm animals', adj: 'natural and calm' }
    ],

    roomsAndFurniture: [
      { room: 'living room', items: ['sofa', 'armchair', 'coffee table', 'bookshelf', 'carpet'] },
      { room: 'kitchen', items: ['fridge', 'oven', 'dishwasher', 'cooker', 'cupboard'] },
      { room: 'bedroom', items: ['bed', 'pillow', 'wardrobe', 'desk', 'reading lamp'] },
      { room: 'dining room', items: ['dining table', 'chairs', 'plates', 'forks', 'spoons'] }
    ],

    comparatives: [
      { a: 'A skyscraper', b: 'a tiny house', adjPos: 'taller than', adjOpp: 'shorter than', fact: 'A skyscraper has 30 floors, while a tiny house has only 1 floor.' },
      { a: 'A wide sofa', b: 'a wooden chair', adjPos: 'more comfortable than', adjOpp: 'less comfortable than', fact: 'The sofa is soft and has big cushions, while the wooden chair is hard.' },
      { a: 'Country life', b: 'big city life', adjPos: 'quieter than', adjOpp: 'noisier than', fact: 'There are very few cars in the village, but thousands of cars in the city.' },
      { a: 'A brand-new flat', b: 'an ancient castle', adjPos: 'more modern than', adjOpp: 'older than', fact: 'The flat was built this year, while the castle is 600 years old.' },
      { a: 'A bicycle', b: 'a caravan', adjPos: 'cheaper than', adjOpp: 'more expensive than', fact: 'A bicycle costs 4,000 TL, while a caravan costs 750,000 TL.' },
      { a: 'Akyaka', b: 'Bodrum', keepCase: true, adjPos: 'smaller than', adjOpp: 'bigger than', fact: 'Akyaka is a small village, while Bodrum is a big town.' },
      { a: 'The art gallery', b: 'the shopping street', adjPos: 'quieter than', adjOpp: 'more crowded than', fact: 'There are ten people in the art gallery, while there are five hundred people on the shopping street.' },
      { a: 'The brown table', b: 'the glass table', adjPos: 'heavier than', adjOpp: 'lighter than', fact: 'The brown table is 40 kilos, while the glass table is 15 kilos.' },
      { a: 'The new cinema', b: 'the old cinema', adjPos: 'bigger than', adjOpp: 'smaller than', fact: 'The new cinema has got 300 seats, while the old cinema has got 80 seats.' },
      { a: 'The museum ticket', b: 'the zoo ticket', adjPos: 'more expensive than', adjOpp: 'cheaper than', fact: 'The museum ticket is 200 TL, while the zoo ticket is 120 TL.' },
      { a: 'The green flat', b: 'the blue flat', adjPos: 'brighter than', adjOpp: 'darker than', fact: 'The green flat has got ten big windows, while the blue flat has got only one small window.' }
    ],

    // ================= THEME 6: LIFE IN THE WORLD (FOOD & RESTAURANT) =================
    foods: {
      countable: [
        { name: 'apples', sing: 'an apple', tr: 'elma', healthy: true },
        { name: 'eggs', sing: 'an egg', tr: 'yumurta', healthy: true },
        { name: 'carrots', sing: 'a carrot', tr: 'havuç', healthy: true },
        { name: 'tomatoes', sing: 'a tomato', tr: 'domates', healthy: true },
        { name: 'biscuits', sing: 'a biscuit', tr: 'bisküvi', healthy: false },
        { name: 'meatballs', sing: 'a meatball', tr: 'köfte', healthy: true },
        { name: 'strawberries', sing: 'a strawberry', tr: 'çilek', healthy: true },
        { name: 'sweets', sing: 'a sweet', tr: 'şekerleme', healthy: false }
      ],
      uncountable: [
        { name: 'flour', container: 'a packet of flour', tr: 'un', healthy: true },
        { name: 'milk', container: 'a glass of milk', tr: 'süt', healthy: true },
        { name: 'butter', container: 'a tablespoon of butter', tr: 'tereyağı', healthy: true },
        { name: 'sugar', container: 'a teaspoon of sugar', tr: 'şeker', healthy: false },
        { name: 'cheese', container: 'a slice of cheese', tr: 'peynir', healthy: true },
        { name: 'lentil soup', container: 'a bowl of lentil soup', tr: 'mercimek çorbası', healthy: true },
        { name: 'baking powder', container: 'a packet of baking powder', tr: 'kabartma tozu', healthy: true },
        { name: 'fizzy drink', container: 'a can of fizzy drink', tr: 'gazlı içecek', healthy: false }
      ]
    },

    worldDishes: [
      { dish: 'Lentil soup', country: 'Türkiye', course: 'starter', ingredients: ['red lentils', 'onion', 'water', 'butter', 'mint'], verb: 'boil them', price: '$4' },
      { dish: 'Grilled fish', country: 'Greece', course: 'main course', ingredients: ['fresh fish', 'olive oil', 'lemon', 'lettuce'], verb: 'grill them', price: '$12' },
      { dish: 'Risotto', country: 'Italy', course: 'main course', ingredients: ['rice', 'butter', 'cheese', 'mushrooms'], verb: 'cook them in a pan', price: '$11' },
      { dish: 'Meatballs with tomato sauce', country: 'Türkiye', course: 'main course', ingredients: ['beef', 'onion', 'bread crumbs', 'tomatoes'], verb: 'grill them', price: '$10' },
      { dish: 'Tuna salad', country: 'Spain', course: 'starter', ingredients: ['tuna fish', 'sweetcorn', 'lettuce', 'olive oil'], verb: 'mix them in a bowl', price: '$6' },
      { dish: 'Cheesecake', country: 'the USA', course: 'dessert', ingredients: ['cream cheese', 'biscuits', 'eggs', 'strawberries'], verb: 'bake the mixture in the oven', price: '$5' },
      { dish: 'Churros', country: 'Spain', course: 'dessert', ingredients: ['flour', 'water', 'cinnamon', 'sugar'], verb: 'fry the mixture in hot oil', price: '$5' },
      { dish: 'Sugar-free gelato', country: 'Italy', course: 'dessert', ingredients: ['fresh milk', 'vanilla', 'berries'], verb: 'freeze the mixture', price: '$4' }
    ],

    // ================= THEME 7: LIFE IN NATURE =================
    animals: [
      { name: 'Cheetah', plural: 'Cheetahs', type: 'mammal', habitat: 'savanna', lives: 'on the savanna', body: 'spotted fur and strong legs', can: 'run faster than any other land animal', cant: 'breathe underwater', diet: 'meat', superlative: 'the fastest land animal in the world' },
      { name: 'Elephant', plural: 'Elephants', type: 'mammal', habitat: 'savanna and forest', lives: 'on the savanna and in forests', body: 'large ears, a long trunk, and white tusks', can: 'carry heavy logs with its trunk', cant: 'jump or fly', diet: 'grass, leaves, and fruit', superlative: 'the largest land mammal on Earth' },
      { name: 'Penguin', plural: 'Penguins', type: 'bird', habitat: 'icy coast and ocean', lives: 'on icy coasts and in the ocean', body: 'black-and-white feathers and flippers', can: 'swim and dive very well in freezing water', cant: 'fly in the sky', diet: 'fish and small sea creatures', superlative: 'one of the best swimmers among birds' },
      { name: 'Eagle', plural: 'Eagles', type: 'bird', habitat: 'high mountains', lives: 'in high mountains', body: 'sharp claws, strong wings, and feathers', can: 'fly high and spot prey from a long distance', cant: 'swim deep in the ocean', diet: 'small animals and fish', superlative: 'one of the sharpest-eyed birds in nature' },
      { name: 'Crocodile', plural: 'Crocodiles', type: 'reptile', habitat: 'river', lives: 'in rivers', body: 'scaly skin, a long tail, and sharp teeth', can: 'swim silently and wait in the river', cant: 'climb tall trees', diet: 'fish and wild animals', superlative: 'one of the most dangerous reptiles in rivers' },
      { name: 'Sea Turtle', plural: 'Sea turtles', type: 'reptile', habitat: 'ocean and sandy coast', lives: 'in the ocean and on sandy coasts', body: 'a hard shell and four flippers', can: 'swim long distances across oceans', cant: 'run fast on land', diet: 'seagrass and jellyfish', superlative: 'one of the oldest sea reptiles' },
      { name: 'Parrot', plural: 'Parrots', type: 'bird', habitat: 'tropical jungle', lives: 'in the tropical jungle', body: 'colourful feathers and a curved beak', can: 'fly between trees and imitate human sounds', cant: 'live in freezing polar ice', diet: 'seeds, nuts, and tropical fruit', superlative: 'one of the most colourful birds in the jungle' },
      { name: 'Bee', plural: 'Bees', type: 'insect', habitat: 'flower fields and forests', lives: 'in flower fields and forests', body: 'six legs and small wings', can: 'fly from flower to flower and make honey', cant: 'swim in the sea', diet: 'flower nectar', superlative: 'one of the most hardworking insects in nature' },
      { name: 'Blue Whale', plural: 'Blue whales', type: 'mammal', habitat: 'deep ocean', lives: 'in the deep ocean', body: 'a huge body and flippers', can: 'swim across oceans and communicate with sounds', cant: 'walk on land', diet: 'tiny sea animals', superlative: 'the biggest animal in the world' },
      { name: 'Seal', plural: 'Seals', type: 'mammal', habitat: 'cold coast and ocean', lives: 'on cold coasts and in the ocean', body: 'smooth fur and flippers', can: 'dive deep to catch fish', cant: 'fly or climb trees', diet: 'fish', superlative: 'one of the most playful animals on the coast' },
      { name: 'Lion', plural: 'Lions', type: 'mammal', habitat: 'savanna', lives: 'on the savanna', body: 'golden fur and long hair around its head', can: 'hunt big animals and make very loud sounds', cant: 'live in water', diet: 'meat', superlative: 'one of the strongest big cats' },
      { name: 'Giraffe', plural: 'Giraffes', type: 'mammal', habitat: 'savanna', lives: 'on the savanna', body: 'a very long neck and long legs', can: 'reach the leaves on tall trees', cant: 'climb trees', diet: 'leaves', superlative: 'the tallest animal in the world' },
      { name: 'Shark', plural: 'Sharks', type: 'fish', habitat: 'ocean', lives: 'in the ocean', body: 'grey skin, fins, and hundreds of sharp teeth', can: 'swim fast and smell food in the water', cant: 'live on land', diet: 'fish and other sea animals', superlative: 'one of the most dangerous fish in the sea' },
      { name: 'Butterfly', plural: 'Butterflies', type: 'insect', habitat: 'flower fields and gardens', lives: 'in flower fields and gardens', body: 'two pairs of large, colourful wings', can: 'fly slowly and drink from flowers', cant: 'make honey', diet: 'flower nectar', superlative: 'one of the most beautiful insects in nature' },
      { name: 'Snake', plural: 'Snakes', type: 'reptile', habitat: 'desert and forest', lives: 'in deserts and forests', body: 'a long body, dry skin, and no legs', can: 'move on the ground without legs', cant: 'walk or fly', diet: 'mice and small animals', superlative: 'one of the longest reptiles' },
      { name: 'Wolf', plural: 'Wolves', type: 'mammal', habitat: 'cold forest', lives: 'in cold forests', body: 'thick grey fur and a long tail', can: 'hunt in groups and run for hours', cant: 'fly or climb trees', diet: 'meat', superlative: 'one of the cleverest hunters in the forest' },
      { name: 'Gorilla', plural: 'Gorillas', type: 'mammal', habitat: 'jungle', lives: 'in the jungle', body: 'black fur and very strong arms', can: 'climb trees and walk on its hands and feet', cant: 'fly or live in the sea', diet: 'fruit and leaves', superlative: 'one of the strongest animals in the jungle' }
    ],

    natureRules: [
      { must: 'We must keep beaches and seas clean.', mustnt: 'We mustn’t throw plastic rubbish on the coast.' },
      { must: 'We must protect wild animals’ habitats.', mustnt: 'We mustn’t cut down trees in the forest.' },
      { must: 'We must watch wild animals from a safe distance.', mustnt: 'We mustn’t feed wild animals human junk food.' },
      { must: 'We must put out campfires carefully.', mustnt: 'We mustn’t light fires in dry forests.' },
      { must: 'We must use water carefully.', mustnt: 'We mustn’t leave the taps on.' },
      { must: 'We must recycle paper, glass and plastic.', mustnt: 'We mustn’t throw glass bottles in the forest.' },
      { must: 'We must plant more trees.', mustnt: 'We mustn’t break young trees.' }
    ],

    // ================= THEME 8: UNIVERSE, EARTH & FUTURE HOLIDAYS =================
    destinations: [
      { place: 'Antalya', feature: 'sandy beaches and a warm sea', type: 'seaside holiday', activity: 'swim in the sea and build a sandcastle on the beach', need: 'a swimsuit and a beach towel', adj: 'sunny and relaxing', gear: true, clash: 'the Red Sea' },
      { place: 'Cappadocia', feature: 'valleys and interesting rocks', type: 'sightseeing holiday', activity: 'walk in the valleys and take photos of the rocks', need: 'a camera and walking shoes', adj: 'amazing and famous' },
      { place: 'Uludağ National Park', feature: 'green mountains and a pine forest', type: 'camping holiday', activity: 'sleep in a tent in the forest and watch the stars', need: 'a tent and a sleeping bag', adj: 'calm and peaceful', gear: true },
      { place: 'the Red Sea', feature: 'colourful coral reefs', type: 'adventure holiday', activity: 'go scuba diving and see the coral reefs', need: 'diving goggles and flippers', adj: 'exciting and colourful', gear: true, clash: 'Antalya' },
      { place: 'the Sahara Desert', feature: 'a giant desert and sand dunes', type: 'adventure holiday', activity: 'ride a camel on the sand dunes', need: 'a sun hat and a lot of water', adj: 'giant and hot' },
      { place: 'London', feature: 'famous bridges, museums and a clock tower', type: 'sightseeing holiday', activity: 'visit the British Museum and see the famous clock tower', need: 'a city map and an umbrella', adj: 'busy and historical' },
      { place: 'Palandöken Mountain', feature: 'a high mountain with a lot of snow', type: 'winter holiday', activity: 'go skiing and throw snowballs', need: 'a ski suit and thick gloves', adj: 'cold and exciting', gear: true },
      { place: 'Lake Abant', feature: 'a quiet lake and tall trees', type: 'camping holiday', activity: 'go fishing on the lake', need: 'a fishing rod and a small boat', adj: 'quiet and natural', gear: true },
      { place: 'Ephesus', feature: 'an ancient city with an old theatre', type: 'sightseeing holiday', activity: 'visit the ancient city and learn about its history', need: 'a history guidebook and walking shoes', adj: 'ancient and famous' },
      { place: 'a national park in Kenya', feature: 'a savanna with a lot of wild animals', type: 'adventure holiday', activity: 'watch lions and elephants from a jeep', need: 'binoculars and a book about wild animals', adj: 'wild and unforgettable' }
    ],

    // ================= SOCIAL LANGUAGE (TYMM 1-8) =================
    // Çeldiriciler socialNeutral'dan gelir: hiçbir duruma tepki olamayacak düz bilgi cümleleri.
    socialNeutral: {
      1: ['He is in the sports field.', 'She can speak Italian and English.', 'My favourite subject is Maths.', 'There are twenty classrooms in the school.', 'The coach trains the team on Fridays.', 'He is from South Korea.', 'We read poems in April.', 'They don’t like folk dances.'],
      2: ['It starts at quarter past nine.', 'I don’t have P.E. on Tuesday.', 'There isn’t a board marker.', 'It is half past ten.', 'There are seven days in a week.', 'Our Art teacher is Ms. Rose.', 'We have Music on Thursday.', 'The bookshelf is near the window.'],
      3: ['He always brushes his teeth.', 'She never wears boots in summer.', 'He has got curly blond hair.', 'How often do you travel?', 'My sister is tall and slim.', 'I usually get up at seven.', 'Winter comes after autumn.', 'They often go jogging.'],
      4: ['Whose cute puppy is this?', 'We never eat dinner at seven.', 'My aunt lives in Germany.', 'He isn’t riding a bicycle now.', 'It is my cousin’s camera.', 'My sister usually wakes up early.', 'They have got two children.', 'The teddy bear is on the bed.'],
      5: ['Towers are shorter than skyscrapers.', 'There is an oven in the kitchen.', 'A caravan is smaller than a castle.', 'The armchair is next to the lamp.', 'My bedroom has got two windows.', 'The sofa is more comfortable than the chair.', 'There are many trees in the square.', 'Our flat is on the third floor.'],
      6: ['How much flour is in the pot?', 'Boil the water for ten minutes.', 'Chop the onions carefully.', 'There are six eggs in the fridge.', 'The chef is from Italy.', 'Mix the butter and the sugar.', 'Gelato is from Italy.', 'The pan is under the table.'],
      7: ['Eagles have sharp claws.', 'Sharks must live in water.', 'A giraffe is taller than a zebra.', 'Penguins can’t fly.', 'Snakes are reptiles.', 'Bees have got six legs.', 'An elephant has got two big ears.', 'Crocodiles live in rivers.'],
      8: ['Canyons are deep valleys.', 'The Sahara is a giant desert.', 'We have double Maths on Monday.', 'There are seven continents.', 'The winter holiday is in January.', 'The museum has got three floors.', 'An island is in the sea.', 'Rivers are longer than bridges.']
    },

    // group: aynı işlevdeki ifadeler birbirine çeldirici olmaz.
    socialItems: [
      { theme: 1, group: 'greet', when: 'When you meet someone new', expr: 'Nice to meet you, Bianca! Welcome to our class.', situation: 'Your new classmate says: “Hello! I’m Bianca. It’s my first day at this school.” You want to welcome her.', tip: 'Yeni tanıştığımız birine “Nice to meet you!” (Tanıştığıma memnun oldum!) deriz.' },
      { theme: 1, group: 'intro', when: 'When you introduce yourself', expr: 'Hi! My name is Deniz. I’m a new student.', situation: 'It is your first day at a new school. A student smiles at you and asks your name.', tip: 'Kendimizi tanıtırken “My name is ...” (Benim adım ...) deriz.' },
      { theme: 1, group: 'warn', when: 'When you warn someone about a school rule', expr: 'Be careful! We mustn’t run in the corridor.', situation: 'Your friend is running in the corridor between the lessons. You want to remind the school rule.', tip: 'Yasakları “mustn’t” ile söyleriz: “We mustn’t run ...” (Koşmamalıyız).' },
      { theme: 1, group: 'askplace', when: 'When you ask for the way to a place at school', expr: 'Excuse me, where is the science lab, please?', situation: 'You are new at school and you can’t find the science lab. You see a teacher in the corridor.', tip: 'Kibarca yer sorarken “Excuse me, where is ...?” (Affedersiniz, ... nerede?) deriz.' },
      { theme: 1, group: 'invite', when: 'When you invite someone to a club', expr: 'Would you like to join our drama club?', situation: 'Your classmate loves acting. Your drama club needs new members, so you invite this classmate.', tip: 'Davet ederken “Would you like to ...?” (... ister misin?) kalıbını kullanırız.' },
      { theme: 1, group: 'celebrate', when: 'When you celebrate a national day', expr: 'Happy Republic Day, Teacher!', situation: 'It is 29 October. You see your teacher at the school gate and you want to celebrate the day.', tip: '29 Ekim Cumhuriyet Bayramı “Happy Republic Day!” diyerek kutlanır.' },
      { theme: 1, group: 'sorry', when: 'When you are late and you apologise', expr: 'I’m sorry I’m late, Teacher.', situation: 'The lesson starts at nine, but you come at ten past nine. Your teacher looks at you.', tip: 'Özür dilerken “I’m sorry” (Özür dilerim) deriz.' },
      { theme: 1, group: 'repeat', when: 'When you can’t hear someone', expr: 'Sorry, can you repeat that, please?', situation: 'Your new friend says the name of a country, but it is very noisy and you can’t hear it.', tip: 'Duyamadığımızda “Can you repeat that, please?” (Tekrar eder misin?) deriz.' },
      { theme: 1, group: 'permit', when: 'When you ask for permission in the library', expr: 'May I use this computer, please?', situation: 'You need a computer in the school library. The librarian is at the desk, and you ask for permission.', tip: 'İzin isterken “May I ...?” (... yapabilir miyim?) kalıbını kullanırız.' },

      { theme: 2, group: 'offerhelp', when: 'When you agree to help a friend', expr: 'Sure! Let me give you a hand with them.', situation: 'Your friend is carrying five heavy dictionaries and asks: “Can you help me carry these books to the library?”', tip: '“Give someone a hand” (birine yardım etmek) demektir.' },
      { theme: 2, group: 'accept', when: 'When you happily accept an invitation', expr: 'I’d love to! Let’s meet in the library at four.', situation: 'Your classmate invites you to study together for the English quiz after school, and you happily accept.', tip: 'Bir daveti severek kabul ederken “I’d love to!” (Çok isterim!) deriz.' },
      { theme: 2, group: 'ill', when: 'When you are ill in the lesson', expr: 'I don’t feel all right, Teacher. May I call my mum?', situation: 'You have a headache in the first lesson. Your teacher asks: “What’s the matter with you?”', tip: 'Kendimizi iyi hissetmediğimizde “I don’t feel all right” deriz.' },
      { theme: 2, group: 'borrow', when: 'When you need something from a friend', expr: 'Can I borrow your eraser, please?', situation: 'You don’t have an eraser today, but your friend has got two erasers.', tip: 'Ödünç isterken “Can I borrow ...?” (... ödünç alabilir miyim?) deriz.' },
      { theme: 2, group: 'thank', when: 'When you thank someone', expr: 'Thank you! That’s very kind of you.', situation: 'You can’t find your ruler. Your friend smiles and gives you a ruler.', tip: 'Teşekkür ederken “That’s very kind of you” (Çok naziksin) diyebiliriz.' },
      { theme: 2, group: 'quiet', when: 'When your classmates are too noisy', expr: 'Please talk quietly. Everyone is reading.', situation: 'It is reading hour. Two classmates are talking loudly, and nobody can read.', tip: '“Talk quietly” (Sessiz konuş) sınıf kurallarındandır.' },
      { theme: 2, group: 'permit', when: 'When you want to leave the classroom', expr: 'May I go out and drink some water, please?', situation: 'You are very thirsty in the lesson. Your water bottle is empty.', tip: 'Öğretmenden izin isterken “May I ...?” kalıbını kullanırız.' },
      { theme: 2, group: 'explain', when: 'When you don’t understand the lesson', expr: 'I don’t understand this part. Can you explain it again, please?', situation: 'Your teacher explains a maths problem on the board, but it is very difficult for you.', tip: 'Anlamadığımızda “I don’t understand” (Anlamıyorum) deriz.' },
      { theme: 2, group: 'grade', when: 'When you tell someone to study for good marks', expr: 'You must study hard and make the grade!', situation: 'Your cousin wants to join the sports club, but the club takes only students with good marks. Your cousin never studies.', tip: '“Make the grade” (yeterli başarıyı göstermek) demektir.' },
      { theme: 2, group: 'praise', when: 'When a friend is very successful', expr: 'Well done! I’m proud of you.', situation: 'Your best friend gets 100 points in the English quiz and shows you the paper.', tip: 'Başarıyı kutlarken “Well done!” (Aferin!) deriz.' },

      { theme: 3, group: 'respect', when: 'When someone laughs at another person', expr: 'Stop, please! Don’t make fun of people!', situation: 'Two students are laughing at a boy because his jumper is old. You want to warn them.', tip: '“Don’t make fun of people!” (İnsanlarla dalga geçme!) demektir.' },
      { theme: 3, group: 'solve', when: 'When a friend has a problem and you want to solve it together', expr: 'Don’t worry! Let’s sort out the problem together.', situation: 'Your best friend can’t read the city map for the homework and is very sad about it.', tip: '“Sort out the problem” (sorunu çözmek) demektir.' },
      { theme: 3, group: 'visit', when: 'When you plan a short visit to a friend', expr: 'OK! I’ll pop round to see you later!', situation: 'Your friend has got a new board game at home. You want to go there for a short time after dinner.', tip: '“Pop round” (kısa bir ziyaret için uğramak) demektir.' },
      { theme: 3, group: 'compliment', when: 'When you like someone’s clothes', expr: 'Your new jacket looks great on you!', situation: 'Your friend comes to school in a stylish new jacket, and you really like it.', tip: '“... looks great on you!” (... sana çok yakışmış!) bir iltifattır.' },
      { theme: 3, group: 'shop', when: 'When you want to wear something in a shop first', expr: 'Can I try this jumper on, please?', situation: 'You are in a clothes shop. You like a blue jumper, but you are not sure about the size.', tip: '“Try on” (üzerinde denemek) demektir.' },
      { theme: 3, group: 'whose', when: 'When you find something and look for its owner', expr: 'Excuse me, whose scarf is this?', situation: 'You find a red scarf on the playground. You want to give it back to the right person.', tip: 'Bir eşyanın sahibini sorarken “Whose ...?” (Kimin ...?) deriz.' },
      { theme: 3, group: 'coldwarn', when: 'When someone isn’t ready for cold weather', expr: 'It’s very cold outside. Put on your coat!', situation: 'It is snowing. Your little brother is going out in a T-shirt.', tip: '“Put on” (giymek) demektir.' },
      { theme: 3, group: 'night', when: 'When you go to bed', expr: 'Good night! See you in the morning.', situation: 'It is ten o’clock in the evening. You are going to your bedroom, and your parents are in the living room.', tip: 'Yatmaya giderken “Good night!” (İyi geceler!) deriz.' },
      { theme: 3, group: 'comfort', when: 'When a friend looks sad', expr: 'Are you OK? Do you want to talk?', situation: 'Your friend is sitting alone at break time and looks very sad.', tip: 'Üzgün bir arkadaşa “Are you OK?” (İyi misin?) diye sorarız.' },

      { theme: 4, group: 'askhelp', when: 'When you ask someone to help a family member', expr: 'Can you lend your father a hand washing the car?', situation: 'Your father is outside with a bucket and a sponge. Your mother wants you to help him.', tip: '“Lend someone a hand” (birine yardım etmek) demektir.' },
      { theme: 4, group: 'tidy', when: 'When the house is untidy and you want to clean it together', expr: 'Let’s tidy up the house together!', situation: 'The living room is very untidy after the family breakfast. You want to clean it with your sister.', tip: '“Let’s tidy up the house together!” (Haydi evi birlikte toplayalım!) demektir.' },
      { theme: 4, group: 'getonwell', when: 'When you say your family is happy together', expr: 'We always get on well as a family.', situation: 'Your neighbour asks about your family. You are always happy together, and you never fight.', tip: '“Get on well” (iyi geçinmek) demektir.' },
      { theme: 4, group: 'phone', when: 'When someone calls a busy family member', expr: 'Mum is cooking now. Can you call her later, please?', situation: 'Your aunt calls your mum. Your mum is making dinner and can’t talk on the phone.', tip: 'Şu anda yapılan işi “is cooking” gibi şimdiki zamanla anlatırız.' },
      { theme: 4, group: 'birthday', when: 'When you give a birthday present', expr: 'Happy birthday, Uncle! This present is for you.', situation: 'Your uncle is forty years old today. You have got a small box for him.', tip: 'Doğum günü “Happy birthday!” diyerek kutlanır.' },
      { theme: 4, group: 'refuse', when: 'When you are busy and can’t play', expr: 'Sorry, I can’t now. I’m doing my homework.', situation: 'Your cousin wants to play a board game with you, but you are at your desk with your maths book.', tip: 'Kibarca reddederken önce “Sorry” deriz, sonra nedenini söyleriz.' },
      { theme: 4, group: 'meal', when: 'When everybody starts eating', expr: 'Enjoy your meal, everyone!', situation: 'Your family is at the table, and dinner is ready.', tip: '“Enjoy your meal!” (Afiyet olsun!) demektir.' },
      { theme: 4, group: 'carry', when: 'When a family member has heavy bags', expr: 'Let me carry those bags for you, Grandpa.', situation: 'Your grandfather comes back from the market with two heavy bags.', tip: 'Yardım önerirken “Let me ...” (... yapayım) deriz.' },
      { theme: 4, group: 'invite', when: 'When you invite a friend to a family event', expr: 'Would you like to come to our barbecue on Sunday?', situation: 'Your family is having a barbecue on Sunday. You want your best friend to be there.', tip: 'Davet ederken “Would you like to ...?” (... ister misin?) deriz.' },

      { theme: 5, group: 'askplace', when: 'When you look for a place in the city', expr: 'Excuse me, where is the nearest library?', situation: 'You are new in the neighbourhood and you want to borrow a book. You ask a shopkeeper.', tip: '“Where is the nearest ...?” (En yakın ... nerede?) demektir.' },
      { theme: 5, group: 'heart', when: 'When you talk about the most important room at home', expr: 'Our kitchen is the heart of our house!', situation: 'Everyone in your family sits, talks and drinks tea in the kitchen every evening.', tip: '“The heart of our house” (evimizin kalbi) demektir.' },
      { theme: 5, group: 'newflat', when: 'When your new home needs no work', expr: 'Our new flat was move-in ready!', situation: 'Your new flat is clean, bright and furnished. There is nothing to repair. You tell your friend about it.', tip: '“Move-in ready” (hemen taşınmaya hazır) demektir.' },
      { theme: 5, group: 'direct', when: 'When you show someone the way', expr: 'Go straight ahead and turn left. It’s on your right.', situation: 'A tourist asks you: “How can I get to the museum?”', tip: 'Yol tarif ederken “Go straight ahead” (Dümdüz git) ve “Turn left” (Sola dön) deriz.' },
      { theme: 5, group: 'museum', when: 'When someone breaks a museum rule', expr: 'We can’t take photos here. Look at the sign!', situation: 'Your friend takes out a camera in the museum. There is a “No photos” sign on the wall.', tip: 'Yasak olan bir şeyi “We can’t ...” ile söyleyebiliriz.' },
      { theme: 5, group: 'ticket', when: 'When you buy cinema tickets', expr: 'Two tickets for the animation film, please.', situation: 'You are at the cinema with your sister. The woman at the desk says: “Good evening!”', tip: 'Bilet alırken “... tickets, please” deriz.' },
      { theme: 5, group: 'price', when: 'When you want to know the price', expr: 'Excuse me, how much is this bag?', situation: 'You like a handmade bag at the street fair, but there is no price on it.', tip: 'Fiyat sorarken “How much is ...?” (... ne kadar?) deriz.' },
      { theme: 5, group: 'seat', when: 'When you give your place to someone on the bus', expr: 'Please take my seat.', situation: 'The bus is crowded. You are sitting, and an old woman is standing next to you.', tip: '“Take my seat” (Yerime oturun) kibar bir davranıştır.' },
      { theme: 5, group: 'welcome', when: 'When guests come to your home', expr: 'Welcome to our home! Please come in.', situation: 'Your new neighbours visit you for the first time. You open the door.', tip: 'Misafiri “Welcome!” (Hoş geldiniz!) diyerek karşılarız.' },

      { theme: 6, group: 'try', when: 'When you want someone to taste new food', expr: 'Come on, give it a try! It’s really delicious.', situation: 'Your little brother looks at the lentil soup but doesn’t want to taste it.', tip: '“Give it a try!” (Bir dene!) demektir.' },
      { theme: 6, group: 'dessert', when: 'When you want something sweet after a meal', expr: 'I’m in the mood for dessert! Can I see the menu again?', situation: 'You finish your grilled fish at a restaurant. Now you want some cheesecake or gelato.', tip: '“Be in the mood for dessert” (canı tatlı istemek) demektir.' },
      { theme: 6, group: 'order', when: 'When you order food', expr: 'I’d like a bowl of lentil soup, please.', situation: 'You are at a restaurant. The waiter says: “May I take your order?”', tip: 'Sipariş verirken “I’d like ...” (... istiyorum) deriz.' },
      { theme: 6, group: 'book', when: 'When you make a reservation', expr: 'I’d like to book a table for four, please.', situation: 'Your family wants to have dinner at a famous restaurant tonight. You call the restaurant.', tip: '“Book a table” (masa ayırtmak) demektir.' },
      { theme: 6, group: 'pay', when: 'When you want to pay', expr: 'Can I pay in cash, please?', situation: 'You finish your meal at a café. You haven’t got a card, but you have got some money.', tip: '“Pay in cash” (nakit ödemek) demektir.' },
      { theme: 6, group: 'full', when: 'When you don’t want more food', expr: 'No, thank you. I’m full, but it’s delicious.', situation: 'Your aunt wants to give you a third plate of pasta, but you can’t eat any more.', tip: 'Kibarca reddederken “No, thank you. I’m full” (Hayır, teşekkürler. Doydum) deriz.' },
      { theme: 6, group: 'potato', when: 'When a problem is very difficult to talk about', expr: 'This problem is a hot potato!', situation: 'There is a very difficult problem in your class, and nobody wants to talk about it.', tip: '“A hot potato” (kimsenin konuşmak istemediği zor konu) demektir.' },
      { theme: 6, group: 'give', when: 'When you give something to someone', expr: 'Here you are.', situation: 'At dinner, your friend says: “Can you pass me the salt, please?” The salt is in your hand.', tip: 'Bir şeyi uzatırken “Here you are” (Buyurun) deriz.' },
      { theme: 6, group: 'eatout', when: 'When nobody wants to cook at home', expr: 'Let’s eat out tonight!', situation: 'It is seven in the evening. Everybody is tired and hungry, and nobody wants to cook.', tip: '“Eat out” (dışarıda yemek yemek) demektir.' },

      { theme: 7, group: 'wolf', when: 'When someone often makes the same false alarm', expr: 'Please stop crying wolf!', situation: 'Your friend often shouts “There is a wolf behind the tent!” as a joke. There isn’t a wolf there.', tip: '“Cry wolf” (yalandan yardım istemek) demektir.' },
      { theme: 7, group: 'share', when: 'When someone takes the biggest part', expr: 'Hey, that’s the lion’s share!', situation: 'Four friends have got a pizza with eight slices. One of them takes five slices.', tip: '“The lion’s share” (aslan payı) demektir.' },
      { theme: 7, group: 'curious', when: 'When someone is too curious about a dangerous thing', expr: 'Don’t forget, curiosity killed the cat!', situation: 'There is a strange, dark hole in the forest. Your cousin wants to put a hand into it.', tip: '“Curiosity killed the cat” (fazla merak zarar verir) demektir.' },
      { theme: 7, group: 'rubbish', when: 'When someone leaves rubbish in nature', expr: 'Please put your bottle in the rubbish bin.', situation: 'After the picnic, your friend leaves a plastic bottle on the grass.', tip: '“Rubbish bin” (çöp kutusu) demektir.' },
      { theme: 7, group: 'feed', when: 'When someone gives food to a wild animal', expr: 'Stop! We mustn’t feed wild animals.', situation: 'A boy is giving chips to a monkey in the national park.', tip: '“We mustn’t feed ...” (... beslememeliyiz) bir yasak bildirir.' },
      { theme: 7, group: 'quiet', when: 'When animals are sleeping near you', expr: 'Shh! Let’s be quiet. The baby birds are sleeping.', situation: 'You are in the forest with your friends. There are some baby birds in a tree, and their eyes are closed.', tip: '“Let’s be quiet” (Sessiz olalım) demektir.' },
      { theme: 7, group: 'wow', when: 'When you see a wonderful animal', expr: 'Wow, what an amazing animal!', situation: 'You are on a boat. A huge whale jumps out of the water, and you are very excited.', tip: '“What an amazing animal!” (Ne harika bir hayvan!) hayranlık bildirir.' },
      { theme: 7, group: 'askkind', when: 'When you don’t know an animal', expr: 'Excuse me, what kind of animal is that?', situation: 'You are on a nature tour. You see an animal, but you don’t know its name. You ask the guide.', tip: '“What kind of animal is that?” (O ne tür bir hayvan?) demektir.' },
      { theme: 7, group: 'fire', when: 'When someone wants to light a fire in the forest', expr: 'No! We mustn’t light a fire here.', situation: 'It is a hot summer day. Your friend has got a box of matches under the dry trees.', tip: '“We mustn’t light a fire” (Ateş yakmamalıyız) bir yasak bildirir.' },

      { theme: 8, group: 'breather', when: 'When you are tired and need a rest', expr: 'Let’s take a breather during the holiday!', situation: 'You and your family work very hard all year. Now you are at a calm seaside hotel.', tip: '“Take a breather” (mola verip dinlenmek) demektir.' },
      { theme: 8, group: 'stroll', when: 'When you invite someone for a slow walk', expr: 'Let’s take a stroll along the beach!', situation: 'It is a cool and pleasant evening by the sea. You want to walk slowly with your cousin.', tip: '“Take a stroll” (kısa ve keyifli bir yürüyüş yapmak) demektir.' },
      { theme: 8, group: 'jolly', when: 'When you talk about a short, happy trip', expr: 'We’re going on a jolly to the seaside!', situation: 'Your friend asks: “Why are you so happy today?” Your family is going on a short trip to the beach.', tip: '“Go on a jolly” (keyifli, kısa bir geziye çıkmak) demektir.' },
      { theme: 8, group: 'wish', when: 'When a friend goes on holiday', expr: 'Have a great holiday!', situation: 'Your best friend is leaving for Antalya tomorrow morning. You say goodbye.', tip: 'Tatile giden birine “Have a great holiday!” (İyi tatiller!) deriz.' },
      { theme: 8, group: 'remind', when: 'When you remind someone about packing', expr: 'Don’t forget to pack your sunscreen!', situation: 'Your sister is packing her bag for the beach. The weather is hot and very sunny there.', tip: '“Don’t forget to ...” (... unutma) hatırlatma yapar.' },
      { theme: 8, group: 'plans', when: 'When you ask about holiday plans', expr: 'What are you going to do this summer?', situation: 'It is the last day of school. You want to learn your friend’s holiday plans.', tip: 'Gelecek planlarını “be going to” ile sorarız.' },
      { theme: 8, group: 'calm', when: 'When someone is afraid', expr: 'Don’t worry. I’m going to sit next to you.', situation: 'You are at the amusement park. Your little brother is afraid of the roller coaster.', tip: '“Don’t worry” (Endişelenme) birini rahatlatmak için kullanılır.' },
      { theme: 8, group: 'photo', when: 'When you want a photo with your family', expr: 'Excuse me, can you take our photo, please?', situation: 'You are in front of a famous tower with your family. You give your camera to another tourist.', tip: 'Kibarca rica ederken “Can you ..., please?” deriz.' },
      { theme: 8, group: 'change', when: 'When the weather changes your plan', expr: 'It’s raining. Let’s go to the museum today!', situation: 'You want to swim in the sea, but the weather is bad this morning. You have got a new idea.', tip: 'Öneri yaparken “Let’s ...” (Haydi ...) deriz.' }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POOLS;
  else root.MAARIF5_POOLS = POOLS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
