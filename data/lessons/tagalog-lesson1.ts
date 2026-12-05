import {
  LessonGreeting,
  LessonVocabularyItem,
  StructuredLesson,
} from "../../types/structuredLesson";
import { arrange } from "./lessonHelpers";
import { tagalogLesson1Speaking } from "./tagalog-lesson1-speaking";

// Tagalog Lesson 1 — copied from docs/Lesson content.pdf. Only these
// typos were corrected: "Panganlan" → "Pangalan", "Ikanagagalak" →
// "Ikinagagalak", "Magandang araw1" → "Magandang araw!". Everything else
// is as written in the document.

// IV. Common Greetings and Their Usage
const greetings: LessonGreeting[] = [
  {
    term: "Magandang Umaga",
    meaning: "Good morning",
    usage: "Used when greeting someone in the morning.",
    example: [
      { speaker: "A", text: "Magandang umaga!" },
      { speaker: "B", text: "Magandang umaga rin!" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/magandang umaga.aac"),
  },
  {
    term: "Magandang Hapon",
    meaning: "Good afternoon",
    usage: "Used when greeting someone during the afternoon.",
    example: [
      { speaker: "A", text: "Magandang hapon po, Guro!" },
      { speaker: "B", text: "Magandang hapon din sa iyo!" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/magandang hapon.aac"),
  },
  {
    term: "Magandang Gabi",
    meaning: "Good evening",
    usage: "Used when greeting someone in the evening.",
    example: [
      { speaker: "A", text: "Magandang gabi!" },
      { speaker: "B", text: "Magandang gabi rin!" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/magandang gabi.aac"),
  },
  {
    term: "Kamusta?",
    meaning: "How are you?",
    usage: "Used to ask someone how they are doing.",
    example: [
      { speaker: "A", text: "Kamusta ka?" },
      { speaker: "B", text: "Mabuti naman. Ikaw?" },
      { speaker: "A", text: "Mabuti rin, salamat!" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/kamusta.aac"),
  },
  {
    term: "Paalam",
    meaning: "Goodbye",
    usage: "Used when leaving or ending a conversation.",
    example: [
      { speaker: "A", text: "Paalam! Magkita tayo bukas." },
      { speaker: "B", text: "Sige! Ingat Ka!" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/paalay.aac"),
  },
];

// The vocabulary card reuses the greeting's usage and example for the
// words that also appear in section IV.
const fromGreeting = (term: string) => {
  const greeting = greetings.find(
    (item) => item.term.toLowerCase() === term.toLowerCase(),
  );
  return greeting ? { usage: greeting.usage, example: greeting.example } : {};
};

// III. Vocabulary + Pronunciation Guide
const vocabulary: LessonVocabularyItem[] = [
  {
    term: "Kamusta?",
    meaning: "How are you?",
    pronunciation: "ka-mus-ta",
    ...fromGreeting("Kamusta?"),
    audioUrl: require("../../assets/audio/Tagalog/kamusta.aac"),
  },
  {
    term: "Magandang umaga",
    meaning: "Good morning",
    pronunciation: "ma-gan-dang u-ma-ga",
    ...fromGreeting("Magandang umaga"),
    audioUrl: require("../../assets/audio/Tagalog/magandang umaga.aac"),
  },
  {
    term: "Magandang hapon",
    meaning: "Good afternoon",
    pronunciation: "ma-gan-dang ha-pon",
    ...fromGreeting("Magandang hapon"),
    audioUrl: require("../../assets/audio/Tagalog/magandang hapon.aac"),
  },
  {
    term: "Magandang gabi",
    meaning: "Good evening",
    pronunciation: "ma-gan-dang ga-bi",
    ...fromGreeting("Magandang gabi"),
    audioUrl: require("../../assets/audio/Tagalog/magandang gabi.aac"),
  },
  {
    term: "Paalam",
    meaning: "Goodbye",
    pronunciation: "pa-a-lam",
    ...fromGreeting("Paalam"),
    audioUrl: require("../../assets/audio/Tagalog/paalay.aac"),
  },
  // Examples for Salamat, Ako, Ikaw and Mabuti come from elsewhere in
  // Lesson 1: Activity 4 (Salamat), the self-introduction table (Ako) and
  // the Kamusta? dialogue (Ikaw, Mabuti). Usage and examples for Oo,
  // Hindi, Pangalan, Kaibigan and Oo naman were supplied by the content
  // author separately, copied as given. Pasensya na has no example yet.
  {
    term: "Salamat",
    meaning: "Thank you",
    pronunciation: "sa-la-mat",
    example: [{ speaker: "", text: "Salamat sa iyong tulong." }],
    audioUrl: require("../../assets/audio/Tagalog/Salamat.aac"),
  },
  {
    term: "Oo",
    meaning: "Yes",
    usage: "Used when answering a conversation.",
    example: [
      { speaker: "A", text: "Oo ako ang iyong kausap" },
      { speaker: "B", text: "Oo ako ay pupunta na" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/oo.aac"),
  },
  {
    term: "Hindi",
    meaning: "No",
    usage: "Used when you don't agree to the conversation.",
    example: [
      { speaker: "A", text: "Hindi ako ang nakasira ng gamit na yan" },
      { speaker: "B", text: "Hindi ako ang nakakita" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/hindi.aac"),
  },
  {
    term: "Ako",
    meaning: "I / Me",
    example: [{ speaker: "", text: "Ako si Ana.", translation: "I am Ana." }],
    audioUrl: require("../../assets/audio/Tagalog/ako.aac"),
  },
  {
    term: "Ikaw",
    meaning: "You",
    example: fromGreeting("Kamusta?").example,
    audioUrl: require("../../assets/audio/Tagalog/ikaw.aac"),
  },
  {
    term: "Pangalan",
    meaning: "Name",
    pronunciation: "pa-nga-lan",
    example: [
      { speaker: "A", text: "Ano ang pangalan mo?" },
      { speaker: "B", text: "Ano ang pangalan ng kaibigan mo?" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/pangalan.aac"),
  },
  {
    term: "Kaibigan",
    meaning: "Friend",
    pronunciation: "ka-i-bi-gan",
    example: [
      { speaker: "A", text: "Ang ganda naman ng kaibigan" },
      { speaker: "B", text: "Sino yung kaibigan na kasama mo?" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/kaibigan.aac"),
  },
  {
    term: "Mabuti",
    meaning: "Good / Fine",
    pronunciation: "ma-bu-ti",
    example: fromGreeting("Kamusta?").example,
    audioUrl: require("../../assets/audio/Tagalog/mabuti.aac"),
  },
  {
    term: "Oo naman",
    meaning: "Of course / Certainly",
    usage: "Used when you are sure of your answer.",
    example: [
      { speaker: "A", text: "Oo naman pupunta ako" },
      { speaker: "B", text: "Oo naman makakapunta ako bago magsimula" },
    ],
    audioUrl: require("../../assets/audio/Tagalog/oo naman.aac"),
  },
  {
    term: "Pasensya na",
    meaning: "I'm sorry / Excuse me",
    pronunciation: "pa-sen-sya na",
    audioUrl: require("../../assets/audio/Tagalog/pasensya na.aac"),
  },
];

export const tagalogLesson1: StructuredLesson = {
  lessonId: "tagalog_1",
  dialect: "tagalog",
  dialectLabel: "Tagalog",
  lessonNumber: 1,
  title: "Basic Greetings and Self-Introduction",
  level: "Beginner",
  unit: "Fundamentals",

  // II. Lesson Introduction
  intro: [
    "Greetings are commonly used when meeting someone, starting a conversation, or showing politeness. In Filipino culture, greetings and respectful expectations are important when communicating with family members, friends, teachers, and unfamiliar people.",
    "In this lesson, you will learn how to greet someone, introduce yourself, and respond to simple questions in Tagalog.",
  ],
  exampleSituation: {
    description:
      "Imagine that you are meeting a new classmate for the first time. You want to greet them, introduce yourself, and ask for their name.",
    lead: "You can begin by saying:",
    line: "Magandang araw! Ako si Ana. Ano ang pangalan mo?",
    translation: "Good day! I am Ana. What is your name?",
  },

  // I. Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify and understand common Tagalog greetings.",
    "Use appropriate greetings depending on the time of day and situation.",
    "Introduce themselves using simple Tagalog sentences.",
    "Ask and answer basic questions about names and personal information.",
    "Use common polite expressions when interacting with others.",
  ],

  vocabularyIntro:
    "Learn the following words and expressions before proceeding to the activities.",
  vocabulary,
  pronunciationTip:
    "Read each syllable clearly. Avoid rushing through longer expressions.",

  greetings,

  // V. Self-Introduction
  selfIntroIntro:
    "A self-introduction is a way of telling someone basic information about yourself.",
  patterns: [
    {
      label: "Pattern 1: Introducing Your Name",
      pattern: "Ako si + Name.",
      examples: ["Ako si Maria.", "Ako si Juan.", "Ako si Carlos."],
    },
    {
      label: "Pattern 2: Asking Someone's Name",
      pattern: "Ano ang pangalan mo?",
    },
    {
      label: "Pattern 3: Saying Where You Are From",
      pattern: "Taga- + Place + ako.",
      examples: ["Taga-Manila ako.", "Taga-Pampanga ako.", "Taga-Cebu ako."],
    },
    {
      label: "Pattern 4: Asking Where Someone Is From",
      pattern: "Taga-saan ka?",
    },
  ],
  sentences: [
    { text: "Ako si Ana.", meaning: "I am Ana." },
    { text: "Ang pangalan ko ay Ana.", meaning: "My name is Ana." },
    { text: "Ano ang pangalan mo?", meaning: "What is your name?" },
    { text: "Taga-saan ka?", meaning: "Where are you from?" },
    { text: "Taga-Angeles City ako.", meaning: "I am from Angeles City.", audioUrl: require("../../assets/audio/Tagalog/taga Angeles City ako.aac") },
    { text: "Ikinagagalak kitang makilala.", meaning: "Nice to meet you." },
    { text: "Ilang taon ka na?", meaning: "How old are you?", audioUrl: require("../../assets/audio/Tagalog/ilang taon kana.aac") },
    { text: "Ako ay 19 taong gulang.", meaning: "I am 19 years old." },
  ],

  // VI. Guided Conversation
  conversation: {
    instructions:
      "Read the conversation below. Pay attention to how the speakers greet each other and introduce themselves.",
    situation: "Two students meet for the first time at school.",
    lines: [
      {
        speaker: "Ana",
        text: "Magandang umaga!",
        audioUrl: require("../../assets/audio/Tagalog/magandang umaga.aac"),
      },
      { speaker: "Mark", text: "Magandang umaga rin!" },
      { speaker: "Ana", text: "Ako si Ana. Ano ang pangalan mo?" },
      { speaker: "Mark", text: "Ako si Mark. Ikinagagalak kitang makilala." },
      {
        speaker: "Ana",
        text: "Ikinagagalak din kitang makilala! Taga-saan ka?",
      },
      { speaker: "Mark", text: "Kamusta ka naman?" },
      { speaker: "Ana", text: "Mabuti naman, salamat. Ikaw?" },
      { speaker: "Mark", text: "Mabuti rin!" },
      { speaker: "Ana", text: "Sige, magkita na lang tayo mamaya. Paalam!" },
      { speaker: "Mark", text: "Paalam! Ingat ka!" },
    ],
    comprehensionQuestions: [
      "What greeting did Ana use?",
      "What is the name of the second student?",
      "Where is Mark from?",
      "How did Ana respond when Mark asked how she was?",
      "What expression did they use when ending their conversation?",
    ],
  },

  // VII. Activity 1. Easy mode: "Magandang umaga – Good morning" is
  // replaced by "Magandang hapon – Good afternoon" from the vocabulary,
  // because the speaking phrase is "Magandang umaga!"; "Good morning" is
  // now a distractor. Answer key: 1 Good afternoon, 2 Thank you,
  // 3 Goodbye, 4 Good evening, 5 How are you?
  matchActivity: {
    title: "Match the Greeting",
    instructions: "Match the Tagalog expression with its English meaning",
    pairs: [
      // Added for Easy mode, from the vocabulary; to be confirmed by the lesson author.
      { id: "1", term: "Magandang hapon", answer: "Good afternoon" },
      { id: "2", term: "Salamat", answer: "Thank you" },
      { id: "3", term: "Paalam", answer: "Goodbye" },
      { id: "4", term: "Magandang gabi", answer: "Good evening" },
      { id: "5", term: "Kamusta?", answer: "How are you?" },
    ],
    distractors: [
      "Good morning",
      "Good day",
      "You're welcome",
      "See you later",
    ],
  },

  // Added for Easy mode (the document has no multiple-choice activity):
  // built from the lesson's vocabulary, speaking phrases and sentences,
  // with no word that another step tests. The "Ikinagagalak kitang
  // makilala." question was cut when Arrange the Words came back (the
  // arrange item is that sentence). Answer key: 1 A, 2 B, 3 A.
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer for each question.",
    questions: [
      // Added for Easy mode, from the vocabulary; to be confirmed by the lesson author.
      {
        id: 1,
        prompt: 'What does "Oo naman" mean?',
        options: [
          { key: "A", text: "Of course / Certainly" },
          { key: "B", text: "I'm sorry / Excuse me" },
          { key: "C", text: "Good / Fine" },
          { key: "D", text: "Name" },
        ],
        answerKey: "A",
      },
      // Added for Easy mode, from the vocabulary; to be confirmed by the lesson author.
      {
        id: 2,
        prompt: 'What does "Hindi" mean?',
        options: [
          { key: "A", text: "Yes" },
          { key: "B", text: "No" },
          { key: "C", text: "I / Me" },
          { key: "D", text: "You" },
        ],
        answerKey: "B",
      },
      // Added for Easy mode, from the self-introduction sentences; to be confirmed by the lesson author.
      {
        id: 3,
        prompt: 'What does "Taga-saan ka?" mean?',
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

  // VIII. Lesson Assessment (Easy mode: questions 2 and 3 of the
  // document's assessment; answer key: 1 C, 2 A)
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      {
        id: 1,
        prompt: 'What does "Ano ang pangalan mo?" mean?',
        options: [
          { key: "A", text: "Where are you from?" },
          { key: "B", text: "How old are you?" },
          { key: "C", text: "What is your name?" },
          { key: "D", text: "How are you?" },
        ],
        answerKey: "C",
      },
      {
        id: 2,
        prompt: "Which sentence correctly introduces your name?",
        options: [
          { key: "A", text: "Ako si Maria." },
          { key: "B", text: "Kamusta si Maria?" },
          { key: "C", text: "Paalam si Maria." },
          { key: "D", text: "Salamat si Maria." },
        ],
        answerKey: "A",
      },
    ],
  },

  // IX. Gamification and Rewards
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

  // VII. Activity 2 — sentences and hints as in the document (Easy mode:
  // item 4, plus one item built from the speaking phrase "Salamat sa iyong
  // tulong."). Answers inferred, to be confirmed by the lesson author (the
  // document has no answer key for this activity).
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete each sentence using the appropriate Tagalog word.",
    items: [
      // Added for Easy mode, from the speaking phrases; to be confirmed by the lesson author.
      {
        id: "1",
        sentence: "Salamat sa iyong ___________.",
        hint: "help",
        answer: "tulong",
      },
      {
        id: "2",
        sentence: "___________ naman. Salamat!",
        hint: "Fine",
        answer: "Mabuti",
      },
    ],
    distractors: ["Magandang gabi", "kaibigan", "Siya si", "Masaya"],
  },

  // VII. Activity 3 (Easy mode: item 5).
  // The card shows the English ("Make this sentence in Tagalog: …"). The
  // distractor tiles make no other sentence with the same meaning. The
  // other items are in docs/easy-mode-removed/tagalog-lesson1.md.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Tagalog sentence.",
    items: [
      arrange(
        "1",
        "makilala / Ikinagagalak / kitang",
        "Ikinagagalak kitang makilala.",
        "Nice to meet you.",
        // Added for Easy mode, from the lesson's words; to be confirmed by the lesson author.
        ["ka", "ako"],
      ),
    ],
  },

  // VII. Activity 4 — see tagalog-lesson1-speaking.ts.
  speaking: tagalogLesson1Speaking,

  // VII. Activity 5 — no screen yet.

  extraActivities: [
    {
      title: "Introduce Yourself",
      instructions:
        "Complete the following self-introduction using your own information.",
      items: [
        "Magandang araw!",
        "Ako si _______.",
        "Taga-_______ ako.",
        "_________ taong gulang ako.",
        "Ikinagagalak ko kayong makilala!",
      ],
      note: "Record your introduction using the application's speaking activity.",
    },
  ],
};
