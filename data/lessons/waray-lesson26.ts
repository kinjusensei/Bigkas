import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 26 — imported from "Lesson Plan.pdf", pages 1067–1080.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, match, arrange, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, completion requirement.
// Advanced mode (20 items; pass mark 70%): the vocabulary, matching,
// multiple choice, fill in the blanks, arrange the words, speaking and
// assessment are from the Waray speaker questionnaire, Part 3 · Advanced
// (docs/waray/waray-advanced-questionnaire.txt), copied exactly except for the
// developer edits noted on each item; each is marked "// From speaker
// questionnaire (Part 3), item #N". The fill and arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/advanced-mode-removed/waray-lesson26.md.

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
  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "What does “Maupay an batasan niya” communicate?",
        options: [
          { key: "A", text: "He/She is kind-hearted." },
          { key: "B", text: "He/She is physically strong." },
          { key: "C", text: "He/She is wealthy." },
          { key: "D", text: "He/She is tall." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which statement is primarily literal?",
        options: [
          { key: "A", text: "Maupay an batasan niya.", audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac") },
          { key: "B", text: "Marig-on an iya batasan.", audioUrl: require("../../assets/audio/waray/L26 Marig-on an iya batasan.aac") },
          { key: "C", text: "Dako an balay." },
          { key: "D", text: "Ayaw kawad-i hin paglaom." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Why is context important when interpreting an idiom or figurative expression?",
        options: [
          { key: "A", text: "It helps identify the intended meaning." },
          { key: "B", text: "It changes every word into a number." },
          { key: "C", text: "It removes the need to understand the expression." },
          { key: "D", text: "It makes all expressions literal." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Why should idioms and sayings be reviewed by local language experts?",
        options: [
          { key: "A", text: "Their meanings and usage may vary across communities." },
          { key: "B", text: "All idioms have identical meanings in every language." },
          { key: "C", text: "Local expressions never change." },
          { key: "D", text: "Idioms are only used in formal writing." },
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
  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "What is an idiom?",
        options: [
          { key: "A", text: "A word that always has only one meaning." },
          { key: "B", text: "An expression whose intended meaning may differ from its literal meaning." },
          { key: "C", text: "A sentence that contains only numbers." },
          { key: "D", text: "A word used only in writing." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "What does “Ayaw kawad-i hin paglaom” mean?",
        options: [
          { key: "A", text: "Do not forget your belongings." },
          { key: "B", text: "Do not leave the house." },
          { key: "C", text: "Do not lose hope." },
          { key: "D", text: "Do not become tired." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "Which expression describes a patient person?",
        options: [
          { key: "A", text: "Maluya an buot." },
          { key: "B", text: "Mapailubon hiya." },
          { key: "C", text: "Dako an balay." },
          { key: "D", text: "Itom an bag." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "What does “Marig-on an iya batasan” suggest?",
        options: [
          { key: "A", text: "The person is determined or strong-willed." },
          { key: "B", text: "The person is physically tall." },
          { key: "C", text: "The person is hungry." },
          { key: "D", text: "The person is sleepy." },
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
      // The questionnaire's answer is "Ayaw kawad-i hin paglaom."; the choice and answer use the word bank's form "Ayaw kawad-i hin paglaom" (punctuation only).
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "1",
        situation: "[I am sad because I did not pass the exam. Dina: …]",
        sentence: "Nasusubo ako kay waray ako makapasar ha eksam. Dina: ______",
        answer: "Ayaw kawad-i hin paglaom",
        wordBank: ["Maupay an batasan niya","Ayaw kawad-i hin paglaom","Mapailubon hiya","Hunahunaa anay hin maupay","Marig-on an iya batasan","Maluya an buot","Dako an balay","Itom an bag"],
      },
      // From speaker questionnaire (Part 3), item #7.
      // Choices: this lesson's shared word bank.
      // The questionnaire's answer is "Maupay an buot niya."; the choice and answer use the word bank's form "Maupay an buot niya" (punctuation only).
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "2",
        situation: "[What can you say about Ana? Ben: … because she always helps others.]",
        sentence: "Ano an imo masisiring kan Ana? Ben: ______ kay pirme hiya nabulig ha iba.",
        answer: "Maupay an batasan niya",
        wordBank: ["Maupay an batasan niya","Ayaw kawad-i hin paglaom","Mapailubon hiya","Hunahunaa anay hin maupay","Marig-on an iya batasan","Maluya an buot","Dako an balay","Itom an bag"],
      },
      // From speaker questionnaire (Part 3), item #8.
      // Choices: this lesson's shared word bank.
      // The questionnaire's answer is "Hunahunaa anay hin maupay."; the choice and answer use the word bank's form "Hunahunaa anay hin maupay" (punctuation only).
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "3",
        situation: "[I am not sure what I will choose. Ben: …]",
        sentence: "Diri ako sigurado kon ano an akon pipilion. Ben: ______",
        answer: "Hunahunaa anay hin maupay",
        wordBank: ["Maupay an batasan niya","Ayaw kawad-i hin paglaom","Mapailubon hiya","Hunahunaa anay hin maupay","Marig-on an iya batasan","Maluya an buot","Dako an balay","Itom an bag"],
      },
    ],
  },
  // Every step earns XP; total 80 (same rows as Tagalog Advanced, which also
  // keeps its guided conversations).
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      { section: "conversation", label: "Finish guided conversation", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 10 },
      { section: "sentences", label: "Complete sentence exercises", xp: 15 },
      { section: "speaking", label: "Complete speaking practice", xp: 15 },
      { section: "assessment", label: "Pass lesson assessment", xp: 20 },
    ],
    total: 80,
    badge: {"name":"Figurative Language Explorer Badge","description":"Awarded to learners who successfully identify and interpret selected Waray expressions using context."},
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
  // Matching (5 pairs): from the speaker questionnaire (Part 3), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Words",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Maupay an batasan niya.", answer: "He/She is kind-hearted.", audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac") },
      { id: "2", term: "Marig-on an iya batasan.", answer: "He/She is strong-willed.", audioUrl: require("../../assets/audio/waray/L26 Marig-on an iya batasan.aac") },
      { id: "3", term: "Maluya an iya buot.", answer: "He/She feels discouraged." },
      { id: "4", term: "Mapailubon hiya.", answer: "He/She is patient." },
      { id: "5", term: "Damo an iya naeksperyensyahan.", answer: "He/She has experienced many things." },
    ],
    // From speaker questionnaire (Part 3): its extra options.
    distractors: ["He/She is hungry","He/She is wealthy","He/She is physically tall"],
  },
  // Arrange the Words (#9–12). The card shows the situation ("What would
  // you say?"); the English meaning shows after the check. Tiles are
  // lower-case except names; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9.
      // Exception: 4 words (speaker's design).
      // Alternative ruled out by the situation: "balay", "dako" (Dako an iya balay): the situation asks about her character.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["maupay","an","iya","buot"],
        answer: ["maupay","an","iya","buot"],
        display: "Maupay an iya buot.",
        meaning: "He/She is kind-hearted.",
        situation: "Your friend asks what your new neighbor is like. She often shares food and helps others. Describe her character.",
        distractors: ["balay","dako"],
      },
      // From speaker questionnaire (Part 3), item #10.
      // Exception: 4 words (speaker's design).
      // Alternative ruled out by the situation: "mapailubon": the situation describes determination, not patience.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["marig-on","an","iya","batasan"],
        answer: ["marig-on","an","iya","batasan"],
        display: "Marig-on an iya batasan.",
        meaning: "He/She is strong-willed.",
        situation: "Your cousin never gives up, even after failing many times. Describe their determination.",
        distractors: ["mapailubon"],
      },
      // From speaker questionnaire (Part 3), item #11.
      // Exception: 4 words (speaker's design).
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["ayaw","kawad-i","hin","paglaom"],
        answer: ["ayaw","kawad-i","hin","paglaom"],
        display: "Ayaw kawad-i hin paglaom.",
        meaning: "Do not lose hope.",
        situation: "Your friend wants to give up after losing a contest. Encourage them.",
        distractors: ["hunahuna"],
      },
      // From speaker questionnaire (Part 3), item #12.
      // Developer edit: added the tile "an", which the answer needs and the questionnaire's tiles leave out.
      // Developer edit: the questionnaire gives no spare tiles; added "itom" and "kawad-i" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "4",
        words: ["kinahanglan","hunahunaon","mo","anay","hin","maupay","an","imo","desisyon"],
        answer: ["kinahanglan","hunahunaon","mo","anay","hin","maupay","an","imo","desisyon"],
        display: "Kinahanglan hunahunaon mo anay hin maupay an imo desisyon.",
        meaning: "You need to think carefully about your decision first.",
        situation: "Your younger brother wants to quit his job tomorrow without thinking it through. Advise him to reflect first.",
        distractors: ["itom","kawad-i"],
      },
    ],
  },
  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_26",
    phrases: [
      // From speaker questionnaire (Part 3), item #13: Say: “He/She is kind-hearted.”
      {
        id: "1",
        text: "Maupay an batasan niya.",
        meaning: "He/She is kind-hearted.",
        audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac"),
      },
      // From speaker questionnaire (Part 3), item #14: Say: “Do not lose hope.”
      {
        id: "2",
        text: "Ayaw kawad-i hin paglaom.",
        meaning: "Do not lose hope.",
        audioUrl: require("../../assets/audio/waray/L26 Ayaw kawad-i hin paglaom.aac"),
      },
      // From speaker questionnaire (Part 3), item #15: Say: “He/She is patient.”
      {
        id: "3",
        text: "Mapailubon hiya.",
        meaning: "He/She is patient.",
        audioUrl: require("../../assets/audio/waray/L26 Mapailubon hiya.aac"),
      },
      // From speaker questionnaire (Part 3), item #16: Say: “Think carefully about your decision first.”
      {
        id: "4",
        text: "Hunahunaa anay hin maupay an imo desisyon.",
        meaning: "Think carefully about your decision first.",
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
  // Vocabulary: only the matching pairs below (Advanced mode). The
  // earlier list is in docs/advanced-mode-removed/waray-lesson26.md.
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Maupay an batasan niya.", meaning: "He/She is kind-hearted.", audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac") },
    { term: "Marig-on an iya batasan.", meaning: "He/She is strong-willed.", audioUrl: require("../../assets/audio/waray/L26 Marig-on an iya batasan.aac") },
    { term: "Maluya an iya buot.", meaning: "He/She feels discouraged." },
    { term: "Mapailubon hiya.", meaning: "He/She is patient.", audioUrl: require("../../assets/audio/waray/L26 Mapailubon hiya.aac") },
    { term: "Damo an iya naeksperyensyahan.", meaning: "He/She has experienced many things." },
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
      term: "Kahulugan",
      meaning: "Meaning",
      pronunciation: "Ka-hu-lu-gan",
      usage: "From this lesson's vocabulary list.",
      audioUrl: require("../../assets/audio/waray/kahulugan.aac"),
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
          text: "Maupay an batasan niya.",
          translation: "He/She is kind-hearted. · Describing a helpful person.",
          audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac"),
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
        "Marig-on an iya batasan.",
        "Maluya an iya buot.",
      ],
    },
  ],
  sentences: [
    {
      text: "Maupay an batasan niya.",
      meaning: "He/She is kind-hearted. · Describing a helpful person.",
      audioUrl: require("../../assets/audio/waray/L26 Maupay an batasan niya.aac"),
    },
    {
      text: "Marig-on an iya batasan.",
      meaning: "He/She is strong-willed. · Describing someone who does not easily give up.",
      audioUrl: require("../../assets/audio/waray/L26 Marig-on an iya batasan.aac"),
    },
    {
      text: "Maluya an iya buot.",
      meaning: "He/She feels discouraged. · Describing someone who has lost confidence.",
    },
    {
      text: "Mapailubon hiya.",
      meaning: "He/She is patient. · Describing someone who remains calm while waiting.",
      audioUrl: require("../../assets/audio/waray/L26 Mapailubon hiya.aac"),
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
          audioUrl: require("../../assets/audio/waray/L26 Ayaw kawad-i hin paglaom.aac"),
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
            left: "Maupay an batasan niya.",
            right: "He/She is kind-hearted. · Describing a helpful person.",
          },
          {
            left: "Marig-on an iya batasan.",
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
