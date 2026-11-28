# Intermediate mode: Waray Lessons 11–20, all questions

Generated from data/lessons/waray-lesson11.ts to waray-lesson20.ts. Source of the Waray: the Waray speaker questionnaire, Part 2 · Intermediate (docs/waray/waray-intermediate-questionnaire.txt, a cleaned copy of docs/waray/Waray Questionnaire.pdf), copied exactly: no Waray was invented, translated, re-spelled or corrected; the only changes are the mechanical fixes listed below. Each lesson has 15 items: #1 matching (5 pairs, counts as 1), #2–6 multiple choice, #7–9 arrange the words, #10–12 speaking, #13–15 lesson assessment. Pass mark 66% (2 of 3 assessment questions). Fill in the blanks is not used in Intermediate mode.

Arrange items show a situation ("What would you say?"); the English meaning shows after the check. All 30 situations are developer-written, to confirm: the questionnaire gives only the English meaning. Tiles are lower-case and listed as stored; the app shuffles them. The vocabulary step is exactly the 5 matching pairs (Waray term, English meaning). Each lesson keeps its intro, objectives, expressions, sentences, conversations and language notes. The inferred items replaced, including the earlier vocabulary, are in docs/intermediate-mode-removed/waray-lessonN.md. Items for the speaker are in docs/waray/speaker-checklist.md.

Statuses: "From speaker questionnaire" (copied); "fix" (a mechanical fix, no Waray wording changed); "developer-written situation, to confirm"; "developer-written meaning, to confirm" (a speaking prompt that gives no English sentence); "repeat" (the same answer or tested word in two items or two lessons, as the questionnaire designed it: questionnaire design, review; speaker may replace; listed as exceptions in utils/warayIntermediateMode.test.ts). A distractor may be a correct answer elsewhere in the lesson (rule-level exception, as in Waray Easy); none is the answer of its own item.

XP: vocabulary 10, conversation 10, matching 5, sentences 10, speaking 10, assessment 15 (total 60), as in Waray Easy and Tagalog Intermediate. The completion requirement now says 66% instead of 70%.

| Lesson | Title | Items | From speaker | Developer-written situations | Pass mark |
|---|---|---|---|---|---|
| 11 | Common Daily Conversations | 15 | 15 | 3 | 66% |
| 12 | Giving Directions and Locations | 15 | 15 | 3 | 66% |
| 13 | Asking for Information | 15 | 15 | 3 | 66% |
| 14 | Pronouns and Common Verbs | 15 | 15 | 3 | 66% |
| 15 | Basic Sentence Structure | 15 | 15 | 3 | 66% |
| 16 | Constructing More Complex Sentences | 15 | 15 | 3 | 66% |
| 17 | Ordering Food | 15 | 15 | 3 | 66% |
| 18 | Shopping and Buying | 15 | 15 | 3 | 66% |
| 19 | Talking About Daily Activities | 15 | 15 | 3 | 66% |
| 20 | Describing People, Places, and Things | 15 | 15 | 3 | 66% |

Total: 150 items, none held.

## Fixes (no Waray wording changed)

