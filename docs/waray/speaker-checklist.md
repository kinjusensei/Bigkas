# Waray Easy, Intermediate and Advanced: for the Waray speaker to check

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

# Advanced (Lessons 21–30)

Items from the questionnaire, Part 3 · Advanced
(docs/waray/waray-advanced-questionnaire.txt). The full question list is
docs/advanced-mode-waray-questions.md. No Waray in the app was changed from
the questionnaire. No item is held.

## Arrange situations (developer-written, to confirm)

The questionnaire gives only the English meaning for each arrange item. The
developer wrote a short English situation for each one; the card asks
"What would you say?" and shows the English meaning after the check. None
quotes the English sentence or uses Waray; repeated sentences have different
situations. Please confirm each situation leads to the Waray answer.

| Item | Situation | Waray answer | English meaning |
|---|---|---|---|
| L21 #9 | Your friend asks what you think of the new park in town. You like it. Share your personal view of it. | Para ha akon, maupay ini. | In my opinion, this is good. |
| L21 #10 | At a reunion, your cousin asks how you feel. Your parents and siblings are all beside you. Share your feeling and its reason. | Nalilipay ako kay upod ko an akon pamilya. | I am happy because I am with my family. |
| L21 #11 | A classmate suggests skipping tomorrow's group meeting. You think it's a bad plan. Tell them. | Diri ako nauyon hito nga ideya. | I disagree with that idea. |
| L21 #12 | Your teacher asks where you like to review best. You find home quieter than anywhere else. Tell your preference. | Mas karuyag ko an pag-aram ha balay. | I prefer studying at home. |
| L22 #9 | Your friend asks why you missed yesterday's party. You had a fever, so you didn't go out. Explain. | Nagpabilin ako ha balay kay masakit ako. | I stayed at home because I was sick. |
| L22 #10 | Your mother asks why the street outside looks slippery. Explain the weather and its result. | Nag-uran, salit nabasa an dalan. | It rained, so the road became wet. |
| L22 #11 | Your group is listing good ways to use free time. Give one example that involves reading. | Pananglitan, mahimo kita magbasa hin mga libro. | For example, we can read books. |
| L22 #12 | Your teacher explained a new grammar rule, but you need to see it used once. Ask politely. | Alayon, tagi ako hin pananglitan. | Please give me an example. |
| L23 #9 | In a class discussion, a classmate shares a view you fully share. Tell them you're with them. | Nauyon ako ha imo opinyon. | I agree with your opinion. |
| L23 #10 | Your neighbor proposes burning garbage on the street. You object. Tell them. | Diri ako nauyon hito nga ideya. | I do not agree with that idea. |
| L23 #11 | Your friend argues that phones should be banned at school. You see their reasoning, but you think otherwise. Respond respectfully. | Nasasabtan ko an imo punto, pero iba an akon panhunahuna. | I understand your point, but I have a different opinion. |
| L23 #12 | The principal proposes free after-school tutoring. Say you support it and give the reason: it benefits the learners. | Nauyon ako kay nakakabulig ito ha mga estudyante. | I agree because it helps students. |
| L24 #9 | A new classmate asks about your daily routine. Mention the two things you do daily with your lessons and your books. | Nag-aaram ako ngan nagbabasa hin mga libro kada adlaw. | I study and read books every day. |
| L24 #10 | You look into your neighbor's home: she is at the stove, and at the same moment her brother is tidying up. Describe both. | Nagluluto hiya samtang naglilimpyo an iya bugto han balay. | She cooks while her brother cleans the house. |
| L24 #11 | A friend asks about your weekend plans. Say what you'll do with a book if you're free. | Kon may panahon ako, magbabasa ako hin libro. | If I have time, I will read a book. |
| L24 #12 | A visitor asks what your school looks like. Describe it as both spacious and lovely. | Dako ngan matahom an eskwelahan. | The school is large and beautiful. |
| L25 #9 | Your friend asks what you did yesterday. You spent the time with a novel. Tell them. | Nagbasa ako hin libro kakulop. | I read a book yesterday. |
| L25 #10 | Someone asks what your aunt is doing in the kitchen right now. Answer briefly. | Nagluluto hiya. | She is cooking. |
| L25 #11 | Your friend asks when your study group will review for the quiz. The plan is for the day after today. | Mag-aaram kami buwas. | We will study tomorrow. |
| L25 #12 | Your friend calls and asks to talk to your siblings. At this very moment they're busy tidying the home. Explain. | Naglilimpyo hira han balay yana. | They are cleaning the house now. |
| L26 #9 | Your friend asks what your new neighbor is like. She often shares food and helps others. Describe her character. | Maupay an iya buot. | He/She is kind-hearted. |
| L26 #10 | Your cousin never gives up, even after failing many times. Describe their determination. | Marig-on an iya buot. | He/She is strong-willed. |
| L26 #11 | Your friend wants to give up after losing a contest. Encourage them. | Ayaw kawad-i hin paglaom. | Do not lose hope. |
| L26 #12 | Your younger brother wants to quit his job tomorrow without thinking it through. Advise him to reflect first. | Kinahanglan hunahunaon mo anay hin maupay an imo desisyon. | You need to think carefully about your decision first. |
| L27 #9 | At work, you're stuck on a task your boss gave you. Ask a coworker to assist you with it. | Kinahanglan ko hin bulig hini nga buruhaton. | I need help with this task. |
| L27 #10 | Your teacher asks if your homework is done. It isn't; you're still on it. Answer. | Gintatrabaho ko pa an akon asaynment. | I am still working on my assignment. |
| L27 #11 | Your teacher asks when you'll hand in your report. You plan to do it the next day. | Ipasa ko ito buwas. | I will submit it tomorrow. |
| L27 #12 | A coworker stayed late to help you finish your report. Thank them for helping. | Salamat ha imo bulig. | Thank you for your assistance. |
| L28 #9 | You begin telling your class about a family trip to the seaside. Start the story. | Usa ka adlaw, kinadto kami han akon pamilya ha baybayon. | One day, my family and I went to the beach. |
| L28 #10 | Continue your story: in the middle of your game outside, the weather changed without warning. Tell what happened. | Samtang nag-uuyag kami, tigda nga nag-uran. | While we were playing, it suddenly rained. |
| L28 #11 | End your story: after the trip, everyone went back home in a cheerful mood. | Ha kataposan, inuli kami nga malipayon. | Finally, we went home happily. |
| L28 #12 | Your mother asks how the school reunion went. You were glad because your old friends were there. Tell her how you felt and why. | Nalipay ako kay nakita ko an akon mga sangkay. | I was happy because I saw my friends. |
| L29 #9 | You've just arrived in a new town and need to catch a bus. Ask a local where the buses leave from. | Hain an terminal? | Where is the terminal? |
| L29 #10 | You slipped on the road and can't get up. Call out to a passer-by. | Alayon, buligi ako! | Please help me! |
| L29 #11 | Your friend introduces you to her cousin. Respond warmly. | Nalilipay ako nga makilala ka. | I am happy to meet you. |
| L29 #12 | On a hike, one member of your group has fallen and hurt a leg. Call for assistance and explain. | Kinahanglan namon hin bulig. May usa nga nasamaran. | We need help. Someone has been injured. |
| L30 #9 | Your mother calls you downstairs, but you're doing your homework. Say what you're doing. | Nag-aaram ako. | I am studying. |
| L30 #10 | Your friend asks what your grandparents' house is like. It has many rooms. Describe its size. | Dako an balay. | The house is big. |
| L30 #11 | At a class meeting, someone proposes cancelling the reading program. You're against it. Say so. | Diri ako nauyon hito nga ideya. | I disagree with that idea. |
| L30 #12 | A classmate asks how you prepared for today's book report. You finished reading the day before. Tell them. | Nagbasa ako hin libro kakulop. | I read a book yesterday. |

