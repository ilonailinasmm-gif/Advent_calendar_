window.GAME_DATA = {
  id: "fifteen-lights-dec27-game",
  revision: 3,
  draft: false,
  town: "Тайна пятнадцати огней",
  subject: "Английский язык · подготовка к ОГЭ 2027",
  helperName: "Спарк",
  story: "В заснеженном городе погасли пятнадцать волшебных фонарей, и Новый год не может найти дорогу. Вместе со Спарком помоги жителям, верни игрушки на ёлку и зажги праздничные часы!",
  startDate: "2026-12-27",
  timeZone: "Europe/Moscow",
  assets: {},
  days: [
    ["Первый огонь", "Городские ворота", "Прислушаемся к сообщению у ворот!", "Бордовый шар со снежинкой"],
    ["Голоса города", "Радиобашня", "Поможем радиобашне поймать голоса жителей!", "Изумрудный шар со звездой"],
    ["На вокзале", "Вокзал", "Послушаем объявление и найдём нужные сведения!", "Голубой шар с сердцем"],
    ["Книги и заголовки", "Библиотека", "Найдём главную мысль в библиотеке!", "Янтарный шар с четырёхлучевой искрой"],
    ["Секрет обсерватории", "Обсерватория", "Внимательно прочитаем историю под светом полумесяца!", "Сиреневый шар с полумесяцем"],
    ["Остановившиеся часы", "Часовая мастерская", "Поможем часовщику разобраться с механизмом!", "Бордовый шар с ледяной снежинкой"],
    ["Огонь на мосту", "Мост", "Найдём верную форму и вернём свет фонарю!", "Изумрудный шар с контурной искрой"],
    ["Снежинка на витрине", "Пекарня", "Заглянем в пекарню и поработаем с формами слов!", "Голубой шар со снежинкой"],
    ["Звезда театра", "Театр", "Вернём звезду театру с помощью новых слов!", "Янтарный шар со звездой"],
    ["Сердце подарка", "Лавка подарков", "Выберем слово, подходящее по смыслу!", "Сиреневый шар с сердцем"],
    ["Письмо на почте", "Почта", "Напишем ответ на письмо!", "Бордовый шар с четырёхлучевой искрой"],
    ["Дом рассказчика", "Дом рассказчика", "Приготовимся выразительно читать вслух!", "Изумрудный шар с полумесяцем"],
    ["Звонок на станцию", "Телефонная станция", "Ответим на вопросы собеседника!", "Голубой шар с ледяной снежинкой"],
    ["История на набережной", "Набережная", "Расскажем связную историю!", "Янтарный шар с контурной искрой"],
    ["Последний огонь", "Главная площадь", "Напишем ещё одно письмо и зажжём последний огонь!", "Сиреневый шар со снежинкой"]
  ].map(([title, location, helperLine, name]) => ({
    title, location, helperLine, passage: "",
    reward: {name, description: "Стеклянный шар с золотым креплением."},
    tasks: [], reserve: []
  }))
};

window.GAME_DATA.days[0].wheelQuestions = [
  'How does your family celebrate New Year? What do you usually do?',
  'Do you make New Year plans? What do you want to do next year?',
  "Do you like to stay at home or go to a party with friends on New Year's Eve? Why?",
  'What is your favorite New Year food? Do you help your parents cook?',
  'Which country do you want to visit for New Year in the future? Why?'
];
window.GAME_DATA.days[0].helperLine = 'Крути колесо, отвечай на вопросы и получи новогоднюю игрушку!';

window.GAME_DATA.days[2].title = 'Your festive tradition';
window.GAME_DATA.days[2].helperLine = 'Расскажи Спарку о своих праздничных традициях!';
window.GAME_DATA.days[2].writingTask = true;
window.GAME_DATA.days[2].letterAssignment = `Write 70–90 words about your New Year traditions and the traditions you would like to try this year. Save your answer and send the file to your teacher in your messenger.

Tell your friend about your New Year traditions: how you celebrate, who you spend the holiday with, and what you usually do. Choose one or two traditions from the lesson that you would like to try this year and explain why. Use Christmas vocabulary.

Questions to help you:
• How do you usually celebrate New Year?
• Who do you spend the holiday with?
• What do you usually eat or do?
• Which one or two traditions from the lesson would you like to try?
• Why would you like to try them?

Useful words:
• celebrate — праздновать
• tradition — традиция
• decorate the Christmas tree — украшать ёлку
• fairy lights — гирлянда
• a festive dinner — праздничный ужин
• exchange presents — обмениваться подарками
• make a wish — загадать желание
• spend time together — проводить время вместе
• I would like to try ... because ... — Я хотела бы попробовать ..., потому что ...`;