1. L19 #8: added the missing tile "hin" (the answer "Nagbabasa ako hin libro ha gab-i." needs it).
2. L13 #7: removed the duplicate "ako" tile.
3. L14 matching: removed the duplicate "Kamo" (option G).
4. L18 matching: the Waray extras (Kwarta, Resibo, Bayad) are replaced by three wrong English options from L18's own multiple choice, as written there: "This is new." (#4 B), "This is big." (#4 D), "Please give me the receipt." (#15 D). None is a pair's answer or another item's correct answer.
5. L17 matching: dropped the English extra "Menu"; Manok and Bugas stay.
6. L15 #9: spare tile "diin" replaced by "nagbabasa" (from #3/#7), because "Diin an imo libro?" is also valid.
7. Spare tiles added where the questionnaire gives none: L16 #8 nagsusurat, nagbabasa; L16 #9 panahon, eksam; L17 #7 busog, iinumon; L17 #9 ngan, busog. Each is from the same lesson and isn't a word of that item's answer.
8. Two-word tiles split: "ha urhi" → "ha" + "urhi" (L11 #9); "ha balay" → "ha" + "balay" (L16 #9). "uran" (L16 #12) and "umuran" (L16 #9) are kept as written.
9. Easy L10 #10: option C "Mauyatom hiya." restored (L20 #2 gives Mauyatom / Maduruto = hardworking).

## Waray Lesson 11: Common Daily Conversations

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Usahay → Sometimes; Pag-amping → Take care; Hulat anay → Wait a moment; Mangaon na kita → Let's eat; Waray pa → Not yet. Distractors: Every day, Tomorrow, Always | Each pair as listed | From speaker questionnaire; repeat: "usahay" also in #4; "sometimes" also in #4; "mangaon na kita" also in #12; "waray pa" also in #6, #11; "not yet" also in #6 (questionnaire design, review; speaker may replace); repeat across lessons: "usahay" also in L19 #3; "sometimes" also in L19 #3 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does “Kumusta an imo adlaw?” mean? | A. Where are you going?<br>B. How was your day?<br>C. What is your name?<br>D. How old are you? | B. How was your day? | From speaker questionnaire |
| 3 | Multiple choice | Which expression means “I am studying”? | A. Nag-aaram ako.<br>B. Nagluluto ako.<br>C. Nagpapahuway ako.<br>D. Naglalakat ako. | A. Nag-aaram ako. | From speaker questionnaire; repeat: "nag-aaram ako" also in #7 (questionnaire design, review; speaker may replace); repeat across lessons: "nag-aaram ako" also in L14 #7 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Usahay” mean? | A. Always<br>B. Never<br>C. Sometimes<br>D. Tomorrow | C. Sometimes | From speaker questionnaire; repeat: "sometimes" also in #1; "usahay" also in #1 (questionnaire design, review; speaker may replace); repeat across lessons: "sometimes" also in L19 #3; "usahay" also in L19 #3 (questionnaire design, review; speaker may replace) |
| 5 | Multiple choice | Which expression means “Have you eaten?” | A. Ano an imo ngaran?<br>B. Kinaon ka na?<br>C. San-o ka makadto?<br>D. Hain an imo balay? | B. Kinaon ka na? | From speaker questionnaire |
| 6 | Multiple choice | What is the meaning of “Waray pa”? | A. Already<br>B. Not yet<br>C. Always<br>D. Later | B. Not yet | From speaker questionnaire; repeat: "not yet" also in #1; "waray pa" also in #1, #11 (questionnaire design, review; speaker may replace) |
| 7 | Arrange the words | Situation: Your mother calls you to come and watch TV, but your homework is open on your desk. Tell her what you're busy with. (English after the check: “I am studying.”) | Tiles: nag-aaram, ako. Spare tiles: nagluluto, yana, nagpapahuway | Nag-aaram ako. | From speaker questionnaire; developer-written situation, to confirm; repeat: "nag-aaram ako" also in #3 (questionnaire design, review; speaker may replace); repeat across lessons: "nag-aaram ako" also in L14 #7 (questionnaire design, review; speaker may replace) |
| 8 | Arrange the words | Situation: You and your cousin are both heading to the town square. Suggest that the two of you walk there side by side. (English after the check: “Let's go together.”) | Tiles: mag-upod, kita. Spare tiles: ako, mangaon, buwas | Mag-upod kita. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: Your sister asks you to wash the dishes right now, but you're in the middle of something. Promise to take care of it afterwards. (English after the check: “I will do it later.”) | Tiles: bubuhaton, ko, ito, ha, urhi. Spare tiles: yana, ako | Bubuhaton ko ito ha urhi. | From speaker questionnaire; Fix: the two-word tile "ha urhi" is split into "ha" and "urhi".; developer-written situation, to confirm |
| 10 | Speaking | How would you ask someone, “What are you doing?” (shown meaning: “What are you doing?”; no recording yet; no pitch/expression chips) | — | Ano an imo ginbubuhat? | From speaker questionnaire; repeat: "ano an imo ginbubuhat" also in #13 (questionnaire design, review; speaker may replace); repeat across lessons: "ano an imo ginbubuhat" also in L15 #12 (questionnaire design, review; speaker may replace) |
| 11 | Speaking | Respond in Waray if someone asks, “Kinaon ka na?” and you have not eaten yet. (shown meaning: “Not yet.”; no recording yet; no pitch/expression chips) | — | Waray pa. | From speaker questionnaire; status: meaning from this lesson's #1 pair (Waray pa = Not yet); repeat: "waray pa" also in #1, #6 (questionnaire design, review; speaker may replace) |
| 12 | Speaking | Invite someone to eat by saying, “Let's eat” in Waray. (shown meaning: “Let's eat”; no recording yet; no pitch/expression chips) | — | Mangaon na kita. | From speaker questionnaire; repeat: "mangaon na kita" also in #1 (questionnaire design, review; speaker may replace) |
| 13 | Lesson assessment | What does “Ano an imo ginbubuhat?” mean? | A. What are you doing?<br>B. What did you eat?<br>C. Where are you from?<br>D. Who is your friend? | A. What are you doing? | From speaker questionnaire; repeat: "ano an imo ginbubuhat" also in #10 (questionnaire design, review; speaker may replace); repeat across lessons: "ano an imo ginbubuhat" also in L15 #12 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | What is the best response to an invitation if you agree to come along? | A. Diri ako maaram.<br>B. Waray pa.<br>C. Sige, maupod ako.<br>D. Pasayloa ako. | C. Sige, maupod ako. | From speaker questionnaire |
| 15 | Lesson assessment | What does “Kitaay kita buwas” mean? | A. Let's eat now.<br>B. See you tomorrow.<br>C. Wait for me.<br>D. I am going home. | B. See you tomorrow. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

Implementation Note (questionnaire): The lesson plan includes expressions such as Kitaay kita buwas and Kitaay kita ha urhi. Keep both in the accepted phrase bank if validated by the language evaluator. Speaking answers should be evaluated for the intended meaning, not only exact character-by-character matching.

Accepted answers to confirm (the speaking type has no alternatives field, so these are not in the app; speaking scoring is unchanged):

- "Kitaay kita buwas" (See you tomorrow, #15) and "Kitaay kita ha urhi" (See you later): keep both in the accepted phrase bank if the language evaluator validates them.
- Speaking answers should be judged for the intended meaning, not only an exact character-by-character match.

## Waray Lesson 12: Giving Directions and Locations

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Hirani → Near; Hirayo → Far; Luyo → Behind; Tuo → Right; Wala → Left. Distractors: Outside, Straight ahead, Beside | Each pair as listed | From speaker questionnaire; repeat: "hirani" also in #4; "near" also in #4 (questionnaire design, review; speaker may replace); repeat across lessons: "hirani" also in L20 #4; "near" also in L20 #4 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does “Hain an eskwelahan?” mean? | A. Where is the market?<br>B. Where is the school?<br>C. Where is the hospital?<br>D. Where is the church? | B. Where is the school? | From speaker questionnaire |
| 3 | Multiple choice | Which Waray expression means “Turn right”? | A. Liko ha wala.<br>B. Diretso la.<br>C. Liko ha tuo.<br>D. Tabok ha dalan. | C. Liko ha tuo. | From speaker questionnaire; repeat: "liko ha tuo" also in #7 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Hirani” mean? | A. Far<br>B. Behind<br>C. Near<br>D. Across | C. Near | From speaker questionnaire; repeat: "near" also in #1; "hirani" also in #1 (questionnaire design, review; speaker may replace); repeat across lessons: "near" also in L20 #4; "hirani" also in L20 #4 (questionnaire design, review; speaker may replace) |
| 5 | Multiple choice | Which expression means “Go straight ahead”? | A. Diretso la.<br>B. Liko ha tuo.<br>C. Liko ha wala.<br>D. Undang anay. | A. Diretso la. | From speaker questionnaire; repeat: "diretso la" also in #13 (questionnaire design, review; speaker may replace) |
| 6 | Multiple choice | What does “Aada ito ha sapit han singbahan” mean? | A. It is behind the church.<br>B. It is beside the church.<br>C. It is inside the church.<br>D. It is in front of the church. | B. It is beside the church. | From speaker questionnaire |
| 7 | Arrange the words | Situation: You're giving a driver directions, and the street you need is on the right-hand side. Tell them which way to go at the corner. (English after the check: “Turn right.”) | Tiles: liko, ha, tuo. Spare tiles: wala, diretso, balay | Liko ha tuo. | From speaker questionnaire; developer-written situation, to confirm; repeat: "liko ha tuo" also in #3 (questionnaire design, review; speaker may replace) |
| 8 | Arrange the words | Situation: A neighbor asks where the little shop is. It's at the back of your home. Tell them where to find it. (English after the check: “The store is behind the house.”) | Tiles: an, tindahan, aada, ha, luyo, han, balay. Spare tiles: sapit | An tindahan aada ha luyo han balay. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: A friend sees you carrying an empty basket and asks where you're headed. Say you're on your way to buy food. (English after the check: “I am going to the market.”) | Tiles: makadto, ako, ha, merkado. Spare tiles: ospital, hirani | Makadto ako ha merkado. | From speaker questionnaire; developer-written situation, to confirm |
| 10 | Speaking | Someone asks you, “Hain an merkado?” Answer by saying that the market is near the church. (shown meaning: “It is near the church.”; no recording yet; no pitch/expression chips) | — | Aada ito hirani ha singbahan. | From speaker questionnaire; status: developer-written meaning from the prompt (the market is near the church), to confirm |
| 11 | Speaking | Give the Waray instruction for “Turn left.” (shown meaning: “Turn left.”; no recording yet; no pitch/expression chips) | — | Liko ha wala. | From speaker questionnaire |
| 12 | Speaking | Someone asks, “Hirayo ba ito tikang dinhi?” Respond that the place is just nearby. (shown meaning: “No, it is just nearby.”; no recording yet; no pitch/expression chips) | — | Diri, hirani la ito. | From speaker questionnaire; status: developer-written meaning from the prompt (the place is just nearby), to confirm |
| 13 | Lesson assessment | What does “Diretso la” mean? | A. Turn left.<br>B. Go straight.<br>C. Stop.<br>D. Turn right. | B. Go straight. | From speaker questionnaire; repeat: "diretso la" also in #5 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | What does “Aada ha luyo han balay” mean? | A. In front of the house.<br>B. Beside the house.<br>C. Behind the house.<br>D. Inside the house. | C. Behind the house. | From speaker questionnaire |
| 15 | Lesson assessment | Which Waray expression means “Please show me the way”? | A. Alayon, pakita ha akon an dalan.<br>B. Salamat ha paghatag hin direksyon.<br>C. Ginbibiling ko an ospital.<br>D. Hirayo ba ito tikang dinhi? | A. Alayon, pakita ha akon an dalan. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

Implementation Note (questionnaire): The lesson plan identifies Hain and Diin as location-question words, with usage depending on the sentence and local variety. The app should accept evaluator-approved alternatives when a learner gives a grammatically appropriate regional form.

Accepted answers to confirm (the speaking type has no alternatives field, so these are not in the app; speaking scoring is unchanged):

- Hain and Diin both ask about location; accept evaluator-approved regional forms (for example "Diin an merkado?" next to "Hain an merkado?").

## Waray Lesson 13: Asking for Information

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Pakiana → Question; Baton → Answer; Kahulogan → Meaning; Presyo → Price; Pagsaysay → Explanation. Distractors: Reason, Information, Schedule | Each pair as listed | From speaker questionnaire; repeat: "baton" also in #13; "answer" also in #13 (questionnaire design, review; speaker may replace); repeat across lessons: "presyo" also in L18 #1; "price" also in L18 #1 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does “May pakiana ako” mean? | A. I have an answer.<br>B. I have a question.<br>C. I need directions.<br>D. I am going home. | B. I have a question. | From speaker questionnaire; repeat: "may pakiana ako" also in #7 (questionnaire design, review; speaker may replace) |
| 3 | Multiple choice | Which Waray expression means “What does this mean?” | A. Hain an balay?<br>B. Pira ini?<br>C. Ano an kahulogan hini?<br>D. San-o ka makadto? | C. Ano an kahulogan hini? | From speaker questionnaire |
| 4 | Multiple choice | What does “Mahimo mo ba utrahon ito?” mean? | A. Can you explain this?<br>B. Can you repeat that?<br>C. Can you help me?<br>D. Can you give me information? | B. Can you repeat that? | From speaker questionnaire |
| 5 | Multiple choice | Which Waray word means “because”? | A. Pero<br>B. Kay<br>C. Salit<br>D. Ngan | B. Kay | From speaker questionnaire; repeat across lessons: "kay" also in L16 #1; "because" also in L16 #1 (questionnaire design, review; speaker may replace) |
| 6 | Multiple choice | What does “Diri ko nasasabtan” mean? | A. I understand now.<br>B. I know the answer.<br>C. I don't understand.<br>D. I need more information. | C. I don't understand. | From speaker questionnaire; repeat: "diri ko nasasabtan" also in #11 (questionnaire design, review; speaker may replace) |
| 7 | Arrange the words | Situation: Your teacher has just finished explaining the lesson, and one part is still unclear to you. Let the teacher know you want to ask something. (English after the check: “I have a question.”) | Tiles: may, pakiana, ako. Spare tiles: baton, impormasyon | May pakiana ako. | From speaker questionnaire; Fix: the questionnaire lists "ako" twice; the second copy (a spare tile equal to an answer word) is left out.; developer-written situation, to confirm; repeat: "may pakiana ako" also in #2 (questionnaire design, review; speaker may replace) |
| 8 | Arrange the words | Situation: Your class trip has been cancelled, and nobody has said why. Ask your teacher about it. (English after the check: “What is the reason?”) | Tiles: ano, an, rason. Spare tiles: kahulogan, hini, pira | Ano an rason? | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: Your friend explains a math problem a second time, and at last it makes sense. Tell your friend it's clear to you now. (English after the check: “I understand now.”) | Tiles: nasasabtan, ko, na, yana. Spare tiles: diri, pakiana | Nasasabtan ko na yana. | From speaker questionnaire; developer-written situation, to confirm |
| 10 | Speaking | Ask someone politely, “Can you explain this?” (shown meaning: “Can you explain this?”; no recording yet; no pitch/expression chips) | — | Mahimo mo ba ini igsaysay? | From speaker questionnaire |
| 11 | Speaking | You did not understand what someone said. Tell them, “I don't understand.” (shown meaning: “I don't understand.”; has a recording; no pitch/expression chips) | — | Diri ko nasasabtan. | From speaker questionnaire; repeat: "diri ko nasasabtan" also in #6 (questionnaire design, review; speaker may replace) |
| 12 | Speaking | Ask someone, “How much is the payment?” (shown meaning: “How much is the payment?”; no recording yet; has pitch/expression chips) | — | Pira an bayad? | From speaker questionnaire |
| 13 | Lesson assessment | Which Waray word means “answer”? | A. Baton<br>B. Pakiana<br>C. Rason<br>D. Presyo | A. Baton | From speaker questionnaire; repeat: "baton" also in #1; "answer" also in #1 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | Where can you use the expression “Alayon, hinay-hinay la an pagyakan”? | A. When asking someone to speak slowly.<br>B. When asking someone to go straight.<br>C. When inviting someone to eat.<br>D. When asking someone to leave. | A. When asking someone to speak slowly. | From speaker questionnaire |
| 15 | Lesson assessment | What does “Salamat ha pagsaysay” mean? | A. Thank you for the information.<br>B. Thank you for the explanation.<br>C. You are welcome.<br>D. I understand now. | B. Thank you for the explanation. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

Implementation Note (questionnaire): The lesson uses Pakiana, Baton, Kahulogan, Pagsaysay, and Impormasyon. Keep these terms consistent with the lesson vocabulary. For speaking activities, accept appropriate pronunciation variations and evaluator-approved alternatives.

Accepted answers to confirm (the speaking type has no alternatives field, so these are not in the app; speaking scoring is unchanged):

- Speaking: accept appropriate pronunciation variations and evaluator-approved alternatives. Keep Pakiana, Baton, Kahulogan, Pagsaysay and Impormasyon consistent with the lesson vocabulary.

## Waray Lesson 14: Pronouns and Common Verbs

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English pronoun or verb with its correct Waray equivalent. | I → Ako; They → Hira; We (including the listener) → Kita; You (plural) → Kamo; He / She → Hiya. Distractors: Kami, Ikaw | Each pair as listed | From speaker questionnaire; Fix: the questionnaire lists "Kamo" twice (options E and G); the extra G is left out because E is the answer for "You (plural)".; repeat: "kita" also in #2, #3 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | Which Waray pronoun refers to “we,” including the person being spoken to? | A. Kami<br>B. Kita<br>C. Hira<br>D. Kamo | B. Kita | From speaker questionnaire; repeat: "kita" also in #1, #3; "we," also in #13 (questionnaire design, review; speaker may replace) |
| 3 | Multiple choice | What is the difference between “Kami” and “Kita”? | A. Kami refers to one person, while Kita refers to many people.<br>B. Kami includes the listener, while Kita excludes the listener.<br>C. Kami excludes the listener, while Kita includes the listener.<br>D. Kami and Kita have exactly the same meaning. | C. Kami excludes the listener, while Kita includes the listener. | From speaker questionnaire; repeat: "kami" also in #13; "kita" also in #1, #2 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Magbasa” mean? | A. To cook<br>B. To read<br>C. To write<br>D. To sleep | B. To read | From speaker questionnaire |
| 5 | Multiple choice | Which Waray word means “to write”? | A. Mag-aram<br>B. Magluto<br>C. Magsurat<br>D. Maturog | C. Magsurat | From speaker questionnaire |
| 6 | Multiple choice | What does “Nagbabasa hira” mean? | A. I am reading.<br>B. He or she is reading.<br>C. They are reading.<br>D. We are reading. | C. They are reading. | From speaker questionnaire |
| 7 | Arrange the words | Situation: A classmate messages you to play a game online, but you have an exam tomorrow. Tell them what you're doing right now. (English after the check: “I am studying.”) | Tiles: nag-aaram, ako. Spare tiles: hiya, magbasa, hira | Nag-aaram ako. | From speaker questionnaire; developer-written situation, to confirm; repeat across lessons: "nag-aaram ako" also in L11 #3, L11 #7 (questionnaire design, review; speaker may replace) |
| 8 | Arrange the words | Situation: Someone calls asking for your older sister. She's in the kitchen preparing dinner. Explain what she's doing. (English after the check: “He or she is cooking.”) | Tiles: nagluluto, hiya. Spare tiles: ako, mag-aram, hira | Nagluluto hiya. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: Your father sees a book open on your lap and asks if you're enjoying it. You were only looking at the pictures. Tell him so. (English after the check: “I am not reading.”) | Tiles: diri, ako, nagbabasa. Spare tiles: hiya, nagluluto, hira | Diri ako nagbabasa. | From speaker questionnaire; developer-written situation, to confirm; repeat across lessons: "diri ako nagbabasa" also in L15 #13 (questionnaire design, review; speaker may replace) |
| 10 | Speaking | Say “We are eating together” in Waray. Remember that the sentence includes the person you are speaking to. (shown meaning: “We are eating together”; no recording yet; no pitch/expression chips) | — | Nangaon kita. | From speaker questionnaire |
| 11 | Speaking | Say “They are working” in Waray. (shown meaning: “They are working”; no recording yet; no pitch/expression chips) | — | Nagtatrabaho hira. | From speaker questionnaire |
| 12 | Speaking | Tell someone, “I want to eat.” (shown meaning: “I want to eat.”; no recording yet; no pitch/expression chips) | — | Karuyag ko kumaon. | From speaker questionnaire |
| 13 | Lesson assessment | Which pronoun refers to “we,” excluding the listener? | A. Kita<br>B. Kamo<br>C. Kami<br>D. Hira | C. Kami | From speaker questionnaire; repeat: "kami" also in #3; "we," also in #2 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | What does “Diri hiya nagluluto” mean? | A. He or she is cooking.<br>B. He or she is not cooking.<br>C. They are not cooking.<br>D. I am not cooking. | B. He or she is not cooking. | From speaker questionnaire |
| 15 | Lesson assessment | Which sentence means “You are working”? | A. Nagtatrabaho hira.<br>B. Nagtatrabaho ako.<br>C. Nagtatrabaho kamo.<br>D. Nagtatrabaho hiya. | C. Nagtatrabaho kamo. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

Implementation Note (questionnaire): The distinction between Kami and Kita is important and should be emphasized in the app. Also, some vocabulary entries in the curriculum are root forms rather than complete sentence- ready verb forms. Use the example sentences in the lesson as the accepted answers for sentence-building activities.

Accepted answers to confirm (the speaking type has no alternatives field, so these are not in the app; speaking scoring is unchanged):

- Kami (excludes the listener) and Kita (includes the listener) should be emphasized. Use the lesson's example sentences as the accepted answers for sentence-building.

## Waray Lesson 15: Basic Sentence Structure

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Nagbabasa → Is reading; Malipayon → Happy; Dako → Big; Hin libro → A book; An balay → The house. Distractors: Hungry, Beautiful, Food | Each pair as listed | From speaker questionnaire |
| 2 | Multiple choice | Which part of a sentence identifies the person or thing being discussed? | A. Predicate<br>B. Subject<br>C. Object<br>D. Connecting word | B. Subject | From speaker questionnaire |
| 3 | Multiple choice | What does “Nagbabasa ako hin libro” mean? | A. I am writing a letter.<br>B. I am reading a book.<br>C. I am studying at school.<br>D. I am cooking food. | B. I am reading a book. | From speaker questionnaire |
| 4 | Multiple choice | Which Waray word is commonly used to make a sentence negative? | A. Ngan<br>B. Kay<br>C. Diri<br>D. Pero | C. Diri | From speaker questionnaire |
| 5 | Multiple choice | Which word is commonly used to form yes-or-no questions? | A. Ba<br>B. Ngan<br>C. Kay<br>D. Salit | A. Ba | From speaker questionnaire |
| 6 | Multiple choice | What does “Gutom ka ba?” mean? | A. Are you happy?<br>B. Are you studying?<br>C. Are you hungry?<br>D. Are you cooking? | C. Are you hungry? | From speaker questionnaire |
| 7 | Arrange the words | Situation: Your little brother wants you to play outside, but you're in the middle of a storybook. Tell him what you're doing. (English after the check: “I am reading.”) | Tiles: nagbabasa, ako. Spare tiles: nagluluto, hiya, nag-aaram | Nagbabasa ako. | From speaker questionnaire; developer-written situation, to confirm; repeat across lessons: "nagbabasa ako" also in L19 #4 (questionnaire design, review; speaker may replace) |
| 8 | Arrange the words | Situation: Your grandmother offers you a second plate of food, but you've just eaten. Politely tell her you don't need any more. (English after the check: “I am not hungry.”) | Tiles: diri, ako, gutom. Spare tiles: malipayon, hiya, nagbabasa | Diri ako gutom. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: Class is about to start, and your seatmate's desk is empty. Ask your seatmate where they put their book. (English after the check: “Where is your book?”) | Tiles: hain, an, imo, libro. Spare tiles: balay, akon, nagbabasa | Hain an imo libro? | From speaker questionnaire; Fix: spare tile "diin" replaced by "nagbabasa" (from #3/#7), because "Diin an imo libro?" is also a valid answer (L12's note: Hain and Diin both ask about location).; developer-written situation, to confirm |
| 10 | Speaking | Ask someone, “Are you studying?” in Waray. (shown meaning: “Are you studying?”; no recording yet; no pitch/expression chips) | — | Nag-aaram ka ba? | From speaker questionnaire |
| 11 | Speaking | Say “I am happy because my family is with me” in Waray. (shown meaning: “I am happy because my family is with me”; no recording yet; no pitch/expression chips) | — | Nalilipay ako kay upod ko an akon pamilya. | From speaker questionnaire |
| 12 | Speaking | Ask someone, “What are you doing?” in Waray. (shown meaning: “What are you doing?”; no recording yet; no pitch/expression chips) | — | Ano an imo ginbubuhat? | From speaker questionnaire; repeat across lessons: "ano an imo ginbubuhat" also in L11 #10, L11 #13 (questionnaire design, review; speaker may replace) |
| 13 | Lesson assessment | What does “Diri ako nagbabasa” mean? | A. I am reading.<br>B. I am not reading.<br>C. I am not writing.<br>D. I am studying. | B. I am not reading. | From speaker questionnaire; repeat across lessons: "diri ako nagbabasa" also in L14 #9 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | Which Waray word means “and” when connecting ideas? | A. Pero<br>B. Kay<br>C. Ngan<br>D. Kon | C. Ngan | From speaker questionnaire; repeat across lessons: "ngan" also in L16 #1, L16 #2; "and" also in L16 #1, L16 #2 (questionnaire design, review; speaker may replace) |
| 15 | Lesson assessment | What does “Karuyag ko kumaon, pero waray pa pagkaon” mean? | A. I want to eat, but there is no food yet.<br>B. I am eating because there is food.<br>C. I do not want to eat because I am full.<br>D. I am cooking food for my family. | A. I want to eat, but there is no food yet. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

