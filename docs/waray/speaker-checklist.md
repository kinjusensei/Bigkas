# Waray Easy: for the Waray speaker to check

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

## Option removed

### L10 #10 (lesson assessment): Which sentence means "She is friendly"?

- A. Buotan hiya.
- B. Makisangkayon hiya. (the questionnaire's answer, kept)
- C. Mauyatom hiya. **(removed pending speaker check)**
- D. Malipayon hiya.

Reason: Mauyatom may also mean "friendly", which would make C a second
correct answer. Please confirm whether C can come back, or give a different
fourth option.

## To confirm by a Waray speaker

From the questionnaire's Implementation Note (Lesson 10): "The lesson plan
also lists Amay/Tatay, Iroy/Nanay, and Mauyatom/Maduruto as alternatives.
These can be accepted where appropriate. The descriptive word Makisangkayon
should be checked by a fluent Waray evaluator before final implementation."

- **Makisangkayon** (L10 #10 answer): is "Makisangkayon hiya." correct for
  "She is friendly"?
- **Mauyatom / Maduruto**: what do they mean, and can either be used for
  "friendly" (see the removed option above)?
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
