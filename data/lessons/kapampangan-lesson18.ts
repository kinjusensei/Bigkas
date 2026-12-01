import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 18 (Intermediate mode: 15 of 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.

export const kapampanganLesson18: StructuredLesson = {
  lessonId: "kapampangan_18",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 18,
  title: "Shopping and Buying",
  level: "Intermediate",
  unit: "Unit 3 – Practical Conversations",

  intro: [
    "Shopping means asking prices, choosing sizes and colors, asking for a discount, and paying.",
    "In this lesson you will practice Kapampangan words and expressions for buying things at a market or a store.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Pirasu", meaning: "Piece", audioUrl: require("../../assets/audio/kapampangan/pirasu.m4a") },
    { term: "Resibu", meaning: "Receipt", audioUrl: require("../../assets/audio/kapampangan/resibu.m4a") },
    { term: "Timbang", meaning: "Weight", audioUrl: require("../../assets/audio/kapampangan/timbang.m4a") },
    { term: "Bayad", meaning: "Payment", audioUrl: require("../../assets/audio/kapampangan/bayad.m4a") },
    { term: "Sukad", meaning: "Size or measurement", audioUrl: require("../../assets/audio/kapampangan/sukad.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Vocabulary",
    instructions: "Match each Kapampangan word with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Pirasu", answer: "Piece" },
      { id: "2", term: "Resibu", answer: "Receipt" },
      { id: "3", term: "Timbang", answer: "Weight" },
      { id: "4", term: "Bayad", answer: "Payment" },
      { id: "5", term: "Sukad", answer: "Size or measurement" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Color", "Pair", "Quantity"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "Which expression asks for a discount?",
        options: [
          { key: "A", text: "Magkanu pu ini?" },
          { key: "B", text: "Atin pu wari kayung makanyan?" },
          { key: "C", text: "Malyari pu bang manyad diskwentu?" },
          { key: "D", text: "Nukarin pu ing tindahan?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which word means “change” in a shopping transaction?",
        options: [
          { key: "A", text: "Sukli" },
          { key: "B", text: "Sukad" },
          { key: "C", text: "Presyu" },
          { key: "D", text: "Pirasu" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Choose the Correct Expression",
        prompt: "You want to ask how much a shirt costs.",
        options: [
          { key: "A", text: "Magkanu pu ing kamiseta?" },
          { key: "B", text: "Nukarin pu ing kamiseta?" },
          { key: "C", text: "Kapilan pu ing kamiseta?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Choose the Correct Expression",
        prompt: "You want to ask whether another color is available.",
        options: [
          { key: "A", text: "Atin pa pu wari kayung aliwang kule?" },
          { key: "B", text: "Magkanu pu ngan?" },
          { key: "C", text: "Buri ku pung danum." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Choose the Correct Expression",
        prompt: "You want to say that you will buy the item.",
        options: [
          { key: "A", text: "E ku pu balu." },
          { key: "B", text: "Kunin ku na pu ini." },
          { key: "C", text: "Nukarin pu kayu munta?" },
        ],
        answerKey: "B",
      },
    ],
  },

  // Arrange the Words (#7, #8, #9). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 2), item #7.
      {
        id: "1",
        words: ["pu", "ngan", "Magkanu"],
        answer: ["Magkanu", "pu", "ngan"],
        display: "Magkanu pu ngan?",
        meaning: "How much is everything?",
        situation: "You’ve finished choosing vegetables at the market. Ask the seller for the total.",
        distractors: ["ini", "nukarin"],
      },
      // Arrange: tiles changed so they build "Makisuyu mu rin pu metung a kilung patatas.": added "kilung" (from the answer); the speaker's other tiles stay as distractors.
      // Arrange: duplicate tile "a" dropped.
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["mu rin", "a", "metung", "Makisuyu", "patatas", "pu", "kilung"],
        answer: ["Makisuyu", "mu rin", "pu", "metung", "a", "kilung", "patatas"],
        display: "Makisuyu mu rin pu metung a kilung patatas.",
        meaning: "I would also like one kilogram of potatoes.",
        situation: "You’ve bought tomatoes, and you also want one kilogram of potatoes. Tell the seller.",
        distractors: ["kapitnang", "abyas", "kilu"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["ing", "ke", "pu", "matuling", "subukan", "bang", "Malyari", "kule"],
        answer: ["Malyari", "ke", "pu", "bang", "subukan", "ing", "kule", "matuling"],
        display: "Malyari ke pu bang subukan ing kule matuling?",
        meaning: "May I try the black one?",
        situation: "You like a shirt, and the store has it in black. Ask if you can try on the black one.",
        distractors: ["asul", "maputi"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Atin pa pu wari kayung kailangan?", meaning: "Do you need anything else?" },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Saktu pu ing sukad.", meaning: "The size fits perfectly." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Atyu king kaili pu ing fitting room.", meaning: "The fitting room is on the left." },
    ],
  },

  // Lesson assessment (3 questions: #13, #14, #15). Pass mark 66%
  // (2 of 3 correct).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 66,
    questions: [
      // From speaker questionnaire (Part 2), item #13.
      {
        id: 1,
        prompt: "What does presyu mean?",
        options: [
          { key: "A", text: "Payment" },
          { key: "B", text: "Price" },
          { key: "C", text: "Receipt" },
          { key: "D", text: "Change" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does kapitnang kilu mean?",
        options: [
          { key: "A", text: "One kilogram" },
          { key: "B", text: "Two kilograms" },
          { key: "C", text: "Half a kilogram" },
          { key: "D", text: "Three kilograms" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does mas mura mean?",
        options: [
          { key: "A", text: "More expensive" },
          { key: "B", text: "Cheaper" },
          { key: "C", text: "Bigger" },
          { key: "D", text: "Heavier" },
        ],
        answerKey: "B",
      },
    ],
  },

  // Every step earns XP; total 60.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      { section: "match", label: "Complete the Matching Activity", xp: 10 },
      { section: "sentences", label: "Complete Practice Activities", xp: 15 },
      { section: "speaking", label: "Complete Speaking Practice", xp: 10 },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 15 },
    ],
    total: 60,
  },
};
