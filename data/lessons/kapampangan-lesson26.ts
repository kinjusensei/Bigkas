import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 26 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson26: StructuredLesson = {
  lessonId: "kapampangan_26",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 26,
  title: "Idiomatic Expressions and Common Sayings",
  level: "Advanced",
  unit: "Unit 2 – Language Development",

  intro: [
    "In this lesson you will practice common Kapampangan idioms and sayings.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Nung ating tiyaga, ating nilaga.", meaning: "Perseverance brings results.", audioUrl: require("../../assets/audio/kapampangan/nung ating tiyaga, atin nilaga.m4a") },
    { term: "Kabang ating bie, ating pag-asa.", meaning: "Do not lose hope.", audioUrl: require("../../assets/audio/kapampangan/kabang ating bie, ating pag asa.m4a") },
    { term: "Nung ating isinuksuk, ating adukut.", meaning: "Save for future needs.", audioUrl: require("../../assets/audio/kapampangan/nung ating isinuksuk, atin a dukut.m4a") },
    { term: "E me kakalingwan ing kekang penibatan.", meaning: "Remember your origins.", audioUrl: require("../../assets/audio/kapampangan/E me kakalingwan ing kekang penibatan.m4a") },
    { term: "Atyu king Diyos ing lunus, atyu king tau ing gawa.", meaning: "Take action and responsibility.", audioUrl: require("../../assets/audio/kapampangan/Atyu keng Diyos ing lunis, atyu keng Tau ing gawa.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each proverb with its corresponding lesson.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Nung ating tiyaga, ating nilaga.", answer: "Perseverance brings results." },
      { id: "2", term: "Kabang ating bie, ating pag-asa.", answer: "Do not lose hope." },
      { id: "3", term: "Nung ating isinuksuk, ating adukut.", answer: "Save for future needs." },
      { id: "4", term: "E me kakalingwan ing kekang penibatan.", answer: "Remember your origins." },
      { id: "5", term: "Atyu king Diyos ing lunus, atyu king tau ing gawa.", answer: "Take action and responsibility." },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["Being early can be better than simply being hardworking.", "A good example is more effective than words.", "Leave it to fate"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2. Status: Added, to confirm (from the extra “Interpret the Situation” (item 2; options from table B, answer inferred)).
      {
        id: 1,
        prompt: "A person spends almost all their money on unnecessary purchases. Which idiom describes them?",
        options: [
          { key: "A", text: "Mamilang poste" },
          { key: "B", text: "Busbus a bulsa" },
          { key: "C", text: "Alang kibu" },
          { key: "D", text: "Mamangka king adwang ilug" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3. Status: Added, to confirm (from the extra “Interpret the Situation” (item 4; options from table B, answer inferred)).
      {
        id: 2,
        prompt: "Someone ignores repeated reminders from a teacher. Which idiom describes them?",
        options: [
          { key: "A", text: "Balugbug-kawali" },
          { key: "B", text: "Makapal a lupa" },
          { key: "C", text: "Mibuklat a salu" },
          { key: "D", text: "Mibuklat a isipan" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the extra “Interpret the Situation” (item 5; options from table B, answer inferred)).
      {
        id: 3,
        prompt: "A person generously shares their resources with people in need. Which idiom describes them?",
        options: [
          { key: "A", text: "Matuling a pilubluban" },
          { key: "B", text: "Buklat-palad" },
          { key: "C", text: "Memanting ing balugbug" },
          { key: "D", text: "Itaga king batu" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which statement best describes the difference between an idiom and a proverb?",
        options: [
          { key: "A", text: "Idioms and proverbs always have identical meanings." },
          { key: "B", text: "Idioms are expressions with figurative meanings, while proverbs generally communicate wisdom or lessons." },
          { key: "C", text: "Proverbs are only used by children." },
          { key: "D", text: "Idioms cannot be used in everyday conversations." },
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
      // From speaker questionnaire (Part 3), item #6. Status: From lesson; distractors added, to confirm.
      {
        id: "1",
        situation: "Your neighbors warn you to watch your things around a certain person who often takes what isn’t theirs.",
        sentence: "________ ning taung ita.",
        answer: "Makaba gamat",
        wordBank: ["Mamilang poste", "Makaba gamat", "Memanting ing balugbug", "Makapal a lupa"],
        meaning: "That person has a tendency to steal.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      // Developer's instruction: the choices are the full idiom and three other idioms (the docx split the idiom into two chips).
      {
        id: "2",
        situation: "Your classmate’s family earns just enough each day to buy that day’s food.",
        sentence: "________ ing karelang pamibie-bie.",
        answer: "Metung a kakayud, metung a tutuk",
        wordBank: ["Metung a kakayud, metung a tutuk", "Makapal a lupa", "Mamangka king adwang ilug", "Mibuklat a salu"],
        meaning: "They live from day to day with barely enough to get by.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        situation: "Your friend failed a practice test and wants to stop studying. Encourage them not to give up.",
        sentence: "________ kang basta-basta susuku.",
        answer: "E",
        wordBank: ["E", "Ali", "Ala"],
        meaning: "Do not give up easily.",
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
      {
        id: "1",
        words: ["ing", "batu", "mu", "mu", "sinabi", "Itaga", "king"],
        answer: ["Itaga", "mu", "king", "batu", "ing", "sinabi", "mu"],
        display: "Itaga mu king batu ing sinabi mu.",
        meaning: "Treat what you said as a firm promise.",
        situation: "Your friend promises to help you move on Saturday. Tell them to hold firmly to that promise.",
        distractors: ["ku", "isipan"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; English added, to confirm.
      {
        id: "2",
        words: ["Mas", "atin", "mayap", "magtipun", "kabang", "pamikatagun"],
        answer: ["Mas", "mayap", "magtipun", "kabang", "atin", "pamikatagun"],
        display: "Mas mayap magtipun kabang atin pamikatagun.",
        meaning: "It is better to save while there is a chance.",
        situation: "Your friend got some birthday money and asks what to do with it. Advise saving it now.",
        distractors: ["gumastus", "ala"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; English added, to confirm.
      // Developer's fix: tile "ay" changed to "la" (the answer's word).
      {
        id: "3",
        words: ["Sabla", "mag-umpisa", "king", "la", "pamag-aral", "naman"],
        answer: ["Sabla", "naman", "mag-umpisa", "la", "king", "pamag-aral"],
        display: "Sabla naman mag-umpisa la king pamag-aral.",
        meaning: "Everyone starts out by learning.",
        situation: "Your friend feels behind in a new class. Remind them that everyone begins as a learner.",
        distractors: ["mayayari", "ala"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; English added, to confirm.
      // Developer's fix: tile "ay" changed to "ye" (the answer's word).
      {
        id: "4",
        words: ["akasabi", "ye", "masalese", "Sana", "nang"],
        answer: ["Sana", "akasabi", "ye", "nang", "masalese"],
        display: "Sana akasabi ye nang masalese.",
        meaning: "I hope you can talk to him properly.",
        situation: "Your groupmates plan to talk to a member who keeps ignoring his task. Say you hope it goes well.",
        distractors: ["yu", "da", "ya", "mi"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13. Status: From lesson; English added, to confirm.
      { id: "1", text: "Yaku mu rin magtipid ku para kareng tutuking pangangailangan.", meaning: "I am also saving up for future needs." },
      // From speaker questionnaire (Part 3), item #14. Status: From lesson; English added, to confirm.
      { id: "2", text: "Kailangan ku mu talagang pakayapan ing pamag-aral ku.", meaning: "I just really need to improve my studying." },
      // From speaker questionnaire (Part 3), item #15. Status: From lesson; English added, to confirm.
      { id: "3", text: "Kailangan nang maging responsabli uling manalig ya keya ing mabilug a grupu.", meaning: "He needs to be responsible because the whole group depends on him." },
      // From speaker questionnaire (Part 3), item #16. Status: From lesson; English added, to confirm.
      { id: "4", text: "Patuluy ka mu king pamagsane.", meaning: "Just keep on practicing." },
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
        prompt: "What is the figurative meaning of balat-sibuyas?",
        options: [
          { key: "A", text: "Easily offended" },
          { key: "B", text: "Very hardworking" },
          { key: "C", text: "Extremely wealthy" },
          { key: "D", text: "Physically weak" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which expression means that a prediction or statement came true?",
        options: [
          { key: "A", text: "Migbalugbug-kawali" },
          { key: "B", text: "Migdilang-anghel" },
          { key: "C", text: "Mibuklat a salu" },
          { key: "D", text: "Migkibit-balikat" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Why should idioms not always be translated literally?",
        options: [
          { key: "A", text: "They have no meaning." },
          { key: "B", text: "Their intended meanings may differ from the literal meanings of their words." },
          { key: "C", text: "They are only used in literature." },
          { key: "D", text: "They cannot be used in conversations." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "What should a learner consider before using an idiomatic expression?",
        options: [
          { key: "A", text: "Only the number of words" },
          { key: "B", text: "The context, audience, and intended meaning" },
          { key: "C", text: "Whether the expression is difficult to pronounce" },
          { key: "D", text: "Whether the expression has an English equivalent" },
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