## Fill situations (to confirm)

Lessons 21–25, 28 and 30: a developer-written English situation. Lessons 26,
27 and 29 keep the questionnaire's dialogue in the sentence; the situation is
the developer's English of that dialogue, in brackets. Please confirm each
one (and the bracketed English).

| Item | Situation | Sentence | Answer |
|---|---|---|---|
| L21 #6 | A classmate asks what you personally think about studying. Begin by making clear this is your own view. | ______, importante an pag-aram. | Para ha akon |
| L21 #7 | Your friend shares a view, and you think exactly the same. Tell them you're on their side. | ______ ha imo opinyon. | Nauyon ako |
| L21 #8 | Your teacher asks why you picked this topic for your report. Answer by giving the reason: it matters. | ______ importante ini. | Tungod kay |
| L22 #6 | Your mother asks why you lay down as soon as you got home. Give the reason. | Nagpahuway ako ______ kapoy ako. | Kay |
| L22 #7 | You come home with damp clothes. Say what the weather did and what it led to. | Nag-uran, ______ nabasa an akon bado. | Salit |
| L22 #8 | Your group is listing good ways to spend free time. Offer one example. | ______, mahimo kita magbasa hin libro. | Pananglitan |
| L23 #6 | Your classmate makes a point you find correct. Say you're with them, and why. | ______ ha imo kay husto an imo ginsiring. | Nauyon ako |
| L23 #7 | Someone proposes a plan, but you know a better way to fix the problem. Object politely. | ______ hito nga ideya kay may iba pa nga solusyon. | Diri ako nauyon |
| L23 #8 | Explain why practice matters: join the claim to its reason. | Importante an pagpraktis ______ nakakabulig ito ha pagpauswag han aton abilidad. | Kay |
| L24 #6 | A new classmate asks about your daily habits. Say you do both things every day. | Nag-aaram ako ______ nagbabasa hin mga libro kada adlaw. | Ngan |
| L24 #7 | A friend asks about your weekend plans. Say what you'll do on the condition that you're free. | ______ may panahon ako, magbabasa ako hin libro. | Kon |
| L24 #8 | The lesson is hard, but that won't stop you. Say you'll keep studying despite the difficulty. | ______ makuri an leksyon, magpapadayon ako pag-aram. | Bisan kon |
| L25 #6 | Your friend calls and asks what you're doing at this moment. You have a book open. | ______ ako hin libro yana. | Nagbabasa |
| L25 #7 | Your teacher asks who prepared your family's dinner the night before. Say it was Mother. | ______ hi Nanay kagab-i. | Nagluto |
| L25 #8 | A friend asks your group's plan for the next day. Say you'll be studying. | ______ kami buwas. | Mag-aaram |
| L26 #6 | [I am sad because I did not pass the exam. Dina: …] | Nasusubo ako kay waray ako makapasar ha eksam. Dina: ______ | Ayaw kawad-i hin paglaom |
| L26 #7 | [What can you say about Ana? Ben: … because she always helps others.] | Ano an imo masisiring kan Ana? Ben: ______ kay pirme hiya nabulig ha iba. | Maupay an buot niya |
| L26 #8 | [I am not sure what I will choose. Ben: …] | Diri ako sigurado kon ano an akon pipilion. Ben: ______ | Hunahunaa anay hin maupay |
| L27 #6 | [Student: Teacher, … about our project?] | Student: Maestra, ______ mahitungod han amon proyekto? | Puydi ba ako magpakiana? |
| L27 #7 | [Student: I do not understand this instruction. …] | Student: Diri ko nasasabtan ini nga instruksyon. ______ | Mahimo mo ba ini igsaysay? |
| L27 #8 | [Employee: I have not finished the report yet. …] | Employee: Waray ko pa mahuman an report. ______ | Kinahanglan ko pa hin panahon. |
| L28 #6 | You start telling about your school trip. Say what you did at the very start: getting your things ready. | ______, nag-andam kami han amon mga gamit. | Siyahan |
| L28 #7 | Continue the story: once your things were ready, say what came after that. | ______, kinadto kami ha eskwelahan. | Katapos hito |
| L28 #8 | End the story: say how the day finished. | ______, inuli kami katapos han amon klase. | Ha kataposan |
| L29 #6 | [A: Good afternoon! Are you new here? B: Yes, I am just new here. …] | A: Maupay nga kulop! Bag-o ka ba dinhi? B: Oo, bag-o pa la ako dinhi. ______ | Nalilipay ako nga makilala ka. |
| L29 #7 | [A: Would you like to join us at the program? B: …] | A: Karuyag mo ba umupod ha amon ha programa? B: ______ | Sige, maupod ako. |
| L29 #8 | [A: What happened? B: I lost my wallet. …] | A: Ano an nahitabo? B: Nawara an akon pitaka. ______ | Kinahanglan ko hin bulig. |
| L30 #6 | You want to visit a new classmate. Ask where they live. | ______ an imo balay? | Hain |
| L30 #7 | A friend asks about your plans for the next day. Say you'll be reading a book then. | Nagbabasa ako hin libro ______. | Buwas |
| L30 #8 | Your mother asks why you came home smiling. Give the reason: you saw your friends. | Nalipay ako ______ nakita ko an akon mga sangkay. | Kay |

