import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 19 (Intermediate mode: 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.
//
// #2 was held ("gumising" is Tagalog) and is now speaker-provided
// ("migising"; kapampangan-intermediate-11-items-for-speaker.docx, Part B,
// item 11).

export const kapampanganLesson19: StructuredLesson = {
  lessonId: "kapampangan_19",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 19,
  title: "Talking About Daily Activities",
  level: "Intermediate",
  unit: "Unit 3 – Practical Conversations",

  intro: [
    "Talking about your day means describing your routine and saying how often you do things.",
    "In this lesson you will practice Kapampangan words for daily activities and expressions of frequency such as always, often and rarely.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Maglinis", meaning: "To clean", audioUrl: require("../../assets/audio/kapampangan/maglinis.m4a") },
    { term: "Mag-aral", meaning: "To study", audioUrl: require("../../assets/audio/kapampangan/magaral.m4a") },
    { term: "Matudtud", meaning: "To sleep", audioUrl: require("../../assets/audio/kapampangan/matudtud.m4a") },
    { term: "Mandilu", meaning: "To take a bath", audioUrl: require("../../assets/audio/kapampangan/mandilu.m4a") },
    { term: "Maglutu", meaning: "To cook", audioUrl: require("../../assets/audio/kapampangan/maglutu.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Vocabulary",
    instructions: "Match each Kapampangan word with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Maglinis", answer: "To clean" },
      { id: "2", term: "Mag-aral", answer: "To study" },
      { id: "3", term: "Matudtud", answer: "To sleep" },
      { id: "4", term: "Mandilu", answer: "To take a bath" },
      { id: "5", term: "Maglutu", answer: "To cook" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["To read", "To run", "To walk"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2. Speaker-provided:
      // "migising" replaces the Tagalog "gumising"; options unchanged.
      {
        id: 1,
        prompt: "What does migising mean?",
        options: [
          { key: "A", text: "To sleep" },
          { key: "B", text: "To wake up" },
          { key: "C", text: "To eat" },
          { key: "D", text: "To walk" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which word means “to rest”?",
        options: [
          { key: "A", text: "Magpaynawa" },
          { key: "B", text: "Maglinis" },
          { key: "C", text: "Maglutu" },
          { key: "D", text: "Magmalan" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Identify the Frequency Expression",
        prompt: "Parati",
        options: [
          { key: "A", text: "Rarely" },
          { key: "B", text: "Always" },
          { key: "C", text: "Sometimes" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Identify the Frequency Expression",
        prompt: "Maralas",
        options: [
          { key: "A", text: "Often" },
          { key: "B", text: "Never" },
          { key: "C", text: "Once" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Identify the Frequency Expression",
        prompt: "Misan-misan",
        options: [
          { key: "A", text: "Occasionally" },
          { key: "B", text: "Every day" },
          { key: "C", text: "Never" },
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
        words: ["Mamako", "ku", "nang", "syete", "alas", "king", "bale"],
        answer: ["Mamako", "ku", "king", "bale", "nang", "alas", "syete"],
        display: "Mamako ku king bale nang alas syete.",
        meaning: "I leave the house at seven.",
        situation: "Your friend asks when you leave for school. Say that you leave the house at seven.",
        distractors: ["napun", "abak"],
      },
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["kayung", "Makananu", "mamasyal", "karalas"],
        answer: ["Makananu", "kayung", "karalas", "mamasyal"],
        display: "Makananu kayung karalas mamasyal?",
        meaning: "How often do you go out?",
        situation: "Your friend says their family often goes out together. Ask how often they do it.",
        distractors: ["nukarin", "kapilan"],
      },
      // Arrange: distractor tile "bihira" left out: it is a correct answer of another step in this lesson.
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["nang", "Maralas", "matudtud", "kung", "maranun"],
        answer: ["Maralas", "kung", "matudtud", "nang", "maranun"],
        display: "Maralas kung matudtud nang maranun.",
        meaning: "I usually sleep early.",
        situation: "Your friend asks about your bedtime. Say that you usually go to sleep early.",
        distractors: ["bengi"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Nanu ing maralas mung gagawan king abak?", meaning: "What do you usually do in the morning?" },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Magsipilyu ku, mandilu, at mamangan almusal.", meaning: "I brush my teeth, take a bath, and eat breakfast." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Dakal kung gagawan ngeni.", meaning: "I have a lot to do right now." },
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
        prompt: "What is the meaning of aldo-aldo?",
        options: [
          { key: "A", text: "Every week" },
          { key: "B", text: "Every month" },
          { key: "C", text: "Every day" },
          { key: "D", text: "Every night" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which expression means “rarely”?",
        options: [
          { key: "A", text: "Parati" },
          { key: "B", text: "Maralas" },
          { key: "C", text: "Bihira" },
          { key: "D", text: "Aldo-aldo" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does kaybat ning klase mean?",
        options: [
          { key: "A", text: "Before class" },
          { key: "B", text: "During class" },
          { key: "C", text: "After class" },
          { key: "D", text: "Tomorrow’s class" },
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
