import {
  LessonExpressionGroup,
  StructuredLesson,
} from "../../types/structuredLesson";
import {
  dialogue,
  sentences,
  words,
} from "./lessonHelpers";

// Kapampangan Lesson 9 — copied from "Kapampangan_Lesson_9.docx", a
// translation of the Tagalog Lesson 9. The question words and sentences
// are working translations, not checked by a native speaker (the document
// singles out kapilan, obat and kananu). Nothing was corrected.
// Instructions, activities and the assessment keep the document's English.
//
// The document marks some phrases "(?)" — the least certain ones, to be
// checked by a native Kapampangan speaker. The marks are left out of what
// learners see; the phrases are listed in kapampanganReviewItems below.

// Phrases the document marks "(?)", exactly as written (without the mark),
// in the document's order.
export const kapampanganReviewItems: string[] = [
  "Ing pamagtanung metung yang maragul a bagay king aldo-aldo a pamagsalita. Magtanung la ding tau bang magkaroon ning impormasyun, maintindian ing kalagayan, makilala ing bayung tau, at maklaman ing kapaligiran da.",
  "Keng Kapampangan, ding tanung masimulan deng salitang cabang nanu, sinu, nukarin, kapilan, obat, at kananu. Ing pamag-aral king salitang ini makatulung bang magtanung at sumagut king aliwang kalagayan.",
  "Kapilan",
  "Obat",
  "Kananu / Makananu",
  "Nu / Ninu",
  "Gaanu",
  "Nokanyan / Kanino",
  "Tiranan",
  "Ali / Alaut",
  "Ali ku asabi",
  "Asabi ku",
  "Kung kanyaku",
  "Uling...",
  "Para keka / Para kanaku",
  "Antabayanan yu",
  "Pwede bang ulitan?",
  "Ali ku maintindian",
  "Paki-ulitan, pu",
  "Pilan na ka banua?",
  "Nukarin ka matira?",
  "Nukarin ka mibye?",
  "Sinu ing abe mu?",
  "Nanu ing trabahu mu?",
  "Nukarin ka mag-aral?",
  "Nanu ing tawag keni?",
  "Nukarin ya ing libru ku?",
  "Nu keni ing buri mu?",
  "Nokanyan ing bag a ini?",
  "Nukarin ya ing eskwelahan?",
  "Nanung oras na?",
  "Kapilan ing kaarawan mu?",
  "Pilan la ding libru mu?",
  "Gaanung tagal ing biyahe?",
  "Obat masaya ka?",
  "Obat malungkut ka?",
  "Kananu mu ginawa ini?",
  "Kananu mu pupunta king eskwelahan?",
  "Obat mag-aral ka ning Kapampangan?",
  "Questions can be formed using a question word followed by the information being requested.",
  "Sinu ing maestra mu? – Who is your teacher?",
  "Nukarin ya ing eskwelahan? – Where is the school?",
  "Nukarin ka matira? – Where do you live?",
  "Obat ka umiyak? – Why are you crying?",
  "Kananu ka miparita keni? – How did you get here?",
  "The word ba is commonly used to form questions that can be answered with yes or no.",
  "Atin kang alagang aso? – Do you have a pet dog?",
  "Buri mu ba ing pamangan? – Do you want food?",
  "Obat mag-aral ka?",
  "Kapampangan speakers commonly use wa (yes) and ali (no) to answer yes-or-no questions.",
  "English: Do you have a pet cat? I do not have a pet cat.",
  "English: Do you want coffee? No, I prefer water.",
  "The use of pu is a common way of showing respect in Kapampangan conversations. Use kayu and yu (instead of ka and mu) when speaking to someone older or to several people.",
];

// Not marked in the document, but worth checking too.
export const kapampanganLesson9Notes: string[] = [
  "Activities 2 and 4 (both multiple choice) share the practice choice step; Activity 4's questions start with its instruction so they read as responses to choose.",
  'Speaking: "Nanu ing paburitu mung pamangan?" has no English in this document; "What is your favorite food?" is from Lesson 6.',
  'Lesson Proper B, Pattern 3: the example "Atin kang alagang aso?" for yes-or-no questions with ba has no ba in it — kept as written.',
];

const RESPONSE = "Choose the most appropriate response:";

