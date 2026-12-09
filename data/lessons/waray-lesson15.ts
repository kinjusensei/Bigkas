import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 15 — imported from "Lesson Plan.pdf", pages 854–869.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pronunciation, pattern, match, choice, fill-in, wrong options, pass mark, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, badge description, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson15.md.

export const warayLesson15: StructuredLesson = {
  lessonId: "waray_15",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 15,
  title: "Basic Sentence Structure",
  level: "Intermediate",
  unit: "Grammar and Sentence Construction",
  estimatedDuration: "35–45 minutes",
  prerequisite: "Lessons 1–14",
  intro: [
    "A sentence is a group of words that expresses a complete thought. It usually communicates an action, condition, description, or question.",
    "In Waray, sentences can be arranged in different ways depending on what the speaker wants to emphasize. Some sentences begin with an action or description, while others begin with the person or thing being discussed.",
    "For example:",
    "• Nagbabasa ako hin libro. – I am reading a book.",
    "• Maestra hiya. – He/She is a teacher.",
    "• Diri ako gutom. – I am not hungry.",
    "• Hain an imo libro? – Where is your book?",
    "Understanding sentence structure helps learners communicate more clearly and naturally.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify the basic parts of a Waray sentence.",
    "Recognize common sentence patterns used in everyday communication.",
    "Construct simple affirmative and negative sentences.",
    "Form basic questions using common Waray question words.",
    "Translate simple English sentences into understandable Waray.",
  ],
  extraActivities: [
    {
      title: "Identify the Sentence Parts",
      kind: "choice",
      instructions: "Read each sentence and identify the action or description, subject, and object or additional information when present.",
      items: [
        "Nagbabasa ako hin libro.",
        "Nagluluto hiya ha kusina.",
        "Malipayon an bata.",
        "Nag-aadal kami ha eskwelahan.",
        "Nagkadto hira ha merkado kahapon.",
      ],
    },
    {
      title: "Make the Sentence Negative",
      kind: "rewrite",
      instructions: "Rewrite each affirmative sentence as a negative sentence using diri.",
      items: [
        "Nagbabasa ako.",
        "Nagluluto hiya.",
        "Nag-aadal kami.",
        "Nag-uuyag hira.",
        "Malipayon ako.",
      ],
    },
    {
      title: "Turn Statements into Questions",
      kind: "rewrite",
      instructions: "Rewrite each statement as a yes-or-no question using ba where appropriate.",
      items: [
        "Nag-aadal ka.",
        "Gutom hiya.",
        "Nasasabtan mo ini.",
        "Karuyag mo kumaon.",
        "Nagbabasa hira.",
      ],
    },
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following sentences using the lesson examples.",
      items: [
        "I am reading a book.",
        "She is not cooking.",
        "Are you studying?",
        "Where is your house?",
        "We will go tomorrow.",
      ],
    },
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
        words: ["nagbabasa","ako"],
        answer: ["nagbabasa","ako"],
        display: "Nagbabasa ako.",
        meaning: "I am reading.",
        situation: "Your little brother wants you to play outside, but you're in the middle of a storybook. Tell him what you're doing.",
        distractors: ["nagluluto","hiya","nag-aaram"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["diri","ako","gutom"],
        answer: ["diri","ako","gutom"],
        display: "Diri ako gutom.",
        meaning: "I am not hungry.",
        situation: "Your grandmother offers you a second plate of food, but you've just eaten. Politely tell her you don't need any more.",
        distractors: ["malipayon","hiya","nagbabasa"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Fix: spare tile "diin" replaced by "nagbabasa" (from #3/#7), because "Diin an imo libro?" is also a valid answer (L12's note: Hain and Diin both ask about location).
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["hain","an","imo","libro"],
        answer: ["hain","an","imo","libro"],
        display: "Hain an imo libro?",
        meaning: "Where is your book?",
        situation: "Class is about to start, and your seatmate's desk is empty. Ask your seatmate where they put their book.",
        distractors: ["balay","akon","nagbabasa"],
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
    badge: {"name":"Sentence Builder Badge","description":"Awarded after successfully completing Lesson 15."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Words",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Nagbabasa", answer: "Is reading", audioUrl: require("../../assets/audio/waray/nagbabasa.aac") },
      { id: "2", term: "Malipayon", answer: "Happy", audioUrl: require("../../assets/audio/waray/L10 Malipayon.aac") },
      { id: "3", term: "Dako", answer: "Big", audioUrl: require("../../assets/audio/waray/L07 Dako.aac") },
      { id: "4", term: "Hin libro", answer: "A book" },
      { id: "5", term: "An balay", answer: "The house" },
    ],
    // From speaker questionnaire (Part 2): its extra options.
    distractors: ["Hungry","Beautiful","Food"],
  },
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "Which part of a sentence identifies the person or thing being discussed?",
        options: [
          { key: "A", text: "Predicate" },
          { key: "B", text: "Subject" },
          { key: "C", text: "Object" },
          { key: "D", text: "Connecting word" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "What does “Nagbabasa ako hin libro” mean?",
        options: [
          { key: "A", text: "I am writing a letter." },
          { key: "B", text: "I am reading a book." },
          { key: "C", text: "I am studying at school." },
          { key: "D", text: "I am cooking food." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "Which Waray word is commonly used to make a sentence negative?",
        options: [
          { key: "A", text: "Ngan" },
          { key: "B", text: "Kay" },
          { key: "C", text: "Diri", audioUrl: require("../../assets/audio/waray/L01 Diri.aac") },
          { key: "D", text: "Pero" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which word is commonly used to form yes-or-no questions?",
        options: [
          { key: "A", text: "Ba", audioUrl: require("../../assets/audio/waray/ba.aac") },
          { key: "B", text: "Ngan" },
          { key: "C", text: "Kay" },
          { key: "D", text: "Salit" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Gutom ka ba?” mean?",
        options: [
          { key: "A", text: "Are you happy?" },
          { key: "B", text: "Are you studying?" },
          { key: "C", text: "Are you hungry?" },
          { key: "D", text: "Are you cooking?" },
        ],
        answerKey: "C",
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
        prompt: "What does “Diri ako nagbabasa” mean?",
        options: [
          { key: "A", text: "I am reading." },
          { key: "B", text: "I am not reading." },
          { key: "C", text: "I am not writing." },
          { key: "D", text: "I am studying." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which Waray word means “and” when connecting ideas?",
        options: [
          { key: "A", text: "Pero" },
          { key: "B", text: "Kay" },
          { key: "C", text: "Ngan" },
          { key: "D", text: "Kun", audioUrl: require("../../assets/audio/waray/kun.aac") },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Karuyag ko kumaon, pero waray pa pagkaon” mean?",
        options: [
          { key: "A", text: "I want to eat, but there is no food yet." },
          { key: "B", text: "I am eating because there is food." },
          { key: "C", text: "I do not want to eat because I am full." },
          { key: "D", text: "I am cooking food for my family." },
        ],
        answerKey: "A",
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_15",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Ask someone, “Are you studying?” in Waray.
      {
        id: "1",
        text: "Nag-aaram ka ba?",
        meaning: "Are you studying?",
      },
      // From speaker questionnaire (Part 2), item #11: Say “I am happy because my family is with me” in Waray.
      {
        id: "2",
        text: "Nalilipay ako kay upod ko an akon pamilya.",
        meaning: "I am happy because my family is with me",
      },
      // From speaker questionnaire (Part 2), item #12: Ask someone, “What are you doing?” in Waray.
      {
        id: "3",
        text: "Ano an imo ginbubuhat?",
        meaning: "What are you doing?",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Talking About School.",
    lead: "You can begin by saying:",
    line: "Ano an imo ginbubuhat?",
    translation: "What are you doing?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson15.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Nagbabasa", meaning: "Is reading", audioUrl: require("../../assets/audio/waray/nagbabasa.aac") },
    { term: "Malipayon", meaning: "Happy", audioUrl: require("../../assets/audio/waray/malipayon.aac") },
    { term: "Dako", meaning: "Big", audioUrl: require("../../assets/audio/waray/dako.aac") },
    { term: "Hin libro", meaning: "A book", audioUrl: require("../../assets/audio/waray/hin libro.aac") },
    { term: "An balay", meaning: "The house", audioUrl: require("../../assets/audio/waray/an balay.aac") },
  ],
  greetings: [
    {
      term: "Ngan",
      meaning: "And",
      pronunciation: "Ngan",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Nagbabasa ako ngan nagsusurat.",
          translation: "I am reading and writing.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/ngan.aac"),
    },
    {
      term: "Pero",
      meaning: "But",
      pronunciation: "Pe-ro",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Karuyag ko kumaon, pero waray pa pagkaon.",
          translation: "I want to eat, but there is no food yet.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/pero.aac"),
    },
    {
      term: "Kay / Tungod kay",
      meaning: "Because",
      pronunciation: "Kay / Tung-od kay",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "A",
          text: "Nag-aadal ka ba para ha eksam?",
          translation: "Are you studying for the exam?",
        },
        {
          speaker: "B",
          text: "Oo, kay may eksam kami buwas.",
          translation: "Yes, because we have an exam tomorrow.",
        },
      ],
    },
    {
      term: "Kun",
      meaning: "If",
      pronunciation: "Kun",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "",
          text: "Kon may panahon ako, magbabasa ako.",
          translation: "If I have time, I will read.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/kun.aac"),
    },
    {
      term: "O",
      meaning: "Or",
      pronunciation: "O",
      usage: "A common connecting word.",
      audioUrl: require("../../assets/audio/waray/o.aac"),
    },
    {
      term: "Gihapon",
      meaning: "Also",
      pronunciation: "Gi-ha-pon",
      usage: "A common connecting word.",
    },
    {
      term: "Upod / Kaupod",
      meaning: "With",
      pronunciation: "U-pod / Ka-u-pod",
      usage: "A common connecting word.",
      example: [
        {
          speaker: "A",
          text: "Makadto kita buwas ha aga.",
          translation: "We will go tomorrow morning.",
        },
        {
          speaker: "B",
          text: "Sige, upod ta an iba naton nga sangkay.",
          translation: "Okay, let's bring our other friends.",
        },
      ],
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Describing Someone",
      pattern: "Description + hiya.",
      examples: [
        "Gutom hiya.",
        "Maestra hiya.",
        "Doktor hiya.",
      ],
    },
    {
      label: "Pattern 2: Asking Where",
      pattern: "Hain an imo + Thing?",
      examples: [
        "Hain an imo libro?",
        "Hain an imo balay?",
      ],
    },
    {
      label: "Pattern 3: Negative Sentences",
      pattern: "Diri ako + Word.",
      examples: [
        "Diri ako nagbabasa.",
        "Diri ako gutom.",
      ],
    },
  ],
  sentences: [
    {
      text: "Nagbabasa ako ngan nagsusurat.",
      meaning: "I am reading and writing.",
    },
    {
      text: "Karuyag ko kumaon, pero waray pa pagkaon.",
      meaning: "I want to eat, but there is no food yet.",
    },
    {
      text: "Nalilipay ako kay upod ko an akon pamilya.",
      meaning: "I am happy because my family is with me.",
    },
    {
      text: "Kon may panahon ako, magbabasa ako.",
      meaning: "If I have time, I will read.",
    },
    {
      text: "Nag-aadal ako yana.",
      meaning: "I am studying now.",
    },
    {
      text: "Nagtrabaho hiya kahapon.",
      meaning: "He/She worked yesterday.",
    },
    {
      text: "Makadto kami buwas.",
      meaning: "We will go tomorrow.",
    },
    {
      text: "Nagbabasa hiya ha librarya.",
      meaning: "He/She is reading at the library.",
    },
    {
      text: "Nagbabasa ako.",
      meaning: "I am reading.",
    },
    {
      text: "Nagluluto hiya.",
      meaning: "He/She is cooking. / She is cooking.",
    },
    {
      text: "Nag-aadal kami.",
      meaning: "We are studying.",
    },
    {
      text: "Nag-uuyag hira.",
      meaning: "They are playing.",
    },
    {
      text: "Malipayon ako.",
      meaning: "I am happy.",
    },
    {
      text: "Gutom hiya.",
      meaning: "He/She is hungry.",
    },
    {
      text: "Matahom an lugar.",
      meaning: "The place is beautiful.",
    },
    {
      text: "Dako an balay.",
      meaning: "The house is big.",
    },
    {
      text: "Estudyante ako.",
      meaning: "I am a student.",
    },
    {
      text: "Maestra hiya.",
      meaning: "He/She is a teacher.",
    },
    {
      text: "Doktor hiya.",
      meaning: "He/She is a doctor.",
    },
    {
      text: "Sangkay ko hiya.",
      meaning: "He/She is my friend.",
    },
    {
      text: "Nagbabasa ako ha balay.",
      meaning: "I am reading at home.",
    },
    {
      text: "Nag-aadal hiya ha eskwelahan.",
      meaning: "He/She is studying at school.",
    },
    {
      text: "Nagluluto hi Nanay ha kusina.",
      meaning: "Mother is cooking in the kitchen.",
    },
    {
      text: "Nagkadto kami ha merkado kahapon.",
      meaning: "We went to the market yesterday.",
    },
    {
      text: "Lami an pagkaon.",
      meaning: "The food is delicious.",
    },
    {
      text: "Diri ako nagbabasa.",
      meaning: "I am not reading.",
    },
    {
      text: "Diri hiya nagluluto.",
      meaning: "She is not cooking.",
    },
    {
      text: "Diri kami nag-aadal.",
      meaning: "We are not studying.",
    },
    {
      text: "Diri hira nag-uuyag.",
      meaning: "They are not playing.",
    },
    {
      text: "Diri ako gutom.",
      meaning: "I am not hungry.",
    },
    {
      text: "Nag-aadal ka ba?",
      meaning: "Are you studying?",
    },
    {
      text: "Gutom ka ba?",
      meaning: "Are you hungry?",
    },
    {
      text: "Nagluluto ba hiya?",
      meaning: "Is she cooking?",
    },
    {
      text: "Nasasabtan mo ba?",
      meaning: "Do you understand?",
    },
    {
      text: "Karuyag mo ba kumaon?",
      meaning: "Do you want to eat?",
    },
    {
      text: "Ano an imo ginbubuhat?",
      meaning: "What are you doing?",
    },
    {
      text: "Hain an imo libro?",
      meaning: "Where is your book?",
    },
    {
      text: "Aada ha lamisa.",
      meaning: "It is on the table.",
    },
    {
      text: "Kay ano nga nag-aadal ka?",
      meaning: "Why are you studying?",
    },
    {
      text: "Karuyag ko mahibaro.",
      meaning: "I want to learn.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Talking About School",
      lines: [
        {
          speaker: "Ana",
          text: "Ano an imo ginbubuhat?",
          translation: "What are you doing?",
        },
        {
          speaker: "Ben",
          text: "Nagbabasa ako hin libro.",
          translation: "I am reading a book.",
        },
        {
          speaker: "Ana",
          text: "Nag-aadal ka ba para ha eksam?",
          translation: "Are you studying for the exam?",
        },
        {
          speaker: "Ben",
          text: "Oo, kay may eksam kami buwas.",
          translation: "Yes, because we have an exam tomorrow.",
        },
        {
          speaker: "Ana",
          text: "Maupod ako ha imo pag-adal.",
          translation: "I will join you in studying.",
        },
        {
          speaker: "Ben",
          text: "Sige, salamat.",
          translation: "Okay, thank you.",
        },
      ],
      situation: "Ana and Ben: Talking About School.",
    },
    {
      title: "Conversation B: Asking About a Place",
      lines: [
        {
          speaker: "Maria",
          text: "Hain an imo balay?",
          translation: "Where is your house?",
        },
        {
          speaker: "Rosa",
          text: "Hirani la ha merkado.",
          translation: "It is just near the market.",
        },
        {
          speaker: "Maria",
          text: "Hirayo ba tikang dinhi?",
          translation: "Is it far from here?",
        },
        {
          speaker: "Rosa",
          text: "Diri, hirani la.",
          translation: "No, it is just nearby.",
        },
        {
          speaker: "Maria",
          text: "Makadto ako ha imo balay buwas.",
          translation: "I will go to your house tomorrow.",
        },
        {
          speaker: "Rosa",
          text: "Sige, magkita kita buwas.",
          translation: "Okay, see you tomorrow.",
        },
      ],
      situation: "Maria and Rosa: Asking About a Place.",
    },
    {
      title: "Conversation C: Making a Simple Plan",
      lines: [
        {
          speaker: "Carlo",
          text: "Karuyag mo ba kumadto ha parke?",
          translation: "Do you want to go to the park?",
        },
        {
          speaker: "Mark",
          text: "Oo, karuyag ko.",
          translation: "Yes, I want to.",
        },
        {
          speaker: "Carlo",
          text: "Makadto kita buwas ha aga.",
          translation: "We will go tomorrow morning.",
        },
        {
          speaker: "Mark",
          text: "Sige, upod ta an iba naton nga sangkay.",
          translation: "Okay, let's bring our other friends.",
        },
        {
          speaker: "Carlo",
          text: "Maupay ito nga ideya.",
          translation: "That is a good idea.",
        },
        {
          speaker: "Mark",
          text: "Kitaay kita buwas.",
          translation: "See you tomorrow.",
          audioUrl: require("../../assets/audio/Lesson Waray/kitaay kita buwas.aac"),
        },
      ],
      situation: "Carlo and Mark: Making a Simple Plan.",
    },
  ],
  languageNotes: [
    {
      title: "Parts of a Sentence",
      body: [
        "A basic sentence can contain a subject, a predicate, and sometimes an object or additional information.",
      ],
    },
    {
      title: "A. Subject",
      body: [
        "The subject identifies the person, animal, place, or thing being discussed.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "I",
            right: "Ako",
          },
          {
            left: "You",
            right: "Ikaw / Ka",
          },
          {
            left: "He / She",
            right: "Hiya",
          },
          {
            left: "The child",
            right: "An bata",
          },
          {
            left: "The teacher",
            right: "An maestra",
          },
          {
            left: "The student",
            right: "An estudyante",
          },
        ],
      },
    },
    {
      title: "B. Predicate",
      body: [
        "The predicate tells something about the subject. It may describe an action, condition, or identity.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "is reading",
            right: "nagbabasa",
          },
          {
            left: "is cooking",
            right: "nagluluto",
          },
          {
            left: "is studying",
            right: "nag-aadal",
          },
          {
            left: "is happy",
            right: "malipayon",
          },
          {
            left: "is a teacher",
            right: "maestra",
          },
        ],
      },
    },
    {
      title: "C. Object",
      body: [
        "The object identifies the person or thing involved in the action.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "a book",
            right: "hin libro",
          },
          {
            left: "food",
            right: "pagkaon",
          },
          {
            left: "water",
            right: "tubig",
          },
          {
            left: "a letter",
            right: "surat",
          },
          {
            left: "a story",
            right: "istorya",
          },
        ],
      },
    },
    {
      title: "C. Object",
      body: [
        "Example sentence:",
        "Nagbabasa ako hin libro. I am reading a book.",
      ],
      examples: [
        {
          text: "Nagbabasa",
          meaning: "action",
          audioUrl: require("../../assets/audio/waray/nagbabasa.aac"),
        },
        {
          text: "Ako",
          meaning: "person performing the action",
          audioUrl: require("../../assets/audio/waray/ako.aac"),
        },
        {
          text: "Hin libro",
          meaning: "object or thing being read",
          audioUrl: require("../../assets/audio/waray/hin libro.aac"),
        },
      ],
    },
    {
      title: "Basic Sentence Patterns",
      body: [
        "Waray sentence construction does not always follow one fixed word order. The following are useful introductory patterns.",
      ],
    },
    {
      title: "A. Action + Subject",
      body: [
        "This pattern is commonly seen in sentences that begin with an action or verb expression.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nagbabasa ako.",
            right: "I am reading.",
          },
          {
            left: "Nagluluto hiya.",
            right: "He/She is cooking.",
          },
          {
            left: "Nag-aadal kami.",
            right: "We are studying.",
          },
          {
            left: "Nag-uuyag hira.",
            right: "They are playing.",
          },
        ],
      },
    },
    {
      title: "B. Description + Subject",
      body: [
        "A descriptive word can be used to tell something about a person or object.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Malipayon ako.",
            right: "I am happy.",
          },
          {
            left: "Gutom hiya.",
            right: "He/She is hungry.",
          },
          {
            left: "Matahom an lugar.",
            right: "The place is beautiful.",
          },
          {
            left: "Dako an balay.",
            right: "The house is big.",
          },
        ],
      },
    },
    {
      title: "C. Noun + Subject Identification",
      body: [
        "This pattern identifies a person or explains what someone is.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Estudyante ako.",
            right: "I am a student.",
          },
          {
            left: "Maestra hiya.",
            right: "He/She is a teacher.",
          },
          {
            left: "Doktor hiya.",
            right: "He/She is a doctor.",
          },
          {
            left: "Sangkay ko hiya.",
            right: "He/She is my friend.",
          },
        ],
      },
    },
    {
      title: "D. Sentence with Additional Information",
      body: [
        "Additional words can tell where, when, or how an action happens.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nagbabasa ako ha balay.",
            right: "I am reading at home.",
          },
          {
            left: "Nag-aadal hiya ha eskwelahan.",
            right: "He/She is studying at school.",
          },
          {
            left: "Nagluluto hi Nanay ha kusina.",
            right: "Mother is cooking in the kitchen.",
          },
          {
            left: "Nagkadto kami ha merkado kahapon.",
            right: "We went to the market yesterday.",
          },
        ],
      },
    },
    {
      title: "Affirmative and Negative Sentences",
      body: [
        "Affirmative sentences express that something happens or is true. Negative sentences express that something does not happen or is not true.",
      ],
    },
    {
      title: "A. Affirmative Sentences",
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "I am reading.",
            right: "Nagbabasa ako.",
          },
          {
            left: "She is cooking.",
            right: "Nagluluto hiya.",
          },
          {
            left: "We are studying.",
            right: "Nag-aadal kami.",
          },
          {
            left: "They are playing.",
            right: "Nag-uuyag hira.",
          },
          {
            left: "The food is delicious.",
            right: "Lami an pagkaon.",
          },
        ],
      },
    },
    {
      title: "B. Negative Sentences",
      body: [
        "The word diri is commonly used to make a statement negative.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "I am not reading.",
            right: "Diri ako nagbabasa.",
          },
          {
            left: "She is not cooking.",
            right: "Diri hiya nagluluto.",
          },
          {
            left: "We are not studying.",
            right: "Diri kami nag-aadal.",
          },
          {
            left: "They are not playing.",
            right: "Diri hira nag-uuyag.",
          },
          {
            left: "I am not hungry.",
            right: "Diri ako gutom.",
          },
        ],
      },
    },
    {
      title: "C. Comparing Affirmative and Negative Sentences",
      table: {
        leftHeading: "",
        rightHeading: "",
        rows: [
          {
            left: "Affirmative",
            right: "Negative",
          },
          {
            left: "Nagbabasa ako.",
            right: "Diri ako nagbabasa.",
          },
          {
            left: "Nagluluto hiya.",
            right: "Diri hiya nagluluto.",
          },
          {
            left: "Malipayon ako.",
            right: "Diri ako malipayon.",
          },
          {
            left: "Estudyante hiya.",
            right: "Diri hiya estudyante.",
          },
        ],
      },
    },
    {
      title: "C. Comparing Affirmative and Negative Sentences",
      body: [
        "Observe how adding diri changes the meaning of the sentence.",
      ],
    },
    {
      title: "Forming Questions",
      body: [
        "Questions are used to ask for information, confirmation, or clarification.",
      ],
    },
    {
      title: "A. Yes-or-No Questions",
      body: [
        "The particle ba is commonly used to form questions that can be answered with yes or no.",
      ],
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "Are you studying?",
            right: "Nag-aadal ka ba?",
          },
          {
            left: "Are you hungry?",
            right: "Gutom ka ba?",
          },
          {
            left: "Is she cooking?",
            right: "Nagluluto ba hiya?",
          },
          {
            left: "Do you understand?",
            right: "Nasasabtan mo ba?",
          },
          {
            left: "Do you want to eat?",
            right: "Karuyag mo ba kumaon?",
          },
        ],
      },
    },
    {
      title: "B. Information Questions",
      table: {
        leftHeading: "English Question Word",
        rightHeading: "Waray · Example",
        rows: [
          {
            left: "What",
            right: "Ano · Ano an imo karuyag?",
          },
          {
            left: "Who",
            right: "Hin-o · Hin-o hiya?",
          },
          {
            left: "Where",
            right: "Diin / Hain · Diin ka makadto?",
          },
          {
            left: "When",
            right: "San-o · San-o ka mauli?",
          },
          {
            left: "Why",
            right: "Kay ano · Kay ano nga nalilipay ka?",
          },
          {
            left: "How",
            right: "Paonan-o · Paonan-o ini pagbuhaton?",
          },
          {
            left: "How many / How much",
            right: "Pira · Pira ini?",
          },
        ],
      },
    },
    {
      title: "C. Sample Questions and Answers",
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Ano an imo ginbubuhat?",
            right: "What are you doing?",
          },
          {
            left: "Nagbabasa ako.",
            right: "I am reading.",
          },
          {
            left: "Hain an imo libro?",
            right: "Where is your book?",
          },
          {
            left: "Aada ha lamisa.",
            right: "It is on the table.",
          },
          {
            left: "Kay ano nga nag-aadal ka?",
            right: "Why are you studying?",
          },
          {
            left: "Karuyag ko mahibaro.",
            right: "I want to learn.",
          },
        ],
      },
    },
    {
      title: "A. Common Connecting Words",
      body: [
        "Connecting words help join ideas and make sentences more complete.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "match",
    "choice",
    "fill-in",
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
