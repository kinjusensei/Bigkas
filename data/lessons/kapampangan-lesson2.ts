import {
  LessonExpressionGroup,
  LessonSpeaking,
  StructuredLesson,
} from "../../types/structuredLesson";

// Kapampangan Lesson 2 — copied from "Kapampangan_Lesson_2.pdf", a
// translation of the Tagalog Lesson 2. Nothing was corrected. Lesson
// content is in Kapampangan; instructions, activities and the assessment
// keep the document's English.
//
// The document marks some phrases "(?)" — to be checked by a native
// Kapampangan speaker. The marks are left out of what learners see; the
// phrases are listed in kapampanganReviewItems below.

// Phrases the document marks "(?)", exactly as written (without the mark).
export const kapampanganReviewItems: string[] = [
  // II. Lesson Introduction
  "Mamagsalita ya ing tau king aldo-aldo. Aliwa pa king pamagbati at pamagpakilala, madalas mamagpasalamat, mamagpakiusap, mamagsori, mamagsang-ayon, o mamagsagut king tanung.",
  'Keng Kapampangan, atin salitang gamit para magpakit ning respetu at kabaitan. Metung kareni ing "pu", a madalas idagdag nung magsalita ka kareng matatwa, guru, at tau a gustu mung respetuhan.',
  // III. Vocabulary and Common Expressions
  "Alang nanuman.",
  "Salamat king saup mu.",
  "Patawad.",
  "Patawaran mu ku.",
  "E ku misadya.",
  "Obat ya ing huli ka?",
  "Patawad pu. Atin kung problema king biyahe.",
  "Tutu ka.",
  "Mayasa ku.",
  "E ku mayasa.",
  "Mapalyari.",
  "Mapalyari ba?",
  "Saupan mu ku.",
  "Mapalyari mu ba kung saupan?",
  "Mapalyari pu ba kung magtanung?",
  "Antabayan mu.",
  "Sige, mamaya na la.",
  // V. Guided Conversation, Situation 2
  "Obat mu pinabuak ing danum?",
];

// Lesson details the StructuredLesson type has no field for, kept here so
// they are in the code with the lesson.
export const kapampanganLesson2Details = {
  prerequisite: "Lesson 1 – Basic Greetings and Self-Introduction",
  completionCriteria: [
    "Complete the vocabulary section.",
    "Review the language notes.",
    "Finish the guided conversations.",
    "Complete the interactive exercises.",
    "Attempt the speaking activity.",
    "Obtain at least 70% in the assessment.",
  ],
  learningOutcome:
    "After completing this lesson, learners should be able to use common Kapampangan expressions in everyday conversations, respond appropriately to simple statements and questions, and demonstrate politeness when expressing gratitude, apologizing, agreeing, disagreeing, and requesting assistance.",
};