// 4. Vocabulary
const expressionGroups: LessonExpressionGroup[] = [
  {
    title: "A. Common Question Words",
    items: words([
      ["Nanu", "What", "na-nu", require("../../assets/audio/kapampangan/Nanu.m4a")],
      ["Ninu", "Who", "ni-nu", require("../../assets/audio/kapampangan/Ninu.m4a")],
      // Spelling aligned to speaker (Nov 24); was "Nokarin"
      ["Nukarin", "Where", "nu-ka-rin", require("../../assets/audio/kapampangan/Nokarin.m4a")],
      ["Kapilan", "When", "ka-pi-lan", require("../../assets/audio/kapampangan/Kapilan.m4a")],
      ["Obat", "Why", "o-bat", require("../../assets/audio/kapampangan/Obat.m4a")],
      ["Kananu / Makananu", "How", "ka-na-nu"],
      ["Nu / Ninu", "Which", "nu"],
      ["Pilan", "How many", "pi-lan"],
      ["Magkanu", "How much", "mag-ka-nu"],
      ["Gaanu", "How much / To what extent", "ga-a-nu"],
      ["Nokanyan / Kanino", "Whose / To whom", "ka-ni-nu"],
      ["Nanung oras", "What time", "na-nung o-ras"],
    ]),
  },
  {
    title: "B. Common Words Used in Questions and Answers",
    items: words([
      ["Tanung", "Question", "ta-nung"],
      ["Sagut", "Answer", "sa-gut"],
      ["Sumagut", "To answer", "su-ma-gut"],
      ["Magtanung", "To ask", "mag-ta-nung"],
      ["Impormasyun", "Information", "im-por-ma-syun"],
      ["Lagyu", "Name", "lag-yu", require("../../assets/audio/kapampangan/Lagyu.m4a")],
      ["Edad", "Age", "e-dad"],
      ["Tiranan", "Address / Residence", "ti-ra-nan"],
      ["Lugar", "Place", "lu-gar"],
      ["Oras", "Time / Hour", "o-ras"],
      ["Dahilan", "Reason", "da-hi-lan"],
      ["Paraan", "Method / Way", "pa-ra-an"],
      ["Kaluguran", "Friend", "ka-lu-gu-ran", require("../../assets/audio/kapampangan/Kaluguran.m4a")],
      ["Eskwelahan", "School", "es-kwe-la-han"],
      ["Trabahu", "Work / Job", "tra-ba-hu"],
    ]),
  },
  {
    title: "C. Common Question and Answer Expressions",
    items: words([
      ["Wa", "Yes", "wa", require("../../assets/audio/kapampangan/Wa.m4a")],
      ["Ali / Alaut", "No / Not", "a-li"],
      ["Siguru", "Maybe", "si-gu-ru"],
      ["Ali ku asabi", "I do not know", "a-li ku a-sa-bi"],
      ["Asabi ku", "I know", "a-sa-bi ku"],
      ["Kung kanyaku", "In my opinion / I think", "kung kan-ya-ku"],
      ["Uling...", "Because of...", "u-ling"],
      ["Para keka / Para kanaku", "For me", "pa-ra ka-na-ku"],
      ["Antabayanan yu", "Just a moment", "an-ta-ba-ya-nan yu"],
      ["Pwede bang ulitan?", "Can you repeat that?", "pwe-de bang u-li-tan"],
      ["Ali ku maintindian", "I do not understand", "a-li ku ma-in-tin-di-an"],
      ["Paki-ulitan, pu", "Please repeat it", "pa-ki-u-li-tan pu"],
    ]),
  },
];

