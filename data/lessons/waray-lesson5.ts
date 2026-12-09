import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 5 — imported from "Lesson Plan.pdf", pages 715–728.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pronunciation, pattern, fill-in, arrange, fourth option, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Easy mode: the activities (matching, multiple choice, fill in the blanks,
// arrange the words, speaking, assessment) are from the Waray speaker
// questionnaire, Part 1 – Easy (docs/waray/Waray Questionnaire.pdf), copied
// exactly; each is marked "// From speaker questionnaire, item #N". The
// inferred drafts they replaced are in docs/easy-mode-removed/waray-lesson5.md.

export const warayLesson5: StructuredLesson = {
  lessonId: "waray_5",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 5,
  title: "Family Members and Relationships",
  level: "Beginner",
  unit: "Unit 2 – Everyday Vocabulary",
  estimatedDuration: "30–40 minutes",
  prerequisite: "Lessons 1–4",
  intro: [
    "Family is an important part of everyday life. When meeting someone, people often talk about their parents, siblings, grandparents, and other relatives.",
    "In this lesson, you will learn common Waray words for family members and practice using them in simple conversations. You will also learn how to introduce your relatives and explain how they are related to you.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common family members in Waray.",
    "Recognize words used to describe family relationships.",
    "Introduce family members using simple Waray sentences.",
    "Ask and answer basic questions about someone's family.",
    "Describe the size and relationships of their family.",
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
        prompt: "What does \"Pira an imo bugto?\" mean?",
        options: [
          { key: "A", text: "Who is your father?" },
          { key: "B", text: "How many siblings do you have?" },
          { key: "C", text: "Where is your family?" },
          { key: "D", text: "Who is your grandmother?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #10.
      {
        id: 2,
        prompt: "How do you say \"I love my family\" in Waray?",
        options: [
          { key: "A", text: "Hinigugma ko an akon pamilya." },
          { key: "B", text: "Makadto ako buwas." },
          { key: "C", text: "Pira na an oras?" },
          { key: "D", text: "Amo ini an akon balay." },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following sentences into Waray.",
      items: [
        "This is my mother.",
        "I have one brother.",
        "Do you have siblings?",
        "My family lives in Samar.",
        "I love my family.",
      ],
    },
    {
      title: "Introduce Your Family",
      kind: "open",
      instructions: "Imagine that you are introducing your family to a new friend. Complete the following statements in Waray.",
      items: [
        "This is my family: __________",
        "This is my father: __________",
        "This is my mother: __________",
        "I have __________ siblings.",
        "My family lives in __________.",
      ],
      note: "You may use your actual family information or create an imaginary family for this activity.",
    },
  ],
  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (docs/waray/Waray Questionnaire.pdf), item #1: the pairs
  // follow its answer key's letters; its unused Column B options are the
  // distractors. The items replaced are in docs/easy-mode-removed/waray-lesson5.md.
  matchActivity: {
    title: "Match the Family Members",
    instructions: "Match each English family member with its correct Waray equivalent.",
    // Answers "Amay / Tatay" and "Iroy / Nanay" kept exactly as written.
    pairs: [
      { id: "1", term: "Father", answer: "Amay / Tatay" },
      { id: "2", term: "Mother", answer: "Iroy / Nanay" },
      { id: "3", term: "Brother", answer: "Bugto nga lalaki" },
      { id: "4", term: "Grandmother", answer: "Lola" },
      { id: "5", term: "Younger sibling", answer: "Manghod" },
    ],
    distractors: ["Tiyo","Magurang","Patod","Pamilya"],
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
        prompt: "What is the Waray word for family?",
        options: [
          { key: "A", text: "Balay" },
          { key: "B", text: "Pamilya", audioUrl: require("../../assets/audio/waray/L05 Pamilya.aac") },
          { key: "C", text: "Bugto", audioUrl: require("../../assets/audio/waray/L05 Bugto.aac") },
          { key: "D", text: "Kapamilya" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #3.
      {
        id: 2,
        prompt: "What does \"Magurang\" mean?",
        options: [
          { key: "A", text: "Younger sibling" },
          { key: "B", text: "Older sibling" },
          { key: "C", text: "Grandfather" },
          { key: "D", text: "Cousin" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire, item #4.
      {
        id: 3,
        prompt: "What does \"Akon\" mean?",
        options: [
          { key: "A", text: "Your" },
          { key: "B", text: "Their" },
          { key: "C", text: "My" },
          { key: "D", text: "His or her" },
        ],
        answerKey: "C",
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
    badge: {"name":"Family Explorer Badge","description":"Awarded to learners who successfully identify family members and use basic Waray expressions to describe family relationships."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Identify common immediate and extended family members in Waray.",
    "Recognize basic family relationship vocabulary.",
    "Introduce their parents, siblings, and relatives.",
    "Ask and answer simple questions about family members.",
    "Use possessive words such as akon, imo, and iya in basic sentences.",
  ],
  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own choices from the questionnaire.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Complete the sentence using the correct word from the choices.",
    items: [
      // From speaker questionnaire, item #5.
      // Status: developer-added hint, to confirm (the questionnaire has none;
      // without it another chip could also fit).
      {
        id: "1",
        sentence: "Amo ini an __________ amay.",
        hint: "This is my father.",
        answer: "akon",
        wordBank: ["akon","imo","ira","iya","amon","aton"],
      },
      // From speaker questionnaire, item #6.
      // Status: developer-added hint, to confirm (the questionnaire has none;
      // without it another chip could also fit).
      {
        id: "2",
        sentence: "May duha ako nga __________.",
        hint: "I have two siblings.",
        answer: "bugto",
        wordBank: ["bulan","bugto","adlaw","pamilya","balay","tuig"],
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
        words: ["amo","ini","an","akon","pamilya"],
        answer: ["amo","ini","an","akon","pamilya"],
        display: "Amo ini an akon pamilya.",
        meaning: "This is my family.",
        distractors: ["balay"],
      },
    ],
  },
  // Speaking (Easy mode: 1 phrase, the speaker questionnaire's item #8).
  // The phrases replaced are in docs/easy-mode-removed/waray-lesson5.md.
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_5",
    phrases: [
      // From speaker questionnaire, item #8.
      {
        id: "1",
        text: "Amo ini an akon nanay.",
        meaning: "This is my mother.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Introducing Family Members.",
    lead: "You can begin by saying:",
    line: "Hin-o ini?",
    translation: "Who is this?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Pamilya",
      meaning: "Family",
      pronunciation: "pa-MIL-ya",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "A",
          text: "Amo ini an akon tatay.",
          translation: "This is my father.",
        },
        {
          speaker: "B",
          text: "Maupay an imo pamilya.",
          translation: "Your family is lovely.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Pamilya.aac"),
    },
    {
      term: "Tatay",
      meaning: "Father",
      pronunciation: "TA-tay",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "A",
          text: "Hin-o liwat ini?",
          translation: "Who is this one?",
        },
        {
          speaker: "B",
          text: "Amo ini an akon tatay.",
          translation: "This is my father.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Tatay.aac"),
    },
    {
      term: "Nanay",
      meaning: "Mother",
      pronunciation: "NA-nay",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "A",
          text: "Hin-o ini?",
          translation: "Who is this?",
        },
        {
          speaker: "B",
          text: "Amo ini an akon nanay.",
          translation: "This is my mother.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Nanay.aac"),
    },
    {
      term: "Kag-anak",
      meaning: "Parents",
      pronunciation: "kag-A-nak",
      usage: "From this lesson's word list: immediate family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/kag-anak.aac"),
    },
    {
      term: "Anak nga lalaki",
      meaning: "Son",
      pronunciation: "A-nak nga la-LA-ki",
      usage: "From this lesson's word list: immediate family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/anak nga lalaki.aac"),
    },
    {
      term: "Anak nga babaye",
      meaning: "Daughter",
      pronunciation: "A-nak nga ba-BA-ye",
      usage: "From this lesson's word list: immediate family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/anak nga babaye.aac"),
    },
    {
      term: "Anak",
      meaning: "Child",
      pronunciation: "A-nak",
      usage: "From this lesson's word list: immediate family members.",
    },
    {
      term: "Mga anak",
      meaning: "Children",
      pronunciation: "ma-NGA A-nak",
      usage: "From this lesson's word list: immediate family members.",
    },
    {
      term: "Bugto nga lalaki",
      meaning: "Brother",
      pronunciation: "BUG-to nga la-LA-ki",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "",
          text: "May usa ako nga bugto nga lalaki.",
          translation: "I have one brother.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/bugto nga lalaki.aac"),
    },
    {
      term: "Bugto nga babaye",
      meaning: "Sister",
      pronunciation: "BUG-to nga ba-BA-ye",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "",
          text: "May usa ako nga bugto nga babaye.",
          translation: "I have one sister.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/bugto nga babaye.aac"),
    },
    {
      term: "Bugto",
      meaning: "Sibling",
      pronunciation: "BUG-to",
      usage: "From this lesson's word list: immediate family members.",
      example: [
        {
          speaker: "A",
          text: "May bugto ka ba?",
          translation: "Do you have siblings?",
        },
        {
          speaker: "B",
          text: "Oo, may duha ako nga bugto.",
          translation: "Yes, I have two siblings.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L05 Bugto.aac"),
    },
    {
      term: "Magurang",
      meaning: "Older sibling",
      pronunciation: "ma-GOO-rang",
      usage: "From this lesson's word list: immediate family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/magurang.aac"),
    },
    {
      term: "Manghod",
      meaning: "Younger sibling",
      pronunciation: "MANG-hod",
      usage: "From this lesson's word list: immediate family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/manghod.aac"),
    },
    {
      term: "Lolo",
      meaning: "Grandfather",
      pronunciation: "LO-lo",
      usage: "From this lesson's word list: extended family members.",
      example: [
        {
          speaker: "",
          text: "Amo ini an akon lolo.",
          translation: "This is my grandfather.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/lolo.aac"),
    },
    {
      term: "Lola",
      meaning: "Grandmother",
      pronunciation: "LO-la",
      usage: "From this lesson's word list: extended family members.",
      example: [
        {
          speaker: "",
          text: "Amo ini an akon lola.",
          translation: "This is my grandmother.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/lola.aac"),
    },
    {
      term: "Lolo ngan Lola",
      meaning: "Grandparents",
      pronunciation: "LO-lo ngan LO-la",
      usage: "From this lesson's word list: extended family members.",
    },
    {
      term: "Tiyo",
      meaning: "Uncle",
      pronunciation: "TI-yo",
      usage: "From this lesson's word list: extended family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/tiyo.aac"),
    },
    {
      term: "Tiya",
      meaning: "Aunt",
      pronunciation: "TI-ya",
      usage: "From this lesson's word list: extended family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/tiya.aac"),
    },
    {
      term: "Ig-agaw",
      meaning: "Cousin",
      pronunciation: "ig-A-gaw",
      usage: "From this lesson's word list: extended family members.",
    },
    {
      term: "Sobrino",
      meaning: "Nephew",
      pronunciation: "so-BRI-no",
      usage: "From this lesson's word list: extended family members.",
    },
    {
      term: "Sobrina",
      meaning: "Niece",
      pronunciation: "so-BRI-na",
      usage: "From this lesson's word list: extended family members.",
    },
    {
      term: "Apo",
      meaning: "Grandchild",
      pronunciation: "A-po",
      usage: "From this lesson's word list: extended family members.",
      audioUrl: require("../../assets/audio/Lesson Waray/apo.aac"),
    },
    {
      term: "Pariente",
      meaning: "Relative",
      pronunciation: "pa-RYEN-te",
      usage: "From this lesson's word list: extended family members.",
    },
    {
      term: "Bana",
      meaning: "Husband",
      pronunciation: "BA-na",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Asawa",
      meaning: "Wife",
      pronunciation: "a-SA-wa",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/asawa.aac"),
    },
    {
      term: "Kasado",
      meaning: "Married",
      pronunciation: "ka-SA-do",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Solo",
      meaning: "Single / Unmarried",
      pronunciation: "SO-lo",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Kapamilya",
      meaning: "Family member",
      pronunciation: "ka-pa-MIL-ya",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/kapamilya.aac"),
    },
    {
      term: "Hinigugma",
      meaning: "Love",
      pronunciation: "hi-ni-GUG-ma",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "",
          text: "Hinigugma ko an akon pamilya.",
          translation: "I love my family.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/hinigugma.aac"),
    },
    {
      term: "Higugmaon",
      meaning: "To love",
      pronunciation: "hi-gug-MA-on",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Balay",
      meaning: "Home",
      pronunciation: "ba-LAY",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "",
          text: "Mag-upod kami ha balay.",
          translation: "We are together at home.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/balay.aac"),
    },
    {
      term: "Mag-upod",
      meaning: "Together",
      pronunciation: "mag-U-pod",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "A",
          text: "Nag-uukoy kami ha Samar.",
          translation: "We live in Samar.",
        },
        {
          speaker: "B",
          text: "Maupay nga mag-upod an pamilya.",
          translation: "It is nice for the family to be together.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L11 Mag-upod.aac"),
    },
    {
      term: "Akon",
      meaning: "My",
      pronunciation: "a-kon",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "A",
          text: "Amo ini an akon nanay.",
          translation: "This is my mother.",
        },
        {
          speaker: "B",
          text: "Hin-o liwat ini?",
          translation: "Who is this one?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/akon.aac"),
    },
    {
      term: "Imo",
      meaning: "Your",
      pronunciation: "i-mo",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "A",
          text: "Amo ini an akon tatay.",
          translation: "This is my father.",
        },
        {
          speaker: "B",
          text: "Maupay an imo pamilya.",
          translation: "Your family is lovely.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/imo.aac"),
    },
    {
      term: "Iya",
      meaning: "His / Her",
      pronunciation: "EE-yah",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "",
          text: "Iya bugto",
          translation: "His/Her sibling",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/iya.aac"),
    },
    {
      term: "Amon",
      meaning: "Our (excluding the listener)",
      pronunciation: "AH-mohn",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "A",
          text: "Damo ba kamo ha pamilya?",
          translation: "Are there many of you in the family?",
        },
        {
          speaker: "B",
          text: "Oo, dako an amon pamilya.",
          translation: "Yes, our family is big.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/amon.aac"),
    },
    {
      term: "Aton",
      meaning: "Our (including the listener)",
      pronunciation: "AH-tohn",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "",
          text: "Aton pamilya",
          translation: "Our family (including you)",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/aton.aac"),
    },
    {
      term: "Ira",
      meaning: "Their",
      pronunciation: "EE-rah",
      usage: "From the language note \"Important Grammar: My and Your\".",
      example: [
        {
          speaker: "",
          text: "Ira lolo",
          translation: "Their grandfather",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/ira.aac"),
    },
  ],
  greetings: [
    {
      term: "Bana",
      meaning: "Husband",
      pronunciation: "BA-na",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Asawa",
      meaning: "Wife",
      pronunciation: "a-SA-wa",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/asawa.aac"),
    },
    {
      term: "Kasado",
      meaning: "Married",
      pronunciation: "ka-SA-do",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Solo",
      meaning: "Single / Unmarried",
      pronunciation: "SO-lo",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Kapamilya",
      meaning: "Family member",
      pronunciation: "ka-pa-MIL-ya",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      audioUrl: require("../../assets/audio/Lesson Waray/kapamilya.aac"),
    },
    {
      term: "Hinigugma",
      meaning: "Love",
      pronunciation: "hi-ni-GUG-ma",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "",
          text: "Hinigugma ko an akon pamilya.",
          translation: "I love my family.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/hinigugma.aac"),
    },
    {
      term: "Higugmaon",
      meaning: "To love",
      pronunciation: "hi-gug-MA-on",
      usage: "From this lesson's word list: family and relationship vocabulary.",
    },
    {
      term: "Balay",
      meaning: "Home",
      pronunciation: "ba-LAY",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "",
          text: "Mag-upod kami ha balay.",
          translation: "We are together at home.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/balay.aac"),
    },
    {
      term: "Mag-upod",
      meaning: "Together",
      pronunciation: "mag-U-pod",
      usage: "From this lesson's word list: family and relationship vocabulary.",
      example: [
        {
          speaker: "A",
          text: "Nag-uukoy kami ha Samar.",
          translation: "We live in Samar.",
        },
        {
          speaker: "B",
          text: "Maupay nga mag-upod an pamilya.",
          translation: "It is nice for the family to be together.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L11 Mag-upod.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Introducing a Family Member",
      pattern: "Amo ini an akon + Family member.",
      examples: [
        "Amo ini an akon pamilya.",
        "Amo ini an akon tatay.",
        "Amo ini an akon nanay.",
      ],
    },
    {
      label: "Pattern 2: Saying You Have a Sibling",
      pattern: "May bugto ako nga + lalaki / babaye.",
      examples: [
        "May bugto ako nga lalaki.",
        "May bugto ako nga babaye.",
      ],
    },
  ],
  sentences: [
    {
      text: "Amo ini an akon pamilya.",
      meaning: "This is my family.",
      pronunciation: "A-mo I-ni an A-kon pa-MIL-ya",
      audioUrl: require("../../assets/audio/Lesson Waray/amo ini an akon pamilya.aac"),
    },
    {
      text: "Amo ini an akon tatay.",
      meaning: "This is my father.",
      pronunciation: "A-mo I-ni an A-kon TA-tay",
    },
    {
      text: "Amo ini an akon nanay.",
      meaning: "This is my mother.",
      pronunciation: "A-mo I-ni an A-kon NA-nay",
    },
    {
      text: "May usa ako nga bugto nga lalaki.",
      meaning: "I have one brother.",
      pronunciation: "May U-sa A-ko nga BUG-to nga la-LA-ki",
      audioUrl: require("../../assets/audio/Lesson Waray/may usa ako nga bugto nga lalaki.aac"),
    },
    {
      text: "May usa ako nga bugto nga babaye.",
      meaning: "I have one sister.",
      pronunciation: "May U-sa A-ko nga BUG-to nga ba-BA-ye",
    },
    {
      text: "Pira an imo bugto?",
      meaning: "How many siblings do you have?",
      pronunciation: "PI-ra an I-mo BUG-to?",
      audioUrl: require("../../assets/audio/Lesson Waray/pira an imo bugto.aac"),
    },
    {
      text: "Duha an akon bugto.",
      meaning: "I have two siblings.",
      pronunciation: "DU-ha an A-kon BUG-to",
    },
    {
      text: "May bugto ka ba?",
      meaning: "Do you have brothers or sisters?",
      pronunciation: "May BUG-to ka ba?",
    },
    {
      text: "Hin-o ini?",
      meaning: "Who is this?",
      pronunciation: "HI-no I-ni?",
    },
    {
      text: "Amo ini an akon lola.",
      meaning: "This is my grandmother.",
      pronunciation: "A-mo I-ni an A-kon LO-la",
    },
    {
      text: "Nag-uukoy an akon pamilya ha Samar.",
      meaning: "My family lives in Samar.",
      pronunciation: "nag-U-u-koy an A-kon pa-MIL-ya ha SA-mar",
    },
    {
      text: "Hinigugma ko an akon pamilya.",
      meaning: "I love my family.",
      pronunciation: "hi-ni-GUG-ma ko an A-kon pa-MIL-ya",
      audioUrl: require("../../assets/audio/Lesson Waray/hinigugma ko an akon pamilya.aac"),
    },
    {
      text: "Amo ini an akon lolo.",
      meaning: "This is my grandfather.",
    },
    {
      text: "May bugto ako.",
      meaning: "I have a sibling.",
    },
    {
      text: "May duha ako nga bugto.",
      meaning: "I have two siblings.",
    },
    {
      text: "May bugto ako nga lalaki.",
      meaning: "I have a brother.",
    },
    {
      text: "May bugto ako nga babaye.",
      meaning: "I have a sister.",
    },
    {
      text: "Damo kami ha pamilya.",
      meaning: "There are many of us in the family.",
    },
    {
      text: "Gutiay la an amon pamilya.",
      meaning: "Our family is small.",
    },
    {
      text: "Nag-uukoy kami ha Samar.",
      meaning: "We live in Samar.",
    },
    {
      text: "Mag-upod kami ha balay.",
      meaning: "We are together at home.",
    },
    {
      text: "Akon tatay",
      meaning: "My father",
    },
    {
      text: "Imo nanay",
      meaning: "Your mother",
    },
    {
      text: "Iya bugto",
      meaning: "His/Her sibling",
    },
    {
      text: "Amon pamilya",
      meaning: "Our family (excluding you)",
    },
    {
      text: "Aton pamilya",
      meaning: "Our family (including you)",
    },
    {
      text: "Ira lolo",
      meaning: "Their grandfather",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Introducing Family Members",
      lines: [
        {
          speaker: "Ana",
          text: "Hin-o ini?",
          translation: "Who is this?",
        },
        {
          speaker: "Ben",
          text: "Amo ini an akon nanay.",
          translation: "This is my mother.",
        },
        {
          speaker: "Ana",
          text: "Hin-o liwat ini?",
          translation: "Who is this one?",
        },
        {
          speaker: "Ben",
          text: "Amo ini an akon tatay.",
          translation: "This is my father.",
        },
        {
          speaker: "Ana",
          text: "Maupay an imo pamilya.",
          translation: "Your family is lovely.",
        },
      ],
      situation: "Ana and Ben: Introducing Family Members.",
    },
    {
      title: "Conversation 2: Asking About Siblings",
      lines: [
        {
          speaker: "Mia",
          text: "May bugto ka ba?",
          translation: "Do you have siblings?",
        },
        {
          speaker: "Carlo",
          text: "Oo, may duha ako nga bugto.",
          translation: "Yes, I have two siblings.",
        },
        {
          speaker: "Mia",
          text: "Lalaki ba hira o babaye?",
          translation: "Are they boys or girls?",
        },
        {
          speaker: "Carlo",
          text: "Usa nga lalaki ngan usa nga babaye.",
          translation: "One boy and one girl.",
        },
        {
          speaker: "Mia",
          text: "Maupay!",
          translation: "Nice!",
          audioUrl: require("../../assets/audio/waray/L10 Maupay.aac"),
        },
      ],
      situation: "Mia and Carlo: Asking About Siblings.",
    },
    {
      title: "Conversation 3: Talking About Family",
      lines: [
        {
          speaker: "Liza",
          text: "Damo ba kamo ha pamilya?",
          translation: "Are there many of you in the family?",
        },
        {
          speaker: "Mark",
          text: "Oo, dako an amon pamilya.",
          translation: "Yes, our family is big.",
        },
        {
          speaker: "Liza",
          text: "Diin kamo nauukoy?",
          translation: "Where do you live?",
        },
        {
          speaker: "Mark",
          text: "Nag-uukoy kami ha Samar.",
          translation: "We live in Samar.",
        },
        {
          speaker: "Liza",
          text: "Maupay nga mag-upod an pamilya.",
          translation: "It is nice for the family to be together.",
        },
      ],
      situation: "Liza and Mark: Talking About Family.",
    },
  ],
  languageNotes: [
    {
      title: "A. Identifying Family Members",
      body: [
        "To talk about family, begin by learning the words for immediate family members.",
      ],
      examples: [
        {
          text: "Tatay",
          meaning: "Father",
          audioUrl: require("../../assets/audio/waray/L05 Tatay.aac"),
        },
        {
          text: "Nanay",
          meaning: "Mother",
          audioUrl: require("../../assets/audio/waray/L05 Nanay.aac"),
        },
        {
          text: "Anak",
          meaning: "Child",
        },
        {
          text: "Bugto",
          meaning: "Sibling",
          audioUrl: require("../../assets/audio/waray/L05 Bugto.aac"),
        },
        {
          text: "Lolo",
          meaning: "Grandfather",
        },
        {
          text: "Lola",
          meaning: "Grandmother",
        },
      ],
    },
    {
      title: "A. Identifying Family Members",
      body: [
        "In Waray, bugto can refer to a sibling. To specify whether the sibling is male or female, you can use:",
      ],
      examples: [
        {
          text: "Bugto nga lalaki",
          meaning: "Brother",
        },
        {
          text: "Bugto nga babaye",
          meaning: "Sister",
        },
      ],
    },
    {
      title: "A. Identifying Family Members",
      body: [
        "The terms magurang and manghod can help describe the age relationship between siblings:",
      ],
      examples: [
        {
          text: "Magurang",
          meaning: "Older sibling",
        },
        {
          text: "Manghod",
          meaning: "Younger sibling",
        },
      ],
    },
    {
      title: "B. Introducing Your Family",
      body: [
        "You can use the expression:",
      ],
      examples: [
        {
          text: "Amo ini an akon pamilya.",
          meaning: "This is my family.",
        },
      ],
    },
    {
      title: "B. Introducing Your Family",
      body: [
        "To introduce individual family members, replace the final word with the appropriate family term.",
      ],
      examples: [
        {
          text: "Amo ini an akon tatay.",
          meaning: "This is my father.",
        },
        {
          text: "Amo ini an akon nanay.",
          meaning: "This is my mother.",
        },
        {
          text: "Amo ini an akon lolo.",
          meaning: "This is my grandfather.",
        },
        {
          text: "Amo ini an akon lola.",
          meaning: "This is my grandmother.",
        },
      ],
    },
    {
      title: "C. Talking About Your Siblings",
      body: [
        "To tell someone that you have a sibling, you can use the expression:",
      ],
      examples: [
        {
          text: "May bugto ako.",
          meaning: "I have a sibling.",
        },
      ],
    },
    {
      title: "C. Talking About Your Siblings",
      body: [
        "To give more information:",
      ],
      examples: [
        {
          text: "May duha ako nga bugto.",
          meaning: "I have two siblings.",
        },
        {
          text: "May bugto ako nga lalaki.",
          meaning: "I have a brother.",
        },
        {
          text: "May bugto ako nga babaye.",
          meaning: "I have a sister.",
        },
      ],
    },
    {
      title: "C. Talking About Your Siblings",
      body: [
        "You can ask someone about their siblings by saying:",
      ],
      examples: [
        {
          text: "Pira an imo bugto?",
          meaning: "How many siblings do you have?",
        },
      ],
    },
    {
      title: "D. Describing Your Family",
      body: [
        "You can use simple sentences to share information about your family.",
      ],
      examples: [
        {
          text: "Damo kami ha pamilya.",
          meaning: "There are many of us in the family.",
        },
        {
          text: "Gutiay la an amon pamilya.",
          meaning: "Our family is small.",
        },
        {
          text: "Nag-uukoy kami ha Samar.",
          meaning: "We live in Samar.",
        },
        {
          text: "Mag-upod kami ha balay.",
          meaning: "We are together at home.",
        },
      ],
    },
    {
      title: "E. Important Grammar: My and Your",
      body: [
        "In Waray, possessive words help show who owns or is related to something.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "My",
            right: "Akon",
          },
          {
            left: "Your",
            right: "Imo",
          },
          {
            left: "His / Her",
            right: "Iya",
          },
          {
            left: "Our (excluding the listener)",
            right: "Amon",
          },
          {
            left: "Our (including the listener)",
            right: "Aton",
          },
          {
            left: "Their",
            right: "Ira",
          },
        ],
      },
      examples: [
        {
          text: "Akon tatay",
          meaning: "My father",
        },
        {
          text: "Imo nanay",
          meaning: "Your mother",
        },
        {
          text: "Iya bugto",
          meaning: "His/Her sibling",
        },
        {
          text: "Amon pamilya",
          meaning: "Our family (excluding you)",
        },
        {
          text: "Aton pamilya",
          meaning: "Our family (including you)",
        },
        {
          text: "Ira lolo",
          meaning: "Their grandfather",
        },
      ],
    },
    {
      title: "C. Family and Relationship Vocabulary",
      body: [
        "Note: Some family terms have alternative forms depending on the speaker, context, and locality. The words above are introductory vocabulary candidates for evaluator review.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "fill-in",
    "arrange",
    "fourth option",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
