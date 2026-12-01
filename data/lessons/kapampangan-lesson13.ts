import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 13 (Intermediate mode: 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.
//
// Items #8–12 were missing from the questionnaire; they are speaker-provided
// (docs: kapampangan-intermediate-11-items-for-speaker.docx, Part A).

export const kapampanganLesson13: StructuredLesson = {
  lessonId: "kapampangan_13",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 13,
  title: "Asking for Information",
  level: "Intermediate",
  unit: "Unit 1 – Everyday Communication",

  intro: [
    "Asking the right question helps you get the information you need: a price, a time, a place, or the person in charge.",
    "In this lesson you will practice Kapampangan question words and polite ways to ask for information and for something to be repeated or explained.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Nukarin", meaning: "Where", audioUrl: require("../../assets/audio/kapampangan/Nokarin.m4a") },
    { term: "Kapilan", meaning: "When", audioUrl: require("../../assets/audio/kapampangan/Kapilan.m4a") },
    { term: "Makananu", meaning: "How", audioUrl: require("../../assets/audio/kapampangan/Makananu.m4a") },
    { term: "Isanu", meaning: "Which", audioUrl: require("../../assets/audio/kapampangan/Isanu.m4a") },
    { term: "Nuanti", meaning: "To what extent / How long", audioUrl: require("../../assets/audio/kapampangan/nuanti.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Question Words",
    instructions: "Match each Kapampangan question word with its English meaning.",
    // Matching: used the second table (Nukarin, Kapilan, Makananu, Isanu, Nuanti), which matches the answer key; the first table (Nokarin, Kapilan, Makananu, Nanu, Gaano) is ignored.
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Nukarin", answer: "Where" },
      { id: "2", term: "Kapilan", answer: "When" },
      { id: "3", term: "Makananu", answer: "How" },
      { id: "4", term: "Isanu", answer: "Which" },
      { id: "5", term: "Nuanti", answer: "To what extent / How long" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["How many", "Who", "Why"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Question",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "You want to know the price of a product. What should you ask?",
        options: [
          { key: "A", text: "Nukarin ya mayayakit ini?" },
          { key: "B", text: "Magkanu ya ini?" },
          { key: "C", text: "Ninu ing sinali kaniti?" },
          { key: "D", text: "Kapilan ya dinatang ini?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "You want to know the person in charge. What should you ask?",
        options: [
          { key: "A", text: "Ninu ing mamahala keni?" },
          { key: "B", text: "Nanu ing lagyu na niti?" },
          { key: "C", text: "Nukarin ya mayayakit ini?" },
          { key: "D", text: "Makananu ya gagawan ini?" },
        ],
        answerKey: "A",
      },
      // The Answer line says "Pasensya na pu, malyari pu bang ulitin la reng tagubilin?"; the option text "Pasensya na pu, malyari pu bang ulitan la reng tagubilin?" is used.
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Identify the Polite Expression",
        prompt: "You did not understand the instructions.",
        options: [
          { key: "A", text: "Bahala na." },
          { key: "B", text: "E ku na buring makiramdam." },
          { key: "C", text: "Pasensya na pu, malyari pu bang ulitan la reng tagubilin?" },
          { key: "D", text: "E ya importante." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Identify the Polite Expression",
        prompt: "You want someone to explain a word.",
        options: [
          { key: "A", text: "Nanu pu ing buri nang sabyan ning salitang ini?" },
          { key: "B", text: "Ninu ing sinabi kaniti?" },
          { key: "C", text: "Kapilan ya sinabi ini?" },
          { key: "D", text: "Nukarin ya menibat ini?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Identify the Correct Follow-up Question",
        prompt: "Initial Question: Kapilan ya mag-umpisa ing programa? Response: King Lunes.",
        options: [
          { key: "A", text: "Magkanu ing bayad?" },
          { key: "B", text: "Nanung oras ya mag-umpisa ini?" },
          { key: "C", text: "Ninu ing sinali kaniti?" },
          { key: "D", text: "Nukarin ing palengki?" },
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
      // Arrange: distractor tile "nukarin" left out: it is a correct answer of another step in this lesson.
      // From speaker questionnaire (Part 2), item #7.
      {
        id: "1",
        words: ["Kapilan", "pamagpalista", "pu", "ing", "ning", "aldo", "tawling"],
        answer: ["Kapilan", "pu", "ing", "tawling", "aldo", "ning", "pamagpalista"],
        display: "Kapilan pu ing tawling aldo ning pamagpalista?",
        meaning: "When is the last day of enrollment?",
        situation: "You’re enrolling at a new school and want to know the deadline. Ask the staff politely.",
        distractors: ["bayad"],
      },
      // Speaker-provided (kapampangan-intermediate-11-items-for-speaker.docx,
      // item 1), item #8. The speaker wrote it without the "?".
      // Distractors "bayad" and "programa" (from #6's options and prompt),
      // on the developer's instruction; they replace "nukarin" and
      // "kapilan", which are this lesson's matching terms.
      {
        id: "2",
        words: ["kailangan", "tamu", "ba", "magparehistru"],
        answer: ["Kailangan", "tamu", "ba", "magparehistru"],
        display: "Kailangan tamu ba magparehistru?",
        meaning: "Do we need to register?",
        situation: "Your friend tells you about a school competition. Ask whether the two of you need to sign up.",
        distractors: ["bayad", "programa"],
      },
      // Speaker-provided (item 2), item #9. Spelled "Nokarin" as the speaker
      // wrote it (the Easy choice is "Nukarin"; see the review doc).
      // Distractors "palengki" and "programa" (from #6's options and
      // prompt), on the developer's instruction; they replace "kapilan" and
      // "ninu".
      {
        id: "3",
        words: ["nokarin", "ya", "maganap", "ini"],
        answer: ["Nokarin", "ya", "maganap", "ini"],
        display: "Nokarin ya maganap ini?",
        meaning: "Where will it be held?",
        situation: "You heard there’s a competition on Saturday. Ask about its venue.",
        distractors: ["palengki", "programa"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12). Speaker-provided
  // (kapampangan-intermediate-11-items-for-speaker.docx, items 3–5).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // Speaker-provided (item 3), item #10.
      { id: "1", text: "Nanu nanu pu reng kailangan a dokumentu?", meaning: "What are the required documents?" },
      // Speaker-provided (item 4), item #11.
      { id: "2", text: "Makananu ko pu mag apply?", meaning: "How can I apply?" },
      // Speaker-provided (item 5), item #12. The speaker's sheet ends it
      // with "?"; written with "." as instructed.
      { id: "3", text: "Salamat pu kekayung oras.", meaning: "Thank you for your time." },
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
        prompt: "Which question asks for a reason?",
        options: [
          { key: "A", text: "Obat melyari ini?" },
          { key: "B", text: "Nukarin melyari ini?" },
          { key: "C", text: "Kapilan melyari ini?" },
          { key: "D", text: "Ninu ing atyu karin?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which question asks about the number of participants?",
        options: [
          { key: "A", text: "Ninu ing kalahok?" },
          { key: "B", text: "Kapilan ing kalahok?" },
          { key: "C", text: "Pilan la reng kalahok?" },
          { key: "D", text: "Nukarin ing kalahok?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Ustu pu wari ing pamagintindi ku?” mean?",
        options: [
          { key: "A", text: "Do I have the correct address?" },
          { key: "B", text: "Is my understanding correct?" },
          { key: "C", text: "Can I ask another question?" },
          { key: "D", text: "Where should I go?" },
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
