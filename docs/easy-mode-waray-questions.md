# Easy mode: Waray Lessons 1–10, all questions

Generated from data/lessons/waray-lesson1.ts to waray-lesson10.ts. Source of the Waray: the Waray speaker questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf; plain-text copy docs/waray/waray-questionnaire.txt), copied exactly: no Waray was invented, translated, re-spelled or corrected ("ak" and "ako" both kept). Each lesson has 10 items: #1 matching (5 pairs, counts as 1), #2–4 multiple choice, #5–6 fill in the blank, #7 arrange the words, #8 speaking, #9–10 lesson assessment. Arrange items show the English ("Make this sentence in Waray: …"). Tiles and chips are listed as stored; the app shuffles them. Tiles are lower-case except names and days (Maria, Domingo). Each imported item is marked "// From speaker questionnaire, item #N" in the lesson file. The inferred items replaced are in docs/easy-mode-removed/waray-lessonN.md. Items to check are collected in docs/waray/speaker-checklist.md.

Statuses: "From speaker questionnaire" (copied); "developer-added hint, to confirm" (the questionnaire's fill-in has no English and another chip could also fit, so an English hint was added; no Waray changed); "to confirm by a Waray speaker" (from the questionnaire's Implementation Notes); "could use a different item" (the same answer or tested word appears in two items of the lesson, as the questionnaire designed it; kept as listed exceptions in utils/warayEasyMode.test.ts); "Held" (not in the app until the speaker answers).

Matching uses the pairs from each answer key; the questionnaire's unused options are the distractors. Fill-ins offer the questionnaire's own choices for each item, the wrong ones as distractors. A distractor, wrong chip or spare tile may be a correct answer elsewhere in the same lesson (one rule-level exception for Waray Easy: topic-vocabulary lessons; hints remove ambiguity); none is the answer of its own item.

XP is the same as Kapampangan Easy: vocabulary 10, conversation 10, matching 5, sentences 10, speaking 10, assessment 15 (total 60).

| Lesson | Title | Items | From speaker | Held | Pass mark |
|---|---|---|---|---|---|
| 1 | Basic Greetings and Self-Introduction | 10 | 10 | 0 | 70% |
| 2 | Common Expressions and Responses | 10 | 10 | 0 | 70% |
| 3 | Numbers and Counting | 10 | 10 | 0 | 70% |
| 4 | Days, Months, and Time | 9 | 9 | 1 | 70% |
| 5 | Family Members and Relationships | 10 | 10 | 0 | 70% |
| 6 | Food and Drinks | 10 | 10 | 0 | 70% |
| 7 | Colors and Shapes | 10 | 10 | 0 | 70% |
| 8 | Animals and Nature | 10 | 10 | 0 | 70% |
| 9 | Asking and Answering Simple Questions | 10 | 10 | 0 | 70% |
| 10 | Introducing Other People | 10 | 10 | 0 | 70% |