## Alternatives ruled out by the situation

Another bank entry or one of the speaker's own spare tiles could build
another sentence here. Nothing was removed: the situation is written so the
speaker's answer is the only one that fits. Please confirm, or say if the
alternative should also be accepted.

- L21 #9 (arrange, answer "Para ha akon, maupay ini."): "importante" (…importante ini): the situation says you like the park.
- L21 #12 (arrange, answer "Mas karuyag ko an pag-aram ha balay."): "eskwelahan" (…ha eskwelahan): the situation says home is quieter.
- L22 #9 (arrange, answer "Nagpabilin ako ha balay kay masakit ako."): "kapoy" (…kay kapoy ako): the situation says you had a fever.
- L23 #9 (arrange, answer "Nauyon ako ha imo opinyon."): "diri" (Diri ako nauyon…): the situation says you share the view.
- L24 #12 (arrange, answer "Dako ngan matahom an eskwelahan."): "makuri": the situation says spacious and lovely.
- L25 #9 (arrange, answer "Nagbasa ako hin libro kakulop."): "buwas" (tense): the situation says yesterday.
- L25 #10 (arrange, answer "Nagluluto hiya."): "nagbasa", "hi", "Nanay" (Nagluluto hi Nanay): the situation asks about your aunt.
- L25 #11 (arrange, answer "Mag-aaram kami buwas."): "kakulop", "yana" (time): the situation says the day after today.
- L25 #12 (arrange, answer "Naglilimpyo hira han balay yana."): "kakulop" (time): the situation says at this very moment.
- L26 #9 (arrange, answer "Maupay an iya buot."): "balay", "dako" (Dako an iya balay): the situation asks about her character.
- L26 #10 (arrange, answer "Marig-on an iya buot."): "mapailubon": the situation describes determination, not patience.
- L27 #9 (arrange, answer "Kinahanglan ko hin bulig hini nga buruhaton."): "proyekto" (…hini nga proyekto): the situation says a task.
- L27 #10 (arrange, answer "Gintatrabaho ko pa an akon asaynment."): "natapos": the situation says you're still on it.
- L27 #11 (arrange, answer "Ipasa ko ito buwas."): "yana", "kakulop" (time): the situation says the next day.
- L27 #12 (arrange, answer "Salamat ha imo bulig."): "panahon" (Salamat ha imo panahon): the situation says they helped you.
- L28 #11 (arrange, answer "Ha kataposan, inuli kami nga malipayon."): "kapoy" (…nga kapoy): the situation says a cheerful mood.
- L29 #9 (arrange, answer "Hain an terminal?"): "ospital", "merkado" (Hain an ospital/merkado?): the situation says you need a bus.
- L30 #9 (arrange, answer "Nag-aaram ako."): "nagluluto", "hiya" (Nagluluto ako / Nag-aaram hiya): the situation says you're doing homework.
- L30 #10 (arrange, answer "Dako an balay."): "matahom", "eskwelahan" (Matahom an balay / Dako an eskwelahan): the situation asks about the house's size.
- L30 #12 (arrange, answer "Nagbasa ako hin libro kakulop."): "buwas" (tense): the situation says the day before.
- L21 #7 (fill, answer "Nauyon ako"): "Diri ako nauyon" also fits the sentence: the situation says you think the same.
- L21 #8 (fill, answer "Tungod kay"): "Para ha akon" also fits the sentence: the situation asks for the reason.
- L22 #8 (fill, answer "Pananglitan"): "Siyahan" and "Ha kataposan" also fit the sentence: the situation asks for an example.
- L28 #6 (fill, answer "Siyahan"): other time words also fit the sentence: the situation says the very start.
- L28 #8 (fill, answer "Ha kataposan"): other time words also fit the sentence: the situation says how the day finished.
- L30 #6 (fill, answer "Hain"): "Matahom" (Matahom an imo balay?) also fits the sentence: the situation asks where.

