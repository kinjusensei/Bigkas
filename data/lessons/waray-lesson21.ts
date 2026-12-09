import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 21 — imported from "Lesson Plan.pdf", pages 965–980.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: usage, example, pattern, arrange, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, badge description, completion requirement.
// Advanced mode (20 items; pass mark 70%): the vocabulary, matching,
// multiple choice, fill in the blanks, arrange the words, speaking and
// assessment are from the Waray speaker questionnaire, Part 3 · Advanced
// (docs/waray/waray-advanced-questionnaire.txt), copied exactly except for the
// developer edits noted on each item; each is marked "// From speaker
// questionnaire (Part 3), item #N". The fill and arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/advanced-mode-removed/waray-lesson21.md.

export const warayLesson21: StructuredLesson = {
  lessonId: "waray_21",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 21,
  title: "Expressing Opinions and Feelings",
  level: "Advanced",
  unit: "ADVANCED COMMUNICATION",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Completion of the Intermediate Level (Lessons 11–20)",
  languageVariety: "Expressing opinions, describing feelings, communicating preferences, giving reasons, and responding to other people's viewpoints.",
  intro: [
    "Expressing opinions and feelings is an important part of meaningful communication. People regularly share what they think about different topics, explain their preferences, and communicate how they feel about particular situations.",
    "In this lesson, learners will practice expressing personal opinions and feelings using common Waray vocabulary and sentence patterns. They will also learn how to agree or disagree politely, explain their reasons, and respond appropriately during conversations.",
    "Imagine that a friend asks what you think about a movie, a school activity, or a particular place.",
    "You might say that you enjoyed the movie, that a school activity was interesting, or that you prefer studying at home because it is quieter.",
    "You may also want to explain how a situation makes you feel.",
    "In Waray, some useful expressions include:",
    "• Para ha akon... – In my opinion...",
    "• Ha akon paghunahuna... – In my opinion / As I think about it...",
    "• Nalilipay ako. – I am happy.",
    "• Nasusubo ako. – I am sad.",
    "• Nauyon ako. – I agree.",
    "• Diri ako nauyon. – I disagree.",
    "• Tungod kay... – Because...",
    "These expressions will help you communicate more than simple facts. They allow you to explain your thoughts, reactions, and personal perspectives.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Waray expressions used to communicate opinions and feelings.",
    "Express personal thoughts about familiar topics.",
    "Describe different emotions and personal reactions.",
    "Agree or disagree with another person's opinion politely.",
    "Explain the reasons behind their opinions and preferences.",
    "Participate in conversations involving personal viewpoints and feelings.",
  ],
  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "Which expression means “I understand your opinion”?",
        options: [
          { key: "A", text: "Diri ako nauyon ha imo." },
          { key: "B", text: "Nasasabtan ko an imo opinyon." },
          { key: "C", text: "Iba an akon opinyon." },
          { key: "D", text: "Diri ko nasasabtan." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "What does “Mapasalamaton ako” mean?",
        options: [
          { key: "A", text: "I am angry." },
          { key: "B", text: "I am afraid." },
          { key: "C", text: "I am thankful." },
          { key: "D", text: "I am disappointed." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which sentence gives a reason for an opinion?",
        options: [
          { key: "A", text: "Para ha akon, maupay ini." },
          { key: "B", text: "Nauyon ako ha imo." },
          { key: "C", text: "Importante ini tungod kay nakakabulig ini ha aton kabubuwason." },
          { key: "D", text: "Iba an akon opinyon." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Why is giving a reason important when expressing an opinion?",
        options: [
          { key: "A", text: "It makes the conversation longer without purpose." },
          { key: "B", text: "It prevents other people from sharing their thoughts." },
          { key: "C", text: "It helps explain and support your viewpoint." },
          { key: "D", text: "It changes an opinion into a question." },
        ],
        answerKey: "C",
      },
    ],
  },
  extraActivities: [
    {
      title: "Express Your Opinion",
      kind: "open",
      instructions: "Answer the following questions using complete Waray sentences.",
      items: [
        "Do you think learning another language is important? Why?",
        "What is your opinion about reading books?",
        "Do you prefer studying alone or with friends? Explain your answer.",
        "What makes you happy?",
        "What is one thing that worries you, and why?",
      ],
    },
    {
      title: "Opinion and Feeling Speaking Challenge",
      kind: "open",
      instructions: "Choose one topic and record a short response in Waray.\nTopics:",
      items: [
        "The importance of education.",
        "Learning Philippine languages.",
        "Spending time with family.",
        "Using technology in education.",
        "Helping other people.",
        "An expression introducing your opinion.",
        "At least one statement describing your feelings.",
        "At least one reason supporting your opinion.",
        "A closing statement.",
      ],
      note: "Your response must include:\nChallenge: Speak for approximately 30–60 seconds without reading a prepared script.",
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 3), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Nalilipay", answer: "Happy" },
      { id: "2", term: "Nasusubo", answer: "Sad" },
      { id: "3", term: "Nababaraka", answer: "Worried", audioUrl: require("../../assets/audio/waray/nababaraka.aac") },
      { id: "4", term: "Nauyon ako", answer: "I agree", audioUrl: require("../../assets/audio/waray/L02 Nauyon ako.aac") },
      { id: "5", term: "Tungod kay", answer: "Because" },
    ],
    // From speaker questionnaire (Part 3): its extra options.
    distractors: ["I disagree","Angry","Surprised"],
  },
  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "What does “Para ha akon” mean?",
        options: [
          { key: "A", text: "Because of me" },
          { key: "B", text: "In my opinion" },
          { key: "C", text: "I agree" },
          { key: "D", text: "I am happy" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which expression means “I disagree”?",
        options: [
          { key: "A", text: "Nauyon ako.", audioUrl: require("../../assets/audio/waray/L02 Nauyon ako.aac") },
          { key: "B", text: "Nasusubo ako." },
          { key: "C", text: "Diri ako nauyon." },
          { key: "D", text: "Nabababaraka ako." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "What does “Nabababaraka ako” mean?",
        options: [
          { key: "A", text: "I am worried." },
          { key: "B", text: "I am excited." },
          { key: "C", text: "I am thankful." },
          { key: "D", text: "I am calm." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which expression politely communicates that you have a different opinion?",
        options: [
          { key: "A", text: "Diri ako maaram." },
          { key: "B", text: "Iba an akon opinyon." },
          { key: "C", text: "Pira ini?" },
          { key: "D", text: "Maupay nga aga." },
        ],
        answerKey: "B",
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
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        situation: "A classmate asks what you personally think about studying. Begin by making clear this is your own view.",
        sentence: "______, importante an pag-aram.",
        answer: "Para ha akon",
        wordBank: ["Para ha akon","Nauyon ako","Nalilipay ako","Tungod kay","Diri ako nauyon","Nasusubo ako","Nabababaraka ako","Karuyag ko"],
      },
      // From speaker questionnaire (Part 3), item #7.
      // Choices: this lesson's shared word bank.
      // Alternative ruled out by the situation: "Diri ako nauyon" also fits the sentence: the situation says you think the same.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        situation: "Your friend shares a view, and you think exactly the same. Tell them you're on their side.",
        sentence: "______ ha imo opinyon.",
        answer: "Nauyon ako",
        wordBank: ["Para ha akon","Nauyon ako","Nalilipay ako","Tungod kay","Diri ako nauyon","Nasusubo ako","Nabababaraka ako","Karuyag ko"],
      },
      // From speaker questionnaire (Part 3), item #8.
      // Choices: this lesson's shared word bank.
      // Alternative ruled out by the situation: "Para ha akon" also fits the sentence: the situation asks for the reason.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        situation: "Your teacher asks why you picked this topic for your report. Answer by giving the reason: it matters.",
        sentence: "______ importante ini.",
        answer: "Tungod kay",
        wordBank: ["Para ha akon","Nauyon ako","Nalilipay ako","Tungod kay","Diri ako nauyon","Nasusubo ako","Nabababaraka ako","Karuyag ko"],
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
    badge: {"name":"Opinion Explorer Badge","description":"Awarded after successfully completing Lesson 21."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Before proceeding to the next lesson, learners should be able to:",
    "Recognize common expressions for giving opinions.",
    "Describe different feelings and emotions.",
    "Express agreement and disagreement politely.",
    "Give reasons to support personal opinions.",
    "Participate in conversations involving different viewpoints.",
    "Construct sentences combining opinions, feelings, and explanations.",
    "Achieve at least 70% in the lesson assessment.",
  ],
  // Arrange the Words (#9–12). The card shows the situation ("What would
  // you say?"); the English meaning shows after the check. Tiles are
  // lower-case except names; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9.
      // Alternative ruled out by the situation: "importante" (…importante ini): the situation says you like the park.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["para","ha","akon","maupay","ini"],
        answer: ["para","ha","akon","maupay","ini"],
        display: "Para ha akon, maupay ini.",
        meaning: "In my opinion, this is good.",
        situation: "Your friend asks what you think of the new park in town. You like it. Share your personal view of it.",
        distractors: ["importante"],
      },
      // From speaker questionnaire (Part 3), item #10.
      // Developer edit: added the tile "an", which the answer needs and the questionnaire's tiles leave out.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["nalilipay","ako","kay","upod","ko","an","akon","pamilya"],
        answer: ["nalilipay","ako","kay","upod","ko","an","akon","pamilya"],
        display: "Nalilipay ako kay upod ko an akon pamilya.",
        meaning: "I am happy because I am with my family.",
        situation: "At a reunion, your cousin asks how you feel. Your parents and siblings are all beside you. Share your feeling and its reason.",
        distractors: ["ha"],
      },
      // From speaker questionnaire (Part 3), item #11.
      // Developer edit: added the tile "nga", which the answer needs and the questionnaire's tiles leave out.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["diri","ako","nauyon","hito","nga","ideya"],
        answer: ["diri","ako","nauyon","hito","nga","ideya"],
        display: "Diri ako nauyon hito nga ideya.",
        meaning: "I disagree with that idea.",
        situation: "A classmate suggests skipping tomorrow's group meeting. You think it's a bad plan. Tell them.",
        distractors: ["ha"],
      },
      // From speaker questionnaire (Part 3), item #12.
      // Developer edit: added the tile "an", which the answer needs and the questionnaire's tiles leave out.
      // Alternative ruled out by the situation: "eskwelahan" (…ha eskwelahan): the situation says home is quieter.
      // Status: developer-written situation, to confirm.
      {
        id: "4",
        words: ["mas","karuyag","ko","an","pag-aram","ha","balay"],
        answer: ["mas","karuyag","ko","an","pag-aram","ha","balay"],
        display: "Mas karuyag ko an pag-aram ha balay.",
        meaning: "I prefer studying at home.",
        situation: "Your teacher asks where you like to review best. You find home quieter than anywhere else. Tell your preference.",
        distractors: ["eskwelahan"],
      },
    ],
  },
  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_21",
    phrases: [
      // From speaker questionnaire (Part 3), item #13: Say: “I am sad because of what happened.”
      {
        id: "1",
        text: "Nasusubo ako tungod han nahitabo.",
        meaning: "I am sad because of what happened.",
      },
      // From speaker questionnaire (Part 3), item #14: Say: “I agree with your opinion.”
      {
        id: "2",
        text: "Nauyon ako ha imo opinyon.",
        meaning: "I agree with your opinion.",
      },
      // From speaker questionnaire (Part 3), item #15: Say: “I believe that education is important.”
      {
        id: "3",
        text: "Natoo ako nga importante an edukasyon.",
        meaning: "I believe that education is important.",
      },
      // From speaker questionnaire (Part 3), item #16: Say: “I am worried about my examination.”
      {
        id: "4",
        text: "Nabababaraka ako ha akon eksam.",
        meaning: "I am worried about my examination.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Sharing an Opinion About Education.",
    lead: "You can begin by saying:",
    line: "Para ha imo, importante ba an edukasyon?",
    translation: "In your opinion, is education important?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Advanced mode). The
  // earlier list is in docs/advanced-mode-removed/waray-lesson21.md.
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Nalilipay", meaning: "Happy", audioUrl: require("../../assets/audio/waray/nalilipay.aac") },
    { term: "Nasusubo", meaning: "Sad", audioUrl: require("../../assets/audio/waray/nasusubo.aac") },
    { term: "Nababaraka", meaning: "Worried", audioUrl: require("../../assets/audio/waray/nababaraka.aac") },
    { term: "Nauyon ako", meaning: "I agree", audioUrl: require("../../assets/audio/waray/nauyon ako.aac") },
    { term: "Tungod kay", meaning: "Because", audioUrl: require("../../assets/audio/waray/tungod kay.aac") },
  ],
  greetings: [
    {
      term: "Opinyon",
      meaning: "Opinion",
      pronunciation: "o-pin-yon",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Tungod kay nakakagbinuligay kami kon may diri nasasabtan.",
          translation: "Because we can help one another when something is not understood.",
        },
        {
          speaker: "B",
          text: "Nasasabtan ko an imo opinyon, pero mas karuyag ko an pag-adal nga ako la.",
          translation: "I understand your opinion, but I prefer studying alone.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/opinyon.aac"),
    },
    {
      term: "Hunahuna",
      meaning: "Thought / Idea",
      pronunciation: "hu-na-hu-na",
      usage: "An expression for giving opinions.",
    },
    {
      term: "Para ha akon",
      meaning: "In my opinion",
      pronunciation: "pa-ra ha a-kon",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Para ha akon, mas maupay an pag-adal upod an mga sangkay.",
          translation: "In my opinion, studying with friends is better.",
        },
        {
          speaker: "B",
          text: "Kay ano man?",
          translation: "Why?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/para ha akon.aac"),
    },
    {
      term: "Ha akon paghunahuna",
      meaning: "In my understanding / thinking",
      pronunciation: "ha a-kon pag-hu-na-hu-na",
      usage: "An expression for giving opinions.",
    },
    {
      term: "Para ha akon / Naghuhunahuna ako nga...",
      meaning: "I think",
      pronunciation: "pa-ra ha a-kon / nag-hu-hu-na-hu-na a-ko nga",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Para ha akon, mas maupay an pag-adal upod an mga sangkay.",
          translation: "In my opinion, studying with friends is better.",
        },
        {
          speaker: "B",
          text: "Kay ano man?",
          translation: "Why?",
        },
      ],
    },
    {
      term: "Natuod ako nga...",
      meaning: "I believe",
      pronunciation: "na-tu-od a-ko nga",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "",
          text: "Natoo ako nga importante an edukasyon.",
          translation: "I believe that education is important.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/natuod ako.aac"),
    },
    {
      term: "Nauyon ako",
      meaning: "I agree",
      pronunciation: "na-u-yon a-ko",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Tungod kay nakakabulig ini ha aton kabubuwason.",
          translation: "Because it helps our future.",
        },
        {
          speaker: "B",
          text: "Nauyon ako ha imo.",
          translation: "I agree with you.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/nauyon ako.aac"),
    },
    {
      term: "Diri ako nauyon",
      meaning: "I disagree",
      pronunciation: "di-ri a-ko na-u-yon",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "",
          text: "Diri ako nauyon hito nga ideya.",
          translation: "I disagree with that idea.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/diri ako nauyon.aac"),
    },
    {
      term: "Mas karuyag ko",
      meaning: "I prefer",
      pronunciation: "mas ka-ru-yag ko",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Nasasabtan ko an imo opinyon, pero mas karuyag ko an pag-adal nga ako la.",
          translation: "I understand your opinion, but I prefer studying alone.",
        },
        {
          speaker: "B",
          text: "Kay ano nga mas karuyag mo ito?",
          translation: "Why do you prefer that?",
        },
      ],
    },
    {
      term: "Karuyag ko",
      meaning: "I like",
      pronunciation: "ka-ru-yag ko",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "A",
          text: "Tungod kay nakakagbinuligay kami kon may diri nasasabtan.",
          translation: "Because we can help one another when something is not understood.",
        },
        {
          speaker: "B",
          text: "Nasasabtan ko an imo opinyon, pero mas karuyag ko an pag-adal nga ako la.",
          translation: "I understand your opinion, but I prefer studying alone.",
        },
      ],
    },
    {
      term: "Diri ko karuyag",
      meaning: "I do not like",
      pronunciation: "di-ri ko ka-ru-yag",
      usage: "An expression for giving opinions.",
      example: [
        {
          speaker: "",
          text: "Diri ko karuyag ini nga ideya.",
          translation: "I do not like this idea.",
        },
      ],
    },
    {
      term: "Tinuod ini",
      meaning: "It is true",
      pronunciation: "ti-nu-od i-ni",
      usage: "An expression for giving opinions.",
    },
    {
      term: "Husto ito",
      meaning: "That is correct",
      pronunciation: "hus-to i-to",
      usage: "An expression for giving opinions.",
    },
    {
      term: "Bangin",
      meaning: "Perhaps / Maybe",
      pronunciation: "ba-ngin",
      usage: "An expression for giving opinions.",
      audioUrl: require("../../assets/audio/waray/L02 Bangin.aac"),
    },
    {
      term: "Tinuod?",
      meaning: "Really?",
      pronunciation: "ti-nu-od",
      usage: "From this lesson's word list: responses during conversations.",
      example: [
        {
          speaker: "A",
          text: "Importante liwat nga magpadayon kita ha pag-aram.",
          translation: "It is also important that we continue learning.",
        },
        {
          speaker: "B",
          text: "Tinuod. Damo pa kita hin mahimo nga mahibaroan.",
          translation: "True. There are still many things we can learn.",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/tinuod.aac"),
    },
    {
      term: "Amo ba?",
      meaning: "Is that so?",
      pronunciation: "a-mo ba",
      usage: "From this lesson's word list: responses during conversations.",
    },
    {
      term: "Nasasabtan ko",
      meaning: "I understand",
      pronunciation: "na-sa-sab-tan ko",
      usage: "From this lesson's word list: responses during conversations.",
      example: [
        {
          speaker: "A",
          text: "Tungod kay nakakagbinuligay kami kon may diri nasasabtan.",
          translation: "Because we can help one another when something is not understood.",
        },
        {
          speaker: "B",
          text: "Nasasabtan ko an imo opinyon, pero mas karuyag ko an pag-adal nga ako la.",
          translation: "I understand your opinion, but I prefer studying alone.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/nasasabtan ko.aac"),
    },
    {
      term: "Diri ko nasasabtan",
      meaning: "I do not understand",
      pronunciation: "di-ri ko na-sa-sab-tan",
      usage: "From this lesson's word list: responses during conversations.",
      audioUrl: require("../../assets/audio/Lesson Waray/diri ko nasasabtan.aac"),
    },
    {
      term: "Nauyon ako ha imo",
      meaning: "I agree with you",
      pronunciation: "na-u-yon a-ko ha i-mo",
      usage: "From this lesson's word list: responses during conversations.",
      example: [
        {
          speaker: "A",
          text: "Nauyon ako ha imo.",
          translation: "I agree with you.",
        },
        {
          speaker: "B",
          text: "Importante liwat nga magpadayon kita ha pag-aram.",
          translation: "It is also important that we continue learning.",
        },
      ],
    },
    {
      term: "Diri ako nauyon ha imo",
      meaning: "I do not agree with you",
      pronunciation: "di-ri a-ko na-u-yon ha i-mo",
      usage: "From this lesson's word list: responses during conversations.",
    },
    {
      term: "Maupay ito nga ideya",
      meaning: "That is a good idea",
      pronunciation: "ma-u-pay i-to nga i-de-ya",
      usage: "From this lesson's word list: responses during conversations.",
    },
    {
      term: "Nasasabtan ko an imo punto",
      meaning: "I understand your point",
      pronunciation: "na-sa-sab-tan ko an i-mo pun-to",
      usage: "From this lesson's word list: responses during conversations.",
    },
    {
      term: "Salamat ha imo pagpaambit",
      meaning: "Thank you for sharing",
      pronunciation: "sa-la-mat ha i-mo pag-pa-am-bit",
      usage: "From this lesson's word list: responses during conversations.",
    },
    {
      term: "Tuguti ako nga magsaysay",
      meaning: "Let me explain",
      pronunciation: "tu-gu-ti a-ko nga mag-say-say",
      usage: "From this lesson's word list: responses during conversations.",
      audioUrl: require("../../assets/audio/waray/tuguti ako nga magsaysay.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Explaining the Reasons Behind Your Opinions",
      pattern: "Opinion + Reason",
      examples: [
        "Para ha akon, importante ini.",
        "Tungod kay importante ini.",
      ],
    },
    {
      label: "Pattern 2: Giving an Opinion",
      pattern: "Para ha akon, + Opinion.",
      examples: [
        "Para ha akon, maupay ini.",
        "Para ha akon, importante ini.",
      ],
    },
    {
      label: "Pattern 3: Giving a Reason",
      pattern: "Tungod kay + Reason.",
      examples: [
        "Tungod kay importante ini.",
        "Tungod kay mapulsanon ini.",
        "Tungod kay makuri ini.",
      ],
    },
  ],
  sentences: [
    {
      text: "Para ha akon, maupay ini.",
      meaning: "In my opinion, this is good.",
    },
    {
      text: "Para ha akon, importante ini.",
      meaning: "I think this is important.",
    },
    {
      text: "Natoo ako nga importante an edukasyon.",
      meaning: "I believe that education is important.",
    },
    {
      text: "Para ha akon, makapainteres ini nga buruhaton.",
      meaning: "I think this activity is interesting.",
    },
    {
      text: "Mas karuyag ko an pag-adal ha balay.",
      meaning: "I prefer studying at home.",
    },
    {
      text: "Karuyag ko ini nga ideya.",
      meaning: "I like this idea.",
    },
    {
      text: "Diri ko karuyag ini nga ideya.",
      meaning: "I do not like this idea.",
    },
    {
      text: "Nalilipay ako.",
      meaning: "I am happy.",
    },
    {
      text: "Nasusubo ako.",
      meaning: "I am sad.",
    },
    {
      text: "Nasisina ako.",
      meaning: "I am angry.",
    },
    {
      text: "Nahahadlok ako.",
      meaning: "I am afraid.",
    },
    {
      text: "Nabababaraka ako.",
      meaning: "I am worried.",
    },
    {
      text: "Eksitado ako.",
      meaning: "I am excited.",
    },
    {
      text: "Nahipausa ako.",
      meaning: "I am surprised.",
    },
    {
      text: "Kapoy ako.",
      meaning: "I am tired.",
    },
    {
      text: "Kinukulbaan ako.",
      meaning: "I am nervous.",
    },
    {
      text: "Mapasalamaton ako.",
      meaning: "I am thankful.",
    },
    {
      text: "Nauyon ako.",
      meaning: "I agree.",
      audioUrl: require("../../assets/audio/waray/nauyon ako.aac"),
    },
    {
      text: "Diri ako nauyon.",
      meaning: "I disagree.",
      audioUrl: require("../../assets/audio/waray/diri ako nauyon.aac"),
    },
    {
      text: "Nauyon ako ha imo opinyon.",
      meaning: "I agree with your opinion.",
    },
    {
      text: "Nasasabtan ko an imo opinyon.",
      meaning: "I understand your opinion.",
    },
    {
      text: "Maupay ito nga punto.",
      meaning: "That is a good point.",
    },
    {
      text: "Iba an akon opinyon.",
      meaning: "I have a different opinion.",
      audioUrl: require("../../assets/audio/waray/iba an akon opinyon.aac"),
    },
    {
      text: "Ginrirespeto ko an imo opinyon.",
      meaning: "I respect your opinion.",
    },
    {
      text: "Magkaiba an aton mga opinyon.",
      meaning: "We have different opinions.",
    },
    {
      text: "Tungod kay importante ini.",
      meaning: "Because it is important.",
    },
    {
      text: "Tungod kay mapulsanon ini.",
      meaning: "Because it is helpful.",
    },
    {
      text: "Tungod kay makuri ini.",
      meaning: "Because it is difficult.",
    },
    {
      text: "Tungod kay nalilipay ako hini.",
      meaning: "Because I enjoy it.",
    },
    {
      text: "Tungod kay kinahanglan ko ini.",
      meaning: "Because I need it.",
    },
    {
      text: "Amo ito an akon rason.",
      meaning: "That is my reason.",
    },
    {
      text: "May rason ako kon kay ano nga nasiring ako hito.",
      meaning: "I have a reason for saying that.",
    },
    {
      text: "Para ha akon, importante an edukasyon.",
      meaning: "In my opinion, education is important.",
    },
    {
      text: "Para ha akon, makuri ini nga buruhaton.",
      meaning: "In my opinion, this activity is difficult.",
    },
    {
      text: "Para ha akon, mas maupay an pagbasa hin libro.",
      meaning: "In my opinion, reading books is better.",
    },
    {
      text: "Nalilipay ako ha akon pamilya.",
      meaning: "I am happy with my family.",
    },
    {
      text: "Nasusubo ako tungod han nahitabo.",
      meaning: "I am sad because of what happened.",
    },
    {
      text: "Nasisina ako tungod han problema.",
      meaning: "I am angry because of the problem.",
    },
    {
      text: "Nabababaraka ako ha akon eksam.",
      meaning: "I am worried about my examination.",
    },
    {
      text: "Nahahadlok ako ha makusog nga bagyo.",
      meaning: "I am afraid of the strong storm.",
    },
    {
      text: "Nalilipay ako nga nakabulig ako.",
      meaning: "I am happy that I was able to help.",
    },
    {
      text: "Diri ako nauyon hito nga ideya.",
      meaning: "I disagree with that idea.",
    },
    {
      text: "Iba an akon paghunahuna mahitungod hini.",
      meaning: "I think differently about this.",
    },
    {
      text: "Karuyag ko magbasa kay makalilipay ini.",
      meaning: "I like reading because it is enjoyable.",
    },
    {
      text: "Importante an edukasyon tungod kay nakakabulig ini ha kabubuwason.",
      meaning: "Education is important because it helps with the future.",
    },
    {
      text: "Nalilipay ako tungod kay nakaupod ko an akon pamilya.",
      meaning: "I am happy because I spent time with my family.",
    },
    {
      text: "Makuri ini kay damo an kinahanglan buhaton.",
      meaning: "This is difficult because there are many things to do.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Sharing an Opinion About Education",
      situation: "Two classmates discuss the importance of education.",
      lines: [
        {
          speaker: "Ana",
          text: "Para ha imo, importante ba an edukasyon?",
          translation: "In your opinion, is education important?",
        },
        {
          speaker: "Ben",
          text: "Oo, importante gud ini.",
          translation: "Yes, it is very important.",
        },
        {
          speaker: "Ana",
          text: "Kay ano nga importante ini para ha imo?",
          translation: "Why is it important to you?",
        },
        {
          speaker: "Ben",
          text: "Tungod kay nakakabulig ini ha aton kabubuwason.",
          translation: "Because it helps our future.",
        },
        {
          speaker: "Ana",
          text: "Nauyon ako ha imo.",
          translation: "I agree with you.",
        },
        {
          speaker: "Ben",
          text: "Importante liwat nga magpadayon kita ha pag-aram.",
          translation: "It is also important that we continue learning.",
        },
        {
          speaker: "Ana",
          text: "Tinuod. Damo pa kita hin mahimo nga mahibaroan.",
          translation: "True. There are still many things we can learn.",
        },
      ],
    },
    {
      title: "Conversation 2: Expressing Feelings",
      situation: "A friend asks another friend how they feel after completing a difficult school project.",
      lines: [
        {
          speaker: "Mark",
          text: "Kumusta ka yana?",
          translation: "How are you today?",
        },
        {
          speaker: "Leo",
          text: "Nalilipay ako kay natapos na namon an proyekto.",
          translation: "I am happy because we have finished the project.",
        },
        {
          speaker: "Mark",
          text: "Makuri ba an iyo proyekto?",
          translation: "Was your project difficult?",
        },
        {
          speaker: "Leo",
          text: "Oo, makuri gud, pero damu kami hin nahibaroan.",
          translation: "Yes, it was difficult, but we learned a lot.",
        },
        {
          speaker: "Mark",
          text: "Nalilipay ako para ha iyo.",
          translation: "I am happy for you.",
        },
        {
          speaker: "Leo",
          text: "Salamat. Nalilipay liwat ako kay nagbulig an akon mga sangkay.",
          translation: "Thank you. I am also happy because my friends helped.",
        },
      ],
    },
    {
      title: "Conversation 3: Agreeing and Disagreeing",
      situation: "Two friends discuss whether studying alone or studying with friends is better.",
      lines: [
        {
          speaker: "Ana",
          text: "Para ha akon, mas maupay an pag-adal upod an mga sangkay.",
          translation: "In my opinion, studying with friends is better.",
        },
        {
          speaker: "Ben",
          text: "Kay ano man?",
          translation: "Why?",
        },
        {
          speaker: "Ana",
          text: "Tungod kay nakakagbinuligay kami kon may diri nasasabtan.",
          translation: "Because we can help one another when something is not understood.",
        },
        {
          speaker: "Ben",
          text: "Nasasabtan ko an imo opinyon, pero mas karuyag ko an pag-adal nga ako la.",
          translation: "I understand your opinion, but I prefer studying alone.",
        },
        {
          speaker: "Ana",
          text: "Kay ano nga mas karuyag mo ito?",
          translation: "Why do you prefer that?",
        },
        {
          speaker: "Ben",
          text: "Mas nakakakonsentrar ako kon ako la.",
          translation: "I can concentrate better when I am alone.",
        },
        {
          speaker: "Ana",
          text: "Maupay liwat ito. Magkaiba la an aton paagi han pag-adal.",
          translation: "That is also good. We simply have different ways of studying.",
        },
        {
          speaker: "Ben",
          text: "Oo, importante nga mahibaro kita ha aton kalugaringon nga paagi.",
          translation: "Yes, it is important that we learn in our own ways.",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "A. Expressing Personal Opinions",
      body: [
        "An opinion is a personal belief or viewpoint about a particular subject. When expressing an opinion, you communicate what you think rather than simply stating an objective fact.",
        "A useful expression is Para ha akon, which means \"In my opinion.\"",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Para ha akon, maupay ini.",
            right: "In my opinion, this is good.",
          },
          {
            left: "Para ha akon, importante an edukasyon.",
            right: "In my opinion, education is important.",
          },
          {
            left: "Para ha akon, makuri ini nga buruhaton.",
            right: "In my opinion, this activity is difficult.",
          },
          {
            left: "Para ha akon, mas maupay an pagbasa hin libro.",
            right: "In my opinion, reading books is better.",
          },
        ],
      },
    },
    {
      title: "A. Expressing Personal Opinions",
      body: [
        "You may also use Natoo ako nga... when expressing a belief.",
        "Natoo ako nga importante an pag-aram hin mga yinaknan.",
        "I believe that learning languages is important.",
      ],
    },
    {
      title: "B. Expressing Feelings",
      body: [
        "Feelings communicate how you personally react to an experience or situation.",
        "In Waray, you can use expressions such as Nalilipay ako, Nasusubo ako, and Nasisina ako to describe different emotional experiences.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nalilipay ako ha akon pamilya.",
            right: "I am happy with my family.",
          },
          {
            left: "Nasusubo ako tungod han nahitabo.",
            right: "I am sad because of what happened.",
          },
          {
            left: "Nasisina ako tungod han problema.",
            right: "I am angry because of the problem.",
          },
          {
            left: "Nabababaraka ako ha akon eksam.",
            right: "I am worried about my examination.",
          },
          {
            left: "Nahahadlok ako ha makusog nga bagyo.",
            right: "I am afraid of the strong storm.",
          },
          {
            left: "Nalilipay ako nga nakabulig ako.",
            right: "I am happy that I was able to help.",
          },
        ],
      },
    },
    {
      title: "B. Expressing Feelings",
      body: [
        "Feelings can also change depending on the situation. Learners should practice explaining not only what they feel but also why they feel that way.",
      ],
    },
    {
      title: "C. Agreeing and Disagreeing Politely",
      body: [
        "During conversations, people may have different opinions. It is important to communicate agreement or disagreement respectfully.",
        "Useful expressions include:",
      ],
      examples: [
        {
          text: "Nauyon ako.",
          meaning: "I agree.",
          audioUrl: require("../../assets/audio/waray/nauyon ako.aac"),
        },
        {
          text: "Diri ako nauyon.",
          meaning: "I disagree.",
          audioUrl: require("../../assets/audio/waray/diri ako nauyon.aac"),
        },
        {
          text: "Nasasabtan ko an imo opinyon.",
          meaning: "I understand your opinion.",
        },
        {
          text: "Iba an akon opinyon.",
          meaning: "I have a different opinion.",
          audioUrl: require("../../assets/audio/waray/iba an akon opinyon.aac"),
        },
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Nauyon ako ha imo.",
            right: "I agree with you.",
          },
          {
            left: "Diri ako nauyon hito nga ideya.",
            right: "I disagree with that idea.",
          },
          {
            left: "Nasasabtan ko an imo punto.",
            right: "I understand your point.",
          },
          {
            left: "Iba an akon paghunahuna mahitungod hini.",
            right: "I think differently about this.",
          },
        ],
      },
    },
    {
      title: "C. Agreeing and Disagreeing Politely",
      body: [
        "When disagreeing, learners should avoid using expressions that sound unnecessarily harsh. A respectful response can acknowledge the other person's viewpoint before explaining a different opinion.",
      ],
    },
    {
      title: "D. Explaining the Reasons Behind Your Opinions",
      body: [
        "Giving reasons makes an opinion clearer and more meaningful.",
        "The expressions kay and tungod kay can introduce a reason.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Karuyag ko magbasa kay makalilipay ini.",
            right: "I like reading because it is enjoyable.",
          },
          {
            left: "Importante an edukasyon tungod kay nakakabulig ini ha kabubuwason.",
            right: "Education is important because it helps with the future.",
          },
          {
            left: "Nalilipay ako tungod kay nakaupod ko an akon pamilya.",
            right: "I am happy because I spent time with my family.",
          },
          {
            left: "Makuri ini kay damo an kinahanglan buhaton.",
            right: "This is difficult because there are many things to do.",
          },
        ],
      },
    },
    {
      title: "D. Explaining the Reasons Behind Your Opinions",
      body: [
        "A useful sentence pattern is:",
        "Opinion + Reason",
        "Para ha akon, importante an pag-adal hin Waray tungod kay bahin ini han aton kultura.",
        "In my opinion, learning Waray is important because it is part of our culture.",
      ],
    },
    {
      title: "E. Combining Opinions and Feelings in Conversations",
      body: [
        "In longer conversations, people often express an opinion, describe a feeling, and explain their reasons.",
        "Para ha akon, makalilipay an pag-adal hin bag-o nga yinaknan. Nalilipay ako kon may bag-o ako nga nahibabaroan tungod kay nakakabulig ini ha akon pakigkomunikar ha iba nga tawo.",
        "In my opinion, learning a new language is enjoyable. I feel happy when I learn something new because it helps me communicate with other people.",
        "Learners should practice combining these expressions to produce more complete and meaningful responses.",
      ],
    },
    {
      title: "A. Expressing Opinions",
      body: [
        "The following expressions can help learners communicate their thoughts and feelings.",
      ],
    },
  ],
  inferredFields: [
    "usage",
    "example",
    "pattern",
    "arrange",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