window.GAME_DATA.days[11].title = 'Sharron’s Christmas';
window.GAME_DATA.days[11].helperLine = 'Послушай рассказ Шэрон о Рождестве и её семейных традициях!';
window.GAME_DATA.days[11].tasks = [{
  format: 'match',
  audioExternalUrl: 'https://elllo.org/Audio/A0901/933-Sharron-Xmas.mp3',
  audioSourceUrl: 'https://www.elllo.org/english/0901/T933-Sharron-Holiday.htm',
  text: 'Послушай разговор Шэрон и Дая о рождественских традициях. Выбери один ответ на каждый вопрос. Два ответа лишние. Если нужно, послушай запись ещё раз.',
  left: [
    '1. What does Sharron especially enjoy about Christmas?',
    '2. What does she often do late on Christmas Eve?',
    '3. What is the main dish in the Christmas dinner she describes?',
    '4. What do some people watch on TV after Christmas dinner?',
    '5. When is Boxing Day?',
    '6. What winter activity does Sharron mention near the sea?'
  ],
  options: ['Spending time with family', 'Wrapping presents', 'Roast turkey', 'The Queen’s speech', '26 December', 'A charity swim', 'A school trip', 'Cooking pasta'],
  answer: [1,2,3,4,5,6],
  hint: 'Обрати внимание на рассказ о сочельнике, праздничном обеде и традиции на следующий день после Рождества.',
  explanation: 'Sharron enjoys family time, wraps presents on Christmas Eve and describes roast turkey for dinner. She mentions the Queen’s speech on TV. Boxing Day is 26 December, and she describes a charity swim.'
}];

window.GAME_DATA.days[14].helperLine = 'Вспомни свои каникулы и верни последнюю игрушку на ёлку!';
window.GAME_DATA.days[14].holidayChecklist = [
  {en: 'I decorated a Christmas tree.', icon: '🎄'},
  {en: 'I gave someone a present.', icon: '🎁'},
  {en: 'I received a present.', icon: '🎀'},
  {en: 'I made a wish at midnight.', icon: '🌟'},
  {en: 'I spent time with my family or friends.', icon: '❤️'},
  {en: 'I watched a holiday film.', icon: '🎬'},
  {en: 'I ate something delicious.', icon: '🍪'},
  {en: 'I listened to a holiday song.', icon: '🎵'},
  {en: 'I enjoyed the winter lights.', icon: '✨'},
  {en: 'I practised English.', icon: '📚'},
  {en: 'I completed all the Advent calendar activities.', icon: '🗓️'}
];

window.GAME_DATA.days[6].helperLine = 'Создай праздничный пост с фотографией и подписью!';
window.GAME_DATA.days[6].photoPost = {
  example: 'day11-example-corrected.png',
  instruction: `Hello! New Year is coming! Let’s make a cool post for your social media.

Your task has 2 steps:

Step 1: Take a photo 📷
Take a photo of your New Year mood. It can be:
• Your Christmas tree or room decorations.
• A cup of hot tea or coffee.
• A New Year gift or a book.
• Your pet in a festive sweater!

Step 2: Write a short text ✍️
Write a short caption for your photo (60–80 words). Answer these 3 questions:
1. What is in your photo? (Use: There is / There are...)
2. Why do you like it? (Use: I like it because... / It is...)
3. What are your plans for New Year? (Use: I want to... / I am going to...)

Helpful Words:
cozy — уютный
beautiful — красивый
fairy lights — гирлянда
atmosphere — атмосфера
to celebrate — праздновать
to make a wish — загадывать желание
delicious — вкусный`
};