Implementation Note (questionnaire): Waray sentence construction does not always follow one fixed word order. The app should use the sentence patterns and examples provided in the curriculum rather than assuming every sentence follows the same arrangement. For speaking and translation activities, allow other grammatically acceptable constructions when approved by the language evaluator.

Accepted answers to confirm (the speaking type has no alternatives field, so these are not in the app; speaking scoring is unchanged):

- Waray word order is not fixed: allow other grammatically acceptable constructions in speaking and translation when the language evaluator approves them.

## Waray Lesson 16: Constructing More Complex Sentences

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Ngan → And; Pero → But; Kay → Because; Kon → If; Bisan kon → Although / Even if. Distractors: Or, Also, Due to | Each pair as listed | From speaker questionnaire; repeat: "ngan" also in #2; "and" also in #2; "pero" also in #3; "but" also in #3; "kon" also in #4; "if" also in #4; "bisan kon" also in #5 (questionnaire design, review; speaker may replace); repeat across lessons: "ngan" also in L15 #14; "and" also in L15 #14; "kay" also in L13 #5; "because" also in L13 #5 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does the Waray word “Ngan” mean? | A. But<br>B. And<br>C. Because<br>D. Or | B. And | From speaker questionnaire; repeat: "and" also in #1; "ngan" also in #1 (questionnaire design, review; speaker may replace); repeat across lessons: "and" also in L15 #14; "ngan" also in L15 #14 (questionnaire design, review; speaker may replace) |
| 3 | Multiple choice | Which Waray word is used to express contrast, similar to “but”? | A. Kay<br>B. Kon<br>C. Pero<br>D. Ngan | C. Pero | From speaker questionnaire; repeat: "pero" also in #1; "but" also in #1 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Kon” mean in a conditional sentence? | A. Because<br>B. If<br>C. Although<br>D. Also | B. If | From speaker questionnaire; repeat: "if" also in #1; "kon" also in #1 (questionnaire design, review; speaker may replace) |
| 5 | Multiple choice | Which expression means “even if” or “although”? | A. Tungod kay<br>B. Bisan kon<br>C. Kay ano<br>D. Pero | B. Bisan kon | From speaker questionnaire; repeat: "bisan kon" also in #1 (questionnaire design, review; speaker may replace) |
| 6 | Multiple choice | What does the sentence “Nag-aaram ako kay may eksam kami buwas” mean? | A. I am studying, but we have an exam tomorrow.<br>B. I am studying because we have an exam tomorrow.<br>C. I will study if we have an exam tomorrow.<br>D. We are studying and taking an exam tomorrow. | B. I am studying because we have an exam tomorrow. | From speaker questionnaire; repeat: "nag-aaram ako kay may eksam kami buwas" also in #10 (questionnaire design, review; speaker may replace) |
| 7 | Arrange the words | Situation: Your friend sees a book and a notebook open on your desk and asks what you're doing. Say you're doing both at once. (English after the check: “I am reading and writing.”) | Tiles: nagbabasa, ako, ngan, nagsusurat. Spare tiles: pero | Nagbabasa ako ngan nagsusurat. | From speaker questionnaire; developer-written situation, to confirm |
| 8 | Arrange the words | Situation: Friends invite you to the beach this weekend. You'd like to join them, but your schedule is full. Explain this to them. (English after the check: “I want to go, but I have no time.”) | Tiles: karuyag, ko, kumadto, pero, waray, ako, panahon. Spare tiles: nagsusurat, nagbabasa | Karuyag ko kumadto, pero waray ako panahon. | From speaker questionnaire; Fix: the questionnaire gives no spare tiles; added "nagsusurat" and "nagbabasa" (from #7), which can't take the place of an answer word.; developer-written situation, to confirm; repeat: "karuyag ko kumadto, pero waray ako panahon" also in #11 (questionnaire design, review; speaker may replace) |
| 9 | Arrange the words | Situation: Your family is planning a picnic, but dark clouds are gathering. Tell your cousin what your family will do if the weather turns wet. (English after the check: “If it rains, we will stay at home.”) | Tiles: kon, umuran, magpapabilin, kami, ha, balay. Spare tiles: panahon, eksam | Kon umuran, magpapabilin kami ha balay. | From speaker questionnaire; Fix: the questionnaire gives no spare tiles; added "panahon" (#8) and "eksam" (#6).; Fix: the two-word tile "ha balay" is split into "ha" and "balay".; developer-written situation, to confirm |
| 10 | Speaking | Say: “I am studying because we have an exam tomorrow.” (shown meaning: “I am studying because we have an exam tomorrow.”; no recording yet; no pitch/expression chips) | — | Nag-aaram ako kay may eksam kami buwas. | From speaker questionnaire; repeat: "nag-aaram ako kay may eksam kami buwas" also in #6 (questionnaire design, review; speaker may replace) |
| 11 | Speaking | Say: “I want to go, but I have no time.” (shown meaning: “I want to go, but I have no time.”; no recording yet; no pitch/expression chips) | — | Karuyag ko kumadto, pero waray ako panahon. | From speaker questionnaire; repeat: "karuyag ko kumadto, pero waray ako panahon" also in #8 (questionnaire design, review; speaker may replace) |
| 12 | Speaking | Say: “Even if it rains, I will go.” (shown meaning: “Even if it rains, I will go.”; no recording yet; has pitch/expression chips) | — | Bisan kon uran, makadto ako. | From speaker questionnaire |
| 13 | Lesson assessment | What does “Tungod kay” express? | A. A reason or cause<br>B. An alternative choice<br>C. A contrasting idea<br>D. A sequence of events | A. A reason or cause | From speaker questionnaire |
| 14 | Lesson assessment | Which Waray sentence means “If I have time, I will read”? | A. Bisan kon may panahon ako, magbabasa ako.<br>B. Kon may panahon ako, magbabasa ako.<br>C. Kay may panahon ako, magbabasa ako.<br>D. Pero may panahon ako, magbabasa ako. | B. Kon may panahon ako, magbabasa ako. | From speaker questionnaire |
| 15 | Lesson assessment | Why are connecting words useful when constructing longer sentences? | A. They replace all verbs in a sentence.<br>B. They make every sentence a question.<br>C. They connect related ideas and make sentences more complete.<br>D. They remove the need for subjects and objects. | C. They connect related ideas and make sentences more complete. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

## Waray Lesson 17: Ordering Food

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each English word with its correct Waray equivalent. | Cooked rice → Kan-on; Fish → Isda; Water → Tubig; Restaurant → Restawrant; Bill → Bayranan. Distractors: Manok, Bugas | Each pair as listed | From speaker questionnaire; Fix: the English extra "Menu" is left out (the answers are Waray); Manok and Bugas stay. |
| 2 | Multiple choice | What does “Pira ini?” mean when ordering food or buying something? | A. What is this?<br>B. How much is this?<br>C. Where is this?<br>D. Who ordered this? | B. How much is this? | From speaker questionnaire; repeat across lessons: "how much is this" also in L18 #2; "pira ini" also in L18 #2 (questionnaire design, review; speaker may replace) |
| 3 | Multiple choice | Which Waray expression means “I would like fish”? | A. Karuyag ko hin manok.<br>B. Karuyag ko hin kan-on.<br>C. Karuyag ko hin isda.<br>D. Karuyag ko hin tubig. | C. Karuyag ko hin isda. | From speaker questionnaire |
| 4 | Multiple choice | A server asks, “Ano an iyo iinumon?” What is the server asking? | A. What would you like to eat?<br>B. What would you like to drink?<br>C. How much is your food?<br>D. Would you like the bill? | B. What would you like to drink? | From speaker questionnaire |
| 5 | Multiple choice | What does “Busog na ako” mean? | A. I am hungry.<br>B. I am thirsty.<br>C. I am already full.<br>D. I am still eating. | C. I am already full. | From speaker questionnaire |
| 6 | Multiple choice | Which expression would you use to politely request the bill? | A. Mahimo ba ako mangaro han bayranan?<br>B. May isda ba kamo?<br>C. Karuyag ko hin tubig.<br>D. Ano an iyo pagkaon? | A. Mahimo ba ako mangaro han bayranan? | From speaker questionnaire; repeat: "mahimo ba ako mangaro han bayranan" also in #9 (questionnaire design, review; speaker may replace) |
| 7 | Arrange the words | Situation: At a small eatery, the server asks what you'd like to order. Ask for rice with a serving of fish. (English after the check: “I would like rice and fish.”) | Tiles: karuyag, ko, hin, kan-on, ngan, isda. Spare tiles: busog, iinumon | Karuyag ko hin kan-on ngan isda. | From speaker questionnaire; Fix: the questionnaire gives no spare tiles; added "busog" (#5) and "iinumon" (#4).; developer-written situation, to confirm |
| 8 | Arrange the words | Situation: The server asks if you'd like juice or soda with your meal. You only want something plain to drink. Answer politely. (English after the check: “Just water, please.”) | Tiles: tubig, la, alayon. Spare tiles: manok, ito | Tubig la, alayon. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: You've finished eating at a restaurant and are ready to pay. Politely ask the server for what you owe. (English after the check: “May I have the bill?”) | Tiles: mahimo, ba, ako, mangaro, han, bayranan. Spare tiles: ngan, busog | Mahimo ba ako mangaro han bayranan? | From speaker questionnaire; Fix: the questionnaire gives no spare tiles; added "ngan" (#7) and "busog" (#5).; developer-written situation, to confirm; repeat: "mahimo ba ako mangaro han bayranan" also in #6 (questionnaire design, review; speaker may replace) |
| 10 | Speaking | Say: “What food do you have today?” (shown meaning: “What food do you have today?”; no recording yet; no pitch/expression chips) | — | Ano an iyo pagkaon yana? | From speaker questionnaire |
| 11 | Speaking | Say: “I would like chicken.” (shown meaning: “I would like chicken.”; no recording yet; no pitch/expression chips) | — | Karuyag ko hin manok. | From speaker questionnaire |
| 12 | Speaking | Say: “Thank you very much.” (shown meaning: “Thank you very much.”; has a recording; no pitch/expression chips) | — | Damo nga salamat. | From speaker questionnaire |
| 13 | Lesson assessment | What is the Waray word for “uncooked rice”? | A. Kan-on<br>B. Bugas<br>C. Tinapay<br>D. Sabaw | B. Bugas | From speaker questionnaire |
| 14 | Lesson assessment | What does “Amo la ito” mean? | A. That is all.<br>B. I want more.<br>C. Please wait.<br>D. I am already full. | A. That is all. | From speaker questionnaire |
| 15 | Lesson assessment | Which expression means “Do you have fish?” | A. May manok ba kamo?<br>B. May isda ba kamo?<br>C. Ano an iyo pagkaon?<br>D. Pira an pagkaon? | B. May isda ba kamo? | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

## Waray Lesson 18: Shopping and Buying

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Merkado → Market; Sukli → Change; Barato → Inexpensive; Mahal → Expensive; Presyo → Price. Distractors: This is new., This is big., Please give me the receipt. | Each pair as listed | From speaker questionnaire; Fix: the questionnaire's extras (Kwarta, Resibo, Bayad) are Waray but the answers are English, so they are replaced by three wrong English options from this lesson's own multiple choice, as written there: "This is new." and "This is big." (#4), "Please give me the receipt." (#15).; repeat: "sukli" also in #3; "change" also in #3 (questionnaire design, review; speaker may replace); repeat across lessons: "mahal" also in L20 #1; "expensive" also in L20 #1; "presyo" also in L13 #1; "price" also in L13 #1 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does “Pira ini?” mean? | A. Where is this?<br>B. How much is this?<br>C. What is this?<br>D. Who owns this? | B. How much is this? | From speaker questionnaire; repeat across lessons: "how much is this" also in L17 #2; "pira ini" also in L17 #2 (questionnaire design, review; speaker may replace); same prompt as Easy L9 #9 (questionnaire design, review; speaker may replace) |
| 3 | Multiple choice | Which Waray word means “change” in a payment transaction? | A. Bayad<br>B. Kwarta<br>C. Presyo<br>D. Sukli | D. Sukli | From speaker questionnaire; repeat: "sukli" also in #1; "change" also in #1 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Barato ini” mean? | A. This is expensive.<br>B. This is new.<br>C. This is inexpensive.<br>D. This is big. | C. This is inexpensive. | From speaker questionnaire |
| 5 | Multiple choice | Which expression means “Do you have other colors?” | A. May iba pa kamo nga kolor?<br>B. Pira ini?<br>C. Mahal ba ini?<br>D. Karuyag mo ba ini? | A. May iba pa kamo nga kolor? | From speaker questionnaire |
| 6 | Multiple choice | What does “Duha an akon paliton” mean? | A. I have two items.<br>B. I will buy two.<br>C. I want another one.<br>D. I paid two pesos. | B. I will buy two. | From speaker questionnaire; repeat: "duha an akon paliton" also in #9 (questionnaire design, review; speaker may replace) |
| 7 | Arrange the words | Situation: At the market, you find a shirt you really like. Tell the seller you'd like to purchase it. (English after the check: “I want to buy this.”) | Tiles: karuyag, ko, paliton, ini. Spare tiles: mahal | Karuyag ko paliton ini. | From speaker questionnaire; developer-written situation, to confirm |
| 8 | Arrange the words | Situation: The seller tells you the price of a pair of shoes, and it's far more than you expected. Tell the seller what you think of the price. (English after the check: “This is expensive.”) | Tiles: mahal, ini. Spare tiles: barato, ito | Mahal ini. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: The seller asks how many mangoes you'd like. You need one for yourself and one for your brother. Tell the seller how many you'll take. (English after the check: “I will buy two.”) | Tiles: duha, an, akon, paliton. Spare tiles: usa, ini | Duha an akon paliton. | From speaker questionnaire; developer-written situation, to confirm; repeat: "duha an akon paliton" also in #6 (questionnaire design, review; speaker may replace) |
| 10 | Speaking | Say: “How much is this item?” (shown meaning: “How much is this item?”; no recording yet; no pitch/expression chips) | — | Pira ini nga butang? | From speaker questionnaire |
| 11 | Speaking | Say: “I want the blue one.” (shown meaning: “I want the blue one.”; no recording yet; no pitch/expression chips) | — | Karuyag ko an asul. | From speaker questionnaire |
| 12 | Speaking | Say: “Here is my payment.” (shown meaning: “Here is my payment.”; no recording yet; has pitch/expression chips) | — | Ini an akon bayad. | From speaker questionnaire |
| 13 | Lesson assessment | What is the Waray word for “seller”? | A. Parapamalit<br>B. Parabaligya<br>C. Kustomer<br>D. Kautangan | B. Parabaligya | From speaker questionnaire |
| 14 | Lesson assessment | Which expression asks whether a seller has a bigger item? | A. May mas gutiay pa hini?<br>B. May iba pa kamo nga kolor?<br>C. May mas dako pa hini?<br>D. Pira ini nga butang? | C. May mas dako pa hini? | From speaker questionnaire |
| 15 | Lesson assessment | What does “Iyo na an sukli” mean? | A. Here is your payment.<br>B. Keep the change.<br>C. I want to buy this.<br>D. Please give me the receipt. | B. Keep the change. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

## Waray Lesson 19: Talking About Daily Activities

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Mata → To wake up; Magluto → To cook; Pahuway → To rest; Mag-aram → To study; Maglakat → To walk. Distractors: To sleep, To eat, To write | Each pair as listed | From speaker questionnaire; repeat: "pahuway" also in #13; "to rest" also in #13 (questionnaire design, review; speaker may replace) |
| 2 | Multiple choice | What does “Kada adlaw” mean? | A. Every morning<br>B. Every day<br>C. Every night<br>D. Yesterday | B. Every day | From speaker questionnaire |
| 3 | Multiple choice | Which Waray word means “sometimes”? | A. Pirme<br>B. Kasagaran<br>C. Usahay<br>D. Diri gud | C. Usahay | From speaker questionnaire; repeat across lessons: "usahay" also in L11 #1, L11 #4; "sometimes" also in L11 #1, L11 #4 (questionnaire design, review; speaker may replace) |
| 4 | Multiple choice | What does “Nagbabasa ako” mean? | A. I am writing.<br>B. I am cooking.<br>C. I am reading.<br>D. I am sleeping. | C. I am reading. | From speaker questionnaire; repeat across lessons: "nagbabasa ako" also in L15 #7 (questionnaire design, review; speaker may replace) |
| 5 | Multiple choice | Which expression means “I will work tomorrow”? | A. Nagtatrabaho ako kakulop.<br>B. Magtatrabaho ako buwas.<br>C. Nag-aaram ako yana.<br>D. Napahuway ako ha kulop. | B. Magtatrabaho ako buwas. | From speaker questionnaire |
| 6 | Multiple choice | What does “Pirme ako nagbabasa” mean? | A. I rarely read.<br>B. I sometimes read.<br>C. I always read.<br>D. I never read. | C. I always read. | From speaker questionnaire |
| 7 | Arrange the words | Situation: A new classmate asks how often you review your lessons. Tell them it's something you do daily. (English after the check: “I study every day.”) | Tiles: nag-aaram, ako, kada, adlaw. Spare tiles: buwas | Nag-aaram ako kada adlaw. | From speaker questionnaire; developer-written situation, to confirm |
| 8 | Arrange the words | Situation: Your friend asks what you usually do before going to sleep. Say that you spend your evenings with a book. (English after the check: “I read a book at night.”) | Tiles: nagbabasa, ako, hin, libro, ha, gab-i. Spare tiles: aga | Nagbabasa ako hin libro ha gab-i. | From speaker questionnaire; Fix: added the tile "hin", which the answer needs and the questionnaire's tiles leave out.; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: A neighbor asks what you do at home on weekends. Say that you lend a hand to your parents and siblings. (English after the check: “I help my family.”) | Tiles: nabulig, ako, ha, akon, pamilya. Spare tiles: balay | Nabulig ako ha akon pamilya. | From speaker questionnaire; developer-written situation, to confirm |
| 10 | Speaking | Say: “What do you do every day?” (shown meaning: “What do you do every day?”; no recording yet; has pitch/expression chips) | — | Ano an imo ginbubuhat kada adlaw? | From speaker questionnaire |
| 11 | Speaking | Say: “I rest in the afternoon.” (shown meaning: “I rest in the afternoon.”; no recording yet; has pitch/expression chips) | — | Napahuway ako ha kulop. | From speaker questionnaire |
| 12 | Speaking | Say: “I sometimes exercise in the morning.” (shown meaning: “I sometimes exercise in the morning.”; no recording yet; no pitch/expression chips) | — | Usahay nag-eehersisyo ako ha aga. | From speaker questionnaire |
| 13 | Lesson assessment | What does “Pahuway” mean? | A. To eat<br>B. To rest<br>C. To study<br>D. To walk | B. To rest | From speaker questionnaire; repeat: "to rest" also in #1; "pahuway" also in #1 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | Which expression means “What do you do at night?” | A. Ano an imo ginbubuhat ha aga?<br>B. Pira ka oras ka nag-aaram?<br>C. Ano an imo ginbubuhat ha gab-i?<br>D. Ano an imo ginbubuhat kada adlaw? | C. Ano an imo ginbubuhat ha gab-i? | From speaker questionnaire |
| 15 | Lesson assessment | What does “Usahay nagdudula ako” mean? | A. I always play.<br>B. I sometimes play.<br>C. I never play.<br>D. I rarely study. | B. I sometimes play. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

## Waray Lesson 20: Describing People, Places, and Things

| # | Activity | Question / prompt | Choices or pairs | Correct answer | Status |
|---|---|---|---|---|---|
| 1 | Matching | Match each Waray word or expression with its correct English meaning. | Buotan → Kind; Mahusay → Beautiful; Mahal → Expensive; Mabug-at → Heavy; Halapad → Wide. Distractors: Inexpensive, Small, Quiet | Each pair as listed | From speaker questionnaire; repeat: "mabug-at" also in #13; "heavy" also in #13 (questionnaire design, review; speaker may replace); repeat across lessons: "mahal" also in L18 #1; "expensive" also in L18 #1 (questionnaire design, review; speaker may replace); "Mahusay = Beautiful" while #3 and #11 use "Matahom" for beautiful: to confirm by a Waray speaker |
| 2 | Multiple choice | Which Waray word means “hardworking”? | A. Hubya<br>B. Mauyatom / Maduruto<br>C. Awawon<br>D. Hilom | B. Mauyatom / Maduruto | From speaker questionnaire |
| 3 | Multiple choice | What does “Matahom an lugar” mean? | A. The place is noisy.<br>B. The place is far.<br>C. The place is beautiful.<br>D. The place is crowded. | C. The place is beautiful. | From speaker questionnaire |
| 4 | Multiple choice | Which word means “near”? | A. Hirayo<br>B. Halapad<br>C. Hirani<br>D. Halipot | C. Hirani | From speaker questionnaire; repeat across lessons: "hirani" also in L12 #1, L12 #4; "near" also in L12 #1, L12 #4 (questionnaire design, review; speaker may replace) |
| 5 | Multiple choice | What does “Magkaiba hira” mean? | A. They are alike.<br>B. They are different.<br>C. They are friendly.<br>D. They are hardworking. | B. They are different. | From speaker questionnaire |
| 6 | Multiple choice | Which expression asks “What does this look like?” | A. Pira ini?<br>B. Hain ka makadto?<br>C. Ano an hitsura hini?<br>D. Ano an imo ngaran? | C. Ano an hitsura hini? | From speaker questionnaire |
| 7 | Arrange the words | Situation: A new student asks you about your teacher. Tell them your teacher is gentle and good to everyone. (English after the check: “He/She is kind.”) | Tiles: buotan, hiya. Spare tiles: mahal, dako | Buotan hiya. | From speaker questionnaire; developer-written situation, to confirm |
| 8 | Arrange the words | Situation: A visitor asks what your school is like. Say that the classrooms and grounds are always tidy. (English after the check: “The school is clean.”) | Tiles: limpyo, an, eskwelahan. Spare tiles: balay | Limpyo an eskwelahan. | From speaker questionnaire; developer-written situation, to confirm |
| 9 | Arrange the words | Situation: Your friend notices the shiny cover of the book in your hands. Tell them you just got it and it has never been used. (English after the check: “This is a new book.”) | Tiles: bag-o, ini, nga, libro. Spare tiles: daan | Bag-o ini nga libro. | From speaker questionnaire; developer-written situation, to confirm |
| 10 | Speaking | Say: “My friend is friendly.” (shown meaning: “My friend is friendly.”; no recording yet; no pitch/expression chips) | — | Mahigalaon an akon sangkay. | From speaker questionnaire; "Mahigalaon" for friendly, while Easy L10 #10 uses "Makisangkayon": to confirm by a Waray speaker |
| 11 | Speaking | Say: “The beach is beautiful.” (shown meaning: “The beach is beautiful.”; no recording yet; no pitch/expression chips) | — | Matahom an baybayon. | From speaker questionnaire |
| 12 | Speaking | Say: “This is bigger.” (shown meaning: “This is bigger.”; no recording yet; no pitch/expression chips) | — | Mas dako ini. | From speaker questionnaire |
| 13 | Lesson assessment | What does “Mabug-at” mean? | A. Light<br>B. Expensive<br>C. Heavy<br>D. Broken | C. Heavy | From speaker questionnaire; repeat: "heavy" also in #1; "mabug-at" also in #1 (questionnaire design, review; speaker may replace) |
| 14 | Lesson assessment | Which expression means “This bag is more expensive”? | A. Mas barato ini nga bag.<br>B. Mas mahal ini nga bag.<br>C. Gutiay ini nga bag.<br>D. Daan ini nga bag. | B. Mas mahal ini nga bag. | From speaker questionnaire |
| 15 | Lesson assessment | What does “Pariho hira” mean? | A. They are different.<br>B. They are beautiful.<br>C. They are alike.<br>D. They are quiet. | C. They are alike. | From speaker questionnaire |

Total: 15 · Passing is decided by #13–15 (passPercent: 66%)

## Speaking phrases without pitch/expression chips

Target pitch and expression come from data/practiceData.ts phrases with the same text (practiceData.ts was left unchanged). 5 of the 30 phrases have one; these 25 don't:

- L11 #10: Ano an imo ginbubuhat?
- L11 #11: Waray pa.
- L11 #12: Mangaon na kita.
- L12 #10: Aada ito hirani ha singbahan.
- L12 #11: Liko ha wala.
- L12 #12: Diri, hirani la ito.
- L13 #10: Mahimo mo ba ini igsaysay?
- L13 #11: Diri ko nasasabtan.
- L14 #10: Nangaon kita.
- L14 #11: Nagtatrabaho hira.
- L14 #12: Karuyag ko kumaon.
- L15 #10: Nag-aaram ka ba?
- L15 #11: Nalilipay ako kay upod ko an akon pamilya.
- L15 #12: Ano an imo ginbubuhat?
- L16 #10: Nag-aaram ako kay may eksam kami buwas.
- L16 #11: Karuyag ko kumadto, pero waray ako panahon.
- L17 #10: Ano an iyo pagkaon yana?
- L17 #11: Karuyag ko hin manok.
- L17 #12: Damo nga salamat.
- L18 #10: Pira ini nga butang?
- L18 #11: Karuyag ko an asul.
- L19 #12: Usahay nag-eehersisyo ako ha aga.
- L20 #10: Mahigalaon an akon sangkay.
- L20 #11: Matahom an baybayon.
- L20 #12: Mas dako ini.

Recordings with the exact text (assets/audio/Lesson Waray/): L13 #11 "Diri ko nasasabtan.", L17 #12 "Damo nga salamat.". The others have none yet.
