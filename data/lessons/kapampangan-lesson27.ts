import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 27 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson27: StructuredLesson = {
  lessonId: "kapampangan_27",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 27,
  title: "Workplace and School Conversations",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",

  intro: [
    "In this lesson you will practice Kapampangan expressions for school and workplace conversations.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Pasensya na pu king abala.", meaning: "I apologize for the inconvenience.", audioUrl: require("../../assets/audio/kapampangan/pasensya napu king abala.m4a") },
    { term: "Kaugnay kaniti…", meaning: "In connection with this", audioUrl: require("../../assets/audio/kapampangan/kaugnay kaniti.m4a") },
    { term: "Agpang king kekaming pisabyan…", meaning: "According to what we discussed", audioUrl: require("../../assets/audio/kapampangan/agpang king kekaming pisasabyan.m4a") },
    { term: "Aintindyan ku pu.", meaning: "I understand.", audioUrl: require("../../assets/audio/kapampangan/aintindian kupu.m4a") },
    { term: "Buri ku pu sabyan…", meaning: "I would like to inform you that", audioUrl: require("../../assets/audio/kapampangan/buri ku pu sabyan.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Pasensya na pu king abala.", answer: "I apologize for the inconvenience." },
      { id: "2", term: "Kaugnay kaniti…", answer: "In connection with this" },
      { id: "3", term: "Agpang king kekaming pisabyan…", answer: "According to what we discussed" },
      { id: "4", term: "Aintindyan ku pu.", answer: "I understand." },
      { id: "5", term: "Buri ku pu sabyan…", answer: "I would like to inform you that" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["I agree.", "In my opinion", "Could you repeat that?"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "You want to ask your instructor to repeat an explanation. What should you say?",
        options: [
          { key: "A", text: "Ulitan mu na." },
          { key: "B", text: "E ku dimdam." },
          { key: "C", text: "Malyari pu bang ulitan yu?" },
          { key: "D", text: "Bahala na pu." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Your supervisor asks about your progress. You have completed half of your assigned task. Which response is most appropriate?",
        options: [
          { key: "A", text: "“E pa meyari. Pota na.”" },
          { key: "B", text: "“Kapitna na pu ning obra ing ayari ku. Patuluy ku na pu ing mitatagan a dake.”" },
          { key: "C", text: "“Bahala na pu.”" },
          { key: "D", text: "“E ku balu.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "During a meeting, you disagree with a suggestion. Which response is most appropriate?",
        options: [
          { key: "A", text: "“Mali ya ing sinabi mu.”" },
          { key: "B", text: "“Alang kabaldugan ing mungkahi mu.”" },
          { key: "C", text: "“Aintindyan ke ing kekayung puntu, pero atin kung aliwang panlalawe.”" },
          { key: "D", text: "“E ke buri yan.”" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the extra “Identify the Appropriate Expression”, item 5; the extra has no answer key).
      {
        id: 4,
        prompt: "You need to ask about a submission deadline.",
        options: [
          { key: "A", text: "Kapilan ing deadline?" },
          { key: "B", text: "Kapilan pu ing takdang-oras ning pamagpasa?" },
          { key: "C", text: "Obat kailangan yan?" },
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
        situation: "Ana wants the whole group, Mark included, to meet tomorrow afternoon. She asks Mark.",
        sentence: "Sasang-ayun ku. Malyari wari ________ mipulung bukas ning gatpanapun?",
        hint: "we, including you",
        answer: "tamung",
        wordBank: ["tamung", "kaming", "lang", "kayung"],
        meaning: "I agree. Can we meet tomorrow afternoon?",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        situation: "Your supervisor asks what you’re doing right now. You’re in the middle of the task you were given.",
        sentence: "Kasalukuyan ku pung ________ ing obra.",
        hint: "am doing",
        answer: "gagawan",
        wordBank: ["gagawan", "gawan", "gewa"],
        meaning: "I am currently working on the task.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: speaker's second set used, to confirm.
      // Developer's instruction: the speaker's second choice set is used (answer "apasa pa"); the first set and the note are dropped.
      {
        id: "3",
        situation: "Your supervisor asks when the report will be ready. If nothing goes wrong, you can hand it in tomorrow morning.",
        sentence: "Nung alang maging problema, ________ ke pu ini bukas ning abak.",
        hint: "will be able to submit",
        answer: "apasa pa",
        wordBank: ["apasa na", "apasa pa", "apapasa"],
        meaning: "If there are no problems, I can submit it tomorrow morning.",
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
        words: ["e", "aintindyan", "dake", "Isanung", "mu", "ing"],
        answer: ["Isanung", "dake", "ing", "e", "mu", "aintindyan"],
        display: "Isanung dake ing e mu aintindyan?",
        meaning: "Which part did you not understand?",
        situation: "You’re a teacher. A student says they’re confused about the assignment instructions. Ask which part.",
        distractors: ["kapilan", "ninu"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; English added, to confirm.
      // Developer's fix: tile "la" added (it is in the answer).
      {
        id: "2",
        words: ["wari", "reng", "datus", "na", "Kumpletu", "la"],
        answer: ["Kumpletu", "na", "la", "wari", "reng", "datus"],
        display: "Kumpletu na la wari reng datus?",
        meaning: "Is the data complete?",
        situation: "You’re a supervisor reviewing an employee’s report. Ask whether all the data is in.",
        distractors: ["nukarin", "ing", "kulang"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        words: ["pu", "problema", "na", "mi", "ing", "Abalu"],
        answer: ["Abalu", "na", "pu", "mi", "ing", "problema"],
        display: "Abalu na pu mi ing problema.",
        meaning: "We have already identified the problem.",
        situation: "Your team has found what is causing a system error. Tell your manager.",
        distractors: ["da", "yu"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; distractors added, to confirm.
      // Developer's fix: tiles changed to the answer's words (atin, ku, pung, mungkahing, solusyun); distractors kang, problema.
      {
        id: "4",
        words: ["Atin", "ku", "pung", "mungkahing", "solusyun"],
        answer: ["Atin", "ku", "pung", "mungkahing", "solusyun"],
        display: "Atin ku pung mungkahing solusyun.",
        meaning: "I have a suggested solution.",
        situation: "In a meeting about the system error, you have an idea for fixing it. Tell the manager.",
        distractors: ["kang", "problema"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Buri ku pung manyad karagdagang oras.", meaning: "I would like to request additional time." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Salamat pu king kekayung pamaglinaw.", meaning: "Thank you for your clarification." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Atin pang mapilang dake a kailangang alilan.", meaning: "There are still some parts that need to be revised." },
      // From speaker questionnaire (Part 3), item #16. Status: From lesson; English added, to confirm.
      { id: "4", text: "Ipabalu mu kanaku nung atin kang kailangang saup.", meaning: "Let me know if you need help." },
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
        prompt: "Which expression is appropriate when giving a professional progress update?",
        options: [
          { key: "A", text: "Ala ku pang agagawa." },
          { key: "B", text: "Ayari ku na pu ing mumunang dake ning obra." },
          { key: "C", text: "E ku balu nung nanu ing gawan." },
          { key: "D", text: "Pota na mu." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which expression respectfully introduces a suggestion?",
        options: [
          { key: "A", text: "Mali ya ing gagawan yu." },
          { key: "B", text: "E ke buri yan." },
          { key: "C", text: "Malyari tamung ikonsidera ing aliwang paralan." },
          { key: "D", text: "E ya gagana yan." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "You need additional time to finish an assignment. What should you do?",
        options: [
          { key: "A", text: "Request additional time and explain your reason respectfully." },
          { key: "B", text: "Ignore the deadline." },
          { key: "C", text: "Submit incomplete work without explanation." },
          { key: "D", text: "Refuse to complete the assignment." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Which statement is most appropriate when ending a formal conversation?",
        options: [
          { key: "A", text: "“Sige, mako na ku.”" },
          { key: "B", text: "“Bahala na kayu.”" },
          { key: "C", text: "“Dakal a salamat pu king kekayung oras.”" },
          { key: "D", text: "“Ustu na yan.”" },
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