// III. Vocabulary and Common Expressions
const expressionGroups: LessonExpressionGroup[] = [
  {
    title: "A. Expressions of Gratitude",
    items: [
      { term: "Salamat.", meaning: "Thank you.", audioUrl: require("../../assets/audio/kapampangan/Salamat.aac") },
      { term: "Dakal a salamat.", meaning: "Thank you very much." },
      { term: "Alang nanuman.", meaning: "You're welcome.", audioUrl: require("../../assets/audio/kapampangan/Alang nanu man.m4a") },
      { term: "Salamat king saup mu.", meaning: "Thank you for your help." },
      { term: "Salamat pu.", meaning: "Thank you. (Respectful)" },
    ],
    examples: [
      [
        // Spelling aligned to speaker (Nov 24); was "libro"
        { speaker: "A", text: "Oyni ing libru mu." },
        { speaker: "B", text: "Dakal a salamat!" },
      ],
      [
        { speaker: "A", text: "Salamat pu king saup yu." },
        { speaker: "B", text: "Alang nanuman." },
      ],
    ],
  },
  {
    title: "B. Expressions of Apology",
    items: [
      { term: "Pasensya na.", meaning: "I'm sorry.", audioUrl: require("../../assets/audio/kapampangan/Pasensya na.m4a") },
      { term: "Patawad.", meaning: "My apologies." },
      { term: "Patawaran mu ku.", meaning: "Forgive me." },
      { term: "E ku misadya.", meaning: "I didn't mean to." },
      { term: "Pasensya na pu.", meaning: "I'm sorry. (Respectful)" },
    ],
    examples: [
      [
        { speaker: "A", text: "Natapakan mu ing paa ku." },
        { speaker: "B", text: "Ay, pasensya na!" },
      ],
      [
        { speaker: "A", text: "Obat ya ing huli ka?" },
        { speaker: "B", text: "Patawad pu. Atin kung problema king biyahe." },
      ],
    ],
  },
  {
    title: "C. Expressions of Agreement and Disagreement",
    items: [
      { term: "Wa.", meaning: "Yes.", audioUrl: require("../../assets/audio/kapampangan/Wa.m4a") },
      { term: "Alì.", meaning: "No.", audioUrl: require("../../assets/audio/kapampangan/Ali.m4a") },
      { term: "Sige.", meaning: "Okay / Sure." },
      { term: "Tutu ka.", meaning: "You're right." },
      { term: "Mayasa ku.", meaning: "I agree." },
      { term: "Makyabe ku.", meaning: "I agree.", audioUrl: require("../../assets/audio/kapampangan/Makyabe ku.m4a") },
      { term: "E ku mayasa.", meaning: "I disagree." },
      { term: "Siguru.", meaning: "Maybe." },
      // Spelling aligned to speaker (Nov 24); was "Mapalyari"
      { term: "Malyari.", meaning: "Possibly / It is possible." },
    ],
    examples: [
      [
        { speaker: "A", text: "Sasama ka ba keng amin?" },
        { speaker: "B", text: "Wa, sige!" },
      ],
      [
        { speaker: "A", text: "Mayap ya ing ideya na." },
        { speaker: "B", text: "Mayasa ku." },
      ],
      [
        { speaker: "A", text: "Tutu ba ing sagut ku?" },
        { speaker: "B", text: "Wa, tutu ka!" },
      ],
    ],
  },
  {
    title: "D. Expressions for Asking Permission and Requesting Help",
    items: [
      // Spelling aligned to speaker (Nov 24); was "Mapalyari"
      { term: "Malyari ba?", meaning: "May I? / Is it possible?" },
      { term: "Pwede ba?", meaning: "Can I? / Is it allowed?" },
      { term: "Pakiusap.", meaning: "Please. / A request." },
      { term: "Saupan mu ku.", meaning: "Please help me." },
      // Spelling aligned to speaker (Nov 24); was "Mapalyari"
      { term: "Malyari pu ba manyad saup?", meaning: "Can you help me?" },
      {
        // Spelling aligned to speaker (Nov 24); was "Mapalyari"
        term: "Malyari pu ba kung magtanung?",
        meaning: "May I ask a question?",
      },
    ],
    examples: [
      [
        // Spelling aligned to speaker (Nov 24); was "Mapalyari"
        { speaker: "A", text: "Malyari pu ba kung lumwal?" },
        // Spelling aligned to speaker (Nov 24); was "mapalyari"
        { speaker: "B", text: "Wa, malyari." },
      ],
      [
        // Spelling aligned to speaker (Nov 24); was "Mapalyari"
        { speaker: "A", text: "Malyari mu ba kung saupan?" },
        { speaker: "B", text: "Wa naman!" },
      ],
    ],
  },
  {
    title: "E. Expressions Used in Everyday Conversations",
    items: [
      { term: "Antabayan mu.", meaning: "Just a moment." },
      { term: "E ku balu.", meaning: "I don't know.", audioUrl: require("../../assets/audio/kapampangan/E ku balu.m4a") },
      // Spelling aligned to speaker (Nov 24); was "Intindian"
      { term: "Aintindian ku.", meaning: "I understand." },
      // Spelling aligned to speaker (Nov 24); was "intindian"
      { term: "E ku aintindian.", meaning: "I don't understand." },
      { term: "Tutu ba?", meaning: "Really? / Is that true?" },
      { term: "Talaga?", meaning: "Really?" },
      { term: "Mag-ingat ka.", meaning: "Take care." },
      { term: "Ayos la.", meaning: "It's okay." },
      { term: "Alang problema.", meaning: "No problem.", audioUrl: require("../../assets/audio/kapampangan/Alang problema.m4a") },
      { term: "Sige, mamaya na la.", meaning: "Okay, maybe later." },
    ],
  },
];