Total: 99 items in the app, 1 held (L4 #5).

## Waray Lesson 1: Basic Greetings and Self-Introduction

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray expression with its English meaning. | Maupay nga kulop → Good afternoon; Salamat → Thank you; Kumusta ka? → How are you?; Maupay nga gab-i → Good evening; Makadi na ako → Goodbye. Distractors: Good morning, You're welcome, I am fine, Where are you from? | Each pair as listed | From speaker questionnaire |
| 2 | Multiple choice | What does "Maupay man" mean? | A. I am fine.<br>B. Thank you.<br>C. Good evening.<br>D. You're welcome. | A. I am fine. | From speaker questionnaire |
| 3 | Multiple choice | What does "Diri" mean? | A. Yes<br>B. No<br>C. I<br>D. You | B. No | From speaker questionnaire |
| 4 | Multiple choice | What does "Taga diin ka?" mean? | A. What is your name?<br>B. How are you?<br>C. Where are you from?<br>D. How old are you? | C. Where are you from? | From speaker questionnaire |
| 5 | Fill in the blank | An akon __________ hi Maria. | Chips: ngaran, edad, imo, taga, salamat, diin (5 wrong) | ngaran | From speaker questionnaire; finished sentence "An akon ngaran hi Maria." is #7's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | Taga __________ ako. | Chips: Samar, ngaran, maupay, akon, salamat, gab-i (5 wrong) | Samar | From speaker questionnaire |
| 7 | Arrange the words | Make this sentence in Waray: “My name is Maria.” | Tiles: an, akon, ngaran, hi, Maria. Spare tiles: imo | An akon ngaran hi Maria. | From speaker questionnaire; same sentence as #5 finished: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 8 | Speaking | Say this in Waray: “Good morning!” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Maupay nga aga! | From speaker questionnaire |
| 9 | Lesson assessment | What does "Ano an imo ngaran?" mean? | A. Where are you from?<br>B. How old are you?<br>C. What is your name?<br>D. How are you? | C. What is your name? | From speaker questionnaire |
| 10 | Lesson assessment | Which sentence correctly introduces someone named Pedro? | A. Taga Pedro ako.<br>B. An akon ngaran hi Pedro.<br>C. Kumusta hi Pedro?<br>D. Maupay nga Pedro. | B. An akon ngaran hi Pedro. | From speaker questionnaire |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 2: Common Expressions and Responses

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray expression with its English meaning. | Waray sapayan → You're welcome; Diri ako maaram → I don't know; Nauyon ako → I agree; Pasayloa ako → I'm sorry; Hulat anay → Wait a moment. Distractors: Please help me, I disagree, Thank you, I understand | Each pair as listed | From speaker questionnaire; "Diri ako maaram" is also #7's answer and #6's finished sentence; "Hulat anay" / "Wait a moment" is also #9: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 2 | Multiple choice | Someone asks if you understand the lesson, and you do. What should you say? | A. Diri ako maaram.<br>B. Diri ak nakakasabot.<br>C. Nakasabot ak.<br>D. Pasayloa ako. | C. Nakasabot ak. | From speaker questionnaire |
| 3 | Multiple choice | Your friend asks if you agree with their statement. You agree. What should you say? | A. Diri ako nauyon.<br>B. Oo, nauyon ako.<br>C. Diri ako maaram.<br>D. Pasayloa ako. | B. Oo, nauyon ako. | From speaker questionnaire |
| 4 | Multiple choice | What does "Puydi mo ba ako buligan?" mean? | A. Can you repeat that?<br>B. Can you help me?<br>C. What did you say?<br>D. Can you explain it? | B. Can you help me? | From speaker questionnaire |
| 5 | Fill in the blank | Damo nga __________! | Chips: Salamat, Hulat, Diri, Oo, Maaram, Sige, Bangin, Alayon (7 wrong) | Salamat | From speaker questionnaire; finished sentence "Damo nga Salamat!" is #10's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | __________ ako maaram. (hint: I don't know.) | Chips: Oo, Diri, Salamat, Hulat, Sige, Bangin, Alayon, Pasaylo (7 wrong) | Diri | From speaker questionnaire; developer-added hint, to confirm; finished sentence "Diri ako maaram." is #1's pair and #7's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 7 | Arrange the words | Make this sentence in Waray: “I don't know.” | Tiles: diri, ako, maaram. Spare tiles: nauyon, ko | Diri ako maaram. | From speaker questionnaire; same as pair "Diri ako maaram" (#1): could use a different item (questionnaire design, Easy review; speaker may replace) |
| 8 | Speaking | Say this in Waray: “I don't understand.” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Diri ak nakakasabot. | From speaker questionnaire |
| 9 | Lesson assessment | What does "Hulat anay" mean? | A. Come here.<br>B. Wait a moment.<br>C. Go there.<br>D. Let's go. | B. Wait a moment. | From speaker questionnaire; "Hulat anay" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 10 | Lesson assessment | Someone helps you with a difficult task. What is the most appropriate response? | A. Diri ako maaram.<br>B. Damo nga salamat.<br>C. Diri ko nasasabtan.<br>D. Hulat anay. | B. Damo nga salamat. | From speaker questionnaire; same as #5 finished: could use a different item (questionnaire design, Easy review; speaker may replace) |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 3: Numbers and Counting

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each number with its correct Waray translation. | Five → Lima; Ten → Napulo; Three → Tulo; Eight → Walo; Two → Duha. Distractors: Siyam, Pito, Upat | Each pair as listed | From speaker questionnaire |
| 2 | Multiple choice | What is 12 in Waray? | A. Onse<br>B. Dose<br>C. Trese<br>D. Katorse | B. Dose | From speaker questionnaire |
| 3 | Multiple choice | What is 25 in Waray? | A. Baynte singko<br>B. Traynta<br>C. Baynte<br>D. Kinse | A. Baynte singko | From speaker questionnaire |
| 4 | Multiple choice | What is 100 in Waray? | A. Usa ka yukot<br>B. Usa ka gatos<br>C. Napulo<br>D. Singkwenta | B. Usa ka gatos | From speaker questionnaire |
| 5 | Fill in the blank | 20 = __________ | Chips: Lima, Baynte, Pito, Napulo, Siyam, Trese (5 wrong) | Baynte | From speaker questionnaire |
| 6 | Fill in the blank | __________ anyos ako. (hint: 18) | Chips: Kinse, Disiotso, Baynte, Disisais, Dose, Onse, Trese (6 wrong) | Disiotso | From speaker questionnaire; finished sentence "Disiotso anyos ako." is #7's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 7 | Arrange the words | Make this sentence in Waray: “I am eighteen years old.” | Tiles: disiotso, anyos, ako. Spare tiles: kinse, kamo | Disiotso anyos ako. | From speaker questionnaire; same as #6 finished: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 8 | Speaking | Say this in Waray: “1, 2, 3, 4, 5” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Usa, duha, tulo, upat, lima. | From speaker questionnaire |
| 9 | Lesson assessment | What is the Waray word for the number 6? | A. Pito<br>B. Unom<br>C. Lima<br>D. Walo | B. Unom | From speaker questionnaire |
| 10 | Lesson assessment | What is the correct Waray translation of 15? | A. Katorse<br>B. Disisais<br>C. Kinse<br>D. Trese | C. Kinse | From speaker questionnaire |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 4: Days, Months, and Time

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English day with its correct Waray equivalent. | Monday → Lunes; Wednesday → Miyerkoles; Friday → Biyernes; Sunday → Domingo; Saturday → Sabado. Distractors: Martes, Huybes | Each pair as listed | From speaker questionnaire |
| 2 | Multiple choice | What is the Waray word for February? | A. Pebrero<br>B. Agosto<br>C. Abril<br>D. Disyembre | A. Pebrero | From speaker questionnaire |
| 3 | Multiple choice | What does "Buwas" mean? | A. Yesterday<br>B. Tomorrow<br>C. Today<br>D. Next week | B. Tomorrow | From speaker questionnaire |
| 4 | Multiple choice | What does "Ano na an oras?" mean? | A. What day is it today?<br>B. What month is it now?<br>C. What time is it?<br>D. What year is it? | C. What time is it? | From speaker questionnaire |
| 5 | Fill in the blank | __________ yana. (Today) | — | Yana | Held: the finished sentence reads "Yana yana"; needs a new sentence (speaker checklist) |
| 6 | Fill in the blank | Enero an siyahan nga __________ han tuig. | Chips: adlaw, oras, bulan, semana, minuto, gab-i (5 wrong) | bulan | From speaker questionnaire |
| 7 | Arrange the words | Make this sentence in Waray: “I will go tomorrow.” | Tiles: makadto, ako, buwas. Spare tiles: kakulop, Domingo | Makadto ako buwas. | From speaker questionnaire; tile Domingo keeps its capital (a day) |
| 8 | Speaking | Say this in Waray: “What day is it today?” (has a recording) | — | Ano nga adlaw yana? | From speaker questionnaire |
| 9 | Lesson assessment | What is the Waray word for December? | A. Hunyo<br>B. Oktubre<br>C. Disyembre<br>D. Setyembre | C. Disyembre | From speaker questionnaire |
| 10 | Lesson assessment | What does "Alas-tres na" mean? | A. It is three o'clock.<br>B. It is five o'clock.<br>C. It is twelve o'clock.<br>D. It is seven o'clock. | A. It is three o'clock. | From speaker questionnaire |

Total: 9 (1 held) · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 5: Family Members and Relationships

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English family member with its correct Waray equivalent. | Father → Amay / Tatay; Mother → Iroy / Nanay; Brother → Bugto nga lalaki; Grandmother → Lola; Younger sibling → Manghod. Distractors: Tiyo, Magurang, Patod, Pamilya | Each pair as listed | From speaker questionnaire; answers "Amay / Tatay" and "Iroy / Nanay" kept exactly as written; to confirm by a Waray speaker |
| 2 | Multiple choice | What is the Waray word for family? | A. Balay<br>B. Pamilya<br>C. Bugto<br>D. Kapamilya | B. Pamilya | From speaker questionnaire |
| 3 | Multiple choice | What does "Magurang" mean? | A. Younger sibling<br>B. Older sibling<br>C. Grandfather<br>D. Cousin | B. Older sibling | From speaker questionnaire |
| 4 | Multiple choice | What does "Akon" mean? | A. Your<br>B. Their<br>C. My<br>D. His or her | C. My | From speaker questionnaire; "Akon" is also #5's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 5 | Fill in the blank | Amo ini an __________ amay. (hint: This is my father.) | Chips: akon, imo, ira, iya, amon, aton (5 wrong) | akon | From speaker questionnaire; developer-added hint, to confirm; answer "akon" is also asked in #4: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | May duha ako nga __________. (hint: I have two siblings.) | Chips: bulan, bugto, adlaw, pamilya, balay, tuig (5 wrong) | bugto | From speaker questionnaire; developer-added hint, to confirm |
| 7 | Arrange the words | Make this sentence in Waray: “This is my family.” | Tiles: amo, ini, an, akon, pamilya. Spare tiles: balay | Amo ini an akon pamilya. | From speaker questionnaire |
| 8 | Speaking | Say this in Waray: “This is my mother.” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Amo ini an akon nanay. | From speaker questionnaire |
| 9 | Lesson assessment | What does "Pira an imo bugto?" mean? | A. Who is your father?<br>B. How many siblings do you have?<br>C. Where is your family?<br>D. Who is your grandmother? | B. How many siblings do you have? | From speaker questionnaire |
| 10 | Lesson assessment | How do you say "I love my family" in Waray? | A. Hinigugma ko an akon pamilya.<br>B. Makadto ako buwas.<br>C. Pira na an oras?<br>D. Amo ini an akon balay. | A. Hinigugma ko an akon pamilya. | From speaker questionnaire |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 6: Food and Drinks

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English word with its correct Waray equivalent. | Cooked rice → Kan-on; Fish → Isda; Chicken → Manok; Banana → Saging; Milk → Gatas. Distractors: Tubig, Bugas, Mangga, Tinapay | Each pair as listed | From speaker questionnaire |
| 2 | Multiple choice | What is the Waray word for mango? | A. Mangga<br>B. Langka<br>C. Lubi<br>D. Kapayas | A. Mangga | From speaker questionnaire |
| 3 | Multiple choice | What is the Waray word for egg? | A. Asin<br>B. Bonay<br>C. Lana<br>D. Kamatis | B. Bonay | From speaker questionnaire |
| 4 | Multiple choice | What does "Busog" mean? | A. Hungry<br>B. Thirsty<br>C. Full<br>D. Delicious | C. Full | From speaker questionnaire |
| 5 | Fill in the blank | __________ ako. (hint: I am hungry.) | Chips: Gin-gugutom, Uhaw, Busog, Karuyag, Marasa, Tubig (5 wrong) | Gin-gugutom | From speaker questionnaire |
| 6 | Fill in the blank | Karuyag ko hin __________. (hint: I want water.) | Chips: tubig, mangga, manok, kan-on, bonay, saging (5 wrong) | tubig | From speaker questionnaire |
| 7 | Arrange the words | Make this sentence in Waray: “I want to drink water.” | Tiles: karuyag, ko, uminom, hin, tubig. Spare tiles: kumaon | Karuyag ko uminom hin tubig. | From speaker questionnaire |
| 8 | Speaking | Say this in Waray: “I am thirsty.” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Gin-uuhaw ako. | From speaker questionnaire |
| 9 | Lesson assessment | What does "Pamahaw" mean? | A. Dinner<br>B. Lunch<br>C. Breakfast<br>D. Food | C. Breakfast | From speaker questionnaire |
| 10 | Lesson assessment | How do you say "The food is delicious" in Waray? | A. Gutom ako.<br>B. Marasa an pagkaon.<br>C. Karuyag ko kumaon.<br>D. Busog na ako. | B. Marasa an pagkaon. | From speaker questionnaire |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 7: Colors and Shapes

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English color with its correct Waray equivalent. | Red → Pula; Pink → Rosas; Green → Berde; Black → Itom; White → Busag. Distractors: Asul, Dulaw, Lila | Each pair as listed | From speaker questionnaire; pair Black → Itom is also #5's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 2 | Multiple choice | What is the Waray word for a circle? | A. Lidong<br>B. Kuwadrado<br>C. Trayanggulo<br>D. Rektanggulo | A. Lidong | From speaker questionnaire |
| 3 | Multiple choice | What does "Dako" mean? | A. Small<br>B. Old<br>C. Big<br>D. New | C. Big | From speaker questionnaire |
| 4 | Multiple choice | What is the Waray word for triangle? | A. Oblong<br>B. Trayanggulo<br>C. Kuwadrado<br>D. Lidong | B. Trayanggulo | From speaker questionnaire |
| 5 | Fill in the blank | An bag __________. (hint: The bag is black.) | Chips: Itom, Busag, Pula, Asul, Dulaw, Berde (5 wrong) | Itom | From speaker questionnaire; "Itom" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | __________ an libro. (hint: The book is small.) | Chips: Dako, Gutiay, Bag-o, Daan, Pula, Itom (5 wrong) | Gutiay | From speaker questionnaire; finished sentence "Gutiay an libro." is the sentence #10 asks about: could use a different item (questionnaire design, Easy review; speaker may replace). Found in Step 2 (not in the Step 1 list) |
| 7 | Arrange the words | Make this sentence in Waray: “This is red.” | Tiles: pula, ini. Spare tiles: asul, an, bola | Pula ini. | From speaker questionnaire |
| 8 | Speaking | Say this in Waray: “What color is this?” (no recording yet) | — | Ano nga kolor ini? | From speaker questionnaire |
| 9 | Lesson assessment | What does "Busag an akon bado" mean? | A. My shirt is black.<br>B. My shirt is white.<br>C. My shirt is red.<br>D. My shirt is blue. | B. My shirt is white. | From speaker questionnaire |
| 10 | Lesson assessment | What does "Gutiay an libro" mean? | A. The book is big.<br>B. The book is new.<br>C. The book is small.<br>D. The book is old. | C. The book is small. | From speaker questionnaire; asks about #6's finished sentence: could use a different item (questionnaire design, Easy review; speaker may replace) |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 8: Animals and Nature

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English animal with its correct Waray equivalent. | Dog → Ayam; Cat → Misay; Bird → Tamsi; Cow → Baka; Goat → Kanding. Distractors: Baboy, Kabayo, Karabaw | Each pair as listed | From speaker questionnaire; pairs Dog → Ayam (also #5) and Goat → Kanding (also #9): could use a different item (questionnaire design, Easy review; speaker may replace) |
| 2 | Multiple choice | What is the Waray word for wood? | A. Kahoy<br>B. Bukad<br>C. Dahon<br>D. Gamut | A. Kahoy | From speaker questionnaire |
| 3 | Multiple choice | What does "Uran" mean? | A. Wind<br>B. Rain<br>C. Sun<br>D. Sea | B. Rain | From speaker questionnaire |
| 4 | Multiple choice | What is the Waray word for river? | A. Salog<br>B. Langit<br>C. Bukid<br>D. Dagat | A. Salog | From speaker questionnaire |
| 5 | Fill in the blank | Dako an __________. (hint: The dog is big.) | Chips: ayam, uran, bukad, misay, kahoy, tamsi (5 wrong) | ayam | From speaker questionnaire; "ayam" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | Berde an __________. (hint: The leaf is green.) | Chips: dagat, dahon, bato, bukid, langit, salog (5 wrong) | dahon | From speaker questionnaire; "dahon" is also asked in #10: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 7 | Arrange the words | Make this sentence in Waray: “The bird is flying.” | Tiles: nalupad, an, tamsi. Spare tiles: ayam, dako | Nalupad an tamsi. | From speaker questionnaire |
| 8 | Speaking | Say this in Waray: “It is raining.” (no recording yet; no pitch/expression chips (no practiceData phrase with this text)) | — | Nag-uuran. | From speaker questionnaire |
| 9 | Lesson assessment | What does "Kanding" mean? | A. Cow<br>B. Goat<br>C. Horse<br>D. Carabao | B. Goat | From speaker questionnaire; "Kanding" / "Goat" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 10 | Lesson assessment | What does "Dahon" mean? | A. Flower<br>B. Root<br>C. Leaf<br>D. Seed | C. Leaf | From speaker questionnaire; "Dahon" is also #6's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 9: Asking and Answering Simple Questions

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray question word with its correct English meaning. | Ano → What; Hin-o → Who; Diin → Where; San-o → When; Pira → How many / How much. Distractors: Why, How, Which | Each pair as listed | From speaker questionnaire; pairs Ano (also #5), Hin-o (also #2) and San-o / When (also #4, #6): could use a different item (questionnaire design, Easy review; speaker may replace) |
| 2 | Multiple choice | Which Waray question word is used to ask about a person? | A. Pira<br>B. Kay ano<br>C. Hin-o<br>D. Ano | C. Hin-o | From speaker questionnaire; "Hin-o" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 3 | Multiple choice | What does "Tikain ka?" mean? | A. Where are you going?<br>B. Where are you from?<br>C. Who are you?<br>D. How old are you? | A. Where are you going? | From speaker questionnaire |
| 4 | Multiple choice | Which Waray word means "When"? | A. San-o<br>B. Ano<br>C. Pira<br>D. Hin-o | A. San-o | From speaker questionnaire; "San-o" is also a #1 pair and #6's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 5 | Fill in the blank | __________ an imo ngaran? (hint: What is your name?) | Chips: Ano, Hin-o, Diin, San-o, Pira, Kay ano (5 wrong) | Ano | From speaker questionnaire; developer-added hint, to confirm; "Ano" is also a #1 pair; finished sentence "Ano an imo ngaran?" is #7's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | __________ ka makadto? (hint: When will you go?) | Chips: Ano, Hin-o, Diin, San-o, Pira, Hain (5 wrong) | San-o | From speaker questionnaire; developer-added hint, to confirm; "San-o" is also a #1 pair and #4's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 7 | Arrange the words | Make this sentence in Waray: “What is your name?” | Tiles: ano, an, imo, ngaran. Spare tiles: diin, ka | Ano an imo ngaran? | From speaker questionnaire; same as #5 finished: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 8 | Speaking | Say this in Waray: “How old are you?” (no recording yet) | — | Pira na an imo edad? | From speaker questionnaire |
| 9 | Lesson assessment | What does "Pira ini?" mean? | A. What is this?<br>B. Who owns this?<br>C. How much is this?<br>D. Where is this? | C. How much is this? | From speaker questionnaire |
| 10 | Lesson assessment | What is the best Waray response to "Taga diin ka?" if you are from Samar? | A. Disiotso anyos ako.<br>B. An akon ngaran hi Ana.<br>C. Taga Samar ako.<br>D. Maupay ako. | C. Taga Samar ako. | From speaker questionnaire |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Waray Lesson 10: Introducing Other People

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. There are extra answer choices. | Sangkay → Friend; Iroy/Nanay → Mother; Bugto → Brother or sister; Klasmet → Classmate; Amay/Tatay → Father. Distractors: Teacher, Neighbor, Student | Each pair as listed | From speaker questionnaire; pairs Sangkay (also #5) and Bugto / Brother or sister (also #3): could use a different item (questionnaire design, Easy review; speaker may replace). Iroy/Nanay and Amay/Tatay kept as written; the questionnaire's Implementation Note lists them as alternatives that "can be accepted where appropriate": to confirm by a Waray speaker |
| 2 | Multiple choice | What does “Sangkay ko ini” mean? | A. This is my teacher.<br>B. This is my friend.<br>C. This is my mother.<br>D. This is my classmate. | B. This is my friend. | From speaker questionnaire; "Sangkay ko ini" is also #8's answer and #5's finished sentence: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 3 | Multiple choice | Which Waray word means “brother or sister”? | A. Sangkay<br>B. Magurang<br>C. Bugto<br>D. Klasmet | C. Bugto | From speaker questionnaire; "Bugto" is also a #1 pair: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 4 | Multiple choice | What does “Buotan hiya” mean? | A. He or she is kind.<br>B. He or she is angry.<br>C. He or she is young.<br>D. He or she is tired. | A. He or she is kind. | From speaker questionnaire |
| 5 | Fill in the blank | ______ ko ini. (hint: This is my friend.) | Chips: Sangkay, Nanay, Bugto, Klasmet, Tatay, Maestra (5 wrong) | Sangkay | From speaker questionnaire; "Sangkay" is also a #1 pair; finished sentence "Sangkay ko ini." is asked in #2 and is #8's answer: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 6 | Fill in the blank | Ano an iya ______? (hint: What is his or her name?) | Chips: ngaran, relasyon, adlaw, balay, sangkay, kinaiya (5 wrong) | ngaran | From speaker questionnaire |
| 7 | Arrange the words | Make this sentence in Waray: “This is my mother.” | Tiles: nanay, ko, ini. Spare tiles: tatay, hiya, sangkay | Nanay ko ini. | From speaker questionnaire |
| 8 | Speaking | Say this in Waray: “This is my friend.” (no recording yet) | — | Sangkay ko ini. | From speaker questionnaire; alternative in the questionnaire: "Sangkay ko hiya." (He or she is my friend.) The speaking type has no field for alternatives, so it is listed here only. Same as #2's quoted sentence: could use a different item (questionnaire design, Easy review; speaker may replace) |
| 9 | Lesson assessment | Which Waray pronoun can refer to both “he” and “she”? | A. Ako<br>B. Ikaw<br>C. Hiya<br>D. Hira | C. Hiya | From speaker questionnaire |
| 10 | Lesson assessment | Which sentence means “She is friendly”? | A. Buotan hiya.<br>B. Makisangkayon hiya.<br>C. Mauyatom hiya.<br>D. Malipayon hiya. | B. Makisangkayon hiya. | From speaker questionnaire; option C "Mauyatom hiya." restored: Part 2 (L20 #2) gives "Mauyatom / Maduruto" as "hardworking", so it is a valid wrong option (it had been removed in case Mauyatom also meant "friendly"); "Makisangkayon" to confirm by a Waray speaker (Implementation Note) |

Total: 10 · Passing is decided by #9–10 (passPercent: 70%)

## Speaking phrases without pitch/expression chips

Target pitch and expression come from data/practiceData.ts phrases with the same text. These 6 have none (practiceData.ts was left unchanged); the other 4 (L4 "Ano nga adlaw yana?", L7 "Ano nga kolor ini?", L9 "Pira na an imo edad?", L10 "Sangkay ko ini.") already have one.

- L1 #8: Maupay nga aga!
- L2 #8: Diri ak nakakasabot.
- L3 #8: Usa, duha, tulo, upat, lima.
- L5 #8: Amo ini an akon nanay.
- L6 #8: Gin-uuhaw ako.
- L8 #8: Nag-uuran.

Only L4's phrase has a matching recording in assets/audio/Lesson Waray/. L1 has "maupaya nga aga.aac", spelled differently from the questionnaire's "Maupay nga aga!", so it was not used.

## Alternatives

- L10 #8 speaking: "Sangkay ko hiya." (He or she is my friend.) is listed by the questionnaire as an alternative. The speaking type has no field for alternatives, so only "Sangkay ko ini." is in the app.
- L5 #1 and L10 #1: "Amay / Tatay", "Iroy / Nanay" (L5) and "Iroy/Nanay", "Amay/Tatay" (L10) are kept exactly as written, as single matching terms.
