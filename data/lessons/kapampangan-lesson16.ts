import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 16 (Intermediate mode: 15 of 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.

export const kapampanganLesson16: StructuredLesson = {
  lessonId: "kapampangan_16",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 16,
  title: "Constructing More Complex Sentences",
  level: "Intermediate",
  unit: "Unit 2 – Grammar and Sentence Construction",

  intro: [
    "Connecting words join ideas into longer sentences: they show reasons, contrast, time, purpose and results.",
    "In this lesson you will practice Kapampangan connectors and use them to give reasons, make plans and wish someone well.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "nung", meaning: "if/whether", audioUrl: require("../../assets/audio/kapampangan/nung.m4a") },
    { term: "kaybat", meaning: "after", audioUrl: require("../../assets/audio/kapampangan/kaybat.m4a") },
    { term: "king tawli", meaning: "finally/in the end", audioUrl: require("../../assets/audio/kapampangan/king tawli.m4a") },
    { term: "alimbawa", meaning: "for example", audioUrl: require("../../assets/audio/kapampangan/alimbawa.m4a") },
    { term: "imbes na", meaning: "instead", audioUrl: require("../../assets/audio/kapampangan/imbes na.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Connecting Words",
    instructions: "Match each Kapampangan word or expression with its English meaning.",
    // Matching: the distractor "on the other hand, in addition, because of this" is split into three distractors.
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "nung", answer: "if/whether" },
      { id: "2", term: "kaybat", answer: "after" },
      { id: "3", term: "king tawli", answer: "finally/in the end" },
      { id: "4", term: "alimbawa", answer: "for example" },
      { id: "5", term: "imbes na", answer: "instead" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["on the other hand", "in addition", "because of this"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "Which connector means “because”?",
        options: [
          { key: "A", text: "Inya" },
          { key: "B", text: "Uling" },
          { key: "C", text: "Pero" },
          { key: "D", text: "Kabang" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "What is the meaning of kabang?",
        options: [
          { key: "A", text: "Before" },
          { key: "B", text: "While" },
          { key: "C", text: "Because" },
          { key: "D", text: "Therefore" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Identify the Connector",
        prompt: "What is the meaning of agyang?",
        options: [
          { key: "A", text: "meanwhile" },
          { key: "B", text: "even if/even though" },
          { key: "C", text: "in order to" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Identify the Connector",
        prompt: "What is the meaning of bayu?",
        options: [
          { key: "A", text: "so/therefore" },
          { key: "B", text: "before" },
          { key: "C", text: "for/in order to" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Identify the Connector",
        prompt: "What is the meaning of potang?",
        options: [
          { key: "A", text: "when/whenever" },
          { key: "B", text: "in this way" },
          { key: "C", text: "first" },
        ],
        answerKey: "A",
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
        words: ["wari", "nabengi", "ka", "Meg-aral"],
        answer: ["Meg-aral", "ka", "wari", "nabengi"],
        display: "Meg-aral ka wari nabengi?",
        meaning: "Did you study last night?",
        situation: "It’s exam day and you meet your classmate. Ask if they studied last night.",
        distractors: ["kabang", "bukas"],
      },
      // Arrange: tiles changed so they build "Sana makakua kang matas a marka.": added "kang" (from the answer); the speaker's other tiles stay as distractors.
      // Arrange: distractor tiles "inya", "uling" left out: each is a correct answer of another step in this lesson.
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["makakua", "a", "Sana", "marka", "matas", "kang"],
        answer: ["Sana", "makakua", "kang", "matas", "a", "marka"],
        display: "Sana makakua kang matas a marka.",
        meaning: "I hope you get a high score.",
        situation: "Your friend studied hard for today’s exam. Wish them a high score.",
        distractors: ["ka", "ning"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["gawan", "Nanu", "ing", "mu"],
        answer: ["Nanu", "ing", "gawan", "mu"],
        display: "Nanu ing gawan mu?",
        meaning: "What are you going to do?",
        situation: "Your friend can’t join you tomorrow because they have something to finish. Ask what they’re going to do.",
        distractors: ["ninu", "kapilan"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Wa, meg-aral ku uling atin kaming iksamen ngeni.", meaning: "Yes, I studied because we have an examination today." },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Ayaryan ke pa ing proyektu mi bayu ku tuki.", meaning: "I will finish our project first before joining you." },
      // Spelling (Easy choice): "Aintindyan ku, pero kailangan me pa muring ipasa." → "Aintindian ku, pero kailangan me pa muring ipasa.".
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Aintindian ku, pero kailangan me pa muring ipasa.", meaning: "I understand, but you still need to submit it." },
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
        prompt: "Which connector expresses contrast?",
        options: [
          { key: "A", text: "At" },
          { key: "B", text: "Para" },
          { key: "C", text: "Pero" },
          { key: "D", text: "Kaybat" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which connector is commonly used to introduce a result?",
        options: [
          { key: "A", text: "Inya" },
          { key: "B", text: "Nung" },
          { key: "C", text: "Bayu" },
          { key: "D", text: "Agyang" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which connector expresses purpose?",
        options: [
          { key: "A", text: "Pero" },
          { key: "B", text: "Uling" },
          { key: "C", text: "Ba / Para" },
          { key: "D", text: "Dapot" },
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
