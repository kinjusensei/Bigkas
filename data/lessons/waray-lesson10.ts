import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 10 — imported from "Lesson Plan.pdf", pages 789–804.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, fill-in, arrange, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson10.md.

export const warayLesson10: StructuredLesson = {
  lessonId: "waray_10",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 10,
  title: "Introducing Other People",
  level: "Beginner",
  unit: "Unit 3 – Basic Communication",
  estimatedDuration: "35–45 minutes",
  prerequisite: "Lessons 1–9",
  languageVariety: "Waray-Waray",
  intro: [
    "Introducing people is a common part of everyday communication. You may introduce a friend to your family, introduce a classmate to another student, or introduce a relative to someone you have just met.",
    "In Waray, you can use expressions such as \"Amo ini hi...\" and \"Hiya hi...\" when introducing or identifying someone.",
    "In this lesson, you will learn how to introduce other people, explain how you know them, and share simple information about them.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize common Waray expressions used when introducing other people.",
    "Introduce friends, family members, classmates, and acquaintances.",
    "Describe a person's basic relationship to them.",
    "Ask and answer simple questions about someone being introduced.",
    "Participate in a short conversation involving introductions.",
  ],
  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire, item #9.
      {
        id: 1,
        prompt: "Which Waray pronoun can refer to both “he” and “she”?",
        options: [
          { key: "A", text: "Ako" },
          { key: "B", text: "Ikaw", audioUrl: require("../../assets/audio/waray/ikaw.aac") },
          { key: "C", text: "Hiya", audioUrl: require("../../assets/audio/waray/L05 Hiya.aac") },
          { key: "D", text: "Hira" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire, item #10.
      // Option C "Mauyatom hiya." restored: the questionnaire's Part 2 (L20 #2)
      // gives "Mauyatom / Maduruto" as "hardworking", so it is a valid wrong
      // option here. Status: to confirm by a Waray speaker — the
      // questionnaire's Implementation Note asks for "Makisangkayon" to be
      // checked.
      {
        id: 2,
        prompt: "Which sentence means “She is friendly”?",
        options: [
          { key: "A", text: "Buotan hiya." },
          { key: "B", text: "Makisangkayon hiya." },
          { key: "C", text: "Mauyatom hiya." },
          { key: "D", text: "Malipayon hiya." },
        ],
        answerKey: "B",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate each English sentence into Waray.",
      items: [
        "This is my father.",
        "She is my friend.",
        "What is her name?",
        "He is kind.",
        "Do you know him?",
      ],
    },
    {
      title: "Introduce Someone",
      kind: "open",
      instructions: "Choose a person you know, such as a friend, family member, or classmate. Introduce that person in Waray using at least five sentences.\nInclude the following information:",
      items: [
        "The person's name.",
        "Your relationship with the person.",
        "One or two descriptions of the person.",
        "A simple statement about something you do together.",
      ],
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson10.md.
  matchActivity: {
    title: "Match the Vocabulary",
    instructions: "Match each Waray word or expression with its correct English meaning. There are extra answer choices.",
    // Status: to confirm by a Waray speaker. The questionnaire's
    // Implementation Note lists Amay/Tatay and Iroy/Nanay as alternatives;
    // the terms keep them as written.
    pairs: [
      { id: "1", term: "Sangkay", answer: "Friend" },
      { id: "2", term: "Iroy/Nanay", answer: "Mother" },
      { id: "3", term: "Bugto", answer: "Brother or sister", audioUrl: require("../../assets/audio/waray/L05 Bugto.aac") },
      { id: "4", term: "Klasmet", answer: "Classmate" },
      { id: "5", term: "Amay/Tatay", answer: "Father" },
    ],
    distractors: ["Teacher","Neighbor","Student"],
  },
  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire, item #2.
      {
        id: 1,
        prompt: "What does “Sangkay ko ini” mean?",
        options: [
          { key: "A", text: "This is my teacher." },
          { key: "B", text: "This is my friend." },
          { key: "C", text: "This is my mother." },
          { key: "D", text: "This is my classmate." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "Which Waray word means “brother or sister”?",
        options: [
          { key: "A", text: "Sangkay" },
          { key: "B", text: "Magurang" },
          { key: "C", text: "Bugto", audioUrl: require("../../assets/audio/waray/L05 Bugto.aac") },
          { key: "D", text: "Klasmet" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What does “Buotan hiya” mean?",
        options: [
          { key: "A", text: "He or she is kind." },
          { key: "B", text: "He or she is angry." },
          { key: "C", text: "He or she is young." },
          { key: "D", text: "He or she is tired." },
        ],
        answerKey: "A",
      },
    ],
  },
  // Same XP as Kapampangan Easy (60).
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      { section: "conversation", label: "Finish guided conversation", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 5 },
      { section: "sentences", label: "Complete sentence exercises", xp: 10 },
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      { section: "assessment", label: "Pass lesson assessment", xp: 15 },
    ],
    total: 60,
    badge: {"name":"People Introducer Badge","description":"Awarded after successfully completing the lesson assessment with at least 70%."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Introduce friends and family members in Waray.",
    "Identify people and describe their relationships.",
    "Share basic information about someone.",
    "Ask and answer simple questions about other people.",
    "Participate in short conversations involving introductions.",
    "Complete the vocabulary review.",
    "Study the useful phrases and lesson explanations.",
    "Finish the guided conversation and practice activities.",
    "Complete the lesson assessment.",
    "Obtain at least 70% to pass.",
    "Basic greetings and self-introduction.",
    "Common expressions and responses.",
    "Numbers and counting.",
    "Days, months, and time.",
    "Family members and relationships.",
    "Food and drinks.",
    "Colors and shapes.",
    "Animals and nature.",
    "Asking and answering simple questions.",
    "Introducing other people.",
  ],
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct word from the choices.",
    items: [
      // From speaker questionnaire, item #5.
      {
        id: "1",
        sentence: "______ ko ini.",
        hint: "This is my friend.",
        answer: "Sangkay",
        wordBank: ["Sangkay","Nanay","Bugto","Klasmet","Tatay","Maestra"],
      },
      // From speaker questionnaire, item #6.
      {
        id: "2",
        sentence: "Ano an iya ______?",
        hint: "What is his or her name?",
        answer: "ngaran",
        wordBank: ["ngaran","relasyon","adlaw","balay","sangkay","kinaiya"],
      },
    ],
  },
  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Waray: …").
  // Tiles are lower-case except names and days; the questionnaire's extra
  // words are the distractor tiles.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form the correct Waray sentence.",
    items: [
      // From speaker questionnaire, item #7.
      {
        id: "1",
        words: ["nanay","ko","ini"],
        answer: ["nanay","ko","ini"],
        display: "Nanay ko ini.",
        meaning: "This is my mother.",
        distractors: ["tatay","hiya","sangkay"],
      },
    ],
  },
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson10.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_10",
    phrases: [
      // From speaker questionnaire, item #8.
      // Alternative accepted response in the questionnaire: "Sangkay ko hiya. — He or she is my friend."
      // The speaking type has no field for it; listed in
      // docs/easy-mode-waray-questions.md and the speaker checklist.
      {
        id: "1",
        text: "Sangkay ko ini.",
        meaning: "This is my friend.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Introducing a Friend.",
    lead: "You can begin by saying:",
    line: "Ben, pakilala ko ha imo an akon sangkay.",
    translation: "Ben, let me introduce my friend to you.",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Tawo",
      meaning: "Person",
      pronunciation: "TAH-woh",
      usage: "From this lesson's word list: people and relationships.",
    },
    {
      term: "Sangkay",
      meaning: "Friend",
      pronunciation: "SAHNG-kai",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "A",
          text: "Ben, pakilala ko ha imo an akon sangkay.",
          translation: "Ben, let me introduce my friend to you.",
        },
        {
          speaker: "B",
          text: "Sige.",
          translation: "Okay.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Sangkay.aac"),
    },
    {
      term: "Pamilya",
      meaning: "Family",
      pronunciation: "pah-MEEL-yah",
      usage: "From this lesson's word list: people and relationships.",
      audioUrl: require("../../assets/audio/waray/pamilya.aac"),
    },
    {
      term: "Tatay",
      meaning: "Father",
      pronunciation: "TAH-tai",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "",
          text: "Tatay ko ini.",
          translation: "This is my father.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Tatay.aac"),
    },
    {
      term: "Nanay",
      meaning: "Mother",
      pronunciation: "NAH-nai",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "A",
          text: "Hin-o ini?",
          translation: "Who is this?",
        },
        {
          speaker: "B",
          text: "Nanay ko ini.",
          translation: "This is my mother.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Nanay.aac"),
    },
    {
      term: "Bugto",
      meaning: "Brother / Sister",
      pronunciation: "BOOG-toh",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "",
          text: "Bugto ko ini.",
          translation: "This is my brother/sister. / This is my brother or sister.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L30 Bugto.aac"),
    },
    {
      term: "Magurang",
      meaning: "Older sibling",
      pronunciation: "mah-GOO-rahng",
      usage: "From this lesson's word list: people and relationships.",
      audioUrl: require("../../assets/audio/Lesson Waray/magurang.aac"),
    },
    {
      term: "Manghod",
      meaning: "Younger sibling",
      pronunciation: "MAHNG-hod",
      usage: "From this lesson's word list: people and relationships.",
      audioUrl: require("../../assets/audio/Lesson Waray/manghod.aac"),
    },
    {
      term: "Lolo",
      meaning: "Grandfather",
      pronunciation: "LOH-loh",
      usage: "From this lesson's word list: people and relationships.",
      audioUrl: require("../../assets/audio/Lesson Waray/lolo.aac"),
    },
    {
      term: "Lola",
      meaning: "Grandmother",
      pronunciation: "LOH-lah",
      usage: "From this lesson's word list: people and relationships.",
      audioUrl: require("../../assets/audio/Lesson Waray/lola.aac"),
    },
    {
      term: "Klasmet",
      meaning: "Classmate",
      pronunciation: "KLAHS-met",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "A",
          text: "Kilala ko hiya.",
          translation: "I know him.",
        },
        {
          speaker: "B",
          text: "Oo, klasmet naton hiya.",
          translation: "Yes, he is our classmate.",
        },
      ],
    },
    {
      term: "Maestro / Maestra",
      meaning: "Teacher",
      pronunciation: "mah-ES-troh / mah-ES-trah",
      usage: "From this lesson's word list: people and relationships.",
      example: [
        {
          speaker: "",
          text: "Maestra ko hiya.",
          translation: "She is my teacher.",
        },
      ],
    },
    {
      term: "Estudyante",
      meaning: "Student",
      pronunciation: "es-too-DYAHN-teh",
      usage: "From this lesson's word list: people and relationships.",
    },
    {
      term: "Siring-balay",
      meaning: "Neighbor",
      pronunciation: "SEE-ring BAH-lai",
      usage: "From this lesson's word list: people and relationships.",
    },
    {
      term: "Pariente",
      meaning: "Relative",
      pronunciation: "pah-RYEN-teh",
      usage: "From this lesson's word list: people and relationships.",
    },
    {
      term: "Ini",
      meaning: "This",
      pronunciation: "EE-nee",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Sige.",
          translation: "Okay.",
        },
        {
          speaker: "B",
          text: "Sangkay ko ini hi Maria.",
          translation: "This is my friend Maria.",
        },
      ],
    },
    {
      term: "Ito",
      meaning: "That",
      pronunciation: "EE-toh",
      usage: "Used when introducing people.",
    },
    {
      term: "Hiya",
      meaning: "He / She",
      pronunciation: "HEE-yah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Hin-o an lalaki nga imo kaupod?",
          translation: "Who is the boy with you?",
        },
        {
          speaker: "B",
          text: "Sangkay ko hiya nga hi Daniel.",
          translation: "He is my friend, Daniel.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/hiya.aac"),
    },
    {
      term: "Akon",
      meaning: "My",
      pronunciation: "AH-kohn",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga adlaw!",
          translation: "Good day!",
        },
        {
          speaker: "B",
          text: "Maupay nga adlaw! Ben an akon ngaran.",
          translation: "Good day! My name is Ben.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/akon.aac"),
    },
    {
      term: "Imo",
      meaning: "Your",
      pronunciation: "EE-moh",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Ben, pakilala ko ha imo an akon sangkay.",
          translation: "Ben, let me introduce my friend to you.",
        },
        {
          speaker: "B",
          text: "Sige.",
          translation: "Okay.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/imo.aac"),
    },
    {
      term: "Iya",
      meaning: "His / Her",
      pronunciation: "EE-yah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Nanay ko ini.",
          translation: "This is my mother.",
        },
        {
          speaker: "B",
          text: "Ano an iya ngaran?",
          translation: "What is her name?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/iya.aac"),
    },
    {
      term: "Amon",
      meaning: "Our (exclusive)",
      pronunciation: "AH-mohn",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/amon.aac"),
    },
    {
      term: "Aton",
      meaning: "Our (inclusive)",
      pronunciation: "AH-tohn",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/aton.aac"),
    },
    {
      term: "Ira",
      meaning: "Their",
      pronunciation: "EE-rah",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/ira.aac"),
    },
    {
      term: "Ngaran",
      meaning: "Name",
      pronunciation: "NGAH-rahn",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga adlaw! Ben an akon ngaran.",
          translation: "Good day! My name is Ben.",
        },
        {
          speaker: "B",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Ngaran.aac"),
    },
    {
      term: "Gihapon",
      meaning: "Also",
      pronunciation: "gee-HAH-pohn",
      usage: "Used when introducing people.",
    },
    {
      term: "Mag-upod",
      meaning: "Together",
      pronunciation: "mahg-OO-pod",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/waray/L11 Mag-upod.aac"),
    },
    {
      term: "Kilala",
      meaning: "Know / Be familiar with",
      pronunciation: "kee-LAH-lah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Buotan ngan maduruto hiya.",
          translation: "He is kind and hardworking.",
        },
        {
          speaker: "B",
          text: "Kilala ko hiya.",
          translation: "I know him.",
        },
      ],
    },
    {
      term: "Buotan",
      meaning: "Kind",
      pronunciation: "boo-OH-tahn",
      usage: "From this lesson's word list: descriptive words.",
      example: [
        {
          speaker: "A",
          text: "Ano an iya kinaiya?",
          translation: "What is his personality like?",
        },
        {
          speaker: "B",
          text: "Buotan ngan maduruto hiya.",
          translation: "He is kind and hardworking.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L10 Buotan.aac"),
    },
    {
      term: "Mahigalaon",
      meaning: "Friendly",
      pronunciation: "mah-hee-gah-LAH-ohn",
      usage: "From this lesson's word list: descriptive words.",
      example: [
        {
          speaker: "",
          text: "Mahigalaon hiya.",
          translation: "She is friendly. / He or she is friendly.",
        },
      ],
    },
    {
      term: "Mabination",
      meaning: "Helpful",
      pronunciation: "mah-bee-nah-TEE-ohn",
      usage: "From this lesson's word list: descriptive words.",
    },
    {
      term: "Makalilipay",
      meaning: "Funny",
      pronunciation: "mah-kah-lee-lee-PAI",
      usage: "From this lesson's word list: descriptive words.",
    },
    {
      term: "Maabilidad",
      meaning: "Intelligent",
      pronunciation: "mah-ah-ah-bee-lee-DAHD",
      usage: "From this lesson's word list: descriptive words.",
    },
    {
      term: "Maduruto",
      meaning: "Hardworking",
      pronunciation: "mah-doo-ROO-toh",
      usage: "From this lesson's word list: descriptive words.",
      example: [
        {
          speaker: "A",
          text: "Ano an iya kinaiya?",
          translation: "What is his personality like?",
        },
        {
          speaker: "B",
          text: "Buotan ngan maduruto hiya.",
          translation: "He is kind and hardworking.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L10 Maduruto.aac"),
    },
    {
      term: "Bata",
      meaning: "Young",
      pronunciation: "BAH-tah",
      usage: "From this lesson's word list: descriptive words.",
    },
    {
      term: "Lagas",
      meaning: "Old / Elderly",
      pronunciation: "lah-GAHS",
      usage: "From this lesson's word list: descriptive words.",
    },
    {
      term: "Malipayon",
      meaning: "Happy",
      pronunciation: "mah-lee-pah-YOHN",
      usage: "From this lesson's word list: descriptive words.",
      example: [
        {
          speaker: "",
          text: "Malipayon hiya.",
          translation: "He or she is happy.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L10 Malipayon.aac"),
    },
    {
      term: "Matahom",
      meaning: "Beautiful",
      pronunciation: "mah-tah-HOHM",
      usage: "From this lesson's word list: descriptive words.",
      audioUrl: require("../../assets/audio/waray/matahom.aac"),
    },
  ],
  greetings: [
    {
      term: "Ini",
      meaning: "This",
      pronunciation: "EE-nee",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Sige.",
          translation: "Okay.",
        },
        {
          speaker: "B",
          text: "Sangkay ko ini hi Maria.",
          translation: "This is my friend Maria.",
        },
      ],
    },
    {
      term: "Ito",
      meaning: "That",
      pronunciation: "EE-toh",
      usage: "Used when introducing people.",
    },
    {
      term: "Hiya",
      meaning: "He / She",
      pronunciation: "HEE-yah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Hin-o an lalaki nga imo kaupod?",
          translation: "Who is the boy with you?",
        },
        {
          speaker: "B",
          text: "Sangkay ko hiya nga hi Daniel.",
          translation: "He is my friend, Daniel.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/hiya.aac"),
    },
    {
      term: "Akon",
      meaning: "My",
      pronunciation: "AH-kohn",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga adlaw!",
          translation: "Good day!",
        },
        {
          speaker: "B",
          text: "Maupay nga adlaw! Ben an akon ngaran.",
          translation: "Good day! My name is Ben.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/akon.aac"),
    },
    {
      term: "Imo",
      meaning: "Your",
      pronunciation: "EE-moh",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Ben, pakilala ko ha imo an akon sangkay.",
          translation: "Ben, let me introduce my friend to you.",
        },
        {
          speaker: "B",
          text: "Sige.",
          translation: "Okay.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/imo.aac"),
    },
    {
      term: "Iya",
      meaning: "His / Her",
      pronunciation: "EE-yah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Nanay ko ini.",
          translation: "This is my mother.",
        },
        {
          speaker: "B",
          text: "Ano an iya ngaran?",
          translation: "What is her name?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/iya.aac"),
    },
    {
      term: "Amon",
      meaning: "Our (exclusive)",
      pronunciation: "AH-mohn",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/amon.aac"),
    },
    {
      term: "Aton",
      meaning: "Our (inclusive)",
      pronunciation: "AH-tohn",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/aton.aac"),
    },
    {
      term: "Ira",
      meaning: "Their",
      pronunciation: "EE-rah",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/Lesson Waray/ira.aac"),
    },
    {
      term: "Ngaran",
      meaning: "Name",
      pronunciation: "NGAH-rahn",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Maupay nga adlaw! Ben an akon ngaran.",
          translation: "Good day! My name is Ben.",
        },
        {
          speaker: "B",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L01 Ngaran.aac"),
    },
    {
      term: "Gihapon",
      meaning: "Also",
      pronunciation: "gee-HAH-pohn",
      usage: "Used when introducing people.",
    },
    {
      term: "Mag-upod",
      meaning: "Together",
      pronunciation: "mahg-OO-pod",
      usage: "Used when introducing people.",
      audioUrl: require("../../assets/audio/waray/L11 Mag-upod.aac"),
    },
    {
      term: "Kilala",
      meaning: "Know / Be familiar with",
      pronunciation: "kee-LAH-lah",
      usage: "Used when introducing people.",
      example: [
        {
          speaker: "A",
          text: "Buotan ngan maduruto hiya.",
          translation: "He is kind and hardworking.",
        },
        {
          speaker: "B",
          text: "Kilala ko hiya.",
          translation: "I know him.",
        },
      ],
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Saying How You Know Someone",
      pattern: "Relationship + ko ini.",
      examples: [
        "Sangkay ko ini.",
        "Nanay ko ini.",
        "Tatay ko ini.",
      ],
    },
    {
      label: "Pattern 2: Saying Someone’s Name",
      pattern: "Name + an iya ngaran.",
      examples: [
        "Juan an iya ngaran.",
        "Ana an iya ngaran.",
        "Maria an iya ngaran.",
      ],
    },
    {
      label: "Pattern 3: Describing Someone",
      pattern: "Description + hiya.",
      examples: [
        "Buotan hiya.",
        "Mahigalaon hiya.",
        "Malipayon hiya.",
      ],
    },
  ],
  sentences: [
    {
      text: "Sangkay ko ini.",
      meaning: "This is my friend.",
      pronunciation: "SAHNG-kai koh EE-nee",
    },
    {
      text: "Nanay ko ini.",
      meaning: "This is my mother.",
      pronunciation: "NAH-nai koh EE-nee",
    },
    {
      text: "Tatay ko ini.",
      meaning: "This is my father.",
      pronunciation: "TAH-tai koh EE-nee",
    },
    {
      text: "Bugto ko ini.",
      meaning: "This is my brother/sister. / This is my brother or sister.",
      pronunciation: "BOOG-toh koh EE-nee",
    },
    {
      text: "Sangkay ko hiya.",
      meaning: "He is my friend. / He or she is my friend. / He or she is my friend.",
      pronunciation: "SAHNG-kai koh HEE-yah",
    },
    {
      text: "Bugto ko hiya.",
      meaning: "She is my sister. / He or she is my sibling.",
      pronunciation: "BOOG-toh koh HEE-yah",
    },
    {
      text: "Juan an iya ngaran.",
      meaning: "His name is Juan.",
      pronunciation: "HOO-ahn ahn EE-yah NGAH-rahn",
    },
    {
      text: "Ana an iya ngaran.",
      meaning: "Her name is Ana.",
      pronunciation: "AH-nah ahn EE-yah NGAH-rahn",
    },
    {
      text: "Klasmet ko hiya.",
      meaning: "He is my classmate. / He or she is my classmate.",
      pronunciation: "KLAHS-met koh HEE-yah",
    },
    {
      text: "Maestra ko hiya.",
      meaning: "She is my teacher.",
      pronunciation: "mah-ES-trah koh HEE-yah",
    },
    {
      text: "Buotan hiya.",
      meaning: "He is kind. / He or she is kind.",
      pronunciation: "boo-OH-tahn HEE-yah",
    },
    {
      text: "Mahigalaon hiya.",
      meaning: "She is friendly. / He or she is friendly.",
      pronunciation: "mah-hee-gah-LAH-ohn HEE-yah",
    },
    {
      text: "Kilala mo ba hiya?",
      meaning: "Do you know him/her? / Do you know him or her?",
      pronunciation: "kee-LAH-lah moh bah HEE-yah",
    },
    {
      text: "Oo, kilala ko hiya.",
      meaning: "Yes, I know him/her. / Yes, I know him or her.",
      pronunciation: "oh-OH kee-LAH-lah koh HEE-yah",
    },
    {
      text: "Diri ko hiya kilala.",
      meaning: "I don't know him/her.",
      pronunciation: "DEE-ree koh HEE-yah kee-LAH-lah",
    },
    {
      text: "Nalilipay ako nga makilala ka.",
      meaning: "Nice to meet you.",
      pronunciation: "nah-lee-lee-PAI AH-koh ngah mah-kee-LAH-lah kah",
      audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
    },
    {
      text: "Maria an ngaran han akon nanay.",
      meaning: "My mother's name is Maria.",
    },
    {
      text: "Maduruto hiya.",
      meaning: "He or she is hardworking.",
    },
    {
      text: "Malipayon hiya.",
      meaning: "He or she is happy.",
    },
    {
      text: "Hin-o hiya?",
      meaning: "Who is he or she?",
    },
    {
      text: "Ano an iya ngaran?",
      meaning: "What is his or her name?",
    },
    {
      text: "Ano an iyo relasyon?",
      meaning: "What is your relationship?",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Introducing a Friend",
      lines: [
        {
          speaker: "Ana",
          text: "Ben, pakilala ko ha imo an akon sangkay.",
          translation: "Ben, let me introduce my friend to you.",
        },
        {
          speaker: "Ben",
          text: "Sige.",
          translation: "Okay.",
          audioUrl: require("../../assets/audio/Lesson Waray/sige.aac"),
        },
        {
          speaker: "Ana",
          text: "Sangkay ko ini hi Maria.",
          translation: "This is my friend Maria.",
        },
        {
          speaker: "Maria",
          text: "Maupay nga adlaw!",
          translation: "Good day!",
        },
        {
          speaker: "Ben",
          text: "Maupay nga adlaw! Ben an akon ngaran.",
          translation: "Good day! My name is Ben.",
        },
        {
          speaker: "Maria",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
          audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
        },
      ],
      situation: "Ana and Ben and Maria: Introducing a Friend.",
    },
    {
      title: "Conversation B: Introducing a Family Member",
      lines: [
        {
          speaker: "Carlo",
          text: "Hin-o ini?",
          translation: "Who is this?",
        },
        {
          speaker: "Mia",
          text: "Nanay ko ini.",
          translation: "This is my mother.",
        },
        {
          speaker: "Carlo",
          text: "Ano an iya ngaran?",
          translation: "What is her name?",
        },
        {
          speaker: "Mia",
          text: "Maria an iya ngaran.",
          translation: "Her name is Maria.",
        },
        {
          speaker: "Carlo",
          text: "Maupay nga adlaw, Maria!",
          translation: "Good day, Maria!",
        },
        {
          speaker: "Maria",
          text: "Maupay nga adlaw!",
          translation: "Good day!",
        },
      ],
      situation: "Carlo and Mia and Maria: Introducing a Family Member.",
    },
    {
      title: "Conversation C: Talking About a Classmate",
      lines: [
        {
          speaker: "Liza",
          text: "Hin-o an lalaki nga imo kaupod?",
          translation: "Who is the boy with you?",
        },
        {
          speaker: "Mark",
          text: "Sangkay ko hiya nga hi Daniel.",
          translation: "He is my friend, Daniel.",
        },
        {
          speaker: "Liza",
          text: "Ano an iya kinaiya?",
          translation: "What is his personality like?",
        },
        {
          speaker: "Mark",
          text: "Buotan ngan maduruto hiya.",
          translation: "He is kind and hardworking.",
        },
        {
          speaker: "Liza",
          text: "Kilala ko hiya.",
          translation: "I know him.",
        },
        {
          speaker: "Mark",
          text: "Oo, klasmet naton hiya.",
          translation: "Yes, he is our classmate.",
        },
      ],
      situation: "Liza and Mark: Talking About a Classmate.",
    },
  ],
  languageNotes: [
    {
      title: "A. Introducing Someone",
      body: [
        "When introducing a person, learners can identify the person and explain their relationship to them.",
      ],
      examples: [
        {
          text: "Sangkay ko ini.",
          meaning: "This is my friend.",
        },
        {
          text: "Nanay ko ini.",
          meaning: "This is my mother.",
        },
        {
          text: "Tatay ko ini.",
          meaning: "This is my father.",
        },
        {
          text: "Bugto ko ini.",
          meaning: "This is my brother or sister.",
        },
      ],
    },
    {
      title: "A. Introducing Someone",
      body: [
        "The word ko indicates possession or relationship to the speaker in these examples.",
      ],
    },
    {
      title: "B. Identifying a Person",
      body: [
        "Use hiya when referring to a person who is being discussed.",
      ],
      examples: [
        {
          text: "Sangkay ko hiya.",
          meaning: "He or she is my friend.",
        },
        {
          text: "Klasmet ko hiya.",
          meaning: "He or she is my classmate.",
        },
        {
          text: "Maestra ko hiya.",
          meaning: "She is my teacher.",
        },
      ],
    },
    {
      title: "B. Identifying a Person",
      body: [
        "Waray commonly uses the same pronoun, hiya, for both he and she. The person's identity or the surrounding conversation helps clarify who is being discussed.",
      ],
    },
    {
      title: "C. Sharing Someone's Name",
      body: [
        "When introducing a person by name, use a simple sentence identifying their name.",
      ],
      examples: [
        {
          text: "Juan an iya ngaran.",
          meaning: "His name is Juan.",
        },
        {
          text: "Ana an iya ngaran.",
          meaning: "Her name is Ana.",
        },
        {
          text: "Maria an ngaran han akon nanay.",
          meaning: "My mother's name is Maria.",
        },
      ],
    },
    {
      title: "D. Describing Other People",
      body: [
        "You can add simple descriptions when introducing someone.",
      ],
      examples: [
        {
          text: "Buotan hiya.",
          meaning: "He or she is kind.",
        },
        {
          text: "Mahigalaon hiya.",
          meaning: "He or she is friendly.",
        },
        {
          text: "Maduruto hiya.",
          meaning: "He or she is hardworking.",
        },
        {
          text: "Malipayon hiya.",
          meaning: "He or she is happy.",
        },
      ],
    },
    {
      title: "D. Describing Other People",
      body: [
        "Descriptions provide additional information and help make introductions more meaningful.",
      ],
    },
    {
      title: "E. Asking About Someone",
      body: [
        "You can ask questions to learn more about a person.",
      ],
      examples: [
        {
          text: "Hin-o hiya?",
          meaning: "Who is he or she?",
        },
        {
          text: "Ano an iya ngaran?",
          meaning: "What is his or her name?",
        },
        {
          text: "Kilala mo ba hiya?",
          meaning: "Do you know him or her?",
        },
        {
          text: "Ano an iyo relasyon?",
          meaning: "What is your relationship?",
        },
      ],
    },
    {
      title: "E. Asking About Someone",
      body: [
        "Possible responses:",
      ],
      examples: [
        {
          text: "Sangkay ko hiya.",
          meaning: "He or she is my friend.",
        },
        {
          text: "Juan an iya ngaran.",
          meaning: "His name is Juan.",
        },
        {
          text: "Oo, kilala ko hiya.",
          meaning: "Yes, I know him or her.",
        },
        {
          text: "Bugto ko hiya.",
          meaning: "He or she is my sibling.",
        },
      ],
    },
    {
      title: "Useful Phrases and Sentences",
      body: [
        "Study these expressions for introducing people and describing relationships.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pattern",
    "fill-in",
    "arrange",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
