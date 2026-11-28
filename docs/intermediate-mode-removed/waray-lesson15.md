# Waray Lesson 15: items replaced in Intermediate mode

Copied exactly from the lesson as it was before Intermediate mode (commit fab50eb). These were inferred drafts (`answerKeysInferred`; see docs/waray-draft-answer-keys.md), replaced by the Waray speaker questionnaire, Part 2 · Intermediate (docs/waray/waray-intermediate-questionnaire.txt). Items keep their original numbers. The lesson's intro, objectives, expressions, sentences, conversations, language notes and extra activities are unchanged and are not listed.

## Vocabulary (replaced by the 5 matching pairs)

1. Ngan — And (pronunciation: Ngan; usage: A common connecting word.; example: [{"speaker":"","text":"Nagbabasa ako ngan nagsusurat.","translation":"I am reading and writing."}])
2. Pero — But (pronunciation: Pe-ro; usage: A common connecting word.; example: [{"speaker":"","text":"Karuyag ko kumaon, pero waray pa pagkaon.","translation":"I want to eat, but there is no food yet."}])
3. Kay / Tungod kay — Because (pronunciation: Kay / Tung-od kay; usage: A common connecting word.; example: [{"speaker":"A","text":"Nag-aadal ka ba para ha eksam?","translation":"Are you studying for the exam?"},{"speaker":"B","text":"Oo, kay may eksam kami buwas.","translation":"Yes, because we have an exam tomorrow."}])
4. Kon — If (pronunciation: Kon; usage: A common connecting word.; example: [{"speaker":"","text":"Kon may panahon ako, magbabasa ako.","translation":"If I have time, I will read."}])
5. O — Or (pronunciation: O; usage: A common connecting word.)
6. Gihapon — Also (pronunciation: Gi-ha-pon; usage: A common connecting word.)
7. Upod / Kaupod — With (pronunciation: U-pod / Ka-u-pod; usage: A common connecting word.; example: [{"speaker":"A","text":"Makadto kita buwas ha aga.","translation":"We will go tomorrow morning."},{"speaker":"B","text":"Sige, upod ta an iba naton nga sangkay.","translation":"Okay, let's bring our other friends."}])
8. Ako — I (pronunciation: A-ko; usage: From the language note "Subject".; example: [{"speaker":"A","text":"Ano an imo ginbubuhat?","translation":"What are you doing?"},{"speaker":"B","text":"Nagbabasa ako hin libro.","translation":"I am reading a book."}]; audioUrl: {"asset":"../../assets/audio/Lesson Waray/ako.aac"})
9. Hiya — He / She (pronunciation: HEE-yah; usage: From the language note "Subject".; example: [{"speaker":"","text":"Nagtrabaho hiya kahapon.","translation":"He/She worked yesterday."}]; audioUrl: {"asset":"../../assets/audio/Lesson Waray/hiya.aac"})
10. An bata — The child (pronunciation: an bah-tah; usage: From the language note "Subject".)
11. An maestra — The teacher (pronunciation: an mah-es-trah; usage: From the language note "Subject".)
12. An estudyante — The student (pronunciation: an es-too-dyahn-teh; usage: From the language note "Subject".)
13. nagbabasa — is reading (pronunciation: nag-ba-ba-sa; usage: From the language note "Predicate".; example: [{"speaker":"A","text":"Nagbabasa ako hin libro.","translation":"I am reading a book."},{"speaker":"B","text":"Nag-aadal ka ba para ha eksam?","translation":"Are you studying for the exam?"}])
14. nagluluto — is cooking (pronunciation: nahg-loo-loo-toh; usage: From the language note "Predicate".; example: [{"speaker":"","text":"Nagluluto hiya.","translation":"He/She is cooking. / She is cooking."}])
15. nag-aadal — is studying (pronunciation: nahg-ah-ah-dahl; usage: From the language note "Predicate".; example: [{"speaker":"A","text":"Nagbabasa ako hin libro.","translation":"I am reading a book."},{"speaker":"B","text":"Nag-aadal ka ba para ha eksam?","translation":"Are you studying for the exam?"}])
16. malipayon — is happy (pronunciation: mah-lee-pah-YOHN; usage: From the language note "Predicate".; example: [{"speaker":"","text":"Malipayon ako.","translation":"I am happy."}])
17. maestra — is a teacher (pronunciation: mah-es-trah; usage: From the language note "Predicate".; example: [{"speaker":"","text":"Maestra hiya.","translation":"He/She is a teacher."}])
18. hin libro — a book (pronunciation: hin lib-ro; usage: From the language note "Object".; example: [{"speaker":"A","text":"Ano an imo ginbubuhat?","translation":"What are you doing?"},{"speaker":"B","text":"Nagbabasa ako hin libro.","translation":"I am reading a book."}])
19. pagkaon — food (pronunciation: pag-ka-ON; usage: From the language note "Object".; example: [{"speaker":"","text":"Karuyag ko kumaon, pero waray pa pagkaon.","translation":"I want to eat, but there is no food yet."}])
20. tubig — water (pronunciation: TU-big; usage: From the language note "Object".)
21. surat — a letter (pronunciation: su-rat; usage: From the language note "Object".)
22. istorya — a story (pronunciation: Is-tor-ya; usage: From the language note "Object".)
23. Ano — What (pronunciation: a-no; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"Ano an imo karuyag?"}])
24. Hin-o — Who (pronunciation: HIN-oh; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"Hin-o hiya?"}])
25. San-o — When (pronunciation: SAHN-oh; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"San-o ka mauli?"}])
26. Kay ano — Why (pronunciation: KAI AH-noh; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"Kay ano nga nalilipay ka?"}])
27. Paonan-o — How (pronunciation: pah-oh-NAHN-oh; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"Paonan-o ini pagbuhaton?"}])
28. Pira — How many / How much (pronunciation: pi-ra; usage: From this lesson's word list: information questions.; example: [{"speaker":"","text":"Pira ini?"}]; audioUrl: {"asset":"../../assets/audio/Lesson Waray/pira.aac"})

The full block as it was in the lesson file:

```ts
  vocabulary: [
    {
      term: "Ngan",
      meaning: "And",
      pronunciation: "Ngan",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Nagbabasa ako ngan nagsusurat.",
          translation: "I am reading and writing.",
        },
      ],
    },
    {
      term: "Pero",
      meaning: "But",
      pronunciation: "Pe-ro",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Karuyag ko kumaon, pero waray pa pagkaon.",
          translation: "I want to eat, but there is no food yet.",
        },
      ],
    },
    {
      term: "Kay / Tungod kay",
      meaning: "Because",
      pronunciation: "Kay / Tung-od kay",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "A",
          text: "Nag-aadal ka ba para ha eksam?",
          translation: "Are you studying for the exam?",
        },
        {
          speaker: "B",
          text: "Oo, kay may eksam kami buwas.",
          translation: "Yes, because we have an exam tomorrow.",
        },
      ],
    },
    {
      term: "Kon",
      meaning: "If",
      pronunciation: "Kon",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Kon may panahon ako, magbabasa ako.",
          translation: "If I have time, I will read.",
        },
      ],
    },
    {
      term: "O",
      meaning: "Or",
      pronunciation: "O",
      usage: "A common connecting word.",
    },
    {
      term: "Gihapon",
      meaning: "Also",
      pronunciation: "Gi-ha-pon",
      usage: "A common connecting word.",
    },
    {
      term: "Upod / Kaupod",
      meaning: "With",
      pronunciation: "U-pod / Ka-u-pod",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "A",
          text: "Makadto kita buwas ha aga.",
          translation: "We will go tomorrow morning.",
        },
        {
          speaker: "B",
          text: "Sige, upod ta an iba naton nga sangkay.",
          translation: "Okay, let's bring our other friends.",
        },
      ],
    },
    {
      term: "Ako",
      meaning: "I",
      pronunciation: "A-ko",
      usage: "From the language note \"Subject\".",
      example: [
        {
          speaker: "A",
          text: "Ano an imo ginbubuhat?",
          translation: "What are you doing?",
        },
        {
          speaker: "B",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/ako.aac"),
    },
    {
      term: "Hiya",
      meaning: "He / She",
      pronunciation: "HEE-yah",
      usage: "From the language note \"Subject\".",
      example: [
        {
          speaker: "",
          text: "Nagtrabaho hiya kahapon.",
          translation: "He/She worked yesterday.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/hiya.aac"),
    },
    {
      term: "An bata",
      meaning: "The child",
      pronunciation: "an bah-tah",
      usage: "From the language note \"Subject\".",
    },
    {
      term: "An maestra",
      meaning: "The teacher",
      pronunciation: "an mah-es-trah",
      usage: "From the language note \"Subject\".",
    },
    {
      term: "An estudyante",
      meaning: "The student",
      pronunciation: "an es-too-dyahn-teh",
      usage: "From the language note \"Subject\".",
    },
    {
      term: "nagbabasa",
      meaning: "is reading",
      pronunciation: "nag-ba-ba-sa",
      usage: "From the language note \"Predicate\".",
      example: [
        {
          speaker: "A",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
        {
          speaker: "B",
          text: "Nag-aadal ka ba para ha eksam?",
          translation: "Are you studying for the exam?",
        },
      ],
    },
    {
      term: "nagluluto",
      meaning: "is cooking",
      pronunciation: "nahg-loo-loo-toh",
      usage: "From the language note \"Predicate\".",
      example: [
        {
          speaker: "",
          text: "Nagluluto hiya.",
          translation: "He/She is cooking. / She is cooking.",
        },
      ],
    },
    {
      term: "nag-aadal",
      meaning: "is studying",
      pronunciation: "nahg-ah-ah-dahl",
      usage: "From the language note \"Predicate\".",
      example: [
        {
          speaker: "A",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
        {
          speaker: "B",
          text: "Nag-aadal ka ba para ha eksam?",
          translation: "Are you studying for the exam?",
        },
      ],
    },
    {
      term: "malipayon",
      meaning: "is happy",
      pronunciation: "mah-lee-pah-YOHN",
      usage: "From the language note \"Predicate\".",
      example: [
        {
          speaker: "",
          text: "Malipayon ako.",
          translation: "I am happy.",
        },
      ],
    },
    {
      term: "maestra",
      meaning: "is a teacher",
      pronunciation: "mah-es-trah",
      usage: "From the language note \"Predicate\".",
      example: [
        {
          speaker: "",
          text: "Maestra hiya.",
          translation: "He/She is a teacher.",
        },
      ],
    },
    {
      term: "hin libro",
      meaning: "a book",
      pronunciation: "hin lib-ro",
      usage: "From the language note \"Object\".",
      example: [
        {
          speaker: "A",
          text: "Ano an imo ginbubuhat?",
          translation: "What are you doing?",
        },
        {
          speaker: "B",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
      ],
    },
    {
      term: "pagkaon",
      meaning: "food",
      pronunciation: "pag-ka-ON",
      usage: "From the language note \"Object\".",
      example: [
        {
          speaker: "",
          text: "Karuyag ko kumaon, pero waray pa pagkaon.",
          translation: "I want to eat, but there is no food yet.",
        },
      ],
    },
    {
      term: "tubig",
      meaning: "water",
      pronunciation: "TU-big",
      usage: "From the language note \"Object\".",
    },
    {
      term: "surat",
      meaning: "a letter",
      pronunciation: "su-rat",
      usage: "From the language note \"Object\".",
    },
    {
      term: "istorya",
      meaning: "a story",
      pronunciation: "Is-tor-ya",
      usage: "From the language note \"Object\".",
    },
    {
      term: "Ano",
      meaning: "What",
      pronunciation: "a-no",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "Ano an imo karuyag?",
        },
      ],
    },
    {
      term: "Hin-o",
      meaning: "Who",
      pronunciation: "HIN-oh",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "Hin-o hiya?",
        },
      ],
    },
    {
      term: "San-o",
      meaning: "When",
      pronunciation: "SAHN-oh",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "San-o ka mauli?",
        },
      ],
    },
    {
      term: "Kay ano",
      meaning: "Why",
      pronunciation: "KAI AH-noh",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "Kay ano nga nalilipay ka?",
        },
      ],
    },
    {
      term: "Paonan-o",
      meaning: "How",
      pronunciation: "pah-oh-NAHN-oh",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "Paonan-o ini pagbuhaton?",
        },
      ],
    },
    {
      term: "Pira",
      meaning: "How many / How much",
      pronunciation: "pi-ra",
      usage: "From this lesson's word list: information questions.",
      example: [
        {
          speaker: "",
          text: "Pira ini?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/pira.aac"),
    },
  ],
```

## Matching pairs

Title: Match the Words. Instructions: Match the Waray expression with its English meaning.

1. istorya → a story
2. surat → a letter
3. nag-aadal → is studying
4. Pira → How many / How much
5. maestra → is a teacher

## Multiple choice (Choose the Correct Meaning)

1. What does “O” mean?
   - A. And
   - B. is a teacher
   - C. a story
   - D. Or ✓
2. What does “Paonan-o” mean?
   - A. How ✓
   - B. The student
   - C. a story
   - D. Who
3. What does “Ako” mean?
   - A. When
   - B. I ✓
   - C. Why
   - D. How many / How much
4. What does “Ngan” mean?
   - A. How many / How much
   - B. Who
   - C. And ✓
   - D. is reading
5. What does “maestra” mean?
   - A. water
   - B. food
   - C. I
   - D. is a teacher ✓

## Fill in the blanks (removed from Intermediate mode)

Title: Fill in the Blanks. Instructions: Complete each sentence using the appropriate Waray word.

1. Nagbabasa ako ___ nagsusurat.
   - Answer: ngan
   - Hint: I am reading and writing.
   - Chips: tubig, Paonan-o, malipayon, ngan
2. Karuyag ko kumaon, ___ waray pa pagkaon.
   - Answer: pero
   - Hint: I want to eat, but there is no food yet.
   - Chips: pagkaon, nagbabasa, nag-aadal, pero
3. ___ may panahon ako, magbabasa ako.
   - Answer: Kon
   - Hint: If I have time, I will read.
   - Chips: maestra, Ano, Kon, nagbabasa
4. Nag-aadal ___ yana.
   - Answer: ako
   - Hint: I am studying now.
   - Chips: ako, maestra, Hin-o, tubig
5. Nagtrabaho ___ kahapon.
   - Answer: hiya
   - Hint: He/She worked yesterday.
   - Chips: hiya, Paonan-o, surat, istorya

## Arrange the Words

Title: Arrange the Words. Instructions: Arrange the following words into meaningful Waray sentences.

1. Nagbabasa ako hin libro.
   - Tiles: ako / Nagbabasa / hin libro
   - Answer order: Nagbabasa ako hin libro
   - Meaning: I am reading a book.
2. Diri hiya nagluluto.
   - Tiles: hiya / nagluluto / Diri
   - Answer order: Diri hiya nagluluto
   - Meaning: She is not cooking.
3. Hain an imo libro?
   - Tiles: an imo libro / Hain
   - Answer order: Hain an imo libro
   - Meaning: Where is your book?
4. Nag-aadal kami ha eskwelahan.
   - Tiles: ha eskwelahan / Nag-aadal / kami
   - Answer order: Nag-aadal kami ha eskwelahan
   - Meaning: (none in the lesson)
5. Makadto hira buwas.
   - Tiles: buwas / Makadto / hira
   - Answer order: Makadto hira buwas
   - Meaning: (none in the lesson)

## Speaking phrases

Title: Speaking Practice.

1. Nagbabasa ako ngan nagsusurat. — I am reading and writing. (respelling: nag-ba-ba-sa a-ko ngan nag-su-su-rat)
2. Makadto kami buwas. — We will go tomorrow. (respelling: ma-kad-to ka-mi bu-was)
3. Malipayon ako. — I am happy. (respelling: mah-lee-pah-yohn a-ko)
4. Maestra hiya. — He/She is a teacher. (respelling: mah-es-trah hee-yah)
5. Nagkadto kami ha merkado kahapon. — We went to the market yesterday. (respelling: nag-kad-to ka-mi ha mehr-kah-doh ka-ha-pon)
6. Diri hira nag-uuyag. — They are not playing. (respelling: di-ri hi-ra nag-u-u-yag)
7. Karuyag mo ba kumaon? — Do you want to eat? (respelling: ka-ru-yag mo ba? ku-ma-on)

## Lesson assessment (pass mark 70%)

1. What Waray word is commonly used to make a sentence negative?
   - A. Ba
   - B. Ngan
   - C. Kay
   - D. Diri ✓
2. What particle is commonly used in yes-or-no questions?
   - A. Ba ✓
   - B. Diri
   - C. Kay
   - D. Ngan
3. Translate: “I am reading a book.”
   - A. Diri ako nagbabasa.
   - B. Nagbabasa ako hin libro. ✓
   - C. Hain an imo libro?
   - D. Malipayon ako.
4. Translate: “She is not cooking.”
   - A. Nagluluto hiya.
   - B. Diri ako nagbabasa.
   - C. Diri hiya nagluluto. ✓
   - D. Gutom hiya.
5. What does Ngan mean?
   - A. Or
   - B. Because
   - C. But
   - D. And ✓
6. Translate: “Where is your book?”
   - A. Hain an imo libro? ✓
   - B. Hain an imo balay?
   - C. Nagbabasa ako hin libro.
   - D. Gutom ka ba?
7. Which Waray expression means “because”?
   - A. Ngan
   - B. Kay / Tungod kay ✓
   - C. Ba
   - D. Diri
8. Translate: “We are studying at school.”
   - A. Nag-aadal hiya ha eskwelahan.
   - B. Nagbabasa ako hin libro.
   - C. Nag-aadal kami ha eskwelahan. ✓
   - D. Makadto kami buwas.
9. What does Gutom ka ba? mean?
   - A. Where is your book?
   - B. I am not hungry.
   - C. He/She is hungry.
   - D. Are you hungry? ✓
10. Translate: “They are going tomorrow.”
   - A. Makadto hira buwas. ✓
   - B. Makadto kami buwas.
   - C. Sige, magkita kita buwas.
   - D. Makadto ako ha imo balay buwas.

## Rewards before Intermediate mode

- sentences: Sentence Parts Identification + Negative Sentence Practice + Question Formation (30 XP)
- vocabulary: Word Arrangement and Translation (15 XP)
- conversation: Lesson Assessment (15 XP)
- Total: 60
- Completion requirement: Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.