## To confirm by a Waray speaker

- **L30 #7 "Nagbabasa ako hin libro ______." (answer "Buwas")**: "Nagbabasa"
  (is reading) with "buwas" (tomorrow): please check the tense or word.
  "Kakulop" is left out of the choices for this item.
- **L30 speaking #13–16**: open tasks with long sample answers (12–27 words).
  The sample answer is the target phrase exactly as written; the task shows
  as the meaning line. May be too long for the speaking screen; the speaker
  could shorten them.
- **L25 #10 "hi Nanay"**: split into "hi" and "Nanay"; "Nanay" keeps its
  capital as a name. Please confirm.

## Developer edits to confirm

No Waray wording was changed. Please confirm these edits work.

- Missing tiles added so each answer can be built: L21 #10 "an", L21 #11
  "nga", L21 #12 "an", L23 #10 "nga", L23 #11 "an", L24 #9 "mga", L26 #12
  "an", L27 #9 "nga", L27 #11 "ko", L28 #10 "nga", L28 #11 "nga", L28 #12
  "ko", L29 #12 "nga".
- Spare tiles added where the questionnaire gives none (same lesson's words,
  not in that answer): L22 #11 (nag-uran, kapoy), L22 #12 (nabasa, salit),
  L23 #11 (mamati, maaram), L23 #12 (mamati, maaram), L24 #9 (dako,
  matahom), L24 #10 (kada, panahon), L24 #11 (makuri, matahom), L26 #12
  (itom, kawad-i), L28 #9 (malipayon, pira), L28 #10 (baybayon, pamilya),
  L28 #12 (tigda, hitabo), L29 #11 (pasahi, terminal), L29 #12
  (pinakahirani, gab-i), L30 #11 (kan-on, pira).