window.GAME_DATA.days[7].helperLine = 'Помоги Спарку подготовить город к празднику и выучи новогодние слова!';
window.GAME_DATA.days[7].visualHunt = [
  {image:'scene_day08.jpg', place:'At the bakery · У пекарни', prompt:'Spark looks at the window. It is white, has six points and falls from the sky in winter. It is a ...', options:['snowflake','present','candle'], answer:0, found:'Snowflake — снежинка. Она украшает витрину пекарни.', hint:'Посмотри на белый узор в витрине: он похож на снежинку.'},
  {image:'scene_day08.jpg', place:'At the bakery · У пекарни', prompt:'The baker wants to make the shop look festive. She will ... the window with lights and ribbons.', options:['forget','decorate','close'], answer:1, found:'Decorate — украшать. The baker will decorate the window.', hint:'Какой глагол означает «украсить»?'},
  {image:'scene_day10.jpg', place:'At the gift shop · В лавке подарков', prompt:'Spark has chosen a box for his friend. It is a New Year ...', options:['present','snowflake','snowman'], answer:0, found:'Present — подарок. Спарк выбрал подарок для друга.', hint:'Что можно положить в подарочную коробку и подарить другу?'},
  {image:'scene_day10.jpg', place:'At the gift shop · В лавке подарков', prompt:'Before giving the present to his friend, Spark puts paper around it. He will ... the present.', options:['melt','sing','wrap'], answer:2, found:'Wrap — заворачивать или упаковывать. Spark will wrap the present.', hint:'Какой глагол означает «упаковать в бумагу»?'},
  {image:'scene_day15.jpg', place:'At the town square · На городской площади', prompt:'The clock is about to strike twelve at night. It is almost ...', options:['breakfast','midnight','summer'], answer:1, found:'Midnight — полночь. Часы скоро пробьют двенадцать.', hint:'Как по-английски называется время 12 часов ночи?'},
  {image:'scene_day15.jpg', place:'At the town square · На городской площади', prompt:'At midnight, Spark closes his eyes and hopes for something good in the new year. He makes a ...', options:['sandwich','snowflake','wish'], answer:2, found:'Make a wish — загадать желание. Пусть желание Спарка исполнится!', hint:'Вспомни выражение make a wish — загадать желание.'}
];

window.GAME_DATA.days[13].helperLine = 'Прочитай текст вслух и отправь запись учителю!';
window.GAME_DATA.days[13].recordingTitle = 'Чтение вслух: New Year';
window.GAME_DATA.days[13].recordingAssignment = `You are going to read the text aloud. You have 1.5 minutes to read the text silently, and then be ready to read it aloud. Remember that you will not have more than 2 minutes for reading aloud.

New Year is one of the most popular holidays all over the world. People have been celebrating it for thousands of years. In ancient times, different cultures celebrated the New Year at different times of the year. For example, the ancient Egyptians celebrated it when the river Nile flooded. Today, most countries celebrate the New Year on the first of January according to the modern calendar.

There are many interesting traditions connected with this holiday. In many countries, people decorate their homes with lights and Christmas trees. Families usually get together to have a special dinner. At midnight, they listen to the clock striking, make a wish, and wish each other happiness and health. Some cities organize big firework displays. People believe that loud noises and bright lights scare away bad spirits and bring good luck for the coming year.`;

window.GAME_DATA.days[9].helperLine = 'Ответь на вопросы Спарка о Новом годе и отправь запись учителю!';
window.GAME_DATA.days[9].recordingTitle = 'Новогоднее интервью со Спарком';
window.GAME_DATA.days[9].recordingAssignment = `New Year interview with Spark 🎤

Imagine that Spark is interviewing you about New Year. Read each question and answer it aloud in two or three sentences. Pause between your answers. You do not need to make one continuous speech.

1. How do you usually celebrate New Year’s Eve?

2. Who do you like spending the holiday with? Why?

3. What is your favourite New Year food or drink?

4. What present would you like to give someone? Why?

5. What was your favourite moment during the holidays?

6. What would you like to do in the new year?

Use the voice recorder below to record your answers. You can read the questions silently before you answer.`;

window.GAME_DATA.days[5].giftMessage = `Happy New Year! 🎆

As your English tutor, I want to wish you the most wonderful and magical holidays! 🌟

May the New Year bring you joy, new discoveries, and exciting opportunities to use your English! 📚✨ For now, it’s time to relax, enjoy the winter magic, and recharge your batteries! 🔋⛄️

I am so proud of your progress and I believe in you! 💪❤️

Have a joyful, cozy, and unforgettable New Year! 🎅❄️

P.S. A little holiday surprise: today you are receiving a Christmas tree ornament as a gift! 🎁🎄✨ Let it remind you that you are a shining star, and wonderful things are waiting for you in the new year! 🌟`;
window.GAME_DATA.days[5].helperLine = 'Сегодня Спарк принёс тебе праздничное поздравление и подарок!';

