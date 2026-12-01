import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 17 (Intermediate mode: 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.
//
// The Silyo pair was held and is now speaker-confirmed (Bowl = silyo;
// kapampangan-intermediate-11-items-for-speaker.docx, Part B, item 10).

export const kapampanganLesson17: StructuredLesson = {
  lessonId: "kapampangan_17",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 17,
  title: "Ordering Food",
  level: "Intermediate",
  unit: "Unit 3 – Practical Conversations",

  intro: [
    "Ordering food is one of the most useful everyday conversations: asking for the menu, ordering dishes and drinks, making requests and paying the bill.",
    "In this lesson you will practice Kapampangan words and expressions for eating at a restaurant, both as a customer and as a server.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Resibu", meaning: "Receipt", audioUrl: require("../../assets/audio/kapampangan/resibu.m4a") },
    { term: "Bayaran", meaning: "Bill", audioUrl: require("../../assets/audio/kapampangan/bayaran.m4a") },
    { term: "Tinidor", meaning: "Fork", audioUrl: require("../../assets/audio/kapampangan/tinidor.m4a") },
    { term: "Luklukan", meaning: "Chair", audioUrl: require("../../assets/audio/kapampangan/luklukan.m4a") },
    // Speaker-confirmed (Bowl = silyo).
    { term: "Silyo", meaning: "Bowl", audioUrl: require("../../assets/audio/kapampangan/silyo.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Vocabulary",
    instructions: "Match the Kapampangan words with their English meanings.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Resibu", answer: "Receipt" },
      { id: "2", term: "Bayaran", answer: "Bill" },
      { id: "3", term: "Tinidor", answer: "Fork" },
      { id: "4", term: "Luklukan", answer: "Chair" },
      // Speaker-confirmed (Bowl = silyo).
      { id: "5", term: "Silyo", answer: "Bowl" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Drinking glass", "Knife", "Plate"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does Makisuyu pung danum mean?",
        options: [
          { key: "A", text: "I want to sell water." },
          { key: "B", text: "May I have some water, please?" },
          { key: "C", text: "Where is the water?" },
          { key: "D", text: "The water is cold." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which expression asks for the price?",
        options: [
          { key: "A", text: "Nanu pu ini?" },
          { key: "B", text: "Magkanu pu ini?" },
          { key: "C", text: "Nukarin pu ini?" },
          { key: "D", text: "Kapilan pu ini?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Choose the Correct Expression",
        prompt: "You want to ask for a menu.",
        options: [
          { key: "A", text: "Magkanu pu ini?" },
          { key: "B", text: "Malyari ke pu bang akit ing menu?" },
          { key: "C", text: "Bill na pu." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Choose the Correct Expression",
        prompt: "You want to ask for the bill.",
        options: [
          { key: "A", text: "Bill na pu." },
          { key: "B", text: "Menu na pu." },
          { key: "C", text: "Danum na pu." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "Which word means “spicy”?",
        options: [
          { key: "A", text: "Malat" },
          { key: "B", text: "Mayumu" },
          { key: "C", text: "Maparas" },
          { key: "D", text: "Mapait" },
        ],
        answerKey: "C",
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
        words: ["pung", "Nanu", "yu", "inuman"],
        answer: ["Nanu", "pung", "inuman", "yu"],
        display: "Nanu pung inuman yu?",
        meaning: "What would you like to drink?",
        situation: "You work as a server, and your customers have just ordered their food. Ask what they would like to drink.",
        distractors: ["nukarin", "pamangan"],
      },
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["Malyari", "e", "pu", "bang", "masyadung", "malat"],
        answer: ["Malyari", "pu", "bang", "e", "masyadung", "malat"],
        display: "Malyari pu bang e masyadung malat?",
        meaning: "Could you make it not too salty?",
        situation: "You’re ordering chicken adobo but you don’t like salty food. Ask the staff about it politely.",
        distractors: ["mayumu", "mapait"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["pu", "Subukan", "mi"],
        answer: ["Subukan", "pu", "mi"],
        display: "Subukan pu mi.",
        meaning: "We will try.",
        situation: "You work as a server, and a customer asks you to make the adobo less salty. Say politely that you will try.",
        distractors: ["kami", "ku"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Nanu pu ing available a ulam?", meaning: "What viands are available?" },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Walung pulung pesus pu, kayabe na ing nasi.", meaning: "Eighty pesos, including rice." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Metung a sigang a babi at metung a kare-kare pu.", meaning: "One pork sinigang and one kare-kare, please." },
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
        prompt: "What does Pabalut ku na mu pu or Papabalut ku na mu pu mean in this context?",
        options: [
          { key: "A", text: "I will eat here." },
          { key: "B", text: "I will have it packed to go." },
          { key: "C", text: "I will cook it myself." },
          { key: "D", text: "I will return it." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which word means “spoon”?",
        options: [
          { key: "A", text: "Tinidor" },
          { key: "B", text: "Kutsilyo" },
          { key: "C", text: "Kutsara" },
          { key: "D", text: "Pinggan" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which expression is used to ask for a recommendation?",
        options: [
          { key: "A", text: "Nanu pu ing mairekomenda yu?" },
          { key: "B", text: "Magkanu pu ngan?" },
          { key: "C", text: "Bill na pu." },
          { key: "D", text: "Keni na mu pu." },
        ],
        answerKey: "A",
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