- Multi-word tiles split: L25 #10 "hi Nanay"; L28 #9 "Usa ka adlaw", "ha
  baybayon", "han akon pamilya"; L28 #11 "Ha kataposan"; L28 #12 "mga
  sangkay". Tiles "Nauyon" (L21 #11) and "May" (L29 #12) lower-cased.
- Fill choices left out because they also fit: L22 #6 "Tungod kay"; L24 #6
  "Samtang", "O"; L24 #7 "Bisan kon"; L24 #8 "Kon"; L28 #7 "Sunod"; L30 #7
  "Kakulop".
- L26 fill: the word bank's form (no final period) is used as both the
  choice and the answer.

## Could use a different item

These follow the questionnaire's (or speaker's) design and are kept for
review. They are listed as exceptions in utils/warayAdvancedMode.test.ts
("questionnaire design, review; speaker may replace"). The speaker may
replace any of them.

Arrange answers outside 5–9 words (speaker's design): L23 #11 (10 words),
L25 #10 (2), L25 #11 (3), L26 #9, #10, #11 (4 each), L27 #11, #12 (4 each),
L28 #9 (10), L29 #9, #10 (3 each), L30 #9 (2), L30 #10 (3).

Same answer or tested word in two items of a lesson:

- L21: Nauyon ako (#1, #7); Tungod kay (#1, #8); Para ha akon (#2, #6)
- L22: Hinungdan / Cause or reason (#1, #17); Salit (#1, #2, #7); Pananglitan
  / For example (#1, #8, #18); "Nag-uran, salit nabasa an dalan." (#4, #10, #20)
- L23: Nauyon ako ha imo / I agree with you (#1, #17); Diri ako nauyon (#1,
  #7); Iba an akon panhunahuna (#1, #13); Husto ka / You are right (#1,
  #18); Nauyon ako ha imo opinyon (#9, #14); "Nauyon ako kay nakakabulig ito
  ha mga estudyante." (#12, #19)
- L24: Ngan (#1, #6); Pero (#1, #5); Kon (#1, #2, #7); Samtang / While (#1,
  #3); Bisan kon / Even if (#1, #4, #8)
- L25: Mag-aaram (#1, #8); Mag-aaram kami buwas (#11, #15)
- L26: Maupay an buot niya / He/She is kind-hearted (#1, #7, #13, #17);
  Marig-on an iya buot (#1, #5, #10); Mapailubon hiya (#1, #4, #15); Ayaw
  kawad-i hin paglaom (#3, #6, #11, #14)
- L27: Eskwelahan / School (#1, #17); Pakiana / Question (#1, #18); Natapos
  ko na an akon trabaho (#3, #15); Puydi ba ako magpakiana? (#4, #6);
  Mahimo mo ba ini igsaysay? (#7, #19)
- L28: Siyahan (#2, #6); Usa ka adlaw (#3, #14); Ha kataposan (#4, #8, #16)
- L29: Pira an pasahi? (#2, #13); Kinahanglan ko hin bulig (#3, #8);
  Nalilipay ako nga makilala ka (#5, #6, #11); Sige, maupod ako (#7, #17);
  Alayon, buligi ako! (#10, #16); Hain an pinakahirani nga ospital? (#14, #18)

Same word tested in two lessons:

- Nauyon ako / I agree (L21, L23, L30); Diri ako nauyon / I disagree (L21,
  L23); "Diri ako nauyon hito nga ideya." (L21 #11, L23 #10, L30 #11);
  Nauyon ako ha imo opinyon (L21 #14, L23 #9, #14); Pagsaysay (L22, L28);
  Siyahan / First (L22, L28); Kay (L22, L23, L30); Pero / But (L24, L30);
  Samtang / While (L24, L28); Kakulop / Yesterday (L25, L30); "Nagbasa ako
  hin libro kakulop." (L25 #9, L30 #12); Mag-aaram ako buwas (L25, L30);
  Dako an balay (L26, L30); Eskwelahan / School (L27, L30); Puydi mo ba ako
  buligan? / Can you help me? (L27 #2, L30 #5)
- L27 #2 and L30 #5 have the same prompt ("Which expression means “Can you
  help me?”"). L30 #19 ("What does “Matahom an lugar” mean?") is the same
  prompt as Intermediate L20.

# Recordings vs app text

New recordings in assets/audio/waray whose words differ from the app text.
They are not connected; the app text was not changed.

- Pwede vs Puydi (L2, L12, L27): recording says Puydi
  ("L02 Puydi mo ba ako buligan.aac"; the app sentence is "Pwede mo ba ako
  buligan?").
- singbahan vs Simbahan (L12): recording says Simbahan ("L12 Simbahan.aac";
  the app has "singbahan").
- An akon ngaran hi Ana (app) vs hi Maria (recording) ("L01 An akon ngaran hi
  Maria.aac").
