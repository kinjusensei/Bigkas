import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 19 — imported from "Lesson Plan.pdf", pages 921–941.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: usage, example, pattern, choice, arrange, speaking phrase, respelling, target pitch and mood, example situation, unit, pronunciation tip, badge description, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson19.md.

export const warayLesson19: StructuredLesson = {
  lessonId: "waray_19",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 19,
  title: "Talking About Daily Activities",
  level: "Intermediate",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Lesson 18 – Shopping and Buying",
  languageVariety: "Daily routines, common activities, time expressions, frequency, and describing everyday schedules.",
  intro: [
    "Daily activities are part of everyday communication. People often talk about what they do in the morning, afternoon, and evening, as well as their routines at home, school, or work.",
    "In this lesson, learners will develop the ability to describe their daily routines using common Waray words and expressions. They will practice talking about activities, asking others about their schedules, and explaining how frequently they perform certain tasks.",
    "Think about your typical day. You wake up, prepare for school or work, eat meals, complete your responsibilities, and eventually rest.",
    "These activities can be described in Waray using common verbs and time expressions.",
    "For example:",
    "• Nabuhát ako hin aga. – I wake up early.",
    "• Nag-aadál ako. – I study.",
    "• Nagluluto hi Nanay. – Mother is cooking.",
    "• Nagtatrabaho hiya. – He/She is working.",
    "• Matuturog na ako. – I am going to sleep.",
    "In this lesson, you will learn how to describe these activities and use them in everyday conversations.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Waray vocabulary related to daily activities.",
    "Describe personal routines using simple Waray sentences.",
    "Use time expressions to explain when activities happen.",
    "Ask and answer questions about another person's daily schedule.",
    "Express how frequently they perform certain activities.",
    "Participate in conversations about everyday routines.",
  ],
  // Lesson assessment (3 questions: #13, #14, #15). Pass mark 66%
  // (2 of 3 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 66,
    questions: [
      // From speaker questionnaire (Part 2), item #13.
      {
        id: 1,
        prompt: "What does “Pahuway” mean?",
        options: [
          { key: "A", text: "To eat" },
          { key: "B", text: "To rest" },
          { key: "C", text: "To study" },
          { key: "D", text: "To walk" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which expression means “What do you do at night?”",
        options: [
          { key: "A", text: "Ano an imo ginbubuhat ha aga?" },
          { key: "B", text: "Pira ka oras ka nag-aaram?" },
          { key: "C", text: "Ano an imo ginbubuhat ha gab-i?" },
          { key: "D", text: "Ano an imo ginbubuhat kada adlaw?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Usahay nagdudula ako” mean?",
        options: [
          { key: "A", text: "I always play." },
          { key: "B", text: "I sometimes play." },
          { key: "C", text: "I never play." },
          { key: "D", text: "I rarely study." },
        ],
        answerKey: "B",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following sentences into Waray.",
      items: [
        "I study every day.",
        "I read a book at night.",
        "I help my family.",
        "I sometimes exercise in the morning.",
        "What do you do every day?",
      ],
    },
    {
      title: "Describe Your Daily Routine",
      kind: "open",
      instructions: "Write five to seven sentences describing your typical daily routine in Waray.\nYour description should include:",
      items: [
        "At least three daily activities.",
        "At least two time expressions.",
        "At least one frequency expression.",
        "At least one sentence connecting two activities.",
        "In the morning, I...",
        "Every day, I...",
        "Sometimes, I...",
        "In the afternoon, I...",
        "At night, I...",
      ],
      note: "Example Structure:",
    },
    {
      title: "Daily Routine Speaking Practice",
      kind: "other",
      instructions: "Record yourself describing your daily routine in Waray.\nYour recording should:",
      items: [
        "Introduce your typical day.",
        "Describe what you do in the morning.",
        "Explain your afternoon activities.",
        "Describe what you do at night.",
        "End with a statement about your daily routine.",
      ],
      note: "Focus on clear pronunciation and complete sentences.",
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Mata", answer: "To wake up" },
      { id: "2", term: "Magluto", answer: "To cook" },
      { id: "3", term: "Pahuway", answer: "To rest" },
      { id: "4", term: "Mag-aram", answer: "To study" },
      { id: "5", term: "Maglakat", answer: "To walk" },
    ],
    // From speaker questionnaire (Part 2): its extra options.
    distractors: ["To sleep","To eat","To write"],
  },
  // Every step earns XP; total 60 (same rows as Waray Easy and Tagalog
  // Intermediate, which also keep their guided conversations).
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
    badge: {"name":"Daily Routine Master Badge","description":"Awarded after successfully completing Lesson 19."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Before proceeding to the next lesson, learners should be able to:",
    "Recognize common daily activity vocabulary.",
    "Describe their morning, afternoon, and evening routines.",
    "Use time expressions in sentences.",
    "Express how frequently they perform activities.",
    "Ask questions about another person's daily schedule.",
    "Participate in a conversation about everyday activities.",
    "Achieve at least 70% in the lesson assessment.",
  ],
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does “Kada adlaw” mean?",
        options: [
          { key: "A", text: "Every morning" },
          { key: "B", text: "Every day" },
          { key: "C", text: "Every night" },
          { key: "D", text: "Yesterday" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which Waray word means “sometimes”?",
        options: [
          { key: "A", text: "Pirme" },
          { key: "B", text: "Kasagaran" },
          { key: "C", text: "Usahay" },
          { key: "D", text: "Diri gud" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does “Nagbabasa ako” mean?",
        options: [
          { key: "A", text: "I am writing." },
          { key: "B", text: "I am cooking." },
          { key: "C", text: "I am reading." },
          { key: "D", text: "I am sleeping." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which expression means “I will work tomorrow”?",
        options: [
          { key: "A", text: "Nagtatrabaho ako kakulop." },
          { key: "B", text: "Magtatrabaho ako buwas." },
          { key: "C", text: "Nag-aaram ako yana." },
          { key: "D", text: "Napahuway ako ha kulop." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Pirme ako nagbabasa” mean?",
        options: [
          { key: "A", text: "I rarely read." },
          { key: "B", text: "I sometimes read." },
          { key: "C", text: "I always read." },
          { key: "D", text: "I never read." },
        ],
        answerKey: "C",
      },
    ],
  },
  // Arrange the Words (#7, #8, #9). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check. Tiles are
  // lower-case; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 2), item #7.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["nag-aaram","ako","kada","adlaw"],
        answer: ["nag-aaram","ako","kada","adlaw"],
        display: "Nag-aaram ako kada adlaw.",
        meaning: "I study every day.",
        situation: "A new classmate asks how often you review your lessons. Tell them it's something you do daily.",
        distractors: ["buwas"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Fix: added the tile "hin", which the answer needs and the questionnaire's tiles leave out.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["nagbabasa","ako","hin","libro","ha","gab-i"],
        answer: ["nagbabasa","ako","hin","libro","ha","gab-i"],
        display: "Nagbabasa ako hin libro ha gab-i.",
        meaning: "I read a book at night.",
        situation: "Your friend asks what you usually do before going to sleep. Say that you spend your evenings with a book.",
        distractors: ["aga"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["nabulig","ako","ha","akon","pamilya"],
        answer: ["nabulig","ako","ha","akon","pamilya"],
        display: "Nabulig ako ha akon pamilya.",
        meaning: "I help my family.",
        situation: "A neighbor asks what you do at home on weekends. Say that you lend a hand to your parents and siblings.",
        distractors: ["balay"],
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_19",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Say: “What do you do every day?”
      {
        id: "1",
        text: "Ano an imo ginbubuhat kada adlaw?",
        meaning: "What do you do every day?",
      },
      // From speaker questionnaire (Part 2), item #11: Say: “I rest in the afternoon.”
      {
        id: "2",
        text: "Napahuway ako ha kulop.",
        meaning: "I rest in the afternoon.",
      },
      // From speaker questionnaire (Part 2), item #12: Say: “I sometimes exercise in the morning.”
      {
        id: "3",
        text: "Usahay nag-eehersisyo ako ha aga.",
        meaning: "I sometimes exercise in the morning.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking About a Friend's Routine.",
    lead: "You can begin by saying:",
    line: "Kumusta an imo adlaw?",
    translation: "How is your day?",
  },
  unit: "Practical Conversations",
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson19.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Mata", meaning: "To wake up", audioUrl: require("../../assets/audio/waray/mata.aac") },
    { term: "Magluto", meaning: "To cook", audioUrl: require("../../assets/audio/waray/magluto.aac") },
    { term: "Pahuway", meaning: "To rest" },
    { term: "Mag-aram", meaning: "To study", audioUrl: require("../../assets/audio/waray/mag-aram.aac") },
    { term: "Maglakat", meaning: "To walk" },
  ],
  greetings: [
    {
      term: "Aga",
      meaning: "Morning",
      pronunciation: "a-ga",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Maupay man. Ikaw?",
          translation: "It is good. How about you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Ano an imo ginbubuhat kada aga?",
          translation: "Good as well. What do you do every morning?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Aga.aac"),
    },
    {
      term: "Kulop",
      meaning: "Afternoon",
      pronunciation: "ku-lop",
      usage: "A time expression.",
      example: [
        {
          speaker: "",
          text: "Napahuway ako ha kulop.",
          translation: "I rest in the afternoon.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Kulop.aac"),
    },
    {
      term: "Gab-i",
      meaning: "Evening",
      pronunciation: "gab-i",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Nag-aadal ka pa ba ha gab-i?",
          translation: "Do you still study at night?",
        },
        {
          speaker: "B",
          text: "Oo, usahay nagbabasa ako han akon mga leksyon.",
          translation: "Yes, sometimes I read my lessons.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Gab-i.aac"),
    },
    {
      term: "Gab-i",
      meaning: "Night",
      pronunciation: "gab-i",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Maupay ito para ha imo lawas.",
          translation: "That is good for your body.",
        },
        {
          speaker: "B",
          text: "Ano an imo ginbubuhat ha gab-i?",
          translation: "What do you do at night?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Gab-i.aac"),
    },
    {
      term: "Yana",
      meaning: "Today",
      pronunciation: "ya-na",
      usage: "A time expression.",
      example: [
        {
          speaker: "",
          text: "Waray ako panahon yana.",
          translation: "I do not have time today.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
    {
      term: "Buwas",
      meaning: "Tomorrow",
      pronunciation: "bu-was",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Ano man an imo ginbubuhat antes maturog?",
          translation: "What do you do before sleeping?",
        },
        {
          speaker: "B",
          text: "Nag-aandam ako han akon mga gamit para buwas.",
          translation: "I prepare my things for tomorrow.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Buwas.aac"),
    },
    {
      term: "Kahapon",
      meaning: "Yesterday",
      pronunciation: "ka-ha-pon",
      usage: "A time expression.",
      example: [
        {
          speaker: "",
          text: "Nagluto kami kahapon.",
          translation: "We cooked yesterday.",
        },
      ],
    },
    {
      term: "Sayo",
      meaning: "Early",
      pronunciation: "sa-yo",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Maupay man. Ano an imo ginbubuhat kada aga?",
          translation: "Good as well. What do you do every morning?",
        },
        {
          speaker: "B",
          text: "Nabuhat ako hin sayo ngan nag-aandam para ha eskwelahan.",
          translation: "I wake up early and prepare for school.",
        },
      ],
    },
    {
      term: "Urhi",
      meaning: "Late",
      pronunciation: "ur-hi",
      usage: "A time expression.",
      audioUrl: require("../../assets/audio/Lesson Waray/urhi.aac"),
    },
    {
      term: "Kada adlaw",
      meaning: "Every day",
      pronunciation: "ka-da ad-law",
      usage: "A time expression.",
      example: [
        {
          speaker: "",
          text: "Ano an imo ginbubuhat kada adlaw?",
          translation: "What do you do every day?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/kada adlaw.aac"),
    },
    {
      term: "Kada aga",
      meaning: "Every morning",
      pronunciation: "ka-da a-ga",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Maupay man. Ikaw?",
          translation: "It is good. How about you?",
        },
        {
          speaker: "B",
          text: "Maupay man. Ano an imo ginbubuhat kada aga?",
          translation: "Good as well. What do you do every morning?",
        },
      ],
    },
    {
      term: "Kada gab-i",
      meaning: "Every night",
      pronunciation: "ka-da gab-i",
      usage: "A time expression.",
    },
    {
      term: "Antes",
      meaning: "Before",
      pronunciation: "an-tes",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Oo, usahay nagbabasa ako han akon mga leksyon.",
          translation: "Yes, sometimes I read my lessons.",
        },
        {
          speaker: "B",
          text: "Ano man an imo ginbubuhat antes maturog?",
          translation: "What do you do before sleeping?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/antes.aac"),
    },
    {
      term: "Katapos",
      meaning: "After",
      pronunciation: "ka-ta-pos",
      usage: "A time expression.",
      example: [
        {
          speaker: "A",
          text: "Nag-aandam ako para ha eskwelahan.",
          translation: "I prepare for school.",
        },
        {
          speaker: "B",
          text: "Ano an imo ginbubuhat katapos han klase?",
          translation: "What do you do after class?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/katapos.aac"),
    },
    {
      term: "Ha urhi",
      meaning: "Later",
      pronunciation: "ha ur-hi",
      usage: "A time expression.",
      audioUrl: require("../../assets/audio/waray/L11 Ha urhi.aac"),
    },
    {
      term: "Yana",
      meaning: "Now",
      pronunciation: "ya-na",
      usage: "A time expression.",
      example: [
        {
          speaker: "",
          text: "Waray ako panahon yana.",
          translation: "I do not have time today.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L04 Yana.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Asking About a Routine",
      pattern: "Ano an imo ginbubuhat ha + Time?",
      examples: [
        "Ano an imo ginbubuhat ha aga?",
        "Ano an imo ginbubuhat ha gab-i?",
      ],
    },
    {
      label: "Pattern 2: Saying Where You Go",
      pattern: "Makanhi ako ha + Place.",
      examples: [
        "Makanhi ako ha eskwelahan.",
        "Makanhi ako ha trabaho.",
      ],
    },
    {
      label: "Pattern 3: Saying How Often",
      pattern: "Kada + Time",
      examples: [
        "Kada adlaw",
        "Kada aga",
        "Kada gab-i",
      ],
    },
  ],
  sentences: [
    {
      text: "Ano an imo ginbubuhat kada adlaw?",
      meaning: "What do you do every day?",
    },
    {
      text: "San-o ka nabuhat?",
      meaning: "What time do you wake up? / When do you wake up?",
    },
    {
      text: "Nabuhat ako hin sayo.",
      meaning: "I wake up early.",
    },
    {
      text: "Nangungumaon ako hin pamahaw.",
      meaning: "I eat breakfast.",
    },
    {
      text: "Makanhi ako ha eskwelahan.",
      meaning: "I go to school.",
    },
    {
      text: "Nag-aadal ako kada adlaw.",
      meaning: "I study every day.",
    },
    {
      text: "Nagbabasa ako hin libro.",
      meaning: "I read a book.",
    },
    {
      text: "Nagsusurat ako ha akon kwaderno.",
      meaning: "I write in my notebook.",
    },
    {
      text: "Naglilimpyo ako han balay.",
      meaning: "I clean the house.",
    },
    {
      text: "Nagluluto ako hin pagkaon.",
      meaning: "I cook food.",
    },
    {
      text: "Makanhi ako ha trabaho.",
      meaning: "I go to work.",
    },
    {
      text: "Nag-ehersisyo ako ha aga.",
      meaning: "I exercise in the morning.",
    },
    {
      text: "Napahuway ako ha kulop.",
      meaning: "I rest in the afternoon.",
    },
    {
      text: "Natuturog ako ha gab-i.",
      meaning: "I sleep at night.",
    },
    {
      text: "Usahay nagkikita ako hin telebisyon.",
      meaning: "I sometimes watch television.",
    },
    {
      text: "Pirme ako nabulig ha akon pamilya.",
      meaning: "I always help my family.",
    },
    {
      text: "Waray ako panahon yana.",
      meaning: "I do not have time today.",
    },
    {
      text: "Sagipo ako yana.",
      meaning: "I am busy today.",
    },
    {
      text: "Nag-aadal ako.",
      meaning: "I am studying.",
    },
    {
      text: "Nagbabasa ako.",
      meaning: "I am reading.",
    },
    {
      text: "Nagsusurat ako.",
      meaning: "I am writing.",
    },
    {
      text: "Nagluluto hi Nanay.",
      meaning: "Mother is cooking.",
    },
    {
      text: "Nagtatrabaho hi Tatay.",
      meaning: "Father is working.",
    },
    {
      text: "Naglilimpyo hiya.",
      meaning: "He/She is cleaning.",
    },
    {
      text: "Nag-aadal ako ha aga.",
      meaning: "I study in the morning.",
    },
    {
      text: "Nagbabasa ako ha gab-i.",
      meaning: "I read in the evening.",
    },
    {
      text: "Magtatrabaho ako buwas.",
      meaning: "I will work tomorrow.",
    },
    {
      text: "Nagluto kami kahapon.",
      meaning: "We cooked yesterday.",
    },
    {
      text: "Ha aga",
      meaning: "In the morning",
    },
    {
      text: "Ha kulop",
      meaning: "In the afternoon",
    },
    {
      text: "Ha gab-i",
      meaning: "In the evening",
    },
    {
      text: "Yana nga adlaw",
      meaning: "Today",
    },
    {
      text: "Pirme ako nagbabasa.",
      meaning: "I always read.",
    },
    {
      text: "Kasagaran nag-aadal hiya ha gab-i.",
      meaning: "He/She usually studies at night.",
    },
    {
      text: "Usahay nagdudula ako.",
      meaning: "I sometimes play.",
    },
    {
      text: "Talagsa la ako nagkikita hin salida.",
      meaning: "I rarely watch movies.",
    },
    {
      text: "Diri gud ako nag-aabyan.",
      meaning: "I never skip.",
    },
    {
      text: "Ano an imo ginbubuhat ha aga?",
      meaning: "What do you do in the morning?",
    },
    {
      text: "Nag-aadal ka ba kada adlaw?",
      meaning: "Do you study every day?",
    },
    {
      text: "Ano an imo ginbubuhat ha gab-i?",
      meaning: "What do you do at night?",
    },
    {
      text: "Pira ka oras ka nag-aadal?",
      meaning: "How many hours do you study?",
    },
    {
      text: "Nag-aadal ako ngan nagbabasa hin libro.",
      meaning: "I study and read a book.",
    },
    {
      text: "Nagluluto hi Nanay ngan naghuhugas hi Tatay hin pinggan.",
      meaning: "Mother cooks and Father washes dishes.",
    },
    {
      text: "Nagtatrabaho hiya ngan nabulig ha pamilya.",
      meaning: "He/She works and helps the family.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Asking About a Friend's Routine",
      situation: "Two friends talk about their everyday activities.",
      lines: [
        {
          speaker: "Ana",
          text: "Kumusta an imo adlaw?",
          translation: "How is your day?",
          audioUrl: require("../../assets/audio/waray/L11 Kumusta an imo adlaw.aac"),
        },
        {
          speaker: "Ben",
          text: "Maupay man. Ikaw?",
          translation: "It is good. How about you?",
        },
        {
          speaker: "Ana",
          text: "Maupay man. Ano an imo ginbubuhat kada aga?",
          translation: "Good as well. What do you do every morning?",
        },
        {
          speaker: "Ben",
          text: "Nabuhat ako hin sayo ngan nag-aandam para ha eskwelahan.",
          translation: "I wake up early and prepare for school.",
        },
        {
          speaker: "Ana",
          text: "Nag-aadál ka ba ha balay?",
          translation: "Do you study at home?",
        },
        {
          speaker: "Ben",
          text: "Oo. Nagbabasa ako hin mga libro.",
          translation: "Yes. I read books.",
        },
        {
          speaker: "Ana",
          text: "Maupay ito.",
          translation: "That is good.",
        },
        {
          speaker: "Ben",
          text: "Ikaw, ano an imo ginbubuhat?",
          translation: "What about you? What do you do?",
        },
        {
          speaker: "Ana",
          text: "Nabulig ako ha mga buruhaton ha balay.",
          translation: "I help with household chores.",
        },
      ],
    },
    {
      title: "Conversation 2: Talking About a Daily Schedule",
      situation: "A student explains her daily schedule to a classmate.",
      lines: [
        {
          speaker: "Maria",
          text: "Ano an imo ginbubuhat ha aga?",
          translation: "What do you do in the morning?",
        },
        {
          speaker: "Liza",
          text: "Nag-aandam ako para ha eskwelahan.",
          translation: "I prepare for school.",
        },
        {
          speaker: "Maria",
          text: "Ano an imo ginbubuhat katapos han klase?",
          translation: "What do you do after class?",
        },
        {
          speaker: "Liza",
          text: "Umuli ako ngan kumaon.",
          translation: "I go home and eat.",
        },
        {
          speaker: "Maria",
          text: "Nag-aadal ka pa ba ha gab-i?",
          translation: "Do you still study at night?",
        },
        {
          speaker: "Liza",
          text: "Oo, usahay nagbabasa ako han akon mga leksyon.",
          translation: "Yes, sometimes I read my lessons.",
        },
        {
          speaker: "Maria",
          text: "Ano man an imo ginbubuhat antes maturog?",
          translation: "What do you do before sleeping?",
        },
        {
          speaker: "Liza",
          text: "Nag-aandam ako han akon mga gamit para buwas.",
          translation: "I prepare my things for tomorrow.",
        },
      ],
    },
    {
      title: "Conversation 3: Comparing Daily Activities",
      situation: "Two classmates discuss how they spend their free time.",
      lines: [
        {
          speaker: "Carlo",
          text: "Ano an imo ginbubuhat kon waray ka klase?",
          translation: "What do you do when you have no classes?",
        },
        {
          speaker: "Mark",
          text: "Usahay nagbabasa ako hin libro.",
          translation: "Sometimes I read books.",
        },
        {
          speaker: "Carlo",
          text: "Nagdudula ka ba hin mga uyag?",
          translation: "Do you play games?",
        },
        {
          speaker: "Mark",
          text: "Oo, pero diri pirme.",
          translation: "Yes, but not always.",
        },
        {
          speaker: "Carlo",
          text: "Ako naman, nabulig ha balay ngan nag-eehersisyo.",
          translation: "As for me, I help at home and exercise.",
        },
        {
          speaker: "Mark",
          text: "Maupay ito para ha imo lawas.",
          translation: "That is good for your body.",
        },
        {
          speaker: "Carlo",
          text: "Ano an imo ginbubuhat ha gab-i?",
          translation: "What do you do at night?",
        },
        {
          speaker: "Mark",
          text: "Nag-aadal ako ngan katapos natuturog.",
          translation: "I study and then sleep.",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "A. Describing Daily Activities",
      body: [
        "To describe daily activities, learners need to become familiar with common verbs and how they are used in sentences.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nag-aadal ako.",
            right: "I am studying.",
          },
          {
            left: "Nagbabasa ako.",
            right: "I am reading.",
          },
          {
            left: "Nagsusurat ako.",
            right: "I am writing.",
          },
          {
            left: "Nagluluto hi Nanay.",
            right: "Mother is cooking.",
          },
          {
            left: "Nagtatrabaho hi Tatay.",
            right: "Father is working.",
          },
          {
            left: "Naglilimpyo hiya.",
            right: "He/She is cleaning.",
          },
        ],
      },
    },
    {
      title: "A. Describing Daily Activities",
      body: [
        "Notice that the verb form may change depending on the action and how it is being described. Learners should practice these expressions as complete phrases rather than assuming that every verb follows exactly the same pattern.",
      ],
    },
    {
      title: "B. Talking About Time",
      body: [
        "Time expressions help explain when an activity happens.",
      ],
      examples: [
        {
          text: "Ha aga",
          meaning: "In the morning",
        },
        {
          text: "Ha kulop",
          meaning: "In the afternoon",
        },
        {
          text: "Ha gab-i",
          meaning: "In the evening",
        },
        {
          text: "Yana nga adlaw",
          meaning: "Today",
        },
        {
          text: "Buwas",
          meaning: "Tomorrow",
          audioUrl: require("../../assets/audio/waray/L04 Buwas.aac"),
        },
        {
          text: "Kahapon",
          meaning: "Yesterday",
        },
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nag-aadal ako ha aga.",
            right: "I study in the morning.",
          },
          {
            left: "Napahuway ako ha kulop.",
            right: "I rest in the afternoon.",
          },
          {
            left: "Nagbabasa ako ha gab-i.",
            right: "I read in the evening.",
          },
          {
            left: "Magtatrabaho ako buwas.",
            right: "I will work tomorrow.",
          },
          {
            left: "Nagluto kami kahapon.",
            right: "We cooked yesterday.",
          },
        ],
      },
    },
    {
      title: "C. Describing How Often You Do Something",
      body: [
        "Frequency expressions explain how regularly an activity happens.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Pirme ako nagbabasa.",
            right: "I always read.",
          },
          {
            left: "Kasagaran nag-aadal hiya ha gab-i.",
            right: "He/She usually studies at night.",
          },
          {
            left: "Usahay nagdudula ako.",
            right: "I sometimes play.",
          },
          {
            left: "Talagsa la ako nagkikita hin salida.",
            right: "I rarely watch movies.",
          },
          {
            left: "Diri gud ako nag-aabyan.",
            right: "I never skip.",
          },
        ],
      },
    },
    {
      title: "C. Describing How Often You Do Something",
      body: [
        "The last example is included only as a tentative construction and should be replaced or corrected by a language evaluator before use.",
      ],
    },
    {
      title: "D. Asking About Daily Routines",
      body: [
        "You can ask another person about their everyday activities using simple questions.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Ano an imo ginbubuhat kada adlaw?",
            right: "What do you do every day?",
          },
          {
            left: "Ano an imo ginbubuhat ha aga?",
            right: "What do you do in the morning?",
          },
          {
            left: "San-o ka nabuhat?",
            right: "When do you wake up?",
          },
          {
            left: "Nag-aadal ka ba kada adlaw?",
            right: "Do you study every day?",
          },
          {
            left: "Ano an imo ginbubuhat ha gab-i?",
            right: "What do you do at night?",
          },
          {
            left: "Pira ka oras ka nag-aadal?",
            right: "How many hours do you study?",
          },
        ],
      },
    },
    {
      title: "E. Connecting Daily Activities",
      body: [
        "A daily routine often consists of several activities performed one after another.",
        "You can use ngan to connect activities or ideas.",
      ],
      examples: [
        {
          text: "Nag-aadal ako ngan nagbabasa hin libro.",
          meaning: "I study and read a book.",
        },
        {
          text: "Nagluluto hi Nanay ngan naghuhugas hi Tatay hin pinggan.",
          meaning: "Mother cooks and Father washes dishes.",
        },
        {
          text: "Nagtatrabaho hiya ngan nabulig ha pamilya.",
          meaning: "He/She works and helps the family.",
        },
      ],
    },
    {
      title: "E. Connecting Daily Activities",
      body: [
        "You can also use time expressions to organize activities in a routine.",
        "Ha aga, nag-aadal ako. Ha kulop, napahuway ako. Ha gab-i, nagbabasa ako hin libro.",
        "In the morning, I study. In the afternoon, I rest. In the evening, I read a book.",
      ],
    },
    {
      title: "USEFUL PHRASES AND SENTENCES",
      body: [
        "The following expressions can help learners talk about their daily routines.",
        "Note: The sentences above are learning examples. Some verb forms and expressions may vary across Western Samar communities and should be checked by a native speaker.",
      ],
    },
  ],
  inferredFields: [
    "usage",
    "example",
    "pattern",
    "choice",
    "arrange",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "unit",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
