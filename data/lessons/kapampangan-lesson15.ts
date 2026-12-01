import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 15 (Intermediate mode: 15 of 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.

export const kapampanganLesson15: StructuredLesson = {
  lessonId: "kapampangan_15",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 15,
  title: "Basic Sentence Structure",
  level: "Intermediate",
  unit: "Unit 2 – Grammar and Sentence Construction",

  intro: [
    "A sentence names a topic and says something about it. Small words such as markers and connectors hold the parts together.",
    "In this lesson you will practice building basic Kapampangan sentences: describing things, using sentence markers, and saying what you did or did not do.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Maganaka", meaning: "Kind", audioUrl: require("../../assets/audio/kapampangan/Maganaka.m4a") },
    { term: "Biasa", meaning: "Intelligent", audioUrl: require("../../assets/audio/kapampangan/Biasa.m4a") },
    { term: "Mabagal", meaning: "Slow", audioUrl: require("../../assets/audio/kapampangan/Mabagal.m4a") },
    { term: "Tahimik", meaning: "Quiet", audioUrl: require("../../assets/audio/kapampangan/Tahimik.m4a") },
    { term: "Marinat", meaning: "Dirty", audioUrl: require("../../assets/audio/kapampangan/Marinat.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Descriptive Words",
    instructions: "Match each Kapampangan word with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Maganaka", answer: "Kind" },
      { id: "2", term: "Biasa", answer: "Intelligent" },
      { id: "3", term: "Mabagal", answer: "Slow" },
      { id: "4", term: "Tahimik", answer: "Quiet" },
      { id: "5", term: "Marinat", answer: "Dirty" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Fast", "Clean", "Noisy"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Complete the Sentence",
    instructions: "Choose the correct word to complete each sentence.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "______ kung libru balang bengi. (I read a book every night.)",
        options: [
          { key: "A", text: "Mamasa" },
          { key: "B", text: "Maragul" },
          { key: "C", text: "Manyaman" },
          { key: "D", text: "Tahimik" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "E ______ danupan ngeni. (I am not hungry now.)",
        options: [
          { key: "A", text: "ku" },
          { key: "B", text: "ning" },
          { key: "C", text: "king" },
          { key: "D", text: "ing" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "Malinis ______ silid-aralan. (The classroom is clean.)",
        options: [
          { key: "A", text: "ning" },
          { key: "B", text: "ing" },
          { key: "C", text: "king" },
          { key: "D", text: "deng" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Minta kami ______ palengki. (We went to the market.)",
        options: [
          { key: "A", text: "ing" },
          { key: "B", text: "ning" },
          { key: "C", text: "king" },
          { key: "D", text: "deng" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "Buri kung tuki, ______ dakal ku pang gawan. (I want to come along, but I still have a lot to do.)",
        options: [
          { key: "A", text: "at" },
          { key: "B", text: "pero" },
          { key: "C", text: "uling" },
          { key: "D", text: "o" },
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
        words: ["miglinis", "kaniti", "ing", "Ninu"],
        answer: ["Ninu", "ing", "miglinis", "kaniti"],
        display: "Ninu ing miglinis kaniti?",
        meaning: "Who cleaned it?",
        situation: "Your classroom looks spotless this morning. Ask who cleaned it.",
        distractors: ["nukarin", "kapilan"],
      },
      // Arrange: tiles changed so they build "Miglutu kung adobu.": added "kung" (from the answer); the speaker's other tiles stay as distractors.
      // Arrange: distractor tiles "ing", "ku", "king" left out: each is a correct answer of another step in this lesson.
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["adobu", "Miglutu", "kung"],
        answer: ["Miglutu", "kung", "adobu"],
        display: "Miglutu kung adobu.",
        meaning: "I cooked adobo.",
        situation: "Your friend asks what dish you made. Say that you cooked adobo.",
        distractors: ["ning"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["kung", "Malyari", "manalbe"],
        answer: ["Malyari", "kung", "manalbe"],
        display: "Malyari kung manalbe?",
        meaning: "Can I watch?",
        situation: "Your friend’s group will perform at a competition tomorrow. Ask if you can watch.",
        distractors: ["ika", "wari", "ila"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Malinis at maayus pu ing kekatamung silid-aralan.", meaning: "Our classroom is clean and organized." },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Buri ku muring mabiasang maglutung adobu.", meaning: "I also want to learn how to cook adobo." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Turuan da ka potang atin kung oras.", meaning: "I will teach you when I have time." },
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
        prompt: "Which part of a sentence tells something about the topic?",
        options: [
          { key: "A", text: "Panaguri" },
          { key: "B", text: "Pangngalan" },
          { key: "C", text: "Panghalip" },
          { key: "D", text: "Pang-abay" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does “E ka mulayi” mean?",
        options: [
          { key: "A", text: "You are running." },
          { key: "B", text: "Do not run." },
          { key: "C", text: "You ran." },
          { key: "D", text: "You will run." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which sentence means “I did not go to school because I was sick”?",
        options: [
          { key: "A", text: "Linub ku uling masaya ku." },
          { key: "B", text: "E ku linub uling masakit ku." },
          { key: "C", text: "Minta ku king iskwela." },
          { key: "D", text: "Mag-aral ku at mag-obra ya." },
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