// 5. Useful Phrases and Sentences
const situationGroups: LessonExpressionGroup[] = [
  {
    title: "A. Asking About People",
    items: words([
      ["Nanu ing lagyu mu?", "What is your name?"],
      // Spelling aligned to speaker (Nov 24); was "banua"
      ["Pilan na ka banwa?", "How old are you?"],
      ["Nukarin ka matira?", "Where do you live?"],
      ["Nukarin ka mibye?", "Where are you from?"],
      ["Sinu ing abe mu?", "Who is your friend?"],
      ["Nanu ing trabahu mu?", "What is your job?"],
      // Spelling aligned to speaker (Nov 24); was "mag-aral"
      ["Nukarin ka magaral?", "Where do you study?"],
    ]),
  },
  {
    title: "B. Asking About Objects and Places",
    items: words([
      ["Nanu ini?", "What is this?"],
      ["Nanu ing tawag keni?", "What is this called?"],
      ["Nukarin ya ing libru ku?", "Where is my book?"],
      ["Nu keni ing buri mu?", "Which one do you like?"],
      ["Nokanyan ing bag a ini?", "Whose bag is this?"],
      ["Nukarin ya ing eskwelahan?", "Where is the school located?"],
    ]),
  },
  {
    title: "C. Asking About Time and Quantity",
    items: words([
      ["Nanung oras na?", "What time is it?"],
      ["Kapilan ing kaarawan mu?", "When is your birthday?"],
      ["Pilan la ding libru mu?", "How many books do you have?"],
      ["Magkanu ini?", "How much is this?"],
      ["Gaanung tagal ing biyahe?", "How long is the trip?"],
    ]),
  },
  {
    title: "D. Asking About Reasons and Methods",
    items: words([
      ["Obat masaya ka?", "Why are you happy?"],
      ["Obat malungkut ka?", "Why are you sad?"],
      ["Kananu mu ginawa ini?", "How did you do this?"],
      ["Kananu mu pupunta king eskwelahan?", "How do you get to school?"],
      [
        // Spelling aligned to speaker (Nov 24); was "mag-aral"
        "Obat magaral ka ning Kapampangan?",
        "Why are you studying Kapampangan?",
      ],
    ]),
  },
];

