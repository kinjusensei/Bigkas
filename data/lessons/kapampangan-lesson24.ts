import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 24 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson24: StructuredLesson = {
  lessonId: "kapampangan_24",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 24,
  title: "Advanced Sentence Construction",
  level: "Advanced",
  unit: "Unit 2 – Language Development",

  intro: [
    "In this lesson you will practice Kapampangan connectors for building longer sentences.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "King kabila ning", meaning: "Despite", audioUrl: require("../../assets/audio/kapampangan/king kabila ning.m4a") },
    { term: "Inya pin", meaning: "Therefore / As a result", audioUrl: require("../../assets/audio/kapampangan/inya pin.m4a") },
    { term: "Kabang", meaning: "Whereas / While", audioUrl: require("../../assets/audio/kapampangan/kabang.m4a") },
    { term: "Agyang", meaning: "Even though", audioUrl: require("../../assets/audio/kapampangan/agyang.m4a") },
    { term: "Maging… o…", meaning: "Whether… or", audioUrl: require("../../assets/audio/kapampangan/maging  O.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "King kabila ning", answer: "Despite" },
      { id: "2", term: "Inya pin", answer: "Therefore / As a result" },
      { id: "3", term: "Kabang", answer: "Whereas / While" },
      { id: "4", term: "Agyang", answer: "Even though" },
      { id: "5", term: "Maging… o…", answer: "Whether… or" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["Not only… but also", "Meanwhile", "Unless", "In other words"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2. Status: Added, to confirm (from the extra “Choose the Appropriate Connector”, item 1; the extra has no answer key; English in brackets added).
      {
        id: 1,
        prompt: "______ masakit ya ing obra, pinatuluy de pa mu rin ini. (The task was hard, but they kept going.)",
        options: [
          { key: "A", text: "Agyang" },
          { key: "B", text: "Uling kaniti" },
          { key: "C", text: "Bukud kaniti" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #3. Status: Added, to confirm (from the extra “Choose the Appropriate Connector”, item 3; the extra has no answer key; English in brackets added).
      {
        id: 2,
        prompt: "______ magsane ka aldo-aldo, mas maparagul mu ing kekang kagiwan. (A condition: practicing every day will improve your skills.)",
        options: [
          { key: "A", text: "Nung" },
          { key: "B", text: "Dapot" },
          { key: "C", text: "Makanyan man" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the extra “Choose the Appropriate Connector”, item 4; the extra has no answer key; English in brackets added).
      {
        id: 3,
        prompt: "Migtipid ya ______ makasaling bayung gamit. (He/She saved money for one purpose: to buy new equipment.)",
        options: [
          { key: "A", text: "ba yang" },
          { key: "B", text: "pero" },
          { key: "C", text: "kabang" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the extra “Choose the Appropriate Connector”, item 5; the extra has no answer key; English in brackets added).
      {
        id: 4,
        prompt: "Dakal a estudyanti reng dinatang king programa; ______, meging matagumpe ya ing obra. (Many students came, and that is what made the event a success.)",
        options: [
          { key: "A", text: "imbes na" },
          { key: "B", text: "bunga niti" },
          { key: "C", text: "pwera nung" },
        ],
        answerKey: "B",
      },
    ],
  },

  // Fill in the blanks (3 items: #6–8). The situation shows above the
  // sentence; the choices are the speaker's.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // From speaker questionnaire (Part 3), item #6. Status: From lesson; English added, to confirm.
      {
        id: "1",
        situation: "You and Mika have divided the project tasks. Explain what the two of you will do once each part is done.",
        sentence: "Wa. ________ ayari ta na ing balang dake, piyabe-yabe ta la reti at surian ing mabilug a proyektu.",
        hint: "When",
        answer: "Potang",
        wordBank: ["Uling kaniti", "Kabang", "Potang", "Pwera nung"],
        meaning: "Yes. When we finish each part, we will put them together and review the whole project.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; English added, to confirm.
      {
        id: "2",
        situation: "Your adviser asks why your app has trouble recognizing faces. Explain the cause and its effect.",
        sentence: "Malyaring e sapat ing sala king silid ________ masasakitan ya ing sistema a kumang malinong larawan.",
        hint: "so",
        answer: "inya",
        wordBank: ["kabang", "inya", "pwera nung", "makanyan man"],
        meaning: "The light in the room may not be enough, so the system has a hard time getting a clear image.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        situation: "Your classmate is great at speaking. Add that she is also great at writing.",
        sentence: "E ya mu biasa magsalita ________ biasa ya muring sumulat.",
        hint: "but also",
        answer: "nung e",
        wordBank: ["makanyan man", "nung e", "uling", "pwera nung"],
        meaning: "She is not only good at speaking but also good at writing.",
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
      // Developer's fix: tile "a" added (it is in the answer).
      // Developer's instruction: distractor "inya" (a correct answer in this lesson) replaced with "dapot" (#3 multiple-choice option "Dapot").
      {
        id: "1",
        words: ["mituluy", "programa", "panaun", "E", "uling", "king", "ing", "marok", "a"],
        answer: ["E", "mituluy", "ing", "programa", "uling", "king", "marok", "a", "panaun"],
        display: "E mituluy ing programa uling king marok a panaun.",
        meaning: "The program did not push through because of the bad weather.",
        situation: "A storm hit on the day of the school event, so it was called off. Explain why.",
        distractors: ["meyari", "dapot"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; English added, to confirm.
      {
        id: "2",
        words: ["sangkan", "niti", "posibling", "ing", "Nanu"],
        answer: ["Nanu", "ing", "posibling", "sangkan", "niti"],
        display: "Nanu ing posibling sangkan niti?",
        meaning: "What could be the reason for this?",
        situation: "Your student says the app can’t recognize faces well. As their adviser, ask what might be causing it.",
        distractors: ["ninu", "kapilan"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; English added, to confirm.
      // Developer's fix: tile "makyabe," changed to "makyabe" (comma removed).
      // Developer's instruction: distractor "inya" (a correct answer in this lesson) replaced with "dapot" (#3 multiple-choice option "Dapot").
      {
        id: "3",
        words: ["oras", "nang", "ala", "a", "yang", "pero", "Buri", "makyabe", "sapat"],
        answer: ["Buri", "nang", "makyabe", "pero", "ala", "yang", "sapat", "a", "oras"],
        display: "Buri nang makyabe, pero ala yang sapat a oras.",
        meaning: "He/She wants to join, but he/she does not have enough time.",
        situation: "Your friend wants to join the club but is too busy. Explain this to the club leader.",
        distractors: ["dapot", "uling"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; English added, to confirm.
      {
        id: "4",
        words: ["bayung", "mabiasa", "ning", "amanu", "Buri", "nang"],
        answer: ["Buri", "nang", "mabiasa", "ning", "bayung", "amanu"],
        display: "Buri nang mabiasa ning bayung amanu.",
        meaning: "He/She wants to learn a new language.",
        situation: "Your cousin has just started language lessons. Tell your teacher what your cousin wants.",
        distractors: ["kami", "lumang"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Ing libru a inandam ku king aklatan lubus yang kapaki-pakinabang.", meaning: "The book I borrowed from the library is very useful." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "King kabila da reng problema, pinatuluy da ing karelang pamanaliksik.", meaning: "Despite the problems, they continued their research." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Meg-aral yang masalese ba yang makapasa king iksamen.", meaning: "He studied hard in order to pass the examination." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Nung misaup-saup tamu, mas mabilis teng ayari ing proyektu.", meaning: "If we work together, we can finish the project faster." },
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
        prompt: "Which sentence is a compound sentence?",
        options: [
          { key: "A", text: "E ya linub uling masakit ya." },
          { key: "B", text: "Nung muran, manatili kami king bale." },
          { key: "C", text: "Meg-aral ya at mekapasa ya king iksamen." },
          { key: "D", text: "Agyang mapagal ya, pinatuluy na." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which sentence uses parallel construction correctly?",
        options: [
          { key: "A", text: "Buri nang mamasa, pamanyulat, at makiramdam." },
          { key: "B", text: "Buri nang mamasa, sumulat, at makiramdam." },
          { key: "C", text: "Buri nang pamamasa, sumulat, at pamakiramdam." },
          { key: "D", text: "Buri nang mamasa, pamanyulat, at pamakiramdam." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which sentence uses a relative clause?",
        options: [
          { key: "A", text: "Mag-aral ya ing anak." },
          { key: "B", text: "Ing libru a sinali ku napun bayu ya." },
          { key: "C", text: "Masikan ya ing uran." },
          { key: "D", text: "Minta la king iskwela." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Which sentence is the clearest and most appropriately constructed?",
        options: [
          { key: "A", text: "Nung mag-aral ya at uling megsane ya inya mekapasa." },
          { key: "B", text: "Agyang dakal ya obra, inyari na ing proyektu king oras." },
          { key: "C", text: "Uling kaniti at kabang mag-aral ya inya meyari." },
          { key: "D", text: "Buri nang mamasa, pamanyulat, at makiramdam." },
        ],
        answerKey: "B",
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
