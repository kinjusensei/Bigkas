import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 12 (Intermediate mode: 14 of 15 items, 1 waiting for speaker; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.
//
// Waiting for speaker (not imported; see docs/intermediate-mode-kapampangan-questions.md):
// - #2 (choice): The prompt says "across from"; the answer "King arap ning parke" — does arap mean across from, or in front of?

export const kapampanganLesson12: StructuredLesson = {
  lessonId: "kapampangan_12",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 12,
  title: "Giving Directions and Locations",
  level: "Intermediate",
  unit: "Unit 1 – Everyday Communication",

  intro: [
    "Knowing how to ask for and give directions helps you find places such as hospitals, markets, schools and stations.",
    "In this lesson you will practice Kapampangan words for directions and locations, and polite ways to ask where a place is and how to get there.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Kaili", meaning: "Left", audioUrl: require("../../assets/audio/kapampangan/Kaili.m4a") },
    { term: "Tulid", meaning: "Straight", audioUrl: require("../../assets/audio/kapampangan/tulid.m4a") },
    { term: "Arapan", meaning: "Front", audioUrl: require("../../assets/audio/kapampangan/Arapan.m4a") },
    { term: "Pangulu", meaning: "North", audioUrl: require("../../assets/audio/kapampangan/Pangulu.m4a") },
    { term: "Mauli", meaning: "South", audioUrl: require("../../assets/audio/kapampangan/Mauli.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Directional Words",
    instructions: "Match each Kapampangan word with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Kaili", answer: "Left" },
      { id: "2", term: "Tulid", answer: "Straight" },
      { id: "3", term: "Arapan", answer: "Front" },
      { id: "4", term: "Pangulu", answer: "North" },
      { id: "5", term: "Mauli", answer: "South" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Right", "West", "Behind"],
  },

  // Multiple choice (4 questions: #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Location Expression",
    questions: [
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 1,
        prompt: "The parking area is behind the building.",
        options: [
          { key: "A", text: "King arap ning gusali" },
          { key: "B", text: "King lele ning gusali" },
          { key: "C", text: "King gulut ning gusali" },
          { key: "D", text: "King kilub ning gusali" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 2,
        prompt: "The pharmacy is near the market.",
        options: [
          { key: "A", text: "Marayu king palengki" },
          { key: "B", text: "Malapit king palengki" },
          { key: "C", text: "King lalam ning palengki" },
          { key: "D", text: "King babo ning palengki" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 3,
        title: "Identify the Correct Direction",
        prompt: "You are facing north. You need to go east. Which way should you turn?",
        options: [
          { key: "A", text: "Kumanan" },
          { key: "B", text: "Kumaili" },
          { key: "C", text: "Dumiretsu" },
          { key: "D", text: "Tuknang" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 4,
        title: "Identify the Correct Direction",
        prompt: "The destination is at the end of the road. What expression should you use?",
        options: [
          { key: "A", text: "King lele ning dalan" },
          { key: "B", text: "King sepu ning dalan" },
          { key: "C", text: "King umpisa ning dalan" },
          { key: "D", text: "King gulut ning dalan" },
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
        words: ["mayayakit", "Nukarin", "a", "ing", "ospital", "pekamarapit", "pu"],
        answer: ["Nukarin", "pu", "mayayakit", "ing", "pekamarapit", "a", "ospital"],
        display: "Nukarin pu mayayakit ing pekamarapit a ospital?",
        meaning: "Where is the nearest hospital?",
        situation: "You’re new in town and someone feels sick. Ask a resident politely where the nearest hospital is.",
        distractors: ["ninu", "palengki"],
      },
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["pa", "pu", "Marayu", "wari", "ita"],
        answer: ["Marayu", "pa", "pu", "wari", "ita"],
        display: "Marayu pa pu wari ita?",
        meaning: "Is it still far?",
        situation: "A resident has just told you how to reach the hospital. Ask politely whether it is still far.",
        distractors: ["malapit", "nukarin"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["Makananu", "makapunta", "ku", "karin"],
        answer: ["Makananu", "ku", "makapunta", "karin"],
        display: "Makananu ku makapunta karin?",
        meaning: "How can I get there?",
        situation: "Your friend says the market is behind the municipal hall. Ask how you can get there.",
        distractors: ["nukarin", "kapilan"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Dumiretsu ka king pun a dalan.", meaning: "Go straight along the main road." },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Liku ka king wanan.", meaning: "Turn right." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Atyu king lele ning iskwela ing botika.", meaning: "The pharmacy is beside the school." },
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
        prompt: "What does “Nuanti karayu?” mean?",
        options: [
          { key: "A", text: "What time?" },
          { key: "B", text: "How far?" },
          { key: "C", text: "How many?" },
          { key: "D", text: "Who is there?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which expression means “Get off at the station”?",
        options: [
          { key: "A", text: "Sake king istasyun." },
          { key: "B", text: "Tipa king istasyun." },
          { key: "C", text: "Dumiretsu king istasyun." },
          { key: "D", text: "Lipat king istasyun." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Manibat keni” mean?",
        options: [
          { key: "A", text: "From here" },
          { key: "B", text: "Over there" },
          { key: "C", text: "Behind it" },
          { key: "D", text: "Near here" },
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
