import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 26 — imported from "Lesson Plan.pdf", pages 1067–1080.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, match, arrange, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, completion requirement.
// The practice answers are INFERRED drafts, not from the PDF. See
// docs/waray-draft-answer-keys.md for each answer and how it was found.

export const warayLesson26: StructuredLesson = {
  lessonId: "waray_26",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 26,
  title: "Idiomatic Expressions and Common Sayings",
  level: "Advanced",
  unit: "Unit 2 – Language Development",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Lessons 21–25",
  languageVariety: "Contemporary Waray spoken in Western Samar",
  intro: [
    "People do not always communicate using literal meanings. In everyday conversations, they may use expressions that describe feelings, attitudes, experiences, or situations indirectly.",
    "These expressions are often called idioms or figurative expressions. Their meanings cannot always be understood by translating each word separately.",
    "For example, in English, the expression “a heavy heart” does not refer to the physical weight of a person's heart. It describes sadness or emotional difficulty.",
    "Waray speakers also use expressions that communicate ideas beyond their literal meanings. Some expressions may be familiar across Western Samar, while others may be more common in particular communities or among certain generations.",
    "In this lesson, learners will explore selected expressions and practice understanding them through context. The examples are learning candidates and should be checked by a Western Samar Waray language evaluator before being finalized in the application.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify expressions whose meanings may differ from their literal meanings.",
    "Understand the meaning of selected Waray expressions based on context.",
    "Distinguish literal expressions from figurative expressions.",
    "Use appropriate expressions when communicating feelings, attitudes, and opinions.",
    "Interpret common sayings without translating them word for word.",
    "Recognize that expressions may vary depending on the speaker, community, and situation.",
  ],
  assessment: {
    instructions: "Choose the best answer for each question.",
    passPercent: 70,
    questions: [
      {
        id: 1,
        prompt: "What is an idiom?",
        options: [
          {
            key: "A",
            text: "A word that always has only one meaning.",
          },
          {
            key: "B",
            text: "An expression whose intended meaning may differ from its literal meaning.",
          },
          {
            key: "C",
            text: "A sentence that contains only numbers.",
          },
          {
            key: "D",
            text: "A word used only in writing.",
          },
        ],
        answerKey: "B",
      },
      {
        id: 2,
        prompt: "What does Maupay an buot niya communicate?",
        options: [
          {
            key: "A",
            text: "He/She is kind-hearted.",
          },
          {
            key: "B",
            text: "He/She is physically strong.",
          },
          {
            key: "C",
            text: "He/She is wealthy.",
          },
          {
            key: "D",
            text: "He/She is tall.",
          },
        ],
        answerKey: "A",
      },
      {
        id: 3,
        prompt: "What is the closest meaning of Ayaw kawad-i hin paglaom?",
        options: [
          {
            key: "A",
            text: "Do not lose hope.",
          },
          {
            key: "B",
            text: "Do not forget your belongings.",
          },
          {
            key: "C",
            text: "Do not leave early.",
          },
          {
            key: "D",
            text: "Do not become tired.",
          },
        ],
        answerKey: "A",
      },
      {
        id: 4,
        prompt: "Which expression describes a patient person?",
        options: [
          {
            key: "A",
            text: "Maluya an buot.",
          },
          {
            key: "B",
            text: "Mapailubon hiya.",
          },
          {
            key: "C",
            text: "Dako an balay.",
          },
          {
            key: "D",
            text: "Itom an bag.",
          },
        ],
        answerKey: "B",
      },
      {
        id: 5,
        prompt: "Why is context important when interpreting an idiom?",
        options: [
          {
            key: "A",
            text: "It helps identify the intended meaning.",
          },
          {
            key: "B",
            text: "It changes every word into a number.",
          },
          {
            key: "C",
            text: "It removes the need to understand the expression.",
          },
          {
            key: "D",
            text: "It makes all expressions literal.",
          },
        ],
        answerKey: "A",
      },
      {
        id: 6,
        prompt: "What does Marig-on an iya buot suggest?",
        options: [
          {
            key: "A",
            text: "The person is determined or strong-willed.",
          },
          {
            key: "B",
            text: "The person is physically tall.",
          },
          {
            key: "C",
            text: "The person is hungry.",
          },
          {
            key: "D",
            text: "The person is sleepy.",
          },
        ],
        answerKey: "A",
      },
      {
        id: 7,
        prompt: "Which statement is primarily literal?",
        options: [
          {
            key: "A",
            text: "Maupay an buot niya.",
          },
          {
            key: "B",
            text: "Marig-on an iya buot.",
          },
          {
            key: "C",
            text: "Dako an balay.",
          },
          {
            key: "D",
            text: "Ayaw kawad-i hin paglaom.",
          },
        ],
        answerKey: "C",
      },
      {
        id: 8,
        prompt: "Which expression is suitable for encouraging someone who has failed?",
        options: [
          {
            key: "A",
            text: "Ayaw kawad-i hin paglaom.",
          },
          {
            key: "B",
            text: "Dako an balay.",
          },
          {
            key: "C",
            text: "Itom an bag.",
          },
          {
            key: "D",
            text: "Pira an presyo?",
          },
        ],
        answerKey: "A",
      },
      {
        id: 9,
        prompt: "What should learners do when they encounter an unfamiliar regional expression?",
        options: [
          {
            key: "A",
            text: "Assume its meaning based on individual words.",
          },
          {
            key: "B",
            text: "Consider its context and ask a fluent speaker when necessary.",
          },
          {
            key: "C",
            text: "Translate it word for word without checking.",
          },
          {
            key: "D",
            text: "Ignore the expression.",
          },
        ],
        answerKey: "B",
      },
      {
        id: 10,
        prompt: "Why should idioms and sayings be reviewed by local language experts?",
        options: [
          {
            key: "A",
            text: "Their meanings and usage may vary across communities.",
          },
          {
            key: "B",
            text: "All idioms have identical meanings in every language.",
          },
          {
            key: "C",
            text: "Local expressions never change.",
          },
          {
            key: "D",
            text: "Idioms are only used in formal writing.",
          },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Use the Expression in Context",
      kind: "other",
      instructions: "Write one short Waray sentence using each expression. Provide its English translation.",
      items: [
        "Maupay an buot.",
        "Marig-on an buot.",
        "Mapailubon.",
        "Ayaw kawad-i hin paglaom.",
        "Hunahunaa anay hin maupay.",
      ],
    },
  ],
  choiceActivity: {
    title: "Identify the Meaning",
    questions: [
      {
        id: 1,
        prompt: "Maupay an buot niya.",
        options: [
          {
            key: "A",
            text: "He/She is kind-hearted.",
          },
          {
            key: "B",
            text: "He/She is physically tall.",
          },
          {
            key: "C",
            text: "He/She is hungry.",
          },
        ],
        answerKey: "A",
        title: "Identify the Meaning",
        instructions: "Read each expression and select the meaning that best describes it.",
      },
      {
        id: 2,
        prompt: "Marig-on an iya buot.",
        options: [
          {
            key: "A",
            text: "He/She is strong-willed.",
          },
          {
            key: "B",
            text: "He/She is sleepy.",
          },
          {
            key: "C",
            text: "He/She is confused.",
          },
        ],
        answerKey: "A",
        title: "Identify the Meaning",
        instructions: "Read each expression and select the meaning that best describes it.",
      },
      {
        id: 3,
        prompt: "Ayaw kawad-i hin paglaom.",
        options: [
          {
            key: "A",
            text: "Do not lose hope.",
          },
          {
            key: "B",
            text: "Do not leave the house.",
          },
          {
            key: "C",
            text: "Do not forget your name.",
          },
        ],
        answerKey: "A",
        title: "Identify the Meaning",
        instructions: "Read each expression and select the meaning that best describes it.",
      },
      {
        id: 4,
        prompt: "Mapailubon hiya.",
        options: [
          {
            key: "A",
            text: "He/She is patient.",
          },
          {
            key: "B",
            text: "He/She is careless.",
          },
          {
            key: "C",
            text: "He/She is angry.",
          },
        ],
        answerKey: "A",
        title: "Identify the Meaning",
        instructions: "Read each expression and select the meaning that best describes it.",
      },
      {
        id: 5,
        prompt: "Kinahanglan hunahunaon hin maupay.",
        options: [
          {
            key: "A",
            text: "It needs to be considered carefully.",
          },
          {
            key: "B",
            text: "It needs to be forgotten.",
          },
          {
            key: "C",
            text: "It needs to be thrown away.",
          },
        ],
        answerKey: "A",
        title: "Identify the Meaning",
        instructions: "Read each expression and select the meaning that best describes it.",
      },
      {
        id: 6,
        prompt: "Dako an balay.",
        options: [
          {
            key: "A",
            text: "Literal",
          },
          {
            key: "B",
            text: "Figurative/descriptive",
          },
        ],
        answerKey: "A",
        title: "Literal or Figurative?",
        instructions: "Identify whether each statement is primarily literal or figurative/descriptive.",
      },
      {
        id: 7,
        prompt: "Maupay an buot ni Maria.",
        options: [
          {
            key: "A",
            text: "Literal",
          },
          {
            key: "B",
            text: "Figurative/descriptive",
          },
        ],
        answerKey: "B",
        title: "Literal or Figurative?",
        instructions: "Identify whether each statement is primarily literal or figurative/descriptive.",
      },
      {
        id: 8,
        prompt: "Itom an iya bag.",
        options: [
          {
            key: "A",
            text: "Literal",
          },
          {
            key: "B",
            text: "Figurative/descriptive",
          },
        ],
        answerKey: "A",
        title: "Literal or Figurative?",
        instructions: "Identify whether each statement is primarily literal or figurative/descriptive.",
      },
      {
        id: 9,
        prompt: "Marig-on an iya buot.",
        options: [
          {
            key: "A",
            text: "Literal",
          },
          {
            key: "B",
            text: "Figurative/descriptive",
          },
        ],
        answerKey: "B",
        title: "Literal or Figurative?",
        instructions: "Identify whether each statement is primarily literal or figurative/descriptive.",
      },
      {
        id: 10,
        prompt: "Mapailubon hiya.",
        options: [
          {
            key: "A",
            text: "Literal",
          },
          {
            key: "B",
            text: "Figurative/descriptive",
          },
        ],
        answerKey: "B",
        title: "Literal or Figurative?",
        instructions: "Identify whether each statement is primarily literal or figurative/descriptive.",
      },
    ],
  },
  fillInBlanks: {
    title: "Complete the Conversation",
    instructions: "Choose the appropriate expression to complete each conversation.",
    items: [
      {
        id: "1",
        sentence: "A: Nasusubo ako kay napakyas ako ha akon proyekto. B: __________________________",
        answer: "Ayaw kawad-i hin paglaom.",
        title: "Complete the Conversation",
        instructions: "Choose the appropriate expression to complete each conversation.",
        wordBank: [
          "Maupay an buot niya.",
          "Ayaw kawad-i hin paglaom.",
          "Mapailubon hiya.",
          "Hunahunaa anay hin maupay.",
          "Salamat ha imo pagdasig.",
        ],
      },
      {
        id: "2",
        sentence: "A: Ano an imo masisiring kan Ana? B: __________________________ kay pirme hiya nabulig ha iba.",
        answer: "Maupay an buot niya.",
        title: "Complete the Conversation",
        instructions: "Choose the appropriate expression to complete each conversation.",
        wordBank: [
          "Maupay an buot niya.",
          "Ayaw kawad-i hin paglaom.",
          "Mapailubon hiya.",
          "Hunahunaa anay hin maupay.",
          "Salamat ha imo pagdasig.",
        ],
      },
      {
        id: "3",
        sentence: "A: Diri ako sigurado kon ano an akon pipilion. B: __________________________",
        answer: "Hunahunaa anay hin maupay.",
        title: "Complete the Conversation",
        instructions: "Choose the appropriate expression to complete each conversation.",
        wordBank: [
          "Maupay an buot niya.",
          "Ayaw kawad-i hin paglaom.",
          "Mapailubon hiya.",
          "Hunahunaa anay hin maupay.",
          "Salamat ha imo pagdasig.",
        ],
      },
      {
        id: "4",
        sentence: "A: Diri hiya nasisina bisan maiha an paghuwat. B: __________________________",
        answer: "Mapailubon hiya.",
        title: "Complete the Conversation",
        instructions: "Choose the appropriate expression to complete each conversation.",
        wordBank: [
          "Maupay an buot niya.",
          "Ayaw kawad-i hin paglaom.",
          "Mapailubon hiya.",
          "Hunahunaa anay hin maupay.",
          "Salamat ha imo pagdasig.",
        ],
      },
      {
        id: "5",
        sentence: "A: Ayaw pag-undang. Makakaya mo ito. B: __________________________",
        answer: "Salamat ha imo pagdasig.",
        title: "Complete the Conversation",
        instructions: "Choose the appropriate expression to complete each conversation.",
        wordBank: [
          "Maupay an buot niya.",
          "Ayaw kawad-i hin paglaom.",
          "Mapailubon hiya.",
          "Hunahunaa anay hin maupay.",
          "Salamat ha imo pagdasig.",
        ],
      },
    ],
  },
  answerKeysInferred: true,
  rewards: {
    items: [
      {
        section: "vocabulary",
        label: "Vocabulary Review + Expression Recognition",
        xp: 20,
      },
      {
        section: "conversation",
        label: "Guided Conversation",
        xp: 10,
      },
      {
        section: "sentences",
        label: "Practice Activities",
        xp: 15,
      },
      {
        section: "assessment",
        label: "Lesson Assessment",
        xp: 15,
      },
    ],
    total: 60,
    badge: {
      name: "Figurative Language Explorer Badge",
      description: "Awarded to learners who successfully identify and interpret selected Waray expressions using context.",
    },
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Recognize selected Waray expressions and their intended meanings.",
    "Distinguish literal statements from figurative descriptions.",
    "Interpret expressions using the surrounding conversation.",
    "Use appropriate expressions when describing people and situations.",
    "Understand that regional expressions may differ in meaning and usage.",
    "Lesson Completion Criteria:",
    "Complete the vocabulary review.",
    "Finish all practice activities.",
    "Participate in the guided conversation exercises.",
    "Obtain at least 70% in the lesson assessment.",
    "Earn up to 60 XP and unlock the Figurative Language Explorer Badge.",
  ],
  matchActivity: {
    title: "Match the Words",
    instructions: "Match the Waray expression with its English meaning.",
    pairs: [
      {
        id: "1",
        term: "Kahulogan",
        answer: "Meaning",
      },
      {
        id: "2",
        term: "Panultihon",
        answer: "Saying",
      },
      {
        id: "3",
        term: "Ekspresyon",
        answer: "Expression",
      },
      {
        id: "4",
        term: "Marig-on an buot",
        answer: "Courageous / Strong-willed",
      },
      {
        id: "5",
        term: "Pagbati",
        answer: "Feeling",
      },
    ],
  },
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Waray sentence.",
    items: [
      {
        id: "1",
        words: [
          "buot",
          "niya",
          "an",
          "Maupay",
        ],
        answer: [
          "Maupay",
          "an",
          "buot",
          "niya",
        ],
        display: "Maupay an buot niya.",
        meaning: "He/She is kind-hearted.",
      },
      {
        id: "2",
        words: [
          "iya",
          "an",
          "buot",
          "Marig-on",
        ],
        answer: [
          "Marig-on",
          "an",
          "iya",
          "buot",
        ],
        display: "Marig-on an iya buot.",
        meaning: "He/She is strong-willed.",
      },
      {
        id: "3",
        words: [
          "iya",
          "an",
          "Maluya",
          "buot",
        ],
        answer: [
          "Maluya",
          "an",
          "iya",
          "buot",
        ],
        display: "Maluya an iya buot.",
        meaning: "He/She feels discouraged.",
      },
      {
        id: "4",
        words: [
          "nawawad-an",
          "basta-basta",
          "hiya",
          "Diri",
          "paglaom",
          "hin",
        ],
        answer: [
          "Diri",
          "hiya",
          "basta-basta",
          "nawawad-an",
          "hin",
          "paglaom",
        ],
        display: "Diri hiya basta-basta nawawad-an hin paglaom.",
        meaning: "He/She does not easily lose hope.",
      },
      {
        id: "5",
        words: [
          "naeksperyensyahan",
          "Damo",
          "an",
          "iya",
        ],
        answer: [
          "Damo",
          "an",
          "iya",
          "naeksperyensyahan",
        ],
        display: "Damo an iya naeksperyensyahan.",
        meaning: "He/She has experienced many things.",
      },
    ],
  },
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_26",
    phrases: [
      {
        id: "1",
        text: "Maupay an buot niya.",
        respelling: "ma-u-pay an bu-ot ni-ya",
        meaning: "He/She is kind-hearted.",
      },
      {
        id: "2",
        text: "Marig-on an iya buot.",
        respelling: "ma-ri-gon an ee-yah bu-ot",
        meaning: "He/She is strong-willed.",
      },
      {
        id: "3",
        text: "Maluya an iya buot.",
        respelling: "ma-lu-ya an ee-yah bu-ot",
        meaning: "He/She feels discouraged.",
      },
      {
        id: "4",
        text: "Mapailubon hiya.",
        respelling: "ma-pa-i-lu-bon hee-yah",
        meaning: "He/She is patient.",
      },
      {
        id: "5",
        text: "Diri hiya basta-basta nawawad-an hin paglaom.",
        respelling: "di-ri hee-yah bas-ta-bas-ta na-wa-wad-an hin pag-la-om",
        meaning: "He/She does not easily lose hope.",
      },
      {
        id: "6",
        text: "Damo an iya naeksperyensyahan.",
        respelling: "da-mo an ee-yah na-ek-sper-yen-sya-han",
        meaning: "He/She has experienced many things.",
      },
      {
        id: "7",
        text: "May rason hiya ha iya ginhimo.",
        respelling: "may rah-sohn hee-yah ha ee-yah gin-hi-mo",
        meaning: "He/She has a reason for what was done.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Describing a Friend.",
    lead: "You can begin by saying:",
    line: "Kumusta an imo bag-o nga sangkay?",
    translation: "How is your new friend?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  vocabulary: [
    {
      term: "Idiom / pananglitan nga diri literal an kahulogan",
      meaning: "Idiom",
      pronunciation: "I-di-yom",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Ekspresyon",
      meaning: "Expression",
      pronunciation: "Eks-pres-yon",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Panultihon",
      meaning: "Saying",
      pronunciation: "Pa-nul-ti-hon",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Kahulogan",
      meaning: "Meaning",
      pronunciation: "Ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Literal nga kahulogan",
      meaning: "Literal meaning",
      pronunciation: "Li-te-ral nga ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Diri literal nga kahulogan",
      meaning: "Figurative meaning",
      pronunciation: "Di-ri li-te-ral nga ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Konteksto",
      meaning: "Context",
      pronunciation: "Kon-tek-sto",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Pagbati",
      meaning: "Feeling",
      pronunciation: "Pag-ba-ti",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Pamatasan / batasan",
      meaning: "Attitude",
      pronunciation: "Pa-ma-ta-san",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "A",
          text: "Maupay an iya buot. Pirme hiya nabulig ha iba.",
          translation: "He/She is kind-hearted. He/She always helps others.",
        },
        {
          speaker: "B",
          text: "Maupay man ito nga batasan.",
          translation: "That is a good attitude.",
        },
      ],
    },
    {
      term: "Eksperyensya",
      meaning: "Experience",
      pronunciation: "Eks-per-yen-sya",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Maupay an buot",
      meaning: "Kind-hearted",
      pronunciation: "Ma-u-pay an bu-ot",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "",
          text: "Maupay an buot niya.",
          translation: "He/She is kind-hearted. · Describing a helpful person.",
        },
      ],
    },
    {
      term: "Marig-on an buot",
      meaning: "Courageous / Strong-willed",
      pronunciation: "Ma-ri-gon an bu-ot",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Maluya an buot",
      meaning: "Discouraged",
      pronunciation: "Ma-lu-ya an bu-ot",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Mapailubon",
      meaning: "Patient",
      pronunciation: "Ma-pa-i-lu-bon",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "A",
          text: "Maupay man ito nga batasan.",
          translation: "That is a good attitude.",
        },
        {
          speaker: "B",
          text: "Oo. Mapailubon liwat hiya.",
          translation: "Yes. He/She is also patient.",
        },
      ],
    },
    {
      term: "Mahunahunaon",
      meaning: "Thoughtful",
      pronunciation: "Ma-hu-na-hu-na-on",
      usage: "From this lesson's vocabulary list.",
    },
  ],
  greetings: [
    {
      term: "Idiom / pananglitan nga diri literal an kahulogan",
      meaning: "Idiom",
      pronunciation: "I-di-yom",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Ekspresyon",
      meaning: "Expression",
      pronunciation: "Eks-pres-yon",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Panultihon",
      meaning: "Saying",
      pronunciation: "Pa-nul-ti-hon",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Kahulogan",
      meaning: "Meaning",
      pronunciation: "Ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Literal nga kahulogan",
      meaning: "Literal meaning",
      pronunciation: "Li-te-ral nga ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Diri literal nga kahulogan",
      meaning: "Figurative meaning",
      pronunciation: "Di-ri li-te-ral nga ka-hu-lo-gan",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Konteksto",
      meaning: "Context",
      pronunciation: "Kon-tek-sto",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Pagbati",
      meaning: "Feeling",
      pronunciation: "Pag-ba-ti",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Pamatasan / batasan",
      meaning: "Attitude",
      pronunciation: "Pa-ma-ta-san",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "A",
          text: "Maupay an iya buot. Pirme hiya nabulig ha iba.",
          translation: "He/She is kind-hearted. He/She always helps others.",
        },
        {
          speaker: "B",
          text: "Maupay man ito nga batasan.",
          translation: "That is a good attitude.",
        },
      ],
    },
    {
      term: "Eksperyensya",
      meaning: "Experience",
      pronunciation: "Eks-per-yen-sya",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Maupay an buot",
      meaning: "Kind-hearted",
      pronunciation: "Ma-u-pay an bu-ot",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "",
          text: "Maupay an buot niya.",
          translation: "He/She is kind-hearted. · Describing a helpful person.",
        },
      ],
    },
    {
      term: "Marig-on an buot",
      meaning: "Courageous / Strong-willed",
      pronunciation: "Ma-ri-gon an bu-ot",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Maluya an buot",
      meaning: "Discouraged",
      pronunciation: "Ma-lu-ya an bu-ot",
      usage: "From this lesson's vocabulary list.",
    },
    {
      term: "Mapailubon",
      meaning: "Patient",
      pronunciation: "Ma-pa-i-lu-bon",
      usage: "From this lesson's vocabulary list.",
      example: [
        {
          speaker: "A",
          text: "Maupay man ito nga batasan.",
          translation: "That is a good attitude.",
        },
        {
          speaker: "B",
          text: "Oo. Mapailubon liwat hiya.",
          translation: "Yes. He/She is also patient.",
        },
      ],
    },
    {
      term: "Mahunahunaon",
      meaning: "Thoughtful",
      pronunciation: "Ma-hu-na-hu-na-on",
      usage: "From this lesson's vocabulary list.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Describing Character",
      pattern: "Word + an buot",
      examples: [
        "Maupay an buot",
        "Marig-on an buot",
        "Maluya an buot",
      ],
    },
    {
      label: "Pattern 2: Describing Someone",
      pattern: "Word + an iya buot.",
      examples: [
        "Marig-on an iya buot.",
        "Maluya an iya buot.",
      ],
    },
  ],
  sentences: [
    {
      text: "Maupay an buot niya.",
      meaning: "He/She is kind-hearted. · Describing a helpful person.",
    },
    {
      text: "Marig-on an iya buot.",
      meaning: "He/She is strong-willed. · Describing someone who does not easily give up.",
    },
    {
      text: "Maluya an iya buot.",
      meaning: "He/She feels discouraged. · Describing someone who has lost confidence.",
    },
    {
      text: "Mapailubon hiya.",
      meaning: "He/She is patient. · Describing someone who remains calm while waiting.",
    },
    {
      text: "Diri hiya basta-basta nawawad-an hin paglaom.",
      meaning: "He/She does not easily lose hope. · Describing someone who keeps trying.",
    },
    {
      text: "Damo an iya naeksperyensyahan.",
      meaning: "He/She has experienced many things. · Describing someone with considerable life experience.",
    },
    {
      text: "May rason hiya ha iya ginhimo.",
      meaning: "He/She has a reason for what was done. · Explaining someone's actions.",
    },
    {
      text: "Kinahanglan hunahunaon hin maupay.",
      meaning: "It needs to be thought through carefully. · Advising someone to consider a decision.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Describing a Friend",
      lines: [
        {
          speaker: "Ana",
          text: "Kumusta an imo bag-o nga sangkay?",
          translation: "How is your new friend?",
        },
        {
          speaker: "Ben",
          text: "Maupay an iya buot. Pirme hiya nabulig ha iba.",
          translation: "He/She is kind-hearted. He/She always helps others.",
        },
        {
          speaker: "Ana",
          text: "Maupay man ito nga batasan.",
          translation: "That is a good attitude.",
        },
        {
          speaker: "Ben",
          text: "Oo. Mapailubon liwat hiya.",
          translation: "Yes. He/She is also patient.",
        },
      ],
      situation: "Ana and Ben: Describing a Friend.",
    },
    {
      title: "Conversation B: Encouraging a Classmate",
      lines: [
        {
          speaker: "Carlo",
          text: "Nasusubo ako kay waray ako makapasar ha eksam.",
          translation: "I feel sad because I did not pass the examination.",
        },
        {
          speaker: "Dina",
          text: "Ayaw kawad-i hin paglaom.",
          translation: "Do not lose hope.",
        },
        {
          speaker: "Carlo",
          text: "Pero makuri gud an leksyon.",
          translation: "But the lesson is really difficult.",
        },
        {
          speaker: "Dina",
          text: "Padayon la ha pag-aram. Mahibabaro ka liwat.",
          translation: "Just continue studying. You will learn eventually.",
        },
        {
          speaker: "Carlo",
          text: "Salamat ha imo pagdasig.",
          translation: "Thank you for encouraging me.",
        },
      ],
      situation: "Carlo and Dina: Encouraging a Classmate.",
    },
    {
      title: "Conversation C: Giving Advice",
      lines: [
        {
          speaker: "Ella",
          text: "Diri ako sigurado kon kakarawaton ko an trabaho.",
          translation: "I am not sure whether I should accept the job.",
        },
        {
          speaker: "Fred",
          text: "Hunahunaa anay hin maupay an imo desisyon.",
          translation: "Think carefully about your decision first.",
        },
        {
          speaker: "Ella",
          text: "Kay ano nga kinahanglan ko maghunahuna hin dugay?",
          translation: "Why do I need to think about it carefully?",
        },
        {
          speaker: "Fred",
          text: "Importante nga hibaroan mo an mga bentaha ngan disbentaha.",
          translation: "It is important to know the advantages and disadvantages.",
        },
        {
          speaker: "Ella",
          text: "Husto ka. Susumatan ko ikaw kon nakadesisyon na ako.",
          translation: "You are right. I will tell you once I have decided.",
        },
      ],
      situation: "Ella and Fred: Giving Advice.",
    },
  ],
  languageNotes: [
    {
      title: "Understanding Idiomatic Expressions",
      body: [
        "An idiom is a group of words that communicates a meaning different from the direct meaning of its individual words.",
        "For example:",
        "• English: “He has a big heart.”",
        "• Meaning: He is kind and generous.",
        "• The expression does not describe the physical size of his heart.",
        "In Waray, expressions describing a person's buot may communicate something about their attitude, character, or disposition.",
        "Consider these candidate expressions:",
      ],
      table: {
        leftHeading: "",
        rightHeading: "",
        rows: [
          {
            left: "Waray Expression",
            right: "Possible English Meaning · Explanation",
          },
          {
            left: "Maupay an buot",
            right: "Kind-hearted · Describes someone who treats others well.",
          },
          {
            left: "Marig-on an buot",
            right: "Strong-willed · Describes someone who remains determined.",
          },
          {
            left: "Maluya an buot",
            right: "Discouraged or lacking confidence · May describe someone who feels emotionally weak or discouraged.",
          },
          {
            left: "Mapailubon",
            right: "Patient · Describes someone who can tolerate difficulties without easily becoming upset.",
          },
        ],
      },
    },
    {
      title: "Understanding Idiomatic Expressions",
      body: [
        "These examples should not automatically be treated as fixed idioms. Some are descriptive expressions whose meanings depend on context.",
      ],
    },
    {
      title: "Literal and Figurative Meanings",
      body: [
        "Compare the following:",
        "Example A: Literal Meaning",
        "• Waray: Dako an balay.",
        "• English: The house is big.",
        "• Explanation: The statement describes the actual size of a house.",
        "Example B: Figurative Description",
        "• Waray: Maupay an iya buot.",
        "• English: He/She is kind-hearted.",
        "• Explanation: The expression describes the person's character rather than a physical object.",
        "Understanding the surrounding conversation helps learners identify the intended meaning.",
      ],
    },
    {
      title: "Selected Expressions and Their Uses",
      body: [
        "The following examples introduce useful expressions for describing people and situations.",
      ],
      table: {
        leftHeading: "Waray Expression",
        rightHeading: "English Meaning · Example Situation",
        rows: [
          {
            left: "Maupay an buot niya.",
            right: "He/She is kind-hearted. · Describing a helpful person.",
          },
          {
            left: "Marig-on an iya buot.",
            right: "He/She is strong-willed. · Describing someone who does not easily give up.",
          },
          {
            left: "Maluya an iya buot.",
            right: "He/She feels discouraged. · Describing someone who has lost confidence.",
          },
          {
            left: "Mapailubon hiya.",
            right: "He/She is patient. · Describing someone who remains calm while waiting.",
          },
          {
            left: "Diri hiya basta-basta nawawad-an hin paglaom.",
            right: "He/She does not easily lose hope. · Describing someone who keeps trying.",
          },
          {
            left: "Damo an iya naeksperyensyahan.",
            right: "He/She has experienced many things. · Describing someone with considerable life experience.",
          },
          {
            left: "May rason hiya ha iya ginhimo.",
            right: "He/She has a reason for what was done. · Explaining someone's actions.",
          },
          {
            left: "Kinahanglan hunahunaon hin maupay.",
            right: "It needs to be thought through carefully. · Advising someone to consider a decision.",
          },
        ],
      },
    },
    {
      title: "Selected Expressions and Their Uses",
      body: [
        "Important: These are practical descriptive expressions, not all established idioms or traditional proverbs. Their naturalness and preferred wording should be confirmed by a Western Samar speaker.",
      ],
    },
    {
      title: "Interpreting Expressions Through Context",
      body: [
        "The meaning of an expression can change depending on the situation in which it is used.",
      ],
    },
    {
      title: "Situation A: Describing a Helpful Person",
      body: [
        "Waray: Maupay an buot ni Maria kay pirme hiya nabulig ha iya mga sangkay.",
        "English: Maria is kind-hearted because she always helps her friends.",
        "Explanation: The expression maupay an buot describes Maria's character. It does not refer to her physical appearance.",
      ],
    },
    {
      title: "Situation B: Encouraging Someone",
      body: [
        "Waray: Ayaw kawad-i hin paglaom. Padayon la ha imo ginbubuhat.",
        "English: Do not lose hope. Just continue what you are doing.",
        "Explanation: The speaker encourages someone to remain hopeful and continue working toward a goal.",
      ],
    },
    {
      title: "Situation C: Describing Determination",
      body: [
        "Waray: Marig-on an iya buot, salit waray hiya umundang bisan makuri an iya gin-aatubang.",
        "English: He/She is strong-willed, so he/she did not stop even though the situation was difficult.",
        "Explanation: The expression describes determination and the ability to continue despite difficulties.",
      ],
    },
    {
      title: "Situation D: Giving Advice",
      body: [
        "Waray: Kinahanglan hunahunaon mo anay hin maupay an imo desisyon.",
        "English: You need to think carefully about your decision first.",
        "Explanation: The speaker advises someone not to make a decision without considering its possible consequences.",
      ],
    },
    {
      title: "Vocabulary",
      body: [
        "Note: The vocabulary includes descriptive expressions as well as terminology used to discuss figurative language. Some expressions may have different preferred forms in different Western Samar communities.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pattern",
    "match",
    "arrange",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
