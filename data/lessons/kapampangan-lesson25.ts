import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 25 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson25: StructuredLesson = {
  lessonId: "kapampangan_25",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 25,
  title: "Verb Forms and Tenses",
  level: "Advanced",
  unit: "Unit 2 – Language Development",

  intro: [
    "In this lesson you will practice Kapampangan verb forms for completed, ongoing and future actions.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "King kasalukuyan", meaning: "At present", audioUrl: require("../../assets/audio/kapampangan/king kasalakuyan.m4a") },
    { term: "King milabas", meaning: "Previously", audioUrl: require("../../assets/audio/kapampangan/king milabas.m4a") },
    { term: "King daratang a panaun", meaning: "In the future", audioUrl: require("../../assets/audio/kapampangan/king daratang a panahun.m4a") },
    { term: "Pota bengi", meaning: "Later tonight", audioUrl: require("../../assets/audio/kapampangan/potang bengi.m4a") },
    { term: "Nandin", meaning: "Earlier", audioUrl: require("../../assets/audio/kapampangan/nandin.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "King kasalukuyan", answer: "At present" },
      { id: "2", term: "King milabas", answer: "Previously" },
      { id: "3", term: "King daratang a panaun", answer: "In the future" },
      { id: "4", term: "Pota bengi", answer: "Later tonight" },
      { id: "5", term: "Nandin", answer: "Earlier" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["Tomorrow", "Next week", "Yesterday", "Every morning"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "Which sentence uses an appropriate verb form for a future activity?",
        options: [
          { key: "A", text: "Bukas sinali kung pamangan." },
          { key: "B", text: "Bukas sali kung pamangan." },
          { key: "C", text: "Napun sali kung pamangan." },
          { key: "D", text: "Ngeni sinali ku bukas." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which sentence uses an appropriate ongoing verb form?",
        options: [
          { key: "A", text: "Mamasa ya ngeni." },
          { key: "B", text: "Memasa ya bukas." },
          { key: "C", text: "Magbasa ya napun." },
          { key: "D", text: "Basa ya napun." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the extra “Choose the Correct Verb Form”, item 1; the extra has no answer key).
      {
        id: 3,
        prompt: "Napun, ______ kung almusal bayu ku linub.",
        options: [
          { key: "A", text: "mamangan" },
          { key: "B", text: "mengan" },
          { key: "C", text: "mangan" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5. Status: speaker's second set used, to confirm.
      // Developer's instruction: the speaker's second option set is used (answer C); the first set and the note are dropped.
      {
        id: 4,
        prompt: "Bukas, ______ kami king kekaming tagapayu.",
        options: [
          { key: "A", text: "mekipagkit" },
          { key: "B", text: "makipagkit na ngeni" },
          { key: "C", text: "makipagkit pa mu" },
        ],
        answerKey: "C",
      },
    ],
  },

  // Fill in the blanks (3 items: #6–8). The situation shows above the
  // sentence; the choices are the speaker's.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // From speaker questionnaire (Part 3), item #6. Status: From lesson; distractors added, to confirm.
      {
        id: "1",
        situation: "It’s the morning of the school program, and the teachers are busy getting things ready right now.",
        sentence: "________ la reng mestra para king programa.",
        hint: "are preparing",
        answer: "Magsadya",
        wordBank: ["Megsadya", "Magsadya", "Magsadya pa"],
        meaning: "The teachers are preparing for the program.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        situation: "Your group’s project is due next week, so you’ve planned a study session for tomorrow.",
        sentence: "________ kami bukas para king kekaming proyektu.",
        hint: "will study",
        answer: "Mag-aral",
        wordBank: ["Mag-aral", "Mag-aral ngeni", "Meg-aral"],
        meaning: "We will study tomorrow for our project.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; English added, to confirm.
      {
        id: "3",
        situation: "Lara asks whether you also read books while studying yesterday. Tell her what you did.",
        sentence: "Wa. ________ kung mapilang kabanata at sinulat kung tala.",
        hint: "read, past",
        answer: "Memasa",
        wordBank: ["Mamasa", "Memasa", "Magbasa"],
        meaning: "Yes. I read a few chapters and wrote some notes.",
      },
    ],
  },

  // Arrange the Words (4 items: #9–12). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9. Status: From lesson; distractors added, to confirm.
      // Developer's instruction: distractor "mag-aral" (a correct answer in this lesson) replaced with "magbasa" (#8 fill choice "Magbasa").
      {
        id: "1",
        words: ["iksamen", "king", "nabengi", "para", "ku", "Meg-aral"],
        answer: ["Meg-aral", "ku", "nabengi", "para", "king", "iksamen"],
        display: "Meg-aral ku nabengi para king iksamen.",
        meaning: "I studied last night for the examination.",
        situation: "A classmate asks how you got ready for today’s exam. Say what you did last night.",
        distractors: ["bukas", "magbasa"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        words: ["nang", "Ana", "bayung", "ing", "libru", "Sinali"],
        answer: ["Sinali", "nang", "Ana", "ing", "bayung", "libru"],
        display: "Sinali nang Ana ing bayung libru.",
        meaning: "Ana bought the new book.",
        situation: "Your friend asks where the new book on the table came from. Ana bought it.",
        distractors: ["i", "salwan"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        words: ["obra", "na", "ing", "mi", "Ayari", "kekaming"],
        answer: ["Ayari", "na", "mi", "ing", "kekaming", "obra"],
        display: "Ayari na mi ing kekaming obra.",
        meaning: "We have already finished our task.",
        situation: "Your teacher asks your group if the task is done. Say your group has finished it.",
        distractors: ["ayaryan", "karelang"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; English added, to confirm.
      {
        id: "4",
        words: ["duminggu", "Nanu", "mu", "gawan", "king", "ing", "tutuking"],
        answer: ["Nanu", "ing", "gawan", "mu", "king", "tutuking", "duminggu"],
        display: "Nanu ing gawan mu king tutuking duminggu?",
        meaning: "What will you do next week?",
        situation: "You want to know your friend’s plans for next week. Ask them.",
        distractors: ["gewa", "a", "napun"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Mag-aral ya ngeni king aklatan.", meaning: "He/She is studying in the library now." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Magsadya kaming gamit pota.", meaning: "We will prepare the materials later." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Sasaliwan na la reng kailangan para king proyektu.", meaning: "He/She is buying the things needed for the project." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Isali neng pamangan ing keyang pamilya.", meaning: "He/She will buy food for the family." },
    ],
  },

  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "Which sentence describes a completed action?",
        options: [
          { key: "A", text: "Maglutu ya i Ana ngeni." },
          { key: "B", text: "Maglutu ya i Ana bukas." },
          { key: "C", text: "Meglutu ya i Ana napun." },
          { key: "D", text: "Maglutu ya i Ana pota." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which sentence is actor-focused?",
        options: [
          { key: "A", text: "Pengan nang Ana ing mansanas." },
          { key: "B", text: "Sinali nang Marco ing libru." },
          { key: "C", text: "Mengan yang mansanas i Ana." },
          { key: "D", text: "Sinulat ning anak ing sulat." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which verb form completes the sentence correctly? Balang abak, ______ kung danum.",
        options: [
          { key: "A", text: "mininum" },
          { key: "B", text: "minum" },
          { key: "C", text: "miminum" },
          { key: "D", text: "ininum" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Which sentence correctly uses a completed object-focused verb?",
        options: [
          { key: "A", text: "Pengan nang Pedro ing tinape." },
          { key: "B", text: "Mamangan nang Pedro ing tinape." },
          { key: "C", text: "Mangan nang Pedro ing tinape." },
          { key: "D", text: "Kanan nang Pedro ing tinape." },
        ],
        answerKey: "A",
      },
    ],
  },

  // Every step earns XP; total 80.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      { section: "match", label: "Complete the Matching Activity", xp: 10 },
      { section: "sentences", label: "Complete Practice Activities", xp: 25 },
      { section: "speaking", label: "Complete Speaking Practice", xp: 15 },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 20 },
    ],
    total: 80,
  },
};
