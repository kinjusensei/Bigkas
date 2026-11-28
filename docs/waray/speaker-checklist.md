# Waray Easy and Intermediate: for the Waray speaker to check

# Easy (Lessons 1–10)

Items from the Waray speaker questionnaire, Part 1 – Easy (docs/waray/Waray
Questionnaire.pdf), that need a Waray speaker's answer. The full question list
is docs/easy-mode-waray-questions.md. No Waray in the app was changed from the
questionnaire.

## Held item

### L4 #5 (fill in the blank): "__________ yana. (Today)"

- Choices: Yana, Buwas, Kakulop, Domingo, Semana, Bulan
- Questionnaire answer: Yana

Reason held: the finished sentence reads "Yana yana". It needs a new
sentence. Lesson 4 has 9 items until then.

## Option restored

### L10 #10 (lesson assessment): Which sentence means "She is friendly"?

- A. Buotan hiya.
- B. Makisangkayon hiya. (the questionnaire's answer)
- C. Mauyatom hiya. **(restored)**
- D. Malipayon hiya.

Option C was first left out in case Mauyatom also means "friendly". The
questionnaire's Part 2 (L20 #2) gives "Mauyatom / Maduruto" as
"hardworking", so C is back as a wrong option. Please confirm that
"Mauyatom hiya." can't also mean "She is friendly".

## To confirm by a Waray speaker

From the questionnaire's Implementation Note (Lesson 10): "The lesson plan
also lists Amay/Tatay, Iroy/Nanay, and Mauyatom/Maduruto as alternatives.
These can be accepted where appropriate. The descriptive word Makisangkayon
should be checked by a fluent Waray evaluator before final implementation."

- **Makisangkayon** (L10 #10 answer): is "Makisangkayon hiya." correct for
  "She is friendly"?
- **Mauyatom / Maduruto**: Part 2 (L20 #2) gives them as "hardworking".
  Can either also be used for "friendly" (see the restored option above)?
- **Amay / Tatay** and **Iroy / Nanay** (L5 #1 and L10 #1 matching): kept
  exactly as written, each as one matching term. Are both forms right for
  father and mother?
- **"Sangkay ko hiya."** (L10 #8 speaking): the questionnaire lists it as an
  alternative to "Sangkay ko ini." The speaking step accepts only one phrase,
  so the alternative is not in the app.

## Developer-added hints, to confirm

The questionnaire gives no English for these fill-ins, and another chip could
also fit. The developer added an English hint in brackets. No Waray was
changed. Please confirm each hint matches the sentence.

| Item | Sentence | Hint added | Answer |
|---|---|---|---|
| L2 #6 | __________ ako maaram. | I don't know. | Diri |
| L5 #5 | Amo ini an __________ amay. | This is my father. | akon |
| L5 #6 | May duha ako nga __________. | I have two siblings. | bugto |
| L9 #5 | __________ an imo ngaran? | What is your name? | Ano |
| L9 #6 | __________ ka makadto? | When will you go? | San-o |

## Could use a different item

These follow the questionnaire's design and are kept for the Easy review.
In each, the same answer or tested word appears in two items of one lesson.
They are listed as exceptions in utils/warayEasyMode.test.ts ("questionnaire
design, Easy review; speaker may replace"). The speaker may replace any of
them.

Same answer or tested word in two items:

- L2: "Diri ako maaram" (#1 pair, #7 arrange); "Hulat anay" / "Wait a moment"
  (#1 pair, #9)
- L5: "akon" (#4 asks "Akon", #5 answer)
- L7: "Itom" (#1 pair Black → Itom, #5 answer)
- L8: "Ayam" (#1 pair, #5 answer); "Kanding" / "Goat" (#1 pair, #9); "Dahon"
  (#6 answer, #10 asks "Dahon")
- L9: "Hin-o" (#1 pair, #2 answer); "San-o" / "When" (#1 pair, #4 answer, #6
  answer); "Ano" (#1 pair, #5 answer)
- L10: "Bugto" / "Brother or sister" (#1 pair, #3); "Sangkay" (#1 pair, #5
  answer); "Sangkay ko ini" (#2 asks it, #8 speaking answer)

Fill-ins whose finished sentence is another item's answer:

- L1 #5 "An akon ngaran hi Maria." = #7 arrange
- L2 #5 "Damo nga Salamat!" = #10 answer "Damo nga salamat."
- L2 #6 "Diri ako maaram." = #1 pair and #7 arrange
- L3 #6 "Disiotso anyos ako." = #7 arrange
- L7 #6 "Gutiay an libro." = the sentence #10 asks about. Found in Step 2;
  it wasn't in the Step 1 list.
- L9 #5 "Ano an imo ngaran?" = #7 arrange
- L10 #5 "Sangkay ko ini." = #2 asks it, #8 speaking answer

# Intermediate (Lessons 11–20)

Items from the questionnaire, Part 2 · Intermediate
(docs/waray/waray-intermediate-questionnaire.txt). The full question list is
docs/intermediate-mode-waray-questions.md. No Waray in the app was changed
from the questionnaire. No item is held.

## Arrange situations (developer-written, to confirm)

The questionnaire gives only the English meaning for each arrange item. The
developer wrote a short English situation for each one; the card asks
"What would you say?" and shows the English meaning after the check. None
quotes the English sentence word for word or uses Waray. Please confirm each
situation leads to the Waray answer.

| Item | Situation | Waray answer | English meaning |
|---|---|---|---|
| L11 #7 | Your mother calls you to come and watch TV, but your homework is open on your desk. Tell her what you're busy with. | Nag-aaram ako. | I am studying. |
| L11 #8 | You and your cousin are both heading to the town square. Suggest that the two of you walk there side by side. | Mag-upod kita. | Let's go together. |
| L11 #9 | Your sister asks you to wash the dishes right now, but you're in the middle of something. Promise to take care of it afterwards. | Bubuhaton ko ito ha urhi. | I will do it later. |
| L12 #7 | You're giving a driver directions, and the street you need is on the right-hand side. Tell them which way to go at the corner. | Liko ha tuo. | Turn right. |
| L12 #8 | A neighbor asks where the little shop is. It's at the back of your home. Tell them where to find it. | An tindahan aada ha luyo han balay. | The store is behind the house. |
| L12 #9 | A friend sees you carrying an empty basket and asks where you're headed. Say you're on your way to buy food. | Makadto ako ha merkado. | I am going to the market. |
| L13 #7 | Your teacher has just finished explaining the lesson, and one part is still unclear to you. Let the teacher know you want to ask something. | May pakiana ako. | I have a question. |
| L13 #8 | Your class trip has been cancelled, and nobody has said why. Ask your teacher about it. | Ano an rason? | What is the reason? |
| L13 #9 | Your friend explains a math problem a second time, and at last it makes sense. Tell your friend it's clear to you now. | Nasasabtan ko na yana. | I understand now. |
| L14 #7 | A classmate messages you to play a game online, but you have an exam tomorrow. Tell them what you're doing right now. | Nag-aaram ako. | I am studying. |
| L14 #8 | Someone calls asking for your older sister. She's in the kitchen preparing dinner. Explain what she's doing. | Nagluluto hiya. | He or she is cooking. |
| L14 #9 | Your father sees a book open on your lap and asks if you're enjoying it. You were only looking at the pictures. Tell him so. | Diri ako nagbabasa. | I am not reading. |
| L15 #7 | Your little brother wants you to play outside, but you're in the middle of a storybook. Tell him what you're doing. | Nagbabasa ako. | I am reading. |
| L15 #8 | Your grandmother offers you a second plate of food, but you've just eaten. Politely tell her you don't need any more. | Diri ako gutom. | I am not hungry. |
| L15 #9 | Class is about to start, and your seatmate's desk is empty. Ask your seatmate where they put their book. | Hain an imo libro? | Where is your book? |
| L16 #7 | Your friend sees a book and a notebook open on your desk and asks what you're doing. Say you're doing both at once. | Nagbabasa ako ngan nagsusurat. | I am reading and writing. |
| L16 #8 | Friends invite you to the beach this weekend. You'd like to join them, but your schedule is full. Explain this to them. | Karuyag ko kumadto, pero waray ako panahon. | I want to go, but I have no time. |
| L16 #9 | Your family is planning a picnic, but dark clouds are gathering. Tell your cousin what your family will do if the weather turns wet. | Kon umuran, magpapabilin kami ha balay. | If it rains, we will stay at home. |
| L17 #7 | At a small eatery, the server asks what you'd like to order. Ask for rice with a serving of fish. | Karuyag ko hin kan-on ngan isda. | I would like rice and fish. |
| L17 #8 | The server asks if you'd like juice or soda with your meal. You only want something plain to drink. Answer politely. | Tubig la, alayon. | Just water, please. |
| L17 #9 | You've finished eating at a restaurant and are ready to pay. Politely ask the server for what you owe. | Mahimo ba ako mangaro han bayranan? | May I have the bill? |
| L18 #7 | At the market, you find a shirt you really like. Tell the seller you'd like to purchase it. | Karuyag ko paliton ini. | I want to buy this. |
| L18 #8 | The seller tells you the price of a pair of shoes, and it's far more than you expected. Tell the seller what you think of the price. | Mahal ini. | This is expensive. |
| L18 #9 | The seller asks how many mangoes you'd like. You need one for yourself and one for your brother. Tell the seller how many you'll take. | Duha an akon paliton. | I will buy two. |
| L19 #7 | A new classmate asks how often you review your lessons. Tell them it's something you do daily. | Nag-aaram ako kada adlaw. | I study every day. |
| L19 #8 | Your friend asks what you usually do before going to sleep. Say that you spend your evenings with a book. | Nagbabasa ako hin libro ha gab-i. | I read a book at night. |
| L19 #9 | A neighbor asks what you do at home on weekends. Say that you lend a hand to your parents and siblings. | Nabulig ako ha akon pamilya. | I help my family. |
| L20 #7 | A new student asks you about your teacher. Tell them your teacher is gentle and good to everyone. | Buotan hiya. | He/She is kind. |
| L20 #8 | A visitor asks what your school is like. Say that the classrooms and grounds are always tidy. | Limpyo an eskwelahan. | The school is clean. |
| L20 #9 | Your friend notices the shiny cover of the book in your hands. Tell them you just got it and it has never been used. | Bag-o ini nga libro. | This is a new book. |

## To confirm by a Waray speaker

- **L20 #1 "Mahusay = Beautiful"**: #3 ("Matahom an lugar") and #11
  ("Matahom an baybayon.") use "Matahom" for beautiful. Does "Mahusay" mean
  beautiful too?
- **Friendly**: L20 #10 uses "Mahigalaon" ("Mahigalaon an akon sangkay."),
  while Easy L10 #10 uses "Makisangkayon" ("Makisangkayon hiya."). Are both
  right for "friendly"?
- **Speaking meanings written by the developer** (the prompt gives no English
  sentence): L12 #10 "Aada ito hirani ha singbahan." shown as "It is near
  the church."; L12 #12 "Diri, hirani la ito." shown as "No, it is just
  nearby.". L11 #11 "Waray pa." uses the #1 pair's "Not yet.".

## Accepted answers from the Implementation Notes, to confirm

The speaking type has no field for alternatives, so these are not in the app;
speaking scoring is unchanged. They are also listed in the review doc.

- L11: "Kitaay kita buwas" and "Kitaay kita ha urhi" both in the accepted
  phrase bank, if validated.
- L11: speaking judged by the intended meaning, not only an exact
  character-by-character match.
- L12: Hain and Diin both ask about location; accept evaluator-approved
  regional forms.
- L13: accept pronunciation variations and evaluator-approved alternatives
  in speaking.
- L14: the Kami / Kita difference should be emphasized; the lesson's example
  sentences are the accepted answers for sentence-building.
- L15: other grammatical word orders, when the evaluator approves them.

## Developer edits to confirm

No Waray wording was changed. Please confirm these edits work.

- L18 #1 matching: the questionnaire's extras (Kwarta, Resibo, Bayad) are
  Waray, but the answers are English. They are replaced by three wrong
  English options from L18's own multiple choice: "This is new.", "This is
  big." (#4) and "Please give me the receipt." (#15).
- L14 #1: the duplicate "Kamo" (option G) is left out. L17 #1: the English
  extra "Menu" is left out.
- L19 #8: added the tile "hin", which the answer needs. L13 #7: the second
  "ako" tile is left out.
- L15 #9: spare tile "diin" replaced by "nagbabasa", because "Diin an imo
  libro?" would also be right.
- Spare tiles added where the questionnaire gives none: L16 #8 (nagsusurat,
  nagbabasa), L16 #9 (panahon, eksam), L17 #7 (busog, iinumon), L17 #9
  (ngan, busog).
- Two-word tiles split: "ha urhi" (L11 #9) and "ha balay" (L16 #9).

## Could use a different item

These follow the questionnaire's design and are kept for review. They are
listed as exceptions in utils/warayIntermediateMode.test.ts ("questionnaire
design, review; speaker may replace"). The speaker may replace any of them.

Same answer or tested word in two items of a lesson:

- L11: Usahay / Sometimes (#1, #4); Waray pa / Not yet (#1, #6, #11);
  Mangaon na kita (#1, #12); Nag-aaram ako (#3, #7); Ano an imo ginbubuhat
  (#10, #13)
- L12: Hirani / Near (#1, #4); Liko ha tuo (#3, #7); Diretso la (#5, #13)
- L13: Baton / Answer (#1, #13); May pakiana ako (#2, #7); Diri ko
  nasasabtan (#6, #11)
- L14: Kita (#1, #2, #3); Kami (#3, #13); "we" asked in #2 and #13
- L16: Ngan / And, Pero / But, Kon / If, Bisan kon (#1 pairs and #2–5);
  #6 = #10; #8 = #11
- L17: #6 = #9 (Mahimo ba ako mangaro han bayranan?)
- L18: Sukli / Change (#1, #3); #6 = #9 (Duha an akon paliton)
- L19: Pahuway / To rest (#1, #13)
- L20: Mabug-at / Heavy (#1, #13)

Same word tested in two lessons:

- Usahay / Sometimes (L11, L19); Nag-aaram ako (L11, L14); Ano an imo
  ginbubuhat (L11, L15); Hirani / Near (L12, L20); Presyo / Price (L13,
  L18); Kay / Because (L13, L16); Diri ako nagbabasa (L14, L15); Nagbabasa
  ako (L15, L19); Ngan / And (L15, L16); Pira ini / How much is this (L17,
  L18); Mahal / Expensive (L18, L20)
- L18 #2 "What does “Pira ini?” mean?" is the same prompt as Easy L9 #9.
