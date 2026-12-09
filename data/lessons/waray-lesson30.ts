import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 30 — imported from "Lesson Plan.pdf", pages 1140–1155.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: speaking phrase, target pitch and mood, respelling, example situation.
// Advanced mode (20 items; pass mark 75%): the vocabulary, matching,
// multiple choice, fill in the blanks, arrange the words, speaking and
// assessment are from the Waray speaker questionnaire, Part 3 · Advanced
// (docs/waray/waray-advanced-questionnaire.txt), copied exactly except for the
// developer edits noted on each item; each is marked "// From speaker
// questionnaire (Part 3), item #N". The fill and arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/advanced-mode-removed/waray-lesson30.md.

export const warayLesson30: StructuredLesson = {
  lessonId: "waray_30",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 30,
  title: "Comprehensive Language Assessment",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",
  estimatedDuration: "60–90 minutes",
  prerequisite: "Completion of Lessons 1–29",
  languageVariety: "Contemporary Waray spoken in Western Samar",
  intro: [
    "Throughout the Waray course, learners have studied basic vocabulary, greetings, everyday expressions, sentence construction, grammar, and practical conversations.",
    "They have also practiced describing people and places, expressing opinions, giving explanations, narrating experiences, and participating in different real-life situations.",
    "This final lesson evaluates the knowledge and communication skills developed throughout the course.",
    "The comprehensive assessment consists of several activities covering:",
    "• Vocabulary recognition",
    "• Useful expressions",
    "• Grammar and sentence construction",
    "• Reading comprehension",
    "• Conversational understanding",
    "• Practical communication",
    "The purpose of this assessment is to determine how well learners can understand and apply the Waray language in different situations.",
    "Unlike previous lessons, this assessment combines topics from the entire course rather than introducing a new vocabulary set.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Demonstrate their understanding of Waray vocabulary from the Beginner, Intermediate, and Advanced levels.",
    "Recognize and interpret commonly used Waray expressions and sentences.",
    "Apply appropriate grammar and sentence structures when constructing Waray sentences.",
    "Understand short written conversations and narratives.",
    "Respond appropriately to questions and practical communication situations.",
    "Demonstrate their ability to communicate using Waray in different everyday contexts.",
    "Evaluate their learning progress and identify areas that require further improvement.",
  ],
  extraActivities: [
    {
      title: "Lesson Assessment – Part F – Practical Communication Assessment",
      kind: "assessment",
      instructions: "Complete the following tasks by constructing appropriate Waray responses.",
      items: [
        "These activities evaluate the learner's ability to apply the language rather than simply recognize vocabulary.\nTask A: Self-Introduction\nIntroduce yourself using Waray.\nYour introduction should include:\n• Your name.\n• Where you are from.\n• Your age.\n• One thing you like doing.\nTask B: Asking for Information\nImagine that you are visiting an unfamiliar town.\nConstruct a short dialogue in which you:\n• Ask where the terminal is.\n• Ask how much the fare costs.\n• Ask which vehicle goes to your destination.\n• Thank the person who helps you.\nTask C: Expressing an Opinion\nAnswer the following question in Waray:\nQuestion: Kay ano nga importante an pag-aram hin Waray?\nYour answer should:\n• State your opinion.\n• Provide at least one reason.\n• Include an appropriate connector such as kay or tungod kay.\nTask D: Storytelling\nNarrate a short personal experience in Waray.\nYour narrative should include:\n• A beginning.\n• At least three connected events.\n• A description of your experience.\n• An ending.\nUse appropriate sequence expressions such as siyahan, katapos hito, sunod, and ha kataposan.\nTask E: Situational Response\nRespond appropriately to the following situation:\nYour classmate does not understand an assignment and asks you for help. Explain that you can help and ask which part they do not understand.",
      ],
    },
  ],
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  // Lesson 30 note from the questionnaire: Unlike the previous lessons, Lesson 30 does not introduce a new vocabulary topic. It evaluates the learner's understanding of material from Lessons 1–29.
  // Vocabulary: only the matching pairs below (Advanced mode). The
  // earlier list is in docs/advanced-mode-removed/waray-lesson30.md.
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Salamat", meaning: "Thank you", audioUrl: require("../../assets/audio/waray/L30 Salamat.aac") },
    { term: "Bugto", meaning: "Sibling", audioUrl: require("../../assets/audio/waray/L30 Bugto.aac") },
    { term: "Kan-on", meaning: "Cooked rice", audioUrl: require("../../assets/audio/waray/L30 Kan-on.aac") },
    { term: "Eskwelahan", meaning: "School", audioUrl: require("../../assets/audio/waray/L30 Eskwelahan.aac") },
    { term: "Kakulop", meaning: "Yesterday", audioUrl: require("../../assets/audio/waray/L30 Kakulop.aac") },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 3), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Salamat", answer: "Thank you", audioUrl: require("../../assets/audio/waray/L30 Salamat.aac") },
      { id: "2", term: "Bugto", answer: "Sibling", audioUrl: require("../../assets/audio/waray/L30 Bugto.aac") },
      { id: "3", term: "Kan-on", answer: "Cooked rice", audioUrl: require("../../assets/audio/waray/L30 Kan-on.aac") },
      { id: "4", term: "Eskwelahan", answer: "School", audioUrl: require("../../assets/audio/waray/L30 Eskwelahan.aac") },
      { id: "5", term: "Kakulop", answer: "Yesterday" },
    ],
    // From speaker questionnaire (Part 3): its extra options.
    distractors: ["Hospital","Tomorrow","Uncooked rice"],
  },
  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "What does “Diri ako maaram” mean?",
        options: [
          { key: "A", text: "I understand." },
          { key: "B", text: "I do not know." },
          { key: "C", text: "I am happy." },
          { key: "D", text: "I am hungry." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which sentence means “I will study tomorrow”?",
        options: [
          { key: "A", text: "Mag-aaram ako buwas." },
          { key: "B", text: "Nag-aaram ako yana." },
          { key: "C", text: "Nag-aram ako kakulop." },
          { key: "D", text: "Nagluluto ako yana." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "Which expression means “I agree”?",
        options: [
          { key: "A", text: "Diri ako nauyon." },
          { key: "B", text: "Nauyon ako.", audioUrl: require("../../assets/audio/waray/L02 Nauyon ako.aac") },
          { key: "C", text: "Nabababaraka ako." },
          { key: "D", text: "Nasusubo ako." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which expression means “Can you help me?”",
        options: [
          { key: "A", text: "Puydi mo ba ako buligan?", audioUrl: require("../../assets/audio/waray/L02 Puydi mo ba ako buligan.aac") },
          { key: "B", text: "Pira an imo edad?" },
          { key: "C", text: "Hain an eskwelahan?" },
          { key: "D", text: "Ano an imo ngaran?" },
        ],
        answerKey: "A",
      },
    ],
  },
  // Fill in the Blanks (#6, #7, #8). The situation carries the English;
  // the questionnaire gives no English for the fill sentences.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // From speaker questionnaire (Part 3), item #6.
      // Choices: this lesson's shared word bank.
      // Alternative ruled out by the situation: "Matahom" (Matahom an imo balay?) also fits the sentence: the situation asks where.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        situation: "You want to visit a new classmate. Ask where they live.",
        sentence: "______ an imo balay?",
        answer: "Hain",
        wordBank: ["Kay","Pero","Pira","Nagbabasa","Hain","Matahom","Buwas","Kakulop"],
      },
      // From speaker questionnaire (Part 3), item #7.
      // Choices: this lesson's shared word bank.
      // "Kakulop" is left out of the choices (speaker checklist: "Nagbabasa ... buwas", check tense/word).
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        situation: "A friend asks about your plans for the next day. Say you'll be reading a book then.",
        sentence: "Nagbabasa ako hin libro ______.",
        answer: "Buwas",
        wordBank: ["Kay","Pero","Pira","Nagbabasa","Hain","Matahom","Buwas"],
      },
      // From speaker questionnaire (Part 3), item #8.
      // Choices: this lesson's shared word bank.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        situation: "Your mother asks why you came home smiling. Give the reason: you saw your friends.",
        sentence: "Nalipay ako ______ nakita ko an akon mga sangkay.",
        answer: "Kay",
        wordBank: ["Kay","Pero","Pira","Nagbabasa","Hain","Matahom","Buwas","Kakulop"],
      },
    ],
  },
  // Arrange the Words (#9–12). The card shows the situation ("What would
  // you say?"); the English meaning shows after the check. Tiles are
  // lower-case except names; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9.
      // Exception: 2 words (speaker's design).
      // Alternative ruled out by the situation: "nagluluto", "hiya" (Nagluluto ako / Nag-aaram hiya): the situation says you're doing homework.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["nag-aaram","ako"],
        answer: ["nag-aaram","ako"],
        display: "Nag-aaram ako.",
        meaning: "I am studying.",
        situation: "Your mother calls you downstairs, but you're doing your homework. Say what you're doing.",
        distractors: ["hiya","nagluluto"],
      },
      // From speaker questionnaire (Part 3), item #10.
      // Exception: 3 words (speaker's design).
      // Alternative ruled out by the situation: "matahom", "eskwelahan" (Matahom an balay / Dako an eskwelahan): the situation asks about the house's size.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["dako","an","balay"],
        answer: ["dako","an","balay"],
        display: "Dako an balay.",
        meaning: "The house is big.",
        situation: "Your friend asks what your grandparents' house is like. It has many rooms. Describe its size.",
        distractors: ["matahom","eskwelahan"],
      },
      // From speaker questionnaire (Part 3), item #11.
      // Developer edit: the questionnaire gives no spare tiles; added "kan-on" and "pira" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["diri","ako","nauyon","hito","nga","ideya"],
        answer: ["diri","ako","nauyon","hito","nga","ideya"],
        display: "Diri ako nauyon hito nga ideya.",
        meaning: "I disagree with that idea.",
        situation: "At a class meeting, someone proposes cancelling the reading program. You're against it. Say so.",
        distractors: ["kan-on","pira"],
      },
      // From speaker questionnaire (Part 3), item #12.
      // Alternative ruled out by the situation: "buwas" (tense): the situation says the day before.
      // Status: developer-written situation, to confirm.
      {
        id: "4",
        words: ["nagbasa","ako","hin","libro","kakulop"],
        answer: ["nagbasa","ako","hin","libro","kakulop"],
        display: "Nagbasa ako hin libro kakulop.",
        meaning: "I read a book yesterday.",
        situation: "A classmate asks how you prepared for today's book report. You finished reading the day before. Tell them.",
        distractors: ["buwas"],
      },
    ],
  },
  // Lesson assessment (4 questions: #17–20). Pass mark 75% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 75,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "Which pronoun means “we” when including the person being addressed?",
        options: [
          { key: "A", text: "Kami" },
          { key: "B", text: "Kita" },
          { key: "C", text: "Hira" },
          { key: "D", text: "Hiya", audioUrl: require("../../assets/audio/waray/L05 Hiya.aac") },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which connector means “but”?",
        options: [
          { key: "A", text: "Ngan" },
          { key: "B", text: "Pero" },
          { key: "C", text: "Kay" },
          { key: "D", text: "Kun", audioUrl: require("../../assets/audio/waray/kun.aac") },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "What does “Matahom an lugar” mean?",
        options: [
          { key: "A", text: "The place is crowded." },
          { key: "B", text: "The place is beautiful." },
          { key: "C", text: "The place is far away." },
          { key: "D", text: "The place is dangerous." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "What is an important part of a successful conversation?",
        options: [
          { key: "A", text: "Listening and responding appropriately." },
          { key: "B", text: "Speaking without considering the situation." },
          { key: "C", text: "Avoiding all questions." },
          { key: "D", text: "Using the same response in every situation." },
        ],
        answerKey: "A",
      },
    ],
  },
  // Every step earns XP; total 100 (same rows as Tagalog Advanced Lesson 30).
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary review", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 10 },
      { section: "sentences", label: "Complete sentence exercises", xp: 25 },
      { section: "speaking", label: "Complete speaking practice", xp: 20 },
      { section: "assessment", label: "Pass the comprehensive assessment", xp: 35 },
    ],
    total: 100,
    badge: {"name":"Waray Language Master Badge","description":"Awarded to learners who successfully complete the Waray language course and demonstrate their understanding of vocabulary, sentence construction, comprehension, and practical communication."},
    // Pass mark changed from 70% to 75% for Advanced mode (Lesson 30).
    completionRequirement: "Complete Lessons 1–29. Complete the comprehensive assessment. Obtain at least 75% in the final assessment.",
  },
  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_30",
    phrases: [
      // From speaker questionnaire (Part 3), item #13: Introduce yourself. Your response should include: ● Name. ● Sample of where you are from. ● Age.
      // Open task: the text is the questionnaire's sample answer, exactly as
      // written; the meaning line shows the task. May be too long for the
      // speaking screen; speaker could shorten (speaker checklist).
      {
        id: "1",
        text: "Maupay nga adlaw! An akon ngaran hi Maria. Taga Samar ako. Disiotso anyos ako.",
        meaning: "Introduce yourself. Your response should include: ● Name. ● Sample of where you are from. ● Age.",
      },
      // From speaker questionnaire (Part 3), item #14: Express your opinion. “Why is learning Waray important?”
      // Open task: the text is the questionnaire's sample answer, exactly as
      // written; the meaning line shows the task. May be too long for the
      // speaking screen; speaker could shorten (speaker checklist).
      {
        id: "2",
        text: "Para ha akon, importante an pag-aram hin Waray kay nakakabulig ito ha pakigkomunikar ha iba nga tawo.",
        meaning: "Express your opinion. “Why is learning Waray important?”",
      },
      // From speaker questionnaire (Part 3), item #15: Narrate a short experience. “Tell a short story about a memorable experience.”
      // Open task: the text is the questionnaire's sample answer, exactly as
      // written; the meaning line shows the task. May be too long for the
      // speaking screen; speaker could shorten (speaker checklist).
      {
        id: "3",
        text: "Usa ka adlaw, kinadto kami han akon pamilya ha baybayon. Siyahan, nag-andam kami han amon mga gamit. Katapos hito, nag-uyag kami. Ha kataposan, inuli kami nga malipayon.",
        meaning: "Narrate a short experience. “Tell a short story about a memorable experience.”",
      },
      // From speaker questionnaire (Part 3), item #16: Respond to a situation. Situation: Your classmate does not understand an assignment and asks you for help. Offer assistance and ask which part they do not understand.
      // Open task: the text is the questionnaire's sample answer, exactly as
      // written; the meaning line shows the task. May be too long for the
      // speaking screen; speaker could shorten (speaker checklist).
      {
        id: "4",
        text: "Oo, mabulig ako ha imo. Ano nga bahin an diri mo nasasabtan?",
        meaning: "Respond to a situation. Situation: Your classmate does not understand an assignment and asks you for help. Offer assistance and ask which part they do not understand.",
      },
    ],
  },
  exampleSituation: {
    description: "This final assessment includes a short story about a day at school. It begins:",
    line: "Usa ka adlaw, sayo nga kinadto hi Ana ha eskwelahan.",
    translation: "One day, Ana went to school early.",
  },
  inferredFields: [
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
  ],
};