// VI. Activity 6: Speaking Practice. Meanings come from the vocabulary
// tables; "Wa pu, intindian ku pu." and "Sige, sasama ku." aren't in the
// tables, so they show no meaning.
// Easy mode keeps one phrase: the speaker questionnaire's item #8. The
// phrases replaced are in docs/easy-mode-removed/kapampangan-lesson2.md.
const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions:
    "Listen to the model pronunciation, then repeat the following expressions.",
  note: "Speaking Challenge: Record yourself saying at least five expressions. Try to pronounce each word clearly and naturally.",
  phrases: [
    // From speaker questionnaire (Nov 24), item #8.
    { id: "1", text: "E ku aintindian", meaning: "I don't understand." },
  ],
};

export const kapampanganLesson2: StructuredLesson = {
  lessonId: "kapampangan_2",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 2,
  title: "Common Expressions and Responses",
  level: "Beginner",
  unit: "Fundamentals",

  // II. Lesson Introduction
  intro: [
    "Mamagsalita ya ing tau king aldo-aldo. Aliwa pa king pamagbati at pamagpakilala, madalas mamagpasalamat, mamagpakiusap, mamagsori, mamagsang-ayon, o mamagsagut king tanung.",
    'Keng Kapampangan, atin salitang gamit para magpakit ning respetu at kabaitan. Metung kareni ing "pu", a madalas idagdag nung magsalita ka kareng matatwa, guru, at tau a gustu mung respetuhan.',
    "Keng leksyun a ini, mamamag-aral ka ning pamagsalita a makatulung king natural a pamagkomunikasyun king aldo-aldo.",
  ],
  exampleSituation: {
    description:
      // Spelling aligned to speaker (Nov 24); was "kaklase"
      "Pinahiram ka ning lapis ning kaklasi mu. Gustu mung magpasalamat.",
    lead: "Pwede mung sabian:",
    line: "Dakal a salamat!",
  },
  moreExampleSituations: [
    {
      description: "Nung mabunggu mu ing metung a tau, pwede mung sabian:",
      line: "Pasensya na!",
    },
  ],

  // I. Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize common Kapampangan expressions used in everyday conversations.",
    "Understand and use polite expressions when communicating with others.",
    "Respond appropriately to simple questions and statements.",
    "Express gratitude, apologies, agreement, disagreement, and requests.",
    "Participate in short conversations using appropriate responses.",
  ],

  expressionsIntro:
    "Ding pamagsalita a ini makatulung para maging mapitagan at makabuluhan ing pamagsalita.",
  expressionGroups,

  // IV. Important Language Notes
  languageNotes: [
    {
      title: '1. Using "Pu" and "Wa pu"',
      body: [
        "Ing pu at wa pu ay madalas gamitan para magpakit ning respetu.",
        "Pu ing idagdag king pamagsalita para maging mapitagan.",
        'Wa pu ing mapitagan a paralan ning pamagsabi ning "wa" (yes).',
      ],
      table: {
        leftHeading: "Ordinary Expression",
        rightHeading: "Respectful Expression",
        rows: [
          { left: "Salamat.", right: "Salamat pu." },
          { left: "Wa.", right: "Wa pu." },
          { left: "Pasensya na.", right: "Pasensya na pu." },
          // Spelling aligned to speaker (Nov 24); was "Kumusta"
          { left: "Comusta ka?", right: "Comusta pu kayu?" },
          { left: "Sige.", right: "Wa pu, sige pu." },
        ],
      },
      remember:
        'Ing gamit ning "pu" at "wa pu" ay depende king relasyun at situasyun. Madalas gamitan kareng matatwa, guru, at e kilalang matwa. E ya kailangan king balang pamagsalita.',
    },
    {
      title: '2. Using "Ika" and "Kayu"',
      body: [
        'Ika – informal singular "you."',
        'Kayu – plural "you," or a respectful form when addressing one person.',
      ],
      examples: [
        // Spelling aligned to speaker (Nov 24); was "Kumusta"
        { text: "Comusta ka?", meaning: "How are you?" },
        // Spelling aligned to speaker (Nov 24); was "Kumusta"
        { text: "Comusta kayu?", meaning: "How are you all?" },
        // Spelling aligned to speaker (Nov 24); was "Kumusta"
        { text: "Comusta pu kayu?", meaning: "How are you? (Respectful)" },
      ],
    },
    {
      title: "3. Responding Naturally",
      body: [
        "Ing metung a pamagsalita ay e kailangang mahaba. Minsan sapat na ing maiklung salita.",
      ],
      table: {
        leftHeading: "Someone says",
        rightHeading: "You can answer",
        rows: [
          { left: "Salamat!", right: "Alang nanuman!" },
          { left: "Pasensya na!", right: "Ayos la!" },
          // Spelling aligned to speaker (Nov 24); was "Mapalyari"
          { left: "Malyari ba?", right: "Wa, sige!" },
          { left: "E ku balu.", right: "Sige, saupan daka." },
        ],
      },
    },
  ],

  // V. Guided Conversation
  conversations: [
    {
      situation: "Situation 1: Thanking a Classmate",
      lines: [
        {
          speaker: "Maria",
          // Spelling aligned to speaker (Nov 24); was "Mapalyari"
          text: "Malyari mu ba kung pahiramin ning lapis?",
        },
        { speaker: "Ana", text: "Wa naman. Oyni." },
        { speaker: "Maria", text: "Dakal a salamat!" },
        { speaker: "Ana", text: "Alang nanuman!" },
      ],
    },
    {
      situation: "Situation 2: Apologizing to Someone",
      lines: [
        { speaker: "Juan", text: "Obat mu pinabuak ing danum?" },
        { speaker: "Pedro", text: "Pasensya na! E ku misadya." },
        {
          speaker: "Juan",
          text: "Ayos la. Mag-ingat ka na la king susunud.",
        },
        { speaker: "Pedro", text: "Sige. Salamat king pamagpatawad." },
      ],
    },
    {
      situation: "Situation 3: Asking a Teacher for Permission",
      lines: [
        {
          speaker: "Estudyante",
          // Spelling aligned to speaker (Nov 24); was "mapalyari"
          text: "Ma'am, malyari pu ba kung magtanung?",
        },
        { speaker: "Guro", text: "Wa naman. Nanu ya iyan?" },
        // Spelling aligned to speaker (Nov 24); was "intindian"
        { speaker: "Estudyante", text: "E ku aintindian ing aralin tamu." },
        { speaker: "Guro", text: "Sige. Ulitan tamung pasibayu." },
        { speaker: "Estudyante", text: "Dakal a salamat pu!" },
      ],
    },
    {
      situation: "Situation 4: Making Plans with a Friend",
      lines: [
        { speaker: "Ana", text: "Sasama ka ba keng amin mamaya?" },
        // Spelling aligned to speaker (Nov 24); was "Nokarin"
        { speaker: "Mark", text: "Siguru. Nukarin kayu mamunta?" },
        { speaker: "Ana", text: "Mamunta kami king parke." },
        { speaker: "Mark", text: "Sige! Sasama ku." },
        { speaker: "Ana", text: "Ayos! Magkikita tamu mamaya!" },
      ],
    },
  ],

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson2.md.
  matchActivity: {
    title: "Match the Expression",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Nov 24), item #1. Spelling aligned (Nov
    // 24): "alang nanu man" → "alang nanuman".
    pairs: [
      { id: "1", term: "alang nanuman", answer: "You're welcome" },
      { id: "2", term: "E ku balu", answer: "I don't know" },
      { id: "3", term: "Alang problema", answer: "No problem" },
      { id: "4", term: "Makyabe ku", answer: "I agree" },
      { id: "5", term: "Pasensya na", answer: "I'm sorry" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["I disagree", "Please help me", "Just a moment", "Thank you"],
  },

  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Choose the Appropriate Response",
    instructions: "Select the most appropriate response.",
    questions: [
      // From speaker questionnaire (Nov 24), item #2. Spelling aligned (Nov
      // 24): "aintindyan" → "aintindian".
      {
        id: 1,
        prompt: "Your teacher asks if you understand the lesson, and you do.",
        options: [
          { key: "A", text: "E ku balu" },
          { key: "B", text: "Ali ke aintindian" },
          { key: "C", text: "Opu, aintindian ku" },
          { key: "D", text: "Pasensya na" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #3.
      {
        id: 2,
        prompt: "Your friend invites you to join an activity, and you agree.",
        options: [
          { key: "A", text: "Ali ko makiayun" },
          { key: "B", text: "Sige, tuki ku" },
          { key: "C", text: "Sensya na" },
          { key: "D", text: "Ali ke aintindian" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #4.
      {
        id: 3,
        prompt: 'What does "Ustu ka" mean?',
        options: [
          { key: "A", text: "Maybe" },
          { key: "B", text: "You're right." },
          { key: "C", text: "Really?" },
          { key: "D", text: "It's okay." },
        ],
        answerKey: "B",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions:
      "Choose the appropriate word or expression to complete each sentence.",
    items: [
      // From speaker questionnaire (Nov 24), item #5.
      {
        id: "1",
        sentence: "Dakal a_______ keng saup yu.",
        answer: "Salamat",
        wordBank: [
          "Talaga",
          "Siguru",
          "Pasensya",
          "Sagli mu",
          "Mimingat",
          "Salamat",
          "Paalam",
        ],
      },
      // From speaker questionnaire (Nov 24), item #6.
      {
        id: "2",
        sentence: "________ ku pung mangutang?",
        answer: "Malyari",
        wordBank: [
          "Malyari",
          "Pasensya",
          "Salamat",
          "Sagli mu",
          "Mimingat",
          "Talaga",
          "Mako naku",
        ],
      },
    ],
  },

  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Kapampangan: …").
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Kapampangan sentence.",
    items: [
      // From speaker questionnaire (Nov 24), item #7.
      {
        id: "1",
        words: ["pagiampa", "ku", "E"],
        answer: ["E", "ku", "pagiampa"],
        display: "E ku pagiampa",
        meaning: "I didn't mean to.",
        distractors: ["sadya", "ali", "ko"],
      },
    ],
  },

  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // Waiting for speaker: the questionnaire's item #9 asks about "po"
      // (still Tagalog), so the earlier item is kept; to be confirmed by a
      // Kapampangan speaker. Spelling aligned (Nov 24): "Mapalyari" →
      // "Malyari".
      {
        id: 1,
        prompt: "Which expression politely asks for someone's help?",
        options: [
          { key: "A", text: "Mag-ingat ka." },
          { key: "B", text: "Tutu ba?" },
          { key: "C", text: "Malyari mu ba kung saupan?" },
          { key: "D", text: "Alang nanuman." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt:
          'Someone tells you, "Mimingat ka!" What is an appropriate response?',
        options: [
          { key: "A", text: "Ika rin!" },
          { key: "B", text: "E ku balu" },
          { key: "C", text: "Pasensya na." },
          { key: "D", text: "ali ku bisa" },
        ],
        answerKey: "A",
      },
    ],
  },

  speaking,

  // VIII. Gamification and Reward
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      {
        section: "conversation",
        label: "Finished guided conversations",
        xp: 10,
      },
      { section: "match", label: "Complete matching activity", xp: 5 },
      { section: "sentences", label: "Complete sentence exercise", xp: 10 },
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      { section: "assessment", label: "Pass lesson assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "Polite Communicator Badge",
      description:
        "Awarded after completing the lesson and passing the assessment.",
    },
    completionRequirement:
      "At least 70% in the lesson assessment. Learners who do not reach the required score may review the vocabulary, language notes, and conversations before retaking the assessment.",
  },

  // VI. Activities 4 and 5 — no screen yet (the document gives no choices
  // or answers for them).
  extraActivities: [
    {
      title: "Identify the Situation",
      instructions:
        "Identify which expression is most appropriate for each situation.",
      items: [
        "You want to thank your teacher.",
        "You accidentally break your friend's pencil.",
        "You do not understand a question.",
        "Someone asks you if you agree with an idea.",
        "Your friend is about to go home.",
      ],
    },
    {
      title: "Complete the Conversation",
      instructions: "Fill in the missing expressions.",
      items: [
        // Spelling aligned to speaker (Nov 24); was "Mapalyari"
        "Ana: Malyari mu ba kung saupan?",
        "Mark: Wa naman! Nanu ya ing kailangan mu?",
        // Spelling aligned to speaker (Nov 24); was "intindian"
        "Ana: E ku aintindian ing tanung a ini.",
        "Mark: Sige, saupan daka.",
        "Ana: ___________!",
        "Mark: __________!",
      ],
      note: "Learners should select expressions that appropriately complete the conversation.",
    },
  ],
};