window.GAME_DATA.days[1].title = 'Spark’s Festive Clocks';
window.GAME_DATA.days[1].helperLine = 'Помоги Спарку прочитать время на праздничных часах!';
window.GAME_DATA.days[1].tasks = [
  {
    "format": "words",
    "clockTask": true,
    "clocks": [
      "day02-clock-01.svg",
      "day02-clock-02.svg",
      "day02-clock-03.svg",
      "day02-clock-04.svg",
      "day02-clock-05.svg",
      "day02-clock-06.svg",
      "day02-clock-07.svg",
      "day02-clock-08.svg"
    ],
    "text": "В новогоднюю ночь часы в городе Спарка начали показывать разное время! Чтобы помочь жителям успеть на праздник, посмотри на каждый циферблат и напиши время словами на английском, используя past или to.",
    "segments": [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "answer": [
      "five past two",
      "a quarter past three",
      "twenty past seven",
      "half past ten",
      "twenty-five to two",
      "a quarter to five",
      "ten to nine",
      "five to twelve"
    ],
    "answerAlternatives": {
      "0": [
        "five minutes past two"
      ],
      "1": [
        "quarter past three",
        "fifteen past three",
        "fifteen minutes past three"
      ],
      "2": [
        "twenty minutes past seven"
      ],
      "3": [
        "thirty past ten",
        "thirty minutes past ten"
      ],
      "4": [
        "twenty-five minutes to two"
      ],
      "5": [
        "quarter to five",
        "fifteen to five",
        "fifteen minutes to five"
      ],
      "6": [
        "ten minutes to nine"
      ],
      "7": [
        "five minutes to twelve"
      ]
    },
    "hint": "Длинная красная стрелка показывает минуты, короткая тёмная — часы. Past используют для минут после часа, to — для минут до следующего часа. Quarter — 15 минут, half — 30 минут.",
    "explanation": "1 five past two; 2 a quarter past three; 3 twenty past seven; 4 half past ten; 5 twenty-five to two; 6 a quarter to five; 7 ten to nine; 8 five to twelve."
  }
];
window.GAME_DATA.days[4].helperLine = 'Послушай песню и заполни пропущенные слова!';
window.GAME_DATA.days[4].tasks = [{
  format: 'words', audio: 'last-christmas-single.mp3',
  text: 'Послушайте первый куплет и начало припева песни «Last Christmas». Внимательно следите за текстом и впишите 8 пропущенных слов, которые вы услышите.',
  segments: [
    'Last Christmas I gave you my (1) ',
    '\nBut the very next day you gave it (2) ',
    '\nThis year to save me from (3) ',
    "\nI'll give it to someone (4) ",
    '\n\nOnce bitten and twice (5) ',
    '\nI keep my distance but you still catch my (6) ',
    '\nTell me, baby, do you (7) ',
    " me?\nWell, it's been a year, it doesn't (8) ",
    ' me.'
  ],
  answer: ['heart', 'away', 'tears', 'special', 'shy', 'eye', 'recognize', 'surprise'],
  answerAlternatives: {6: ['recognise']},
  hint: 'Послушай строки ещё раз и обрати внимание на рифмы и смысл фраз.',
  explanation: 'Пропущенные слова: 1 heart, 2 away, 3 tears, 4 special, 5 shy, 6 eye, 7 recognize, 8 surprise.'
}];

window.GAME_DATA.days[8].helperLine = 'Прочитай тексты о рождественских традициях и подбери к каждому вопрос!';
window.GAME_DATA.days[8].passage = `A. For people who live in the northern hemisphere, the thought of celebrating Christmas with great heat and bright sun seems strange and exotic. But in Australia, where the holiday falls in summer, it’s completely normal. Though most of the traditions of celebrating Christmas in Australia are the same as in European countries, there is still a little variation. On Christmas Day, most Australians have the holiday midday dinner outside. The dinner is often followed by some backyard cricket or a swim in the pool.

B. In Italy, children do not ask Santa Claus for presents. In their country an ugly, yet kind old witch named Befana performs Santa’s duties. The witch flies around the world on her broomstick and enters the houses down the chimney. She delivers toys, clothing and candy to well-behaved children and puts coal — or dark candy — in bad kids’ socks.

C. An ancient legend tells us about children from a poor family. Unfortunately, their parents could not afford any Christmas decorations and the kids were upset. However, on Christmas morning when the children woke up, they saw that spiders had spun webs of shiny silk around the tree’s branches. The sun turned each thread into silver and gold. Even nowadays in Europe people decorate their trees with spider webs to welcome good luck.

D. Different celebrations take place over Christmas in Scotland. One of the most important traditions is called First-Footing. Once midnight strikes, all eyes await the arrival of the year’s first visitor. The person who crosses the home’s threshold first is said to bring good fortune for the year ahead. Top of the lucky list: a male, dark-haired visitor. Women or blonde men are believed to be unlucky.

E. According to tradition, on Christmas Eve some Russian people don’t eat anything until the first star has appeared in the sky. In Russia, Christmas is celebrated on the 7th of January, not on the 25th of December like in most other countries. The different date of the holiday is because the Orthodox Church uses the old ‘Julian’ calendar for religious celebration days.

F. Like in most countries the locals of Venezuela, especially in their capital city, Caracas, go to church on Christmas Eve to celebrate the birth of Jesus. However, in Caracas, people of all ages don’t just walk to church, they usually roller skate to church. The streets of Caracas are closed to vehicles up to 8am on Christmas Day to make way for their citizens who use roller skates to travel to and from church.`;
window.GAME_DATA.days[8].tasks = [{
  format: 'match', passage: true,
  text: 'Вы проводите информационный поиск в ходе выполнения проектной работы. Определите, в каком из текстов A–F содержатся ответы на интересующие Вас вопросы 1–7. Один из вопросов останется без ответа.',
  left: ['Текст A', 'Текст B', 'Текст C', 'Текст D', 'Текст E', 'Текст F'],
  options: ['1. What is the most unusual way to get to church on Christmas night?', '2. Who can bring Christmas presents instead of Santa?', '3. Why is the first guest of the New Year so important?', '4. What creature helped to decorate a Christmas tree?', '5. What transport does Santa use in warm countries?', '6. How do people celebrate Christmas in hot climate?', '7. Why is Christmas celebrated on another date in this country?'],
  answer: [6, 2, 4, 3, 7, 1],
  hint: 'Найди в каждом тексте основную тему и сопоставь её с вопросом. Один вопрос останется без ответа.',
  explanation: 'A — 6: Рождество летом в Австралии; B — 2: подарки приносит Бефана; C — 4: ёлку украсили пауки; D — 3: первый гость приносит удачу; E — 7: причина другой даты Рождества; F — 1: в церковь едут на роликах. Вопрос 5 лишний.'
}];

window.GAME_DATA.days[10].title = 'Learning English';
window.GAME_DATA.days[10].helperLine = 'Прочитай текст и образуй подходящие слова!';
window.GAME_DATA.days[10].tasks = [{
  format: 'words', text: 'Преобразуйте слово, написанное заглавными буквами, так, чтобы оно грамматически и лексически соответствовало содержанию текста.',
  segments: ['Millions of people want to learn English. There are lots of ', ' (DIFFER) methods and the main problem is how to choose the best one.\n\nSome people believe that the most ', ' (EFFECT) way is to study English in Britain or in any other English-speaking country.\n\nThe advantage of going to Britain seems obvious. Everyone around you speaks English. It’s practically ', ' (POSSIBLE) to avoid communication,\n\nso you’ll learn English ', ' (QUICK).\n\nOn the other hand, one can learn English at home. There are lots of possibilities there too: a good ', ' (TEACH), a language school or an on-line course.\n\nThere are many ways to get a good language ', ' (EDUCATE) now.'],
  answer: ['different', 'effective', 'impossible', 'quickly', 'teacher', 'education'],
  hint: 'Определи, какая часть речи нужна в каждом пропуске, и обрати внимание на смысл предложения.',
  explanation: '1 different — разные методы; 2 effective — эффективный способ; 3 impossible — невозможно избежать общения; 4 quickly — наречие к learn; 5 teacher — преподаватель; 6 education — образование.'
}];

window.GAME_DATA.days[12].helperLine = 'Прочитай о рождественских традициях и проверь утверждения!';
window.GAME_DATA.days[12].passage = `Christmas Around the World

People celebrate Christmas in different ways. Let’s visit five countries and learn about their traditions!

In the UK, families often sit near the fireplace. Children hang up Christmas stockings for small presents. On Christmas Day, families have dinner together. They often eat turkey, potatoes and Christmas pudding. Some people watch a special speech on TV.

In Japan, Christmas is not a public holiday, so many people go to work. But Christmas is still popular. Many families eat KFC for Christmas dinner. Couples often go for walks and give each other presents.

In Australia, Christmas is in summer. Many people go to the beach. They swim, have barbecues and sing outside. I have heard that Santa sometimes arrives on a surfboard!

In Mexico, there is a Christmas festival called Las Posadas. It lasts nine days. Children go from house to house and sing songs. Many children get their main presents on 6 January, on Three Kings’ Day.

In Finland, many people visit a sauna at Christmas. In the city of Turku, there is a tradition called Christmas Peace. It is more than 500 years old. People in Finland call Santa Claus Joulupukki. Some families also light candles for people who have died.

Christmas traditions are different, but the holiday is a special time for families and friends.`;
window.GAME_DATA.days[12].tasks = [{
  format: 'match', passage: true,
  text: 'Прочитай текст. Для каждого утверждения выбери 1 — True (верно), 2 — False (неверно) или 3 — Not Stated (в тексте не сказано). Варианты могут повторяться.',
  left: [
    '1. In the UK, children hang up stockings for presents.',
    '2. Christmas is a public holiday in Japan.',
    '3. Many families in Japan eat KFC at Christmas.',
    '4. Christmas is in winter in Australia.',
    '5. The writer has heard that Santa sometimes uses a surfboard in Australia.',
    '6. Las Posadas in Mexico lasts only one day.',
    '7. Many children in Mexico get their main presents on 25 December.',
    '8. All children in Finland believe in Santa Claus.',
    '9. The Christmas Peace tradition in Turku is more than 500 years old.',
    '10. In Finland, people eat gingerbread cookies after visiting a sauna.'
  ],
  options: ['1 — True', '2 — False', '3 — Not Stated'],
  answer: [1, 2, 1, 2, 1, 2, 2, 3, 1, 3],
  hint: 'Найди в тексте нужную страну и сравни утверждение с текстом. Если информации нет, выбери Not Stated.',
  explanation: '1 True: дети развешивают чулки для подарков. 2 False: Рождество в Японии не является официальным выходным. 3 True: многие семьи едят KFC. 4 False: в Австралии лето. 5 True: автор слышал о Санте на доске для сёрфинга. 6 False: Las Posadas длится девять дней. 7 False: многие дети получают основные подарки 6 января. 8 Not Stated: в тексте не сказано, во что верят все дети. 9 True: традиции более 500 лет. 10 Not Stated: об имбирном печенье после сауны ничего не говорится.'
}];

window.GAME_DATA.days[3].helperLine = 'Помоги Спарку закончить новогоднюю историю и повтори грамматику!';
window.GAME_DATA.days[3].tasks = [{
  format: 'words',
  text: 'Прочитай историю. Преобразуй слова в скобках, чтобы они грамматически соответствовали содержанию текста или впиши подходящий предлог времени. Пиши полные формы без сокращений.',
  segments: [
    'My grandfather usually ',
    ' (SPEND) New Year’s Eve at home with us, but this year he has a surprise. As I write this message, my parents ',
    ' (HANG) paper stars around the living room. On the table there are three ',
    ' (BOX) covered in silver paper. Nobody knows what is inside them.\n\nWe always have our family dinner ',
    ' (PREPOSITION) 31 December, and we open our presents ',
    ' (PREPOSITION) midnight. This year, however, Grandad wants us to play a guessing game first. Each box contains a clue to a different surprise.\n\nI like ',
    ' (MAKE) things by hand, so I have prepared a small gift for everyone. My sister enjoys ',
    ' (COOK), and she has made a cake. My brother hates ',
    ' (CLEAN) the kitchen afterwards, but he helps anyway. Our little cousin can’t stand ',
    ' (WAIT) to find out what the surprises are, while our friends love ',
    ' (DANCE) whenever they hear music.\n\nWhen we open the ',
    ' (TWO) box, we find tickets for a winter concert. I think this will be one of the ',
    ' (MEMORABLE) New Year celebrations our family has ever had!'
  ],
  answer: ['spends', 'are hanging', 'boxes', 'on', 'at', 'making', 'cooking', 'cleaning', 'waiting', 'dancing', 'second', 'most memorable'],
  answerAlternatives: {5: ['to make'], 7: ['to clean'], 8: ['to wait'], 9: ['to dance']},
  hint: 'Сначала прочитай всю историю. Обрати внимание на указатели времени, число предметов и слова перед каждым пропуском.',
  explanation: '1 spends — привычное действие, Present Simple; 2 are hanging — действие происходит в момент рассказа, Present Continuous; 3 boxes — множественное число; 4 on — с конкретной датой; 5 at — с midnight; 6 making, 7 cooking, 8 cleaning, 9 waiting, 10 dancing — формы на -ing после выражений отношения; 11 second — порядковое числительное; 12 most memorable — превосходная степень длинного прилагательного.'
}];

window.GAME_DATA.days[3].title = 'Festive Traditions';
window.GAME_DATA.days[3].helperLine = 'Помоги Спарку найти названия праздничных традиций!';
window.GAME_DATA.days[3].tasks = [
  {
    "format": "match",
    "puzzle": true,
    "picturePuzzle": true,
    "text": "Посмотри на картинки и найди подходящие английские фразы. Перетащи фразу на картинку или нажми сначала на фразу, а затем на картинку. Нажми на заполненную картинку, чтобы изменить ответ.",
    "left": [
      "Картинка 1",
      "Картинка 2",
      "Картинка 3",
      "Картинка 4",
      "Картинка 5",
      "Картинка 6",
      "Картинка 7",
      "Картинка 8"
    ],
    "pictures": [
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png",
      "day04-festive-traditions.png"
    ],
    "pictureDescriptions": [
      "украшают ёлку",
      "обмениваются подарками",
      "смотрят фейерверк",
      "ведут обратный отсчёт до Нового года",
      "вешают рождественские чулки",
      "поют рождественские песни",
      "пекут праздничное печенье",
      "записывают новогодние планы"
    ],
    "options": [
      "sing Christmas carols",
      "make New Year’s resolutions",
      "exchange presents",
      "bake festive cookies",
      "watch fireworks",
      "decorate the Christmas tree",
      "hang up Christmas stockings",
      "count down to the New Year"
    ],
    "answer": [
      6,
      3,
      5,
      8,
      7,
      1,
      4,
      2
    ],
    "hint": "Обрати внимание на предметы и действия на картинках: stockings — рождественские чулки, carols — рождественские песни, resolutions — планы и обещания на новый год.",
    "explanation": "Decorate the Christmas tree — украшать ёлку; exchange presents — обмениваться подарками; watch fireworks — смотреть фейерверк; count down to the New Year — вести обратный отсчёт до Нового года; hang up Christmas stockings — развешивать рождественские чулки; sing Christmas carols — петь рождественские песни; bake festive cookies — печь праздничное печенье; make New Year’s resolutions — составлять планы на Новый год."
  },
  {
    "format": "match",
    "puzzle": true,
    "meaningPuzzle": true,
    "text": "Match the words and phrases with their meanings. Соедини каждое выражение с его значением на английском: перетащи карточки друг на друга или нажми на них по очереди. Нажми на готовую пару, чтобы разъединить её.",
    "left": [
      "make New Year’s resolutions",
      "exchange presents",
      "watch fireworks",
      "count down to the New Year",
      "sing Christmas carols",
      "hang up Christmas stockings",
      "decorate the Christmas tree",
      "bake festive cookies"
    ],
    "options": [
      "put ornaments and lights on a Christmas tree",
      "give gifts to each other",
      "make small sweet treats in the oven for a celebration",
      "count the last seconds before the new year begins",
      "watch colourful lights in the night sky",
      "make plans or promises for the coming year",
      "sing traditional songs about Christmas",
      "put up special socks for Christmas gifts"
    ],
    "answer": [
      6,
      2,
      5,
      4,
      7,
      8,
      1,
      3
    ],
    "hint": "Ищи ключевые слова: gifts — подарки, songs — песни, seconds — секунды, promises — обещания.",
    "explanation": "Make resolutions — make plans or promises for the coming year; exchange presents — give gifts to each other; watch fireworks — watch colourful lights in the night sky; count down — count the last seconds before the new year begins; sing Christmas carols — sing traditional Christmas songs; hang up stockings — put up special socks for gifts; decorate the tree — put ornaments and lights on it; bake festive cookies — make sweet treats in the oven."
  }
];

// Перестановка заданий между днями; локации и награды остаются на своих местах.
{
  const days = window.GAME_DATA.days;
  const previous = days.map(day => ({...day}));
  const sourceIndices = [3, 4, 5, 6, 7, 8, 9, 2];
  sourceIndices.forEach((source, offset) => {
    const destination = offset + 2;
    const {location, reward} = previous[destination];
    days[destination] = {...previous[source], location, reward};
  });
}

// День 8: история и последовательность событий.
{
  const day = window.GAME_DATA.days[7];
  day.title = 'The Missing Star';
  day.helperLine = 'Прочитай историю Спарка и восстанови порядок событий!';
  day.passage = `The Missing Star

On New Year’s Eve, Spark the fox walked through the snowy streets to his friend Mia’s house. He carried a small box of colourful lights. Mia opened the door and invited him inside. She was decorating the Christmas tree, and the room smelled of oranges and warm cake.

Mia wanted to put a golden star on top of the tree, but she could not find it. She remembered putting it in a box the day before. Spark offered to help. He looked under the table and found three boxes. One had silver balls inside, and the other two were empty.

Then Mia looked behind the sofa. She found her old red scarf, but there was no star. Spark noticed some gold paper near the window. He thought it might be a clue, but it was only part of an old gift bag.

A few minutes later, the friends heard a strange noise. Mia thought someone was outside, so she opened the door. Nobody was there. When she closed it, they heard the noise again, this time from the window.

Spark went closer and looked behind the curtain. Mia’s cat was playing with the missing star! It had taken the star from the box that morning. Mia carefully took it from the cat and put it on top of the tree.

Finally, Spark hung his colourful lights on the tree. The friends made hot chocolate and sat down to enjoy the beautiful lights. The cat fell asleep by the warm fire. Everything was ready for New Year!`;
  day.tasks = [{
    format: 'order', storySequence: true, passage: true,
    text: 'Прочитай историю и расположи девять событий в правильном порядке. Некоторые события похожи: внимательно следи за тем, кто и где искал звезду. Нажимай на карточки по очереди. Чтобы убрать карточку из своей последовательности, нажми на неё ещё раз.',
    options: [
      'Spark noticed a piece of gold paper near the window.',
      'Mia put the golden star on top of the tree.',
      'Mia looked behind the sofa and found her scarf.',
      'Spark brought a box of lights to Mia’s house.',
      'Spark hung the colourful lights on the tree.',
      'Mia opened the door because she thought someone was outside.',
      'Spark found boxes under the table.',
      'The friends made hot chocolate and enjoyed the lights.',
      'Spark found Mia’s cat playing with the star.'
    ],
    answer: [4, 7, 3, 1, 6, 9, 2, 5, 8],
    hint: 'Следи за местами: стол, диван, окно, дверь и занавеска. Вспомни, что произошло после того, как Мия нашла звезду.',
    explanation: 'Спарк пришёл с гирляндой и нашёл коробки под столом. Мия обнаружила шарф за диваном; затем Спарк заметил бумагу у окна. Мия открыла дверь, после чего Спарк нашёл кота со звездой. Мия украсила ёлку звездой, Спарк повесил гирлянду, а затем друзья приготовили горячий шоколад.'
  }];
}

// День 11: смайлики и формы на -ing.
{
 const day = window.GAME_DATA.days[10];
 day.title = 'Spark’s Holiday Emojis';
 day.helperLine = 'Расшифруй праздничные смайлики Спарка!';
 day.passage = '';
 day.tasks = [
  {
    "format": "words",
    "emojiGrammar": true,
    "text": "Спарк приготовил праздничные предложения, но заменил слова смайликами! Вставь в предложения глаголы, чтобы они грамматически соответствовали тексту",
    "legend": [
      "😍 — love",
      "👍 — like",
      "❤️ — enjoy",
      "👌 — don’t mind",
      "😞 — don’t like",
      "😫 — hate",
      "😵 — can’t stand"
    ],
    "prompts": [
      "Spark 😍 (decorate) the Christmas tree with colourful lights.",
      "Mia 👍 (make) presents for her friends.",
      "The children ❤️ (bake) gingerbread cookies.",
      "Spark 👌 (help) his family in the kitchen.",
      "I 😞 (clean) the house after the New Year party.",
      "Mia’s cat 😫 (wear) a festive hat.",
      "The children 😵 (wait) in a long queue at the Christmas market.",
      "My parents 😍 (watch) fireworks on New Year’s Eve.",
      "Mia ❤️ (take) photos of the Christmas lights."
    ],
    "segments": [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
    ],
    "answer": [
      "loves decorating",
      "likes making",
      "enjoy baking",
      "doesn’t mind helping",
      "don’t like cleaning",
      "hates wearing",
      "can’t stand waiting",
      "love watching",
      "enjoys taking"
    ],
    "answerAlternatives": {
      "3": [
        "does not mind helping"
      ],
      "4": [
        "do not like cleaning"
      ],
      "6": [
        "cannot stand waiting",
        "can not stand waiting"
      ]
    },
    "hint": "Проверь, кто выполняет действие: с he, she или it добавь -s к love, like, enjoy и hate; в отрицании используй doesn’t. После выражения поставь глагол в форму на -ing.",
    "explanation": "1 loves decorating; 2 likes making; 3 enjoy baking; 4 doesn’t mind helping; 5 don’t like cleaning; 6 hates wearing; 7 can’t stand waiting; 8 love watching; 9 enjoys taking."
  }
];
}
