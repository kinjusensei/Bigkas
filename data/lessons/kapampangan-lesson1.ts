import {
  LessonGreeting,
  LessonSpeaking,
  LessonVocabularyItem,
  StructuredLesson,
} from "../../types/structuredLesson";

// Kapampangan Lesson 1 — copied from "Kapampangan_Lesson_1.pdf", a
// translation of the Tagalog Lesson 1. Nothing was corrected.
//
// The document marks these phrases "(?)" — to be checked by a native
// Kapampangan speaker. The marks are left out of what learners see:
//   - Intro: "Keng kultura ning Filipinu, mapilan ya ing bati at respetu
//     nung kayabe mu ding pamilya, kaibigan, guru, at e mu kilala."
//   - Paalam (Goodbye)
//   - Ali examples: "Ali, e ku ya ing sira ning bage a iyan.",
//     "Ali, e ku ya ing mikit."
//   - Kaluguran example: "Malagu ya ing kaibigan mu!"
//   - Wa naman example: "Wa naman, makamunta ku bayu ya mamulang."
//   - "Masaya ku a makilala daka." (Nice to meet you)
//   - "Pilan na kang banua?" (How old are you?)
//   - "Labinsiyam a banua na ku." (I am 19 years old.)

// Common Greetings and Their Usage
const greetings: LessonGreeting[] = [
  {
    term: "Mayap a abak",
    meaning: "Good morning",
    usage: "Used when greeting someone in the morning.",
    example: [
      { speaker: "A", text: "Mayap a abak!", audioUrl: require("../../assets/audio/kapampangan/Mayap a abak.m4a") },
      { speaker: "B", text: "Mayap a abak din!" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Mayap a abak.m4a"),
  },
  {
    term: "Mayap a gatpanapun",
    meaning: "Good afternoon",
    usage: "Used when greeting someone during the afternoon.",
    example: [
      { speaker: "A", text: "Mayap a gatpanapun pu, Guru!" },
      { speaker: "B", text: "Mayap a gatpanapun din keka!" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Mayap a gatpanapun.m4a"),
  },
  {
    term: "Mayap a bengi",
    meaning: "Good evening",
    usage: "Used when greeting someone in the evening.",
    example: [
      { speaker: "A", text: "Mayap a bengi!", audioUrl: require("../../assets/audio/kapampangan/Mayap a bengi.m4a") },
      { speaker: "B", text: "Mayap a bengi din!" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Mayap a bengi.m4a"),
  },
  {
    // Spelling aligned to speaker (Nov 24); was "Kumusta"
    term: "Comusta?",
    meaning: "How are you?",
    usage: "Used to ask someone how they are doing.",
    example: [
      // Spelling aligned to speaker (Nov 24); was "Kumusta"
      { speaker: "A", text: "Comusta ka?" },
      { speaker: "B", text: "Mayap naman. Ika?" },
      { speaker: "A", text: "Mayap din, salamat!" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/kumusta.m4a"),
  },
  {
    term: "Mako naku",
    meaning: "Goodbye",
    usage: "Used when leaving or ending a conversation.",
    example: [
      { speaker: "A", text: "Paalam! Mikit tapa bukas." },
      { speaker: "B", text: "Sige! Mag-ingat ka!" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Mako naku.m4a"),
  },
];

const fromGreeting = (term: string) => {
  const greeting = greetings.find(
    (item) => item.term.toLowerCase() === term.toLowerCase(),
  );
  return greeting ? { usage: greeting.usage, example: greeting.example } : {};
};

// Vocabulary + Pronunciation Guide. Usage and examples for Wa, Ali,
// Lagyu, Kaluguran and Wa naman are from the greetings section of the
// document; Ika and Mayap reuse the Kumusta? dialogue and Aku the
// self-introduction, as in the Tagalog lesson.
const vocabulary: LessonVocabularyItem[] = [
  {
    // Spelling aligned to speaker (Nov 24); was "Kumusta"
    term: "Comusta?",
    meaning: "How are you?",
    pronunciation: "ku-mus-ta",
    // Spelling aligned to speaker (Nov 24); was "Kumusta"
    ...fromGreeting("Comusta?"),
    audioUrl: require("../../assets/audio/kapampangan/kumusta.m4a"),
  },
  {
    term: "Mayap a abak",
    meaning: "Good morning",
    pronunciation: "ma-yap a a-bak",
    ...fromGreeting("Mayap a abak"),
    audioUrl: require("../../assets/audio/kapampangan/Mayap a abak.m4a"),
  },
  {
    term: "Mayap a gatpanapun",
    meaning: "Good afternoon",
    pronunciation: "ma-yap a gat-pa-na-pun",
    ...fromGreeting("Mayap a gatpanapun"),
    audioUrl: require("../../assets/audio/kapampangan/Mayap a gatpanapun.m4a"),
  },
  {
    term: "Mayap a bengi",
    meaning: "Good evening",
    pronunciation: "ma-yap a be-ngi",
    ...fromGreeting("Mayap a bengi"),
    audioUrl: require("../../assets/audio/kapampangan/Mayap a bengi.m4a"),
  },
  {
    term: "Mako naku",
    meaning: "Goodbye",
    pronunciation: "a-di-yos",
    ...fromGreeting("Mako naku"),
    audioUrl: require("../../assets/audio/kapampangan/Mako naku.m4a"),
  },
  {
    term: "Salamat",
    meaning: "Thank you",
    pronunciation: "sa-la-mat",
    example: [{ speaker: "", text: "Salamat king saup mu." }],
    audioUrl: require("../../assets/audio/kapampangan/Salamat.aac"),
  },
  {
    term: "Wa",
    meaning: "Yes",
    usage: "Used when answering a question or agreeing.",
    example: [
      { speaker: "A", text: "Wa, aku ya ing kausap mu." },
      { speaker: "B", text: "Wa, mamunta na ku." },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Wa.m4a"),
  },
  {
    term: "Ali",
    meaning: "No",
    usage: "Used when you do not agree.",
    example: [
      { speaker: "A", text: "Ali, e ku ya ing sira ning bage a iyan." },
      { speaker: "B", text: "Ali, e ku ya ing mikit." },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Ali.m4a"),
  },
  {
    term: "Aku",
    meaning: "I / Me",
    // Spelling aligned to speaker (Nov 24); was "Aku i"
    example: [{ speaker: "", text: "Yaku i Ana.", translation: "I am Ana.", audioUrl: require("../../assets/audio/kapampangan/Aku I ana.m4a") }],
    audioUrl: require("../../assets/audio/kapampangan/Aku.m4a"),
  },
  {
    term: "Ika",
    meaning: "You",
    // Spelling aligned to speaker (Nov 24); was "Kumusta"
    example: fromGreeting("Comusta?").example,
    audioUrl: require("../../assets/audio/kapampangan/Ika.m4a"),
  },
  {
    term: "Lagyu",
    meaning: "Name",
    pronunciation: "lag-yu",
    example: [
      { speaker: "A", text: "Nanu ya ing lagyu mu?", audioUrl: require("../../assets/audio/kapampangan/Nanu ya ing lagyu mu.m4a") },
      { speaker: "B", text: "Nanu ya ing lagyu ning kaibigan mu?" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Lagyu.m4a"),
  },
  {
    term: "Kaluguran",
    meaning: "Friend",
    pronunciation: "ka-lu-gu-ran",
    example: [
      { speaker: "A", text: "Malagu ya ing kaibigan mu!" },
      { speaker: "B", text: "Sinu ya ing kaibigan a kayabe mu?" },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Kaluguran.m4a"),
  },
  {
    term: "Mayap",
    meaning: "Good / Fine",
    pronunciation: "ma-yap",
    // Spelling aligned to speaker (Nov 24); was "Kumusta"
    example: fromGreeting("Comusta?").example,
    audioUrl: require("../../assets/audio/kapampangan/Mayap.m4a"),
  },
  {
    term: "Wa naman",
    meaning: "Of course / Certainly",
    usage: "Used when you are sure of your answer.",
    example: [
      { speaker: "A", text: "Wa naman, mamunta ku." },
      { speaker: "B", text: "Wa naman, makamunta ku bayu ya mamulang." },
    ],
    audioUrl: require("../../assets/audio/kapampangan/Wa naman.m4a"),
  },
  {
    term: "Pasensya na",
    meaning: "I'm sorry / Excuse me",
    pronunciation: "pa-sen-sya na",
    audioUrl: require("../../assets/audio/kapampangan/Pasensya na.m4a"),
  },
];

// Activity 4: Speaking Practice. English meanings are from the lesson
// where it gives them; "Salamat king saup mu." and "Paalam! Mag-ingat
// ka!" follow the Tagalog lesson's meanings, to be confirmed.
// Easy mode keeps one phrase: the speaker questionnaire's item #8. The
// phrases replaced are in docs/easy-mode-removed/kapampangan-lesson1.md.
const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Read the following sentences aloud.",
  note: "Learners should listen to the model pronunciation before recording their own voices.",
  practiceLessonId: "kapampangan_1",
  phrases: [
    // From speaker questionnaire (Nov 24), item #8. Spelling aligned (Nov
    // 24): "abac" → "abak".
    {
      id: "1",
      text: "Mayap a abak",
      meaning: "Good morning",
      audioUrl: require("../../assets/audio/kapampangan/Mayap a abak.m4a"),
    },
  ],
};

export const kapampanganLesson1: StructuredLesson = {
  lessonId: "kapampangan_1",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 1,
  title: "Basic Greetings and Self-Introduction",
  level: "Beginner",
  unit: "Fundamentals",

  // Lesson Introduction
  intro: [
    "Ing bati ya ing gamit nung mikilala ka keng aliwa, nung mamagumpisa ka king pamagsalita, o nung magpakit ka ning respetu. Keng kultura ning Filipinu, mapilan ya ing bati at respetu nung kayabe mu ding pamilya, kaibigan, guru, at e mu kilala.",
    "Keng leksyun a ini, mamamag-aral ka nung makananu kang magbati, magpakilala, at sumagut king simple a tanung king Kapampangan.",
  ],
  exampleSituation: {
    description:
      // Spelling aligned to speaker (Nov 24); was "kaklase"
      "Isipan mu a mikilala ka king bayung kaklasi. Gustu mu yang batiin, magpakilala, at itanung ing lagyu na.",
    lead: "Pwede kang magumpisa ing:",
    line: "Mayap a aldo! ing lagyu ku Ana. Nanu ya ing lagyu mu?",
    translation: "Good day! I am Ana. What is your name?",
  },

  // Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify and understand common Kapampangan greetings.",
    "Use appropriate greetings depending on the time of day and situation.",
    "Introduce themselves using simple Kapampangan sentences.",
    "Ask and answer basic questions about names and personal information.",
    "Use common polite expressions when interacting with others.",
  ],

  vocabularyIntro:
    "Learn the following words and expressions before proceeding to the activities.",
  vocabulary,
  pronunciationTip:
    "Read each syllable clearly. Avoid rushing through longer expressions.",

  greetings,

  // Self-Introduction
  selfIntroIntro:
    "A self-introduction is a way of telling someone basic information about yourself.",
  patterns: [
    {
      label: "Pattern 1: Introducing Your Name",
      // Spelling aligned to speaker (Nov 24); was "Aku i"
      pattern: "Yaku i + Name.",
      // Spelling aligned to speaker (Nov 24); was "Aku i"
      examples: ["Yaku i Maria.", "Yaku i Juan.", "Yaku i Carlos."],
    },
    {
      label: "Pattern 2: Asking Someone's Name",
      pattern: "Nanu ya ing lagyu mu?",
    },
    {
      label: "Pattern 3: Saying Where You Are From",
      pattern: "Taga + Place + ku.",
      examples: ["Taga Manila ku.", "Taga Pampanga ku.", "Taga Cebu ku."],
    },
    {
      label: "Pattern 4: Asking Where Someone Is From",
      // Spelling aligned to speaker (Nov 24); was "nokarin"
      pattern: "Taga nukarin ka?",
    },
  ],
  sentences: [
    // Spelling aligned to speaker (Nov 24); was "Aku i"
    { text: "Yaku i Ana.", meaning: "I am Ana.", audioUrl: require("../../assets/audio/kapampangan/Aku I ana.m4a") },
    { text: "Ing lagyu ku i Ana.", meaning: "My name is Ana.", audioUrl: require("../../assets/audio/kapampangan/Ing lagyu ku I ana.m4a") },
    { text: "Nanu ya ing lagyu mu?", meaning: "What is your name?", audioUrl: require("../../assets/audio/kapampangan/Nanu ya ing lagyu mu.m4a") },
    // Spelling aligned to speaker (Nov 24); was "nokarin"
    { text: "Taga nukarin ka?", meaning: "Where are you from?", audioUrl: require("../../assets/audio/kapampangan/Taga nokarin ka.m4a") },
    { text: "Taga Angeles City ku.", meaning: "I am from Angeles City.", audioUrl: require("../../assets/audio/kapampangan/Taga Angeles city ku.m4a") },
    { text: "Masaya ku akilala daka.", meaning: "Nice to meet you.", audioUrl: require("../../assets/audio/kapampangan/Masaya ku akilala daka.m4a") },
    // Spelling aligned to speaker (Nov 24); was "banua"
    { text: "Pilan na kang banwa?", meaning: "How old are you?", audioUrl: require("../../assets/audio/kapampangan/Pilian nalang banua.m4a") },
    // Spelling aligned to speaker (Nov 24); was "banua"
    { text: "Labinsiyam a banwa na ku.", meaning: "I am 19 years old.", audioUrl: require("../../assets/audio/kapampangan/Labinsiyam a banua naku.m4a") },
  ],

  // Guided Conversation
  conversation: {
    instructions:
      "Read the conversation below. Pay attention to how the speakers greet each other and introduce themselves.",
    situation: "Two students meet for the first time at school.",
    lines: [
      { speaker: "Ana", text: "Mayap a abak!", audioUrl: require("../../assets/audio/kapampangan/Mayap a abak.m4a") },
      { speaker: "Mark", text: "Mayap a abak din!" },
      // Spelling aligned to speaker (Nov 24); was "Aku i"
      { speaker: "Ana", text: "Yaku i Ana. Nanu ya ing lagyu mu?" },
      // Spelling aligned to speaker (Nov 24); was "Aku i"
      { speaker: "Mark", text: "Yaku i Mark. Masaya ku akilala daka." },
      {
        speaker: "Ana",
        // Spelling aligned to speaker (Nov 24); was "nokarin"
        text: "Masaya ku din a makilala daka! Taga nukarin ka?",
      },
      // Spelling aligned to speaker (Nov 24); was "Kumusta"
      { speaker: "Mark", text: "Taga Pampanga ku. Comusta ka naman?" },
      { speaker: "Ana", text: "Mayap naman, salamat. Ika?" },
      { speaker: "Mark", text: "Mayap din!" },
      { speaker: "Ana", text: "Sige, mikit tana mu pota. paalam!" },
      { speaker: "Mark", text: "Paalam! mimingat ka!" },
    ],
    comprehensionQuestions: [
      "What greeting did Ana use?",
      "What is the name of the second student?",
      "Where is Mark from?",
      "How did Ana respond when Mark asked how she was?",
      "What expression did they use when ending their conversation?",
    ],
  },

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson1.md.
  matchActivity: {
    title: "Match the Greeting",
    instructions: "Match the Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Nov 24), item #1.
    pairs: [
      { id: "1", term: "Mayap a gatpanapun", answer: "Good afternoon" },
      { id: "2", term: "Salamat", answer: "Thank you" },
      { id: "3", term: "Mako naku", answer: "Goodbye" },
      { id: "4", term: "Mayap a bengi", answer: "Good evening" },
      { id: "5", term: "Comusta?", answer: "How are you?" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["You're welcome", "See you later", "Good day", "Good morning"],
  },

  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Nov 24), item #2.
      {
        id: 1,
        prompt: 'What does "Wa naman" mean?',
        options: [
          { key: "A", text: "Of course / Certainly" },
          { key: "B", text: "I'm sorry / Excuse me" },
          { key: "C", text: "Good / Fine" },
          { key: "D", text: "Name" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Nov 24), item #3.
      {
        id: 2,
        prompt: 'What does "ali" mean?',
        options: [
          { key: "A", text: "Yes" },
          { key: "B", text: "No" },
          { key: "C", text: "I / Me" },
          { key: "D", text: "You" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #4. Spelling aligned (Nov
      // 24): "nokarin" → "nukarin".
      {
        id: 3,
        prompt: 'What does "Taga nukarin ka?" mean?',
        options: [
          { key: "A", text: "Where are you from?" },
          { key: "B", text: "How old are you?" },
          { key: "C", text: "Nice to meet you." },
          { key: "D", text: "I am Ana." },
        ],
        answerKey: "A",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions:
      "Complete each sentence using the appropriate Kapampangan word.",
    items: [
      // From speaker questionnaire (Nov 24), item #5.
      {
        id: "1",
        sentence: "Salamat kekang ___________.",
        hint: "help",
        answer: "saup",
        wordBank: ["saup", "Mayap", "Kaluguran", "Masaya", "Iya i"],
      },
      // From speaker questionnaire (Nov 24), item #6.
      {
        id: "2",
        sentence: "___________ naman. Salamat!",
        hint: "Fine",
        answer: "Mayap",
        wordBank: ["Masaya", "Kaluguran", "Iya i", "saup", "Mayap"],
      },
    ],
  },

  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Kapampangan: …").
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Kapampangan sentence.",
    items: [
      // From speaker questionnaire (Nov 24), item #7. Tiles changed so they
      // build the answer: added "daka"; left out "kitang", "ikinagagalak".
      {
        id: "1",
        words: ["ku", "Masaya", "akilala", "daka"],
        answer: ["Masaya", "ku", "akilala", "daka"],
        display: "Masaya ku akilala daka.",
        meaning: "Nice to meet you",
      },
    ],
  },

  speaking,

  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Nov 24), item #9.
      {
        id: 1,
        prompt: 'What does "Nanu ya ing lagyu mu?" mean?',
        options: [
          { key: "A", text: "Where are you from?" },
          { key: "B", text: "How old are you?" },
          { key: "C", text: "What is your name?" },
          { key: "D", text: "How are you?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt: "Which sentence correctly introduces your name?",
        options: [
          { key: "A", text: "Yaku I berto" },
          { key: "B", text: "Comusta ya I maria?" },
          { key: "C", text: "Mako naku Maria." },
          { key: "D", text: "Salamat." },
        ],
        answerKey: "A",
      },
    ],
  },

  // Gamification and Rewards
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      { section: "conversation", label: "Finish guided conversation", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 5 },
      { section: "sentences", label: "Complete sentence exercises", xp: 10 },
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      { section: "assessment", label: "Pass lesson assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "First Words Badge",
      description: "Awarded after successfully completing the first lesson.",
    },
    completionRequirement:
      "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },

  // Activity 5 — no screen yet (same as the Tagalog lesson).
  extraActivities: [
    {
      title: "Introduce Yourself",
      instructions:
        "Complete the following self-introduction using your own information.",
      items: [
        "Mayap a aldo!",
        // Spelling aligned to speaker (Nov 24); was "Aku i"
        "Yaku i _______.",
        "Taga _______ ku.",
        // Spelling aligned to speaker (Nov 24); was "banua"
        "_________ a banwa na ku.",
        "Masaya ku a makilala kayu!",
      ],
      note: "Record your introduction using the application's speaking activity.",
    },
  ],
};
