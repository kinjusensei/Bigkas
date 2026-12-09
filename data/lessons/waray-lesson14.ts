import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 14 — imported from "Lesson Plan.pdf", pages 844–853.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pronunciation, pattern, arrange, wrong options, pass mark, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, badge description, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson14.md.

export const warayLesson14: StructuredLesson = {
  lessonId: "waray_14",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 14,
  title: "Pronouns and Common Verbs",
  level: "Intermediate",
  unit: "Grammar and Sentence Construction",
  estimatedDuration: "35–45 minutes",
  prerequisite: "Lessons 1–13",
  intro: [
    "Pronouns are words used in place of people's names or nouns. They help speakers avoid repeating names and make conversations more natural.",
    "Verbs express actions, activities, or states. Examples include eating, reading, studying, walking, and working.",
    "In Waray, pronouns and verbs are important for constructing sentences and communicating everyday activities.",
    "For example:",
    "• Ako an nagbabasa. – I am the one reading.",
    "• Nag-aadál ako. – I am studying.",
    "• Nagluluto hiya. – He/She is cooking.",
    "The placement of pronouns and the form of verbs can vary depending on the sentence structure and the intended meaning. This lesson introduces useful examples rather than treating one sentence pattern as universal.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common personal pronouns in Waray.",
    "Recognize commonly used verbs in everyday communication.",
    "Understand how pronouns and verbs work together in simple Waray sentences.",
    "Construct basic sentences using appropriate pronouns and verbs.",
    "Understand and respond to short conversations involving everyday activities.",
  ],
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following sentences into Waray using the expressions introduced in this lesson.",
      items: [
        "I am studying.",
        "She is cooking.",
        "They are reading.",
        "We are eating together.",
        "I want to read.",
      ],
    },
    {
      title: "Sentence Creation",
      kind: "other",
      instructions: "Create five original Waray sentences. Each sentence must contain at least one pronoun and one action word.\nExample:\nNagbabasa ako hin libro. – I am reading a book.",
      items: [],
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Verbs",
    instructions: "Match each English pronoun or verb with its correct Waray equivalent.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "I", answer: "Ako" },
      { id: "2", term: "They", answer: "Hira" },
      { id: "3", term: "We (including the listener)", answer: "Kita" },
      { id: "4", term: "You (plural)", answer: "Kamo" },
      { id: "5", term: "He / She", answer: "Hiya" },
    ],
    // Fix: the questionnaire lists "Kamo" twice (options E and G); the extra G is left out because E is the answer for "You (plural)".
    distractors: ["Kami","Ikaw"],
  },
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "Which Waray pronoun refers to “we,” including the person being spoken to?",
        options: [
          { key: "A", text: "Kami" },
          { key: "B", text: "Kita" },
          { key: "C", text: "Hira" },
          { key: "D", text: "Kamo" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "What is the difference between “Kami” and “Kita”?",
        options: [
          { key: "A", text: "Kami refers to one person, while Kita refers to many people." },
          { key: "B", text: "Kami includes the listener, while Kita excludes the listener." },
          { key: "C", text: "Kami excludes the listener, while Kita includes the listener." },
          { key: "D", text: "Kami and Kita have exactly the same meaning." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does “Magbasa” mean?",
        options: [
          { key: "A", text: "To cook" },
          { key: "B", text: "To read" },
          { key: "C", text: "To write" },
          { key: "D", text: "To sleep" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which Waray word means “to write”?",
        options: [
          { key: "A", text: "Mag-aram" },
          { key: "B", text: "Magluto" },
          { key: "C", text: "Magsurat", audioUrl: require("../../assets/audio/waray/magsurat.aac") },
          { key: "D", text: "Maturog" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Nagbabasa hira” mean?",
        options: [
          { key: "A", text: "I am reading." },
          { key: "B", text: "He or she is reading." },
          { key: "C", text: "They are reading." },
          { key: "D", text: "We are reading." },
        ],
        answerKey: "C",
      },
    ],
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
    badge: {"name":"Pronoun and Verb Explorer Badge","description":"Awarded after successfully completing Lesson 14."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Recognize and use common personal pronouns in Waray.",
    "Identify everyday verbs and their meanings.",
    "Understand simple sentences that combine pronouns and verbs.",
    "Construct basic sentences about their daily activities.",
    "Participate in short conversations using familiar action words.",
  ],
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
        words: ["nag-aaram","ako"],
        answer: ["nag-aaram","ako"],
        display: "Nag-aaram ako.",
        meaning: "I am studying.",
        situation: "A classmate messages you to play a game online, but you have an exam tomorrow. Tell them what you're doing right now.",
        distractors: ["hiya","magbasa","hira"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["nagluluto","hiya"],
        answer: ["nagluluto","hiya"],
        display: "Nagluluto hiya.",
        meaning: "He or she is cooking.",
        situation: "Someone calls asking for your older sister. She's in the kitchen preparing dinner. Explain what she's doing.",
        distractors: ["ako","mag-aram","hira"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["diri","ako","nagbabasa"],
        answer: ["diri","ako","nagbabasa"],
        display: "Diri ako nagbabasa.",
        meaning: "I am not reading.",
        situation: "Your father sees a book open on your lap and asks if you're enjoying it. You were only looking at the pictures. Tell him so.",
        distractors: ["hiya","nagluluto","hira"],
      },
    ],
  },
  // Lesson assessment (3 questions: #13, #14, #15). Pass mark 66%
  // (2 of 3 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 66,
    questions: [
      // From speaker questionnaire (Part 2), item #13.
      {
        id: 1,
        prompt: "Which pronoun refers to “we,” excluding the listener?",
        options: [
          { key: "A", text: "Kita" },
          { key: "B", text: "Kamo" },
          { key: "C", text: "Kami" },
          { key: "D", text: "Hira" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does “Diri hiya nagluluto” mean?",
        options: [
          { key: "A", text: "He or she is cooking." },
          { key: "B", text: "He or she is not cooking." },
          { key: "C", text: "They are not cooking." },
          { key: "D", text: "I am not cooking." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which sentence means “You are working”?",
        options: [
          { key: "A", text: "Nagtatrabaho hira." },
          { key: "B", text: "Nagtatrabaho ako." },
          { key: "C", text: "Nagtatrabaho kamo." },
          { key: "D", text: "Nagtatrabaho hiya." },
        ],
        answerKey: "C",
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_14",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Say “We are eating together” in Waray. Remember that the sentence includes the person you are speaking to.
      {
        id: "1",
        text: "Nangaon kita.",
        meaning: "We are eating together",
      },
      // From speaker questionnaire (Part 2), item #11: Say “They are working” in Waray.
      {
        id: "2",
        text: "Nagtatrabaho hira.",
        meaning: "They are working",
      },
      // From speaker questionnaire (Part 2), item #12: Tell someone, “I want to eat.”
      {
        id: "3",
        text: "Karuyag ko kumaon.",
        meaning: "I want to eat.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Talking About School Activities.",
    lead: "You can begin by saying:",
    line: "Ano an imo ginbubuhat?",
    translation: "What are you doing?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson14.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Ako", meaning: "I", audioUrl: require("../../assets/audio/waray/ako.aac") },
    { term: "Hira", meaning: "They", audioUrl: require("../../assets/audio/waray/hira.aac") },
    { term: "Kita", meaning: "We (including the listener)", audioUrl: require("../../assets/audio/waray/kita.aac") },
    { term: "Kamo", meaning: "You (plural)", audioUrl: require("../../assets/audio/waray/kamo.aac") },
    { term: "Hiya", meaning: "He / She", audioUrl: require("../../assets/audio/waray/hiya.aac") },
  ],
  greetings: [
    {
      term: "Nagbabasa hiya.",
      meaning: "He/She is reading.",
      pronunciation: "nag-ba-ba-sa hee-yah",
      usage: "From this lesson's word list: change the subject.",
    },
    {
      term: "Nagbabasa hira.",
      meaning: "They are reading.",
      pronunciation: "nag-ba-ba-sa hi-ra",
      usage: "From this lesson's word list: change the subject.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Sentence Pattern Practice",
      pattern: "Action or verb expression + subject",
      examples: [
        "Nagbabasa + ako",
        "Nagluluto + hiya",
        "Nagtatrabaho + hira",
      ],
    },
    {
      label: "Pattern 2: Negative Sentences",
      pattern: "Diri + Subject + Action.",
      examples: [
        "Diri ako nagbabasa.",
        "Diri hiya nagluluto.",
        "Diri kami nag-uuyag.",
      ],
    },
    {
      label: "Pattern 3: Expressing Wants",
      pattern: "Karuyag ko + Action.",
      examples: [
        "Karuyag ko kumaon.",
        "Karuyag ko magbasa.",
      ],
    },
  ],
  sentences: [
    {
      text: "Nagbabasa ka.",
      meaning: "You are reading.",
    },
    {
      text: "Nagsusurat hiya.",
      meaning: "He/She is writing.",
    },
    {
      text: "Nagluluto kami.",
      meaning: "We are cooking.",
    },
    {
      text: "Nagtatrabaho kamo.",
      meaning: "You are working.",
    },
    {
      text: "Nag-uuyag hira.",
      meaning: "They are playing.",
    },
    {
      text: "Diri ako nagbabasa.",
      meaning: "I am not reading.",
    },
    {
      text: "Diri hiya nagluluto.",
      meaning: "He/She is not cooking.",
    },
    {
      text: "Diri kami nag-uuyag.",
      meaning: "We are not playing.",
    },
    {
      text: "Karuyag ko kumaon.",
      meaning: "I want to eat.",
    },
    {
      text: "Karuyag ko magbasa.",
      meaning: "I want to read.",
    },
    {
      text: "Karuyag niya mag-adal.",
      meaning: "He/She wants to study.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Talking About School Activities",
      lines: [
        {
          speaker: "Ana",
          text: "Ano an imo ginbubuhat?",
          translation: "What are you doing?",
        },
        {
          speaker: "Ben",
          text: "Nag-aadal ako.",
          translation: "I am studying.",
        },
        {
          speaker: "Ana",
          text: "Ano an imo gin-aadal?",
          translation: "What are you studying?",
        },
        {
          speaker: "Ben",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
        {
          speaker: "Ana",
          text: "Maupay ito.",
          translation: "That's good.",
        },
        {
          speaker: "Ben",
          text: "Salamat.",
          translation: "Thank you.",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
      situation: "Ana and Ben: Talking About School Activities.",
    },
    {
      title: "Conversation B: Talking About Daily Activities",
      lines: [
        {
          speaker: "Maria",
          text: "Nagluluto ka ba?",
          translation: "Are you cooking?",
        },
        {
          speaker: "Rosa",
          text: "Oo, nagluluto ako.",
          translation: "Yes, I am cooking.",
        },
        {
          speaker: "Maria",
          text: "Para kan kanay ini?",
          translation: "Who is this for?",
        },
        {
          speaker: "Rosa",
          text: "Para ha amon pamilya.",
          translation: "For our family.",
        },
        {
          speaker: "Maria",
          text: "Buligan ta ikaw.",
          translation: "Let me help you.",
        },
        {
          speaker: "Rosa",
          text: "Damo nga salamat.",
          translation: "Thank you very much.",
          audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
        },
      ],
      situation: "Maria and Rosa: Talking About Daily Activities.",
    },
    {
      title: "Conversation C: Making Plans with Friends",
      lines: [
        {
          speaker: "Carlo",
          text: "Karuyag mo ba magbasa?",
          translation: "Do you want to read?",
        },
        {
          speaker: "Mark",
          text: "Oo, karuyag ko.",
          translation: "Yes, I want to.",
        },
        {
          speaker: "Carlo",
          text: "Magbasa kita ha librarya.",
          translation: "Let's read at the library.",
        },
        {
          speaker: "Mark",
          text: "Sige, maupod ako.",
          translation: "Okay, I'll come along.",
          audioUrl: require("../../assets/audio/waray/L29 Sige maupod ako.aac"),
        },
        {
          speaker: "Carlo",
          text: "Kitaay kita buwas.",
          translation: "See you tomorrow.",
          audioUrl: require("../../assets/audio/Lesson Waray/kitaay kita buwas.aac"),
        },
        {
          speaker: "Mark",
          text: "Sige, pag-amping.",
          translation: "Okay, take care.",
        },
      ],
      situation: "Carlo and Mark: Making Plans with Friends.",
    },
  ],
  languageNotes: [
    {
      title: "Constructing Sentences with Pronouns and Verbs",
      body: [
        "Use the following examples to practice combining pronouns and verbs.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "I am studying.",
            right: "Nag-aadal ako.",
          },
          {
            left: "You are reading.",
            right: "Nagbabasa ka.",
          },
          {
            left: "He/She is writing.",
            right: "Nagsusurat hiya.",
          },
          {
            left: "We are cooking.",
            right: "Nagluluto kami.",
          },
          {
            left: "We are eating together.",
            right: "Nangaon kita.",
          },
          {
            left: "You are working.",
            right: "Nagtatrabaho kamo.",
          },
          {
            left: "They are playing.",
            right: "Nag-uuyag hira.",
          },
        ],
      },
    },
    {
      title: "A. Sentence Pattern Practice",
      body: [
        "A useful introductory pattern is:",
        "Action or verb expression + subject",
        "• Nagbabasa + ako",
        "• Nagluluto + hiya",
        "• Nagtatrabaho + hira",
        "This is a practice pattern, not a rule that applies to every Waray sentence. Other sentence structures may place emphasis on different parts of the sentence.",
      ],
    },
    {
      title: "B. Negative Sentences",
      body: [
        "The word diri is commonly used to express negation.",
      ],
      examples: [
        {
          text: "Diri ako nagbabasa.",
          meaning: "I am not reading.",
        },
        {
          text: "Diri hiya nagluluto.",
          meaning: "He/She is not cooking.",
        },
        {
          text: "Diri kami nag-uuyag.",
          meaning: "We are not playing.",
        },
      ],
    },
    {
      title: "C. Expressing Wants",
      body: [
        "The word karuyag can be used to express wanting or wishing.",
      ],
      examples: [
        {
          text: "Karuyag ko kumaon.",
          meaning: "I want to eat.",
        },
        {
          text: "Karuyag ko magbasa.",
          meaning: "I want to read.",
        },
        {
          text: "Karuyag niya mag-adal.",
          meaning: "He/She wants to study.",
        },
      ],
    },
    {
      title: "A. Basic Personal Pronouns",
      body: [
        "Personal pronouns refer to the speaker, the person being spoken to, or the person being discussed.",
        "Important distinction:",
        "• Kami refers to the speaker and other people, but excludes the listener.",
        "• Kita includes both the speaker and the listener.",
      ],
    },
    {
      title: "B. Demonstrative Pronouns",
      body: [
        "These forms are useful when identifying or referring to people and objects. Their exact use may depend on context.",
      ],
    },
    {
      title: "C. Possessive Forms",
      body: [
        "Examples:",
      ],
    },
    {
      title: "A. Everyday Actions",
      body: [
        "Verbs describe actions or activities. The following are useful verbs for everyday conversations.",
      ],
    },
    {
      title: "B. Common Descriptive and Activity Words",
      body: [
        "Note: Some entries above are root words or dictionary forms rather than ready-to-use verbs in every sentence. For example, bulig means help, while a complete expression may require a different grammatical construction.",
      ],
    },
    {
      title: "Verb Forms in Everyday Sentences",
      body: [
        "Waray verbs may change form depending on the action, time, aspect, and sentence construction. A verb's form should not be selected by simply adding the same prefix to every root word.",
        "The following examples introduce common expressions:",
      ],
    },
    {
      title: "A. Observe the Sentence",
      body: [
        "Consider:",
        "Nagbabasa ako hin libro. I am reading a book.",
        "The sentence tells us who is performing the action and what the person is reading.",
      ],
    },
    {
      title: "B. Change the Subject",
      body: [
        "Compare these examples:",
        "The subject changes while the action remains the same in these examples.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "arrange",
    "wrong options",
    "pass mark",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
