import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 29 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson29: StructuredLesson = {
  lessonId: "kapampangan_29",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 29,
  title: "Situational Dialogues and Role-Playing",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",

  intro: [
    "In this lesson you will practice Kapampangan for everyday situations and role-plays.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Ayus ka mu wari?", meaning: "Are you okay?", audioUrl: require("../../assets/audio/kapampangan/ayus kamu wari.m4a") },
    { term: "E ka migaganaka.", meaning: "Do not worry.", audioUrl: require("../../assets/audio/kapampangan/E ka migaganaka.m4a") },
    { term: "Maus kung saup.", meaning: "I will call for help.", audioUrl: require("../../assets/audio/kapampangan/Maus kung saup.m4a") },
    { term: "Saguli mu, lawen ku pa.", meaning: "Wait, I will check first.", audioUrl: require("../../assets/audio/kapampangan/saguli mu lawen kupa.m4a") },
    { term: "Kailangan tamung kumilus agad.", meaning: "We need to act immediately.", audioUrl: require("../../assets/audio/kapampangan/kailangan tamu kumilus agad.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Ayus ka mu wari?", answer: "Are you okay?" },
      { id: "2", term: "E ka migaganaka.", answer: "Do not worry." },
      { id: "3", term: "Maus kung saup.", answer: "I will call for help." },
      { id: "4", term: "Saguli mu, lawen ku pa.", answer: "Wait, I will check first." },
      { id: "5", term: "Kailangan tamung kumilus agad.", answer: "We need to act immediately." },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["I am not sure.", "Let us see what we can do.", "I need help", "What happened?"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "Your colleague tells you about a problem at work. Which response is most appropriate?",
        options: [
          { key: "A", text: "“E ku problema yan.”" },
          { key: "B", text: "“Aintindyan ku. Lawan tamu nung makananu tamu iting alutas.”" },
          { key: "C", text: "“Bahala ka na.”" },
          { key: "D", text: "“E mu ku kakausapan.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "A person asks you for help, but you are currently busy. Which response is most appropriate?",
        options: [
          { key: "A", text: "“E ku buri.”" },
          { key: "B", text: "“E mu ku istorbuan.”" },
          { key: "C", text: "“Pasensya na, atin kung gagawan ngeni. Malyari da ka waring saupan pota?”" },
          { key: "D", text: "“Bahala ka.”" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "You realize that you misunderstood someone’s instructions. What should you say?",
        options: [
          { key: "A", text: "“Mali ka.”" },
          { key: "B", text: "“Pasensya na, mali ya pala ing pamagintindi ku.”" },
          { key: "C", text: "“E ku pakiramdaman yan.”" },
          { key: "D", text: "“Ala kung pakialam.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the extra “Identify the Appropriate Response”, item 5; the extra has no answer key).
      {
        id: 4,
        prompt: "You need to politely end a conversation.",
        options: [
          { key: "A", text: "“Mako ka na.”" },
          { key: "B", text: "“Sige, bahala ka.”" },
          { key: "C", text: "“Dakal a salamat pu. Mimingat pu kayu!”" },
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
      // From speaker questionnaire (Part 3), item #6. Status: From lesson; English added, to confirm.
      {
        id: "1",
        situation: "Your supervisor asks whether your team tried to fix the data program. You did, but it still doesn’t work.",
        sentence: "Subukan na pu ming ayusan, ________ e ya pa mu rin gagana ini.",
        hint: "but",
        answer: "pero",
        wordBank: ["inya", "ba", "uling", "pero"],
        meaning: "We already tried to fix it, but it still is not working.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; English added, to confirm.
      {
        id: "2",
        situation: "A guard asks when you last saw your lost wallet. It was this morning, just as you were leaving the library.",
        sentence: "Nanding abak pu, ________ ku meko king aklatan.",
        hint: "before",
        answer: "bayu",
        wordBank: ["kaybat", "bayu", "potang", "kabang"],
        meaning: "This morning, before I left the library.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; English added, to confirm.
      {
        id: "3",
        situation: "You’re a server, and a customer asks what you recommend. Suggest the restaurant’s favorite dish.",
        sentence: "Subukan ________ pu ing kekaming sigang a babi.",
        hint: "you, polite",
        answer: "yu",
        wordBank: ["tamu", "yu", "mi", "da"],
        meaning: "Please try our pork sinigang.",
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
      // Developer's fix: two more "a" tiles added (three in the answer); 10 words, a listed exception.
      {
        id: "1",
        words: ["at", "sigang", "Metung", "metung", "babi", "danum", "basung", "a", "a", "a"],
        answer: ["Metung", "a", "sigang", "a", "babi", "at", "metung", "a", "basung", "danum"],
        display: "Metung a sigang a babi at metung a basung danum.",
        meaning: "One pork sinigang and one glass of water.",
        situation: "The server at a restaurant is ready to take your order. Order one pork sinigang and a glass of water.",
        distractors: ["manuk", "adwang"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; English added, to confirm.
      // Developer's instruction: distractor "yu" (a correct answer in this lesson) replaced with "da" (#8 fill choice).
      {
        id: "2",
        words: ["mu", "pamagtanggap", "dokumentu", "Anggang", "Byernes", "ing", "mi", "kareng"],
        answer: ["Anggang", "Byernes", "mu", "ing", "pamagtanggap", "mi", "kareng", "dokumentu"],
        display: "Anggang Byernes mu ing pamagtanggap mi kareng dokumentu.",
        meaning: "We accept documents only until Friday.",
        situation: "You work at the school office. A student asks until when you accept enrollment papers. The answer is Friday.",
        distractors: ["Lunes", "da", "ning"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; English added, to confirm.
      // Developer's fix: tile "wari" changed to "waring" (the answer's word).
      {
        id: "3",
        words: ["pamagpasa", "ing", "waring", "Atin", "takdang-oras", "pu"],
        answer: ["Atin", "pu", "waring", "takdang-oras", "ing", "pamagpasa"],
        display: "Atin pu waring takdang-oras ing pamagpasa?",
        meaning: "Is there a deadline for submission?",
        situation: "You’re asking the school office about enrollment papers. Ask whether there is a deadline for handing them in.",
        distractors: ["ala", "kapilan"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; English added, to confirm.
      {
        id: "4",
        words: ["na", "pakibat", "mu", "kami", "Manaya", "pu", "king", "karelang"],
        answer: ["Manaya", "na", "mu", "pu", "kami", "king", "karelang", "pakibat"],
        display: "Manaya na mu pu kami king karelang pakibat.",
        meaning: "We are just waiting for their response.",
        situation: "Your supervisor asks if you’ve told technical support about the problem. You have; now you’re waiting for their reply.",
        distractors: ["meg-umpisa", "la"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "E ku pu asahan ing melyari.", meaning: "I did not expect what happened." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Malyari pu waring pisabyan ini?", meaning: "Can we discuss this?" },
      // From speaker questionnaire (Part 3), item #15. Status: From lesson; English added, to confirm.
      { id: "3", text: "Kule matuling ya pu ini at atin yang malating malutung disenyu king arap.", meaning: "It is black and has a small red design on the front." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Sana mikit tamung pasibayu.", meaning: "I hope we meet again." },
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
        prompt: "You need to ask a stranger for directions. Which is the most appropriate opening?",
        options: [
          { key: "A", text: "“Oy, nukarin ing dalan?”" },
          { key: "B", text: "“Mayap a aldo pu. Malyari ku pu waring mangutang?”" },
          { key: "C", text: "“Bilisan mu.”" },
          { key: "D", text: "“Mako na ku.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Someone gives you instructions that you do not understand. What should you do?",
        options: [
          { key: "A", text: "Ignore the instructions." },
          { key: "B", text: "Pretend to understand." },
          { key: "C", text: "Ask the person to explain again." },
          { key: "D", text: "End the conversation immediately." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "You want to explain that you lost your bag. Which statement is correct?",
        options: [
          { key: "A", text: "“Mebating ya pu ing kanakung bag.”" },
          { key: "B", text: "“Sali ku pung bag.”" },
          { key: "C", text: "“Atyu king bale ing kanakung bag.”" },
          { key: "D", text: "“Buri ku pung bag.”" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "What should learners do when they do not know a particular Kapampangan word during a conversation?",
        options: [
          { key: "A", text: "Stop communicating immediately." },
          { key: "B", text: "Change the topic without explanation." },
          { key: "C", text: "Use descriptions, ask for clarification, or request the correct word." },
          { key: "D", text: "Pretend they know the word." },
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
