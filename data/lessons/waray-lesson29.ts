import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 29 — imported from "Lesson Plan.pdf", pages 1119–1139.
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
// docs/advanced-mode-removed/waray-lesson29.md.

export const warayLesson29: StructuredLesson = {
  lessonId: "waray_29",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 29,
  title: "Situational Dialogues and Role-Playing",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Lessons 21–28",
  languageVariety: "Contemporary Waray spoken in Western Samar",
  intro: [
    "Language learning becomes more meaningful when learners can use what they have learned in actual situations.",
    "Knowing vocabulary and grammar is important, but learners must also know how to respond when someone asks for directions, when they need assistance, when they meet unfamiliar people, or when they encounter unexpected situations.",
    "In this lesson, learners will practice Waray through situational dialogues and role-playing activities. Each scenario presents a practical communication challenge that requires learners to understand the situation, choose appropriate expressions, and respond naturally.",
    "The activities are designed to help learners become more confident using Waray in everyday conversations.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Apply previously learned Waray vocabulary and expressions in realistic situations.",
    "Participate in conversations involving travel, emergencies, social interactions, and community activities.",
    "Ask and answer questions appropriately depending on the situation.",
    "Make requests, provide information, and explain problems using Waray.",
    "Demonstrate appropriate conversational responses through role-playing activities.",
    "Communicate more independently using complete sentences and context-appropriate expressions.",
  ],
  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "What does “Sige, maupod ako” mean?",
        options: [
          { key: "A", text: "All right, I will come along." },
          { key: "B", text: "I do not understand." },
          { key: "C", text: "I need more time." },
          { key: "D", text: "I am going home." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which expression asks for the location of the nearest hospital?",
        options: [
          { key: "A", text: "Hain an pinakahirani nga ospital?" },
          { key: "B", text: "Pira an imo edad?" },
          { key: "C", text: "Ano an imo karuyag?" },
          { key: "D", text: "San-o an mitin?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "What should you do when you do not understand someone's response?",
        options: [
          { key: "A", text: "Politely ask the person to repeat or explain." },
          { key: "B", text: "Ignore the person." },
          { key: "C", text: "Change the subject immediately." },
          { key: "D", text: "End the conversation without explanation." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Why should learners practice situational dialogues?",
        options: [
          { key: "A", text: "To apply language skills in realistic conversations." },
          { key: "B", text: "To memorize unrelated words." },
          { key: "C", text: "To avoid speaking with other people." },
          { key: "D", text: "To eliminate the need for listening." },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Identify the Situation",
      kind: "choice",
      instructions: "Read each situation and identify the most appropriate communication goal.",
      items: [
        "You are visiting an unfamiliar town and need to find the bus terminal.",
        "You see someone injured after an accident.",
        "You are introduced to a new neighbor.",
        "You want to participate in a community clean-up activity.",
        "You lost your wallet and want to ask someone for assistance.",
      ],
      note: "Choose from:\n• Asking for directions\n• Requesting emergency assistance\n• Introducing yourself\n• Participating in a community activity\n• Reporting a lost belonging",
    },
    {
      title: "Situational Role-Playing",
      kind: "roleplay",
      instructions: "Work with a partner. Choose one scenario and create a Waray dialogue.\nScenario 1: Tourist Asking for Directions\nOne learner acts as a visitor, while the other acts as a local resident. The visitor asks about a destination, transportation, and fare.\nScenario 2: Reporting an Emergency\nOne learner explains an emergency situation, while the other responds by asking relevant questions and helping identify where assistance is needed.\nScenario 3: Meeting New People\nTwo learners meet at a community gathering. They introduce themselves, ask about each other, and discuss the activity.\nScenario 4: Community Participation\nOne learner acts as an organizer, while the other acts as a volunteer. They discuss responsibilities, materials, and schedules.\nScenario 5: Lost Belongings\nOne learner has lost an important belonging and asks another person for help finding it.\nEach role-play should include:",
      items: [
        "At least six exchanges.",
        "At least five expressions from this lesson.",
        "At least two follow-up questions.",
        "Appropriate greetings and responses.",
        "A clear conclusion to the conversation.",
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
        prompt: "What does “Pira an pamasahi?” mean?",
        options: [
          { key: "A", text: "How much is the fare?" },
          { key: "B", text: "Where is the terminal?" },
          { key: "C", text: "When will we arrive?" },
          { key: "D", text: "Who is the driver?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which expression means “I need help”?",
        options: [
          { key: "A", text: "Kinahanglan ko hin bulig." },
          { key: "B", text: "Nalilipay ako." },
          { key: "C", text: "Maupay nga aga." },
          { key: "D", text: "Dako an balay." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "What does “Nawara ako” mean?",
        options: [
          { key: "A", text: "I am lost." },
          { key: "B", text: "I am hungry." },
          { key: "C", text: "I am tired." },
          { key: "D", text: "I am happy." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which expression is appropriate when meeting someone new?",
        options: [
          { key: "A", text: "Nalilipay ako nga makilala ka." },
          { key: "B", text: "Pira an pamasahi?", audioUrl: require("../../assets/audio/waray/L29 Pira an pamasahi.aac") },
          { key: "C", text: "Hain an ospital?" },
          { key: "D", text: "May aksidente nga nahitabo." },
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
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "1",
        situation: "[A: Good afternoon! Are you new here? B: Yes, I am just new here. …]",
        sentence: "A: Maupay nga kulop! Bag-o ka ba dinhi? B: Oo, bag-o pa la ako dinhi. ______",
        answer: "Nalilipay ako nga makilala ka.",
        wordBank: ["Hain an pinakahirani nga ospital?","Sige, maupod ako.","Pira an pamasahi?","Kinahanglan ko hin bulig.","Nalilipay ako nga makilala ka.","Hain an terminal?","Maupay nga gab-i","Diri ako maaram."],
      },
      // From speaker questionnaire (Part 3), item #7.
      // Choices: this lesson's shared word bank.
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "2",
        situation: "[A: Would you like to join us at the program? B: …]",
        sentence: "A: Karuyag mo ba umupod ha amon ha programa? B: ______",
        answer: "Sige, maupod ako.",
        wordBank: ["Hain an pinakahirani nga ospital?","Sige, maupod ako.","Pira an pamasahi?","Kinahanglan ko hin bulig.","Nalilipay ako nga makilala ka.","Hain an terminal?","Maupay nga gab-i","Diri ako maaram."],
      },
      // From speaker questionnaire (Part 3), item #8.
      // Choices: this lesson's shared word bank.
      // Status: English meaning of the dialogue in brackets, developer-written, to confirm.
      {
        id: "3",
        situation: "[A: What happened? B: I lost my wallet. …]",
        sentence: "A: Ano an nahitabo? B: Nawara an akon pitaka. ______",
        answer: "Kinahanglan ko hin bulig.",
        wordBank: ["Hain an pinakahirani nga ospital?","Sige, maupod ako.","Pira an pamasahi?","Kinahanglan ko hin bulig.","Nalilipay ako nga makilala ka.","Hain an terminal?","Maupay nga gab-i","Diri ako maaram."],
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
    badge: {"name":"Real-Life Communicator Badge","description":"Awarded to learners who demonstrate the ability to apply Waray expressions in practical, everyday situations."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Apply Waray vocabulary in realistic situations.",
    "Ask for directions and travel information.",
    "Request assistance and communicate basic emergency information.",
    "Participate in social and community conversations.",
    "Respond appropriately to questions and invitations.",
    "Maintain conversations using relevant expressions and follow-up questions.",
    "Lesson Completion Criteria:",
    "Complete the vocabulary review.",
    "Finish all situation-recognition activities.",
    "Complete the guided conversation exercises.",
    "Participate in at least one role-playing activity.",
    "Obtain at least 70% in the lesson assessment.",
    "Earn up to 60 XP and unlock the Real-Life Communicator Badge.",
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 3), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Words",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Biyahe", answer: "Travel" },
      { id: "2", term: "Pasahero", answer: "Passenger" },
      { id: "3", term: "Pasahi", answer: "Fare" },
      { id: "4", term: "Ospital", answer: "Hospital" },
      { id: "5", term: "Bulig", answer: "Help" },
    ],
    // From speaker questionnaire (Part 3): its extra options.
    distractors: ["Ticket","Vehicle","Driver"],
  },
  // Arrange the Words (#9–12). The card shows the situation ("What would
  // you say?"); the English meaning shows after the check. Tiles are
  // lower-case except names; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9.
      // Exception: 3 words (speaker's design).
      // Alternative ruled out by the situation: "ospital", "merkado" (Hain an ospital/merkado?): the situation says you need a bus.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["hain","an","terminal"],
        answer: ["hain","an","terminal"],
        display: "Hain an terminal?",
        meaning: "Where is the terminal?",
        situation: "You've just arrived in a new town and need to catch a bus. Ask a local where the buses leave from.",
        distractors: ["ospital","merkado"],
      },
      // From speaker questionnaire (Part 3), item #10.
      // Exception: 3 words (speaker's design).
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["alayon","buligi","ako"],
        answer: ["alayon","buligi","ako"],
        display: "Alayon, buligi ako!",
        meaning: "Please help me!",
        situation: "You slipped on the road and can't get up. Call out to a passer-by.",
        distractors: ["hin","bulig"],
      },
      // From speaker questionnaire (Part 3), item #11.
      // Developer edit: the questionnaire gives no spare tiles; added "pasahi" and "terminal" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["nalilipay","ako","nga","makilala","ka"],
        answer: ["nalilipay","ako","nga","makilala","ka"],
        display: "Nalilipay ako nga makilala ka.",
        meaning: "I am happy to meet you.",
        situation: "Your friend introduces you to her cousin. Respond warmly.",
        distractors: ["pasahi","terminal"],
      },
      // From speaker questionnaire (Part 3), item #12.
      // Developer edit: added the tile "nga", which the answer needs and the questionnaire's tiles leave out.
      // Developer edit: the questionnaire gives no spare tiles; added "pinakahirani" and "gab-i" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "4",
        words: ["kinahanglan","namon","hin","bulig","may","usa","nga","nasamaran"],
        answer: ["kinahanglan","namon","hin","bulig","may","usa","nga","nasamaran"],
        display: "Kinahanglan namon hin bulig. May usa nga nasamaran.",
        meaning: "We need help. Someone has been injured.",
        situation: "On a hike, one member of your group has fallen and hurt a leg. Call for assistance and explain.",
        distractors: ["pinakahirani","gab-i"],
      },
    ],
  },
  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_29",
    phrases: [
      // From speaker questionnaire (Part 3), item #13: Say: “How much is the fare?”
      {
        id: "1",
        text: "Pira an pamasahi?",
        meaning: "How much is the fare?",
        audioUrl: require("../../assets/audio/waray/L29 Pira an pamasahi.aac"),
      },
      // From speaker questionnaire (Part 3), item #14: Say: “Where is the nearest hospital?”
      {
        id: "2",
        text: "Hain an pinakahirani nga ospital?",
        meaning: "Where is the nearest hospital?",
      },
      // From speaker questionnaire (Part 3), item #15: Say: “Would you like to join us?”
      {
        id: "3",
        text: "Karuyag mo ba umupod ha amon?",
        meaning: "Would you like to join us?",
        audioUrl: require("../../assets/audio/waray/L29 Karuyag mo ba umupod ha amon.aac"),
      },
      // From speaker questionnaire (Part 3), item #16: Say: “Please help me!”
      {
        id: "4",
        text: "Alayon, buligi ako!",
        meaning: "Please help me!",
        audioUrl: require("../../assets/audio/waray/L29 Alayon buligi ako.aac"),
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking for Directions.",
    lead: "You can begin by saying:",
    line: "Pasayloa ako. Hain an terminal?",
    translation: "Excuse me. Where is the terminal?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Advanced mode). The
  // earlier list is in docs/advanced-mode-removed/waray-lesson29.md.
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Biyahe", meaning: "Travel" },
    { term: "Pasahero", meaning: "Passenger" },
    { term: "Pasahi", meaning: "Fare" },
    { term: "Ospital", meaning: "Hospital", audioUrl: require("../../assets/audio/waray/L29 Ospital.aac") },
    { term: "Bulig", meaning: "Help" },
  ],
  greetings: [
    {
      term: "Magpakiana",
      meaning: "To ask",
      pronunciation: "Mag-pa-ki-a-na",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Bumaton",
      meaning: "To answer",
      pronunciation: "Bu-ma-ton",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Magsaysay",
      meaning: "To explain",
      pronunciation: "Mag-say-say",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Bilingon / bilngon",
      meaning: "To find",
      pronunciation: "Bi-ling-on / Bil-ngon",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Pamiling",
      meaning: "To look for",
      pronunciation: "Pa-mi-ling",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Maghulat",
      meaning: "To wait",
      pronunciation: "Mag-hu-lat",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Umupod",
      meaning: "To accompany",
      pronunciation: "U-mu-pod",
      usage: "From this lesson's word list: useful action words.",
      example: [
        {
          speaker: "A",
          text: "Nalilipay liwat ako nga makilala ka.",
          translation: "I am also happy to meet you.",
        },
        {
          speaker: "B",
          text: "May programa kami yana. Karuyag mo ba umupod?",
          translation: "We have a program today. Would you like to join us?",
        },
      ],
    },
    {
      term: "Mag-imbitar",
      meaning: "To invite",
      pronunciation: "Mag-im-bi-tar",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Tumawag",
      meaning: "To call",
      pronunciation: "Tu-ma-wag",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Magreport",
      meaning: "To report",
      pronunciation: "Mag-re-port",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Maggiya",
      meaning: "To guide",
      pronunciation: "Mag-gi-ya",
      usage: "From this lesson's word list: useful action words.",
    },
    {
      term: "Bumulig",
      meaning: "To assist",
      pronunciation: "Bu-mu-lig",
      usage: "From this lesson's word list: useful action words.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Asking Where",
      pattern: "Hain an + Place?",
      examples: [
        "Hain an terminal?",
        "Hain an pinakahirani nga ospital?",
      ],
    },
    {
      label: "Pattern 2: Asking for Help",
      pattern: "Alayon, + Request.",
      examples: [
        "Alayon, buligi ako!",
        "Alayon, tawagi an pulis.",
        "Alayon, kalma la anay.",
      ],
    },
    {
      label: "Pattern 3: Thanking Someone",
      pattern: "Salamat ha + Thing.",
      examples: [
        "Salamat ha pag-imbitar ha akon.",
        "Salamat ha iyo pag-apil.",
      ],
    },
  ],
  sentences: [
    {
      text: "Hain an terminal?",
      meaning: "Where is the terminal?",
    },
    {
      text: "Paonan-o ako makakadto didto?",
      meaning: "How can I get there?",
    },
    {
      text: "Pira an plete?",
      meaning: "How much is the fare?",
    },
    {
      text: "Makadto ba ini nga salakyan ha sentro han bungto?",
      meaning: "Does this vehicle go to the town center?",
    },
    {
      text: "Hain ako dapat lumusad?",
      meaning: "Where should I get off?",
    },
    {
      text: "Alayon, sumati ako kon makaabot na kita.",
      meaning: "Please tell me when we arrive.",
    },
    {
      text: "Ginbibiling ko ini nga lugar.",
      meaning: "I am looking for this place.",
    },
    {
      text: "Alayon, buligi ako!",
      meaning: "Please help me!",
      audioUrl: require("../../assets/audio/waray/L29 Alayon buligi ako.aac"),
    },
    {
      text: "Kinahanglan ko hin bulig.",
      meaning: "I need help.",
      audioUrl: require("../../assets/audio/Lesson Waray/kinahanglan ko hin bulig.aac"),
    },
    {
      text: "May aksidente nga nahitabo.",
      meaning: "There has been an accident.",
    },
    {
      text: "Alayon, tawagi an pulis.",
      meaning: "Please call the police.",
    },
    {
      text: "Hain an pinakahirani nga ospital?",
      meaning: "Where is the nearest hospital?",
    },
    {
      text: "May usa nga nasamaran.",
      meaning: "Someone is injured.",
    },
    {
      text: "Nawara ako.",
      meaning: "I am lost.",
    },
    {
      text: "May doktor ba dinhi?",
      meaning: "Is there a doctor here?",
    },
    {
      text: "Alayon, kalma la anay.",
      meaning: "Please stay calm.",
    },
    {
      text: "Nalilipay ako nga makilala ka.",
      meaning: "Nice to meet you.",
      audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
    },
    {
      text: "Taga dinhi ka ba nga komunidad?",
      meaning: "Are you from this community?",
    },
    {
      text: "Kay ano nga aanhi ka?",
      meaning: "What brings you here?",
    },
    {
      text: "Karuyag mo ba umupod ha amon?",
      meaning: "Would you like to join us?",
      audioUrl: require("../../assets/audio/waray/L29 Karuyag mo ba umupod ha amon.aac"),
    },
    {
      text: "Salamat ha pag-imbitar ha akon.",
      meaning: "Thank you for inviting me.",
    },
    {
      text: "Nalilipay ako nga aanhi ako.",
      meaning: "I am happy to be here.",
    },
    {
      text: "Sulod la, alayon.",
      meaning: "Please come in.",
    },
    {
      text: "Pagpahayahay la.",
      meaning: "Make yourself comfortable.",
    },
    {
      text: "Kitaay kita utro.",
      meaning: "See you again.",
    },
    {
      text: "Pira na an oras nga magtitikang an aktibidad?",
      meaning: "What time will the activity start?",
    },
    {
      text: "Hain pagdudumaraon an mitin?",
      meaning: "Where will the meeting be held?",
    },
    {
      text: "Kinahanglan namon hin mga boluntaryo.",
      meaning: "We need volunteers.",
    },
    {
      text: "Makakabulig ako ha pag-andam.",
      meaning: "I can help with the preparation.",
    },
    {
      text: "Ano an akon dad-on?",
      meaning: "What should I bring?",
    },
    {
      text: "Magbinuligay kita.",
      meaning: "Let us work together.",
    },
    {
      text: "Salamat ha iyo pag-apil.",
      meaning: "Thank you for participating.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Asking for Directions",
      lines: [
        {
          speaker: "Ana",
          text: "Pasayloa ako. Hain an terminal?",
          translation: "Excuse me. Where is the terminal?",
        },
        {
          speaker: "Local Resident",
          text: "Aada ito hirani ha merkado.",
          translation: "It is near the market.",
        },
        {
          speaker: "Ana",
          text: "Hirani la ba ito kon maglakat ako?",
          translation: "Is it nearby if I walk?",
        },
        {
          speaker: "Local Resident",
          text: "Oo, diri ito hirayo.",
          translation: "Yes, it is not far.",
        },
        {
          speaker: "Ana",
          text: "Salamat. Pira an plete ngadto ha sentro han bungto?",
          translation: "Thank you. How much is the fare to the town center?",
        },
        {
          speaker: "Local Resident",
          text: "Mas maupay nga pakianhan mo an drayber.",
          translation: "It would be better to ask the driver.",
        },
        {
          speaker: "Ana",
          text: "Sige. Salamat gud.",
          translation: "All right. Thank you very much.",
        },
      ],
      situation: "Ana and Local Resident: Asking for Directions.",
    },
    {
      title: "Conversation B: Asking for Help",
      lines: [
        {
          speaker: "Ben",
          text: "Alayon, kinahanglan ko hin bulig.",
          translation: "Please, I need help.",
        },
        {
          speaker: "Carlo",
          text: "Ano an nahitabo?",
          translation: "What happened?",
        },
        {
          speaker: "Ben",
          text: "Nawara an akon pitaka.",
          translation: "My wallet is missing.",
        },
        {
          speaker: "Carlo",
          text: "Diin mo ito katapos nga nakita?",
          translation: "Where did you last see it?",
        },
        {
          speaker: "Ben",
          text: "Nakita ko ito ha tindahan.",
          translation: "I saw it at the store.",
        },
        {
          speaker: "Carlo",
          text: "Aton pakianhan an parabaligya.",
          translation: "Let us ask the seller.",
        },
        {
          speaker: "Ben",
          text: "Salamat gud ha imo bulig.",
          translation: "Thank you very much for your help.",
        },
      ],
      situation: "Ben and Carlo: Asking for Help.",
    },
    {
      title: "Conversation C: Meeting Someone at a Community Gathering",
      lines: [
        {
          speaker: "Dina",
          text: "Maupay nga kulop! Taga diin ka?",
          translation: "Good afternoon! Where are you from?",
        },
        {
          speaker: "Ella",
          text: "Taga Samar ako, pero bag-o pa la ako dinhi.",
          translation: "I am from Samar, but I am new here.",
        },
        {
          speaker: "Dina",
          text: "Nalilipay ako nga makilala ka.",
          translation: "I am happy to meet you.",
          audioUrl: require("../../assets/audio/Lesson Waray/nalilipay ako nga makilala ka.aac"),
        },
        {
          speaker: "Ella",
          text: "Nalilipay liwat ako nga makilala ka.",
          translation: "I am also happy to meet you.",
        },
        {
          speaker: "Dina",
          text: "May programa kami yana. Karuyag mo ba umupod?",
          translation: "We have a program today. Would you like to join us?",
        },
        {
          speaker: "Ella",
          text: "Oo, karuyag ko umupod.",
          translation: "Yes, I would like to join.",
        },
        {
          speaker: "Dina",
          text: "Sige. Ipapakilala ko ikaw ha iba nga mga bisita.",
          translation: "All right. I will introduce you to the other guests.",
        },
      ],
      situation: "Dina and Ella: Meeting Someone at a Community Gathering.",
    },
    {
      title: "Conversation D: Participating in a Community Activity",
      lines: [
        {
          speaker: "Organizer",
          text: "Maupay nga aga. Andam na ba kamo para han aktibidad?",
          translation: "Good morning. Are you ready for the activity?",
        },
        {
          speaker: "Volunteer",
          text: "Oo. Ano an amon buruhaton?",
          translation: "Yes. What is our task?",
        },
        {
          speaker: "Organizer",
          text: "Kinahanglan naton limpyohan an palibot.",
          translation: "We need to clean the surroundings.",
        },
        {
          speaker: "Volunteer",
          text: "Sige. Ano an kinahanglan namon dad-on?",
          translation: "All right. What do we need to bring?",
        },
        {
          speaker: "Organizer",
          text: "Magdara kamo hin silhig ngan sako para han basura.",
          translation: "Bring brooms and sacks for the garbage.",
        },
        {
          speaker: "Volunteer",
          text: "Nasasabtan namon. Magtitikang na kami.",
          translation: "We understand. We will begin now.",
        },
        {
          speaker: "Organizer",
          text: "Salamat ha iyo pagbulig.",
          translation: "Thank you for your help.",
        },
      ],
      situation: "Organizer and Volunteer: Participating in a Community Activity.",
    },
  ],
  languageNotes: [
    {
      title: "A. Understanding the Situation Before Responding",
      body: [
        "Before answering someone, learners should identify the situation and understand what information is needed.",
        "Consider these examples:",
      ],
      table: {
        leftHeading: "",
        rightHeading: "",
        rows: [
          {
            left: "Situation",
            right: "Communication Goal · Appropriate Response",
          },
          {
            left: "Asking for directions",
            right: "Find a location · Hain an terminal?",
          },
          {
            left: "Asking about transportation",
            right: "Confirm a destination · Makadto ba ini ha sentro han bungto?",
          },
          {
            left: "Requesting emergency assistance",
            right: "Explain a problem · Kinahanglan ko hin bulig.",
          },
          {
            left: "Meeting someone new",
            right: "Introduce yourself · Nalilipay ako nga makilala ka.",
          },
          {
            left: "Joining a community activity",
            right: "Ask about participation · Karuyag ko ba umupod ha iyo?",
          },
        ],
      },
    },
    {
      title: "A. Understanding the Situation Before Responding",
      body: [
        "The same expression may not be appropriate in every situation. Learners should consider the person they are speaking to, the urgency of the situation, and the information they need.",
      ],
    },
    {
      title: "B. Asking Follow-Up Questions",
      body: [
        "A conversation often requires more than one question. Asking follow-up questions helps learners obtain complete information.",
        "Example: Asking About Transportation",
        "• Hain an terminal?",
        "• Where is the terminal?",
        "• Pira an plete?",
        "• How much is the fare?",
        "• San-o maabot an salakyan?",
        "• When will the vehicle arrive?",
        "• Makadto ba ini ha sentro han bungto?",
        "• Does this go to the town center?",
      ],
    },
    {
      title: "C. Responding to Unexpected Situations",
      body: [
        "Learners should know how to communicate clearly when something unexpected happens.",
        "Example: Reporting a Lost Belonging",
        "• Waray: Nawara an akon bag.",
        "• English: My bag is missing.",
        "• Waray: Hain ko ini mahimo ireport?",
        "• English: Where can I report this?",
        "• Waray: May sulod ito nga importante nga mga dokumento.",
        "• English: It contains important documents.",
        "Example: Asking for Emergency Assistance",
        "• Waray: Kinahanglan namon hin bulig. May usa nga nasamaran.",
        "• English: We need help. Someone has been injured.",
        "• Waray: Hain an pinakahirani nga ospital?",
        "• English: Where is the nearest hospital?",
        "In an actual emergency, learners should prioritize contacting appropriate emergency services or nearby authorities. Language exercises are not a substitute for emergency procedures.",
      ],
    },
    {
      title: "D. Maintaining a Conversation",
      body: [
        "A successful conversation involves listening, responding, and asking relevant follow-up questions.",
        "Useful expressions include:",
        "• Oo, nasasabtan ko.",
        "• Yes, I understand.",
        "• Diri ko nasasabtan.",
        "• I do not understand.",
        "• Mahimo mo ba utrahon?",
        "• Can you repeat that?",
        "• Salamat ha impormasyon.",
        "• Thank you for the information.",
        "• Sige, maupod ako.",
        "• All right, I will come along.",
      ],
    },
    {
      title: "D. Useful Action Words",
      body: [
        "Note: Some terms are borrowed or have alternative regional forms. The vocabulary should be reviewed by a Western Samar Waray evaluator, especially terms for transportation, neighbors, and actions.",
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