export const kapampanganLesson9: StructuredLesson = {
  lessonId: "kapampangan_9",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 9,
  title: "Asking and Answering Simple Questions",
  level: "Beginner",
  unit: "Basic Communication",

  // 3. Lesson Introduction
  intro: [
    "Ing pamagtanung metung yang maragul a bagay king aldo-aldo a pamagsalita. Magtanung la ding tau bang magkaroon ning impormasyun, maintindian ing kalagayan, makilala ing bayung tau, at maklaman ing kapaligiran da.",
    "Keng Kapampangan, ding tanung masimulan deng salitang cabang nanu, sinu, nukarin, kapilan, obat, at kananu. Ing pamag-aral king salitang ini makatulung bang magtanung at sumagut king aliwang kalagayan.",
    "Real-life applications: asking someone's name and age, asking where a person lives, asking about the time or date, asking about an object or place, asking why something happened, and asking how to do something.",
  ],

  // 2. Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize common Kapampangan question words.",
    "Ask simple questions about people, objects, places, time, and activities.",
    "Understand and respond to basic questions.",
    "Construct simple questions using appropriate Kapampangan sentence patterns.",
    "Participate in short conversations by asking and answering questions.",
    "Use polite expressions when asking for information.",
  ],

  expressionsIntro:
    "Tap the speaker to hear each word. Read each syllable clearly.",
  expressionGroups,

  // 6. Lesson Proper
  languageNotes: [
    {
      title: "A. Understanding Kapampangan Question Words",
      body: [
        "Question words help identify the information being requested.",
      ],
      table: {
        leftHeading: "Question word",
        rightHeading: "Used to ask about · Example",
        rows: [
          { left: "Nanu", right: "Things or information · Nanu ing lagyu mu?" },
          { left: "Sinu", right: "People · Sinu ya?" },
          { left: "Nukarin", right: "Places or locations · Nukarin ka matira?" },
          {
            left: "Kapilan",
            right: "Time or dates · Kapilan ing kaarawan mu?",
          },
          { left: "Obat", right: "Reasons · Obat atiu ka keni?" },
          {
            left: "Kananu",
            right: "Methods or conditions · Kananu mu ginawa ini?",
          },
          { left: "Nu", right: "Choices · Nu ing buri mu?" },
          {
            left: "Pilan",
            right: "Number or quantity · Pilan la ding kapatad mu?",
          },
          { left: "Magkanu", right: "Price · Magkanu ini?" },
          { left: "Nokanyan", right: "Ownership or recipient · Nokanyan ini?" },
        ],
      },
    },
    {
      title: "B. Forming Simple Questions",
      body: [
        "Questions can be formed using a question word followed by the information being requested.",
        'Pattern 1: Question Word + Subject. Pattern 2: Question Word + Subject + Verb or Description. Pattern 3: Yes-or-No Questions Using "Ba" – the word ba is commonly used to form questions that can be answered with yes or no.',
      ],
      examples: sentences([
        ["Nanu ing lagyu mu?", "What is your name?"],
        // Spelling aligned to speaker (Nov 24); was "maestra"
        ["Sinu ing mestra mu?", "Who is your teacher?"],
        ["Nukarin ya ing eskwelahan?", "Where is the school?"],
        ["Nukarin ka matira?", "Where do you live?"],
        ["Obat ka umiyak?", "Why are you crying?"],
        ["Kananu ka miparita keni?", "How did you get here?"],
        ["Atin kang alagang aso?", "Do you have a pet dog?"],
        ["Estudyante ka ba?", "Are you a student?"],
        ["Buri mu ba ing pamangan?", "Do you want food?"],
        ["Masaya ka ba?", "Are you happy?"],
      ]),
      remember:
        "The placement of ba depends on the sentence structure. Learners should practice complete examples instead of assuming that it can be inserted anywhere.",
    },
    {
      title: "C. Answering Questions",
      body: [
        "A good response should provide the information requested by the question.",
      ],
      table: {
        leftHeading: "Question",
        rightHeading: "Possible answer",
        rows: [
          { left: "Nanu ing lagyu mu?", right: "Ing lagyu ku ya Ana." },
          { left: "Nukarin ka matira?", right: "Matira ku king Angeles City." },
          // Spelling aligned to speaker (Nov 24); was "banua"
          { left: "Pilan na ka banwa?", right: "Labingwalu a banwa ku." },
          { left: "Sinu ing abe mu?", right: "Si Maria ing abe ku." },
          { left: "Kapilan ing kaarawan mu?", right: "Keng ika-10 ning Mayu." },
          // Spelling aligned to speaker (Nov 24); was "mag-aral", "Mag-aral"
          { left: "Obat magaral ka?", right: "Magaral ku bang matuto." },
          { left: "Magkanu ini?", right: "Metung a dinalan a pesu ini." },
        ],
      },
    },
    {
      title: "D. Answering Yes-or-No Questions",
      body: [
        "Kapampangan speakers commonly use wa (yes) and ali (no) to answer yes-or-no questions.",
      ],
      examples: sentences([
        [
          "Estudyante ka ba? – Wa, estudyante ku.",
          "Are you a student? Yes, I am a student.",
        ],
        [
          "Atin kang alagang pusa? – Alang alagang pusa ku.",
          "Do you have a pet cat? I do not have a pet cat.",
        ],
        [
          "Buri mu ba ing kape? – Ali, mas buri ku ing danum.",
          "Do you want coffee? No, I prefer water.",
        ],
      ]),
    },
    {
      title: "E. Making Questions More Polite",
      body: [
        "When speaking with strangers, older people, teachers, or people in formal situations, learners can use polite expressions.",
      ],
      table: {
        leftHeading: "Casual expression",
        rightHeading: "More polite expression",
        rows: [
          { left: "Nanu ing lagyu mu?", right: "Nanu pu ing lagyu yu?" },
          { left: "Nukarin ka matira?", right: "Nukarin pu kayu matira?" },
          { left: "Magkanu ini?", right: "Magkanu pu ini?" },
          { left: "Pwede bang magtanung?", right: "Pwede pu bang magtanung?" },
          { left: "Ulitan mu.", right: "Pwede pu bang ulitan yu?" },
        ],
      },
      remember:
        "The use of pu is a common way of showing respect in Kapampangan conversations. Use kayu and yu (instead of ka and mu) when speaking to someone older or to several people.",
    },
  ],

  situationsTitle: "Useful phrases and sentences",
  situationGroups,

  // 7. Guided Conversations
  conversations: [
    {
      situation: "Dialogue 1: Meeting a New Classmate",
      lines: dialogue([
        [
          "Anna",
          // Spelling aligned to speaker (Nov 24); was "Kumusta"
          "Comusta ka! Nanu ing lagyu mu?",
          "Hello! What is your name?",
        ],
        ["Mark", "Aku ya si Mark. Ika?", "I am Mark. What about you?"],
        [
          "Anna",
          // Spelling aligned to speaker (Nov 24); was "banua"
          "Aku ya si Anna. Pilan na ka banwa?",
          "I am Anna. How old are you?",
        ],
        [
          "Mark",
          // Spelling aligned to speaker (Nov 24); was "banua"
          "Labingwalu a banwa ku. Ika?",
          "I am eighteen years old. What about you?",
        ],
        [
          "Anna",
          "Labingpitu ku. Nukarin ka matira?",
          "I am seventeen. Where do you live?",
        ],
        ["Mark", "Matira ku king Angeles City.", "I live in Angeles City."],
      ]),
    },
    {
      situation: "Dialogue 2: Asking for Information at School",
      lines: dialogue([
        [
          "Student",
          "Mayap a abak, pu. Pwede pu bang magtanung?",
          "Good morning. May I ask a question?",
        ],
        [
          "Teacher",
          "Mayap a abak mu. Nanu ing itanung mu?",
          "Good morning to you too. What would you like to ask?",
        ],
        [
          "Student",
          "Nukarin pu ya ing silid-aklatan?",
          "Where is the library located?",
        ],
        [
          "Teacher",
          "Atiu ya king ikaduang palapag.",
          "It is on the second floor.",
        ],
        ["Student", "Nanung oras pu ya magsara?", "What time does it close?"],
        [
          "Teacher",
          "Magsara ya king alas singku ning gatpanapun.",
          "It closes at five in the afternoon.",
        ],
        ["Student", "Dakal a salamat, pu!", "Thank you very much!"],
      ]),
    },
    {
      situation: "Dialogue 3: Asking About a Friend",
      lines: dialogue([
        ["Leo", "Obat masaya ka ngeni?", "Why are you happy today?"],
        [
          "Mia",
          "Masaya ku uling kaarawan ku ngeni.",
          "I am happy because it is my birthday today.",
        ],
        // Spelling aligned to speaker (Nov 24); was "banua"
        ["Leo", "Tutu? Pilan na ka banwa?", "Really? How old are you now?"],
        ["Mia", "Labingsiyam na ku.", "I am nineteen."],
        ["Leo", "Atin kang plano mamaya?", "Do you have plans later?"],
        [
          "Mia",
          "Wa. Magdiriwang kami a kayabe ding pamilya ku.",
          "Yes. We will celebrate with my family.",
        ],
        ["Leo", "Nukarin kayu magdiriwang?", "Where will you celebrate?"],
        ["Mia", "Keng bale mi.", "At our house."],
      ]),
    },
  ],

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson9.md.
  matchActivity: {
    title: "Match the Question Words",
    instructions:
      "Match each Kapampangan question word with its English meaning.",
    // From speaker questionnaire (Nov 24), item #1. Spelling aligned (Nov
    // 24): "Nokarin" → "Nukarin".
    pairs: [
      { id: "1", term: "Nanu", answer: "What" },
      { id: "2", term: "Ninu", answer: "Who" },
      { id: "3", term: "Nukarin", answer: "Where" },
      { id: "4", term: "Kapilan", answer: "When" },
      { id: "5", term: "Obat", answer: "Why" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["How", "How much", "How many"],
  },

  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the most appropriate response to each question.",
    questions: [
      // From speaker questionnaire (Nov 24), item #2.
      {
        id: 1,
        prompt: "______ ini? (How much is this?)",
        options: [
          { key: "A", text: "Pilan" },
          { key: "B", text: "Magkanu" },
          { key: "C", text: "Obat" },
          { key: "D", text: "Ninu" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #3. Spelling aligned (Nov
      // 24): "kakaluguran" → "kaluguran".
      {
        id: 2,
        prompt: "Choose the most appropriate response: Nukarin ka magaral?",
        options: [
          { key: "A", text: "Magaral ku king eskwela." },
          { key: "B", text: "I Ana ing kaluguran ku." },
          { key: "C", text: "Bukas ing pasuk ku." },
          { key: "D", text: "Adwang libru ing daralan ku." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Nov 24), item #4.
      {
        id: 3,
        prompt:
          "Choose the most appropriate response: Obat magaral kang Kapampangan?",
        options: [
          { key: "A", text: "King Angeles City." },
          { key: "B", text: "Uling buri kung mabiasa." },
          { key: "C", text: "Alas-otsu ning abak." },
          { key: "D", text: "I Maria." },
        ],
        answerKey: "B",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    items: [
      // From speaker questionnaire (Nov 24), item #5.
      // Its distractors "Nokanyan" are the earlier Easy distractors (from the
      // lesson), added because the questionnaire's other chips are answers
      // elsewhere in this lesson; to be confirmed by a Kapampangan speaker.
      {
        id: "1",
        sentence: "______ ka minta keni?",
        hint: "How",
        answer: "Makananu",
        title: "Fill in the Blanks",
        instructions: "Choose the correct answer from the word bank.",
        wordBank: ["Pilan", "Makananu"],
        distractors: ["Nokanyan"],
      },
      // From speaker questionnaire (Nov 24), item #6.
      // Its distractors "Nokanyan" are the earlier Easy distractors (from the
      // lesson), added because the questionnaire's other chips are answers
      // elsewhere in this lesson; to be confirmed by a Kapampangan speaker.
      {
        id: "2",
        sentence: "______ la reng kapatad mu?",
        hint: "How many",
        answer: "Pilan",
        title: "Fill in the Blanks",
        instructions: "Choose the correct answer from the word bank.",
        wordBank: ["Makananu", "Pilan"],
        distractors: ["Nokanyan"],
      },
    ],
  },

  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Kapampangan: …").
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Kapampangan question.",
    items: [
      // From speaker questionnaire (Nov 24), item #7.
      {
        id: "1",
        words: ["ninu", "mestra", "mu", "ing"],
        answer: ["ninu", "ing", "mestra", "mu"],
        display: "Ninu ing mestra mu?",
        meaning: "Who is your teacher?",
        distractors: ["ku"],
      },
    ],
  },

  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Nov 24), item #9.
      {
        id: 1,
        prompt: "Which word is commonly used to form yes-or-no questions?",
        options: [
          { key: "A", text: "Wari" },
          { key: "B", text: "Ning" },
          { key: "C", text: "King" },
          { key: "D", text: "Ing" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt: 'What does "Kaninu ya ing bag a ini?" mean?',
        options: [
          { key: "A", text: "Where is this bag?" },
          { key: "B", text: "How much is this bag?" },
          { key: "C", text: "Whose bag is this?" },
          { key: "D", text: "What is inside this bag?" },
        ],
        answerKey: "C",
      },
    ],
  },

  // 8. Activity 6: Listening and Speaking Practice. English meanings are
  // from the phrase tables; one is from Lesson 6 (see
  // kapampanganLesson9Notes).
  // Easy mode keeps one phrase: the speaker questionnaire's item #8. The
  // phrases replaced are in docs/easy-mode-removed/kapampangan-lesson9.md.
  speaking: {
    title: "Listening and Speaking Practice",
    instructions:
      "Listen to each recorded question and choose or say an appropriate answer.",
    note: "Listen carefully to the complete question, identify the question word, understand what information is being requested, and respond using a complete Kapampangan sentence at a natural pace.",
    phrases: [
      // From speaker questionnaire (Nov 24), item #8.
      {
        id: "1",
        text: "Nukarin ka makatuknang?",
        meaning: "Where do you live?",
      },
    ],
  },

  // 8. Activity 7 (random prompt with the learner's own answer; no screen
  // yet).
  extraActivities: [
    {
      title: "Ask and Answer",
      instructions:
        "The application displays a random question. Learners must select or record an appropriate response.",
      items: [
        // Spelling aligned to speaker (Nov 24); was "paburitu"
        "Nanu ing paboritu mung ayup?",
        "Nukarin mu buring munta?",
        "Sinu ing pekamatalik mung abe?",
        "Nanung pamangan ing buri mu?",
        "Obat buri mung matuto ning Kapampangan?",
      ],
      note: "Learners may use their own answers rather than memorizing a single response.",
    },
  ],

  // 10. Gamification Integration. Same mapping as the Tagalog Lesson 9:
  // practice activities = the multiple choice, fill-in and arrange
  // exercises; the matching activity has no XP row in the document.
  // Easy mode: every step earns XP (vocabulary 10, conversation 10, matching
  // 5, exercises 10, speaking 10, assessment 15; total 60). Rows marked
  // "Adjusted for Easy mode" were added or had their XP changed; the original
  // rows are in docs/easy-mode-removed/kapampangan-lesson9.md.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      {
        section: "conversation",
        label: "Complete Guided Conversations",
        xp: 10,
      },
      // Adjusted for Easy mode
      { section: "match", label: "Complete matching activity", xp: 5 },
      // Adjusted for Easy mode
      { section: "sentences", label: "Complete Practice Activities", xp: 10 },
      {
        section: "speaking",
        label: "Complete Listening and Speaking Practice",
        xp: 10,
      },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "Curious Communicator Badge",
      description:
        "Awarded to learners who successfully complete the lesson and demonstrate their ability to ask and answer simple questions in Kapampangan.",
    },
    completionRequirement:
      "Finish the vocabulary section, complete the guided conversations, complete the practice activities, and obtain at least 70% in the lesson assessment.",
  },
};
