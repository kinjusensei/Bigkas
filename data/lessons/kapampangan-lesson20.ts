import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 20 (Intermediate mode: 15 of 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.

export const kapampanganLesson20: StructuredLesson = {
  lessonId: "kapampangan_20",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 20,
  title: "Describing People, Places, and Things",
  level: "Intermediate",
  unit: "Unit 3 – Practical Conversations",

  intro: [
    "Describing people, places and things makes your speech more precise and more interesting.",
    "In this lesson you will practice Kapampangan adjectives and how to compare things, including words for the most and not as much.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Matibe", meaning: "Durable", audioUrl: require("../../assets/audio/kapampangan/matibe.m4a") },
    { term: "Tahimik", meaning: "Quiet", audioUrl: require("../../assets/audio/kapampangan/Tahimik.m4a") },
    { term: "Malwalas", meaning: "Spacious", audioUrl: require("../../assets/audio/kapampangan/malwalas.m4a") },
    { term: "Matulung", meaning: "Helpful", audioUrl: require("../../assets/audio/kapampangan/matulung.m4a") },
    { term: "Marupok", meaning: "Fragile", audioUrl: require("../../assets/audio/kapampangan/marupuk.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Kapampangan adjective with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Matibe", answer: "Durable" },
      { id: "2", term: "Tahimik", answer: "Quiet" },
      { id: "3", term: "Malwalas", answer: "Spacious" },
      { id: "4", term: "Matulung", answer: "Helpful" },
      { id: "5", term: "Marupok", answer: "Fragile" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Heavy", "Narrow", "Noisy"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What is the Kapampangan term for an adjective?",
        options: [
          { key: "A", text: "Pangalili" },
          { key: "B", text: "Panuri" },
          { key: "C", text: "Panyabi" },
          { key: "D", text: "Lagyu" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which is the best way to describe an object in detail?",
        options: [
          { key: "A", text: "Give only its name." },
          { key: "B", text: "Describe its qualities, size, condition, and usefulness." },
          { key: "C", text: "Compare it with unrelated objects." },
          { key: "D", text: "Use words without forming sentences." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does matau mean?",
        options: [
          { key: "A", text: "Peaceful" },
          { key: "B", text: "Crowded" },
          { key: "C", text: "Clean" },
          { key: "D", text: "Cold" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "What does palakakaluguran mean?",
        options: [
          { key: "A", text: "Friendly" },
          { key: "B", text: "Quiet" },
          { key: "C", text: "Intelligent" },
          { key: "D", text: "Impatient" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "Which sentence describes a place?",
        options: [
          { key: "A", text: "Masipag ya ing estudyanti." },
          { key: "B", text: "Malinis ya ing parke." },
          { key: "C", text: "Maganaka ya ing kapatad." },
          { key: "D", text: "Matas ya ing lalaki." },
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
        words: ["ugali", "na", "ing", "Nanu"],
        answer: ["Nanu", "ing", "ugali", "na"],
        display: "Nanu ing ugali na?",
        meaning: "What is her personality like?",
        situation: "Your friend mentions a new classmate. Ask what that classmate’s personality is like.",
        distractors: ["ninu", "itsura"],
      },
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["mas", "buri", "ing", "mu", "Isanu"],
        answer: ["Isanu", "ing", "mas", "buri", "mu"],
        display: "Isanu ing mas buri mu?",
        meaning: "Which one do you prefer?",
        situation: "Your friend has visited both parks in town. Ask which one they prefer.",
        distractors: ["ninu", "nukarin"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["king", "asabi", "mu", "Nanu", "bayung", "bag", "ing", "ku"],
        answer: ["Nanu", "ing", "asabi", "mu", "king", "bayung", "bag", "ku"],
        display: "Nanu ing asabi mu king bayung bag ku?",
        meaning: "What do you think of my new bag?",
        situation: "You just bought a new bag. Ask your friend what they think of it.",
        distractors: ["lumang", "ninu"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Balang masaya yang kayabe.", meaning: "She seems like someone who is fun to be with." },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Mas buri ke ing parke king sentru uling mas malwalas ya ini.", meaning: "I prefer the park in the town center because it is more spacious." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Wa, mas mayan ya ini kesa king dati mung bag.", meaning: "Yes, it is lighter than your old bag." },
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
        prompt: "Which expression means “the most beautiful”?",
        options: [
          { key: "A", text: "Mas malagu" },
          { key: "B", text: "Pekamalagu" },
          { key: "C", text: "Malagung" },
          { key: "D", text: "E malagu" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which sentence correctly compares two objects?",
        options: [
          { key: "A", text: "Mas mabayat ya ing bag ku kesa king bag mu." },
          { key: "B", text: "Mabayat kesa ing bag ku king bag mu." },
          { key: "C", text: "Peka bag mabayat ku." },
          { key: "D", text: "Ing bag ku kesa mabayat." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which expression means “not as big as”?",
        options: [
          { key: "A", text: "Mas maragul kesa king" },
          { key: "B", text: "Pekamaragul" },
          { key: "C", text: "E kasing ragul ning" },
          { key: "D", text: "Maragul a bale" },
        ],
        answerKey: "C",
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
