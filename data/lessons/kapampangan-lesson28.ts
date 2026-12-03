import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 28 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson28: StructuredLesson = {
  lessonId: "kapampangan_28",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 28,
  title: "Storytelling and Narration",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",

  intro: [
    "In this lesson you will practice Kapampangan expressions for telling stories and describing events in order.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "King mumuna", meaning: "At first", audioUrl: require("../../assets/audio/kapampangan/king mumuna.m4a") },
    { term: "Kaybat ning pilang oras", meaning: "After some time" },
    { term: "Katuki niti", meaning: "Following this", audioUrl: require("../../assets/audio/kapampangan/katuki niti.m4a") },
    { term: "King pamaglaun", meaning: "Later on", audioUrl: require("../../assets/audio/kapampangan/king pimaglaun.m4a") },
    { term: "King kapupusan", meaning: "At the conclusion", audioUrl: require("../../assets/audio/kapampangan/king papupusan.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "King mumuna", answer: "At first" },
      { id: "2", term: "Kaybat ning pilang oras", answer: "After some time" },
      { id: "3", term: "Katuki niti", answer: "Following this" },
      { id: "4", term: "King pamaglaun", answer: "Later on" },
      { id: "5", term: "King kapupusan", answer: "At the conclusion" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["All of a sudden", "Meanwhile", "The following day", "While"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2. Status: Added, to confirm (from Dialogues 1–3 (all options are lines from the lesson); the options are lesson lines without English).
      {
        id: 1,
        prompt: "Your friend asks how the contest you joined last Friday went. You were nervous at first but ended up happy because you met many new people. Which sentence fits?",
        options: [
          { key: "A", text: "Kinabahan ku king mumuna, pero meging masaya ku mu rin uling akilala ku la reng dakal a bayung tau." },
          { key: "B", text: "Siyempre. Umpisan mu na." },
          { key: "C", text: "Sinilong ku pa king metung a tindahan." },
          { key: "D", text: "Ninu ing malyaring magbahagi ning metung a kwentung-bayan a balu na?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #3. Status: Added, to confirm (from Dialogues 1–3 (all options are lines from the lesson); the options are lesson lines without English).
      {
        id: 2,
        prompt: "You’ve just retold the story of Juan Tamad, and your teacher asks what lesson it teaches. Which sentence fits?",
        options: [
          { key: "A", text: "Papakit na niti a maulagang maging masipag at responsabli kareng kekatamung tungkulin." },
          { key: "B", text: "Nanu ita?" },
          { key: "C", text: "Talaga? Nanu ing melyari?" },
          { key: "D", text: "Menyambut ka wari?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "Which sentence provides the most descriptive setting?",
        options: [
          { key: "A", text: "Atin bale karin." },
          { key: "B", text: "Menakit kung lugar." },
          { key: "C", text: "Atin metung a lumang bale king lele ning tahimik at makitid a dalan." },
          { key: "D", text: "Minta ku karin." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which sentence correctly uses a sequencing expression?",
        options: [
          { key: "A", text: "King tawli, mumuna kaming migising." },
          { key: "B", text: "Mumuna, megsadya kami bayu kami meko." },
          { key: "C", text: "Kaybat, bayu pa melyari ing sabla." },
          { key: "D", text: "Kabang, inya pin, mumuna." },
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
        situation: "Lara asks if you won the contest. You didn’t, but you learned a lot.",
        sentence: "E ku man ________, dakal ku namang abalu manibat king karanasang ita.",
        hint: "won",
        answer: "menyambut",
        wordBank: ["maniambut", "manyambut", "menyambut"],
        meaning: "Even though I did not win, I learned a lot from that experience.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; English added, to confirm.
      {
        id: "2",
        situation: "You’re telling Jessa about yesterday: on your way home, heavy rain started without any warning.",
        sentence: "Pauli na ku inyang ________ minuran nang masikan.",
        hint: "suddenly",
        answer: "biglang",
        wordBank: ["bagya-bagyang", "ditak-ditak a", "biglang"],
        meaning: "I was on my way home when it suddenly rained hard.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; English added, to confirm.
      {
        id: "3",
        situation: "As you waited in a store for the rain to stop, you met an old man. Tell your friend.",
        sentence: "________ manaya, akilala ke ing metung a matwang lalaki a manaya mu rin king pamag-ina ning uran.",
        hint: "While",
        answer: "Kabang",
        wordBank: ["Kabang", "Samantala", "Kaybat", "Kabukasan"],
        meaning: "While waiting, I met an old man who was also waiting for the rain to ease.",
      },
    ],
  },

  // Arrange the Words (4 items: #9–12). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9. Status: From lesson; English added, to confirm.
      {
        id: "1",
        words: ["Komusta", "meging", "mu", "ing", "karanasan", "naman"],
        answer: ["Komusta", "naman", "ing", "meging", "karanasan", "mu"],
        display: "Komusta naman ing meging karanasan mu?",
        meaning: "How was your experience?",
        situation: "Your friend has just come back from a school contest. Ask how it went for them.",
        distractors: ["ku", "nukarin"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; English added, to confirm.
      {
        id: "2",
        words: ["balen", "king", "king", "kami", "bie", "Mikwentuhan", "tungkul", "kekaming"],
        answer: ["Mikwentuhan", "kami", "tungkul", "king", "bie", "king", "kekaming", "balen"],
        display: "Mikwentuhan kami tungkul king bie king kekaming balen.",
        meaning: "We talked about life in our town.",
        situation: "Your friend asks what you and the old man talked about while waiting out the rain. Answer.",
        distractors: ["la", "karelang"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; English added, to confirm.
      {
        id: "3",
        words: ["aral", "tamu", "akwa", "kwentu", "Nanu", "king", "a", "ing"],
        answer: ["Nanu", "ing", "aral", "a", "akwa", "tamu", "king", "kwentu"],
        display: "Nanu ing aral a akwa tamu king kwentu?",
        meaning: "What lesson can we get from the story?",
        situation: "You’re a teacher. A student has just finished telling a folk tale. Ask the class what it teaches.",
        distractors: ["ninu", "tauhan"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; English added, to confirm.
      {
        id: "4",
        words: ["Mukhang", "karanasan", "mu", "ing", "meging", "makawili"],
        answer: ["Mukhang", "meging", "makawili", "ing", "karanasan", "mu"],
        display: "Mukhang meging makawili ing karanasan mu!",
        meaning: "Your experience sounds interesting!",
        situation: "Your friend has just told you a fun story about meeting a stranger during a storm. React to it.",
        distractors: ["makatakut", "ku"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13. Status: From lesson; English added, to confirm.
      { id: "1", text: "Inyang Byernes, mekyabe ku king metung a ligligan king kekaming iskwela.", meaning: "On Friday, I joined a contest at our school." },
      // From speaker questionnaire (Part 3), item #14. Status: From lesson; English added, to confirm.
      { id: "2", text: "E ku apansin a tinuknang na pala ing uran.", meaning: "I did not notice that the rain had already stopped." },
      // From speaker questionnaire (Part 3), item #15. Status: From lesson; English added, to confirm.
      { id: "3", text: "Ing kwentu tungkul ya king metung a lalaking kilala king pangamatamad.", meaning: "The story is about a man known for being lazy." },
      // From speaker questionnaire (Part 3), item #16. Status: From lesson; English added, to confirm.
      { id: "4", text: "Balu mu wari ing melyari napun?", meaning: "Do you know what happened yesterday?" },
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
        prompt: "Which sentence describes an ongoing action?",
        options: [
          { key: "A", text: "Meglakad ya napun." },
          { key: "B", text: "Maglakad ya bukas." },
          { key: "C", text: "Maglakad ya ngeni." },
          { key: "D", text: "Meglakad la inyang Duminggu." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Why are sequencing expressions important in storytelling?",
        options: [
          { key: "A", text: "They make the story longer without adding meaning." },
          { key: "B", text: "They help organize events and make the narrative easier to follow." },
          { key: "C", text: "They replace all verbs in a story." },
          { key: "D", text: "They identify the characters." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which sentence shows an appropriate use of dialogue?",
        options: [
          { key: "A", text: "“Nukarin ka munta?” kutang nang Ana." },
          { key: "B", text: "Ana nukarin munta kutang." },
          { key: "C", text: "Nukarin ka munta Ana." },
          { key: "D", text: "Kutang munta Ana nukarin." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Which of the following is the best way to develop a personal narrative?",
        options: [
          { key: "A", text: "List unrelated words." },
          { key: "B", text: "Describe events without explaining their order." },
          { key: "C", text: "Organize the events, describe the experience, and provide a clear conclusion." },
          { key: "D", text: "Repeat the same sentence several times." },
        ],
        answerKey: "C",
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
