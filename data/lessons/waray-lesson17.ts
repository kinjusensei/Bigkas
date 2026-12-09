import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 17 — imported from "Lesson Plan.pdf", pages 884–899.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, choice, arrange, wrong options, pass mark, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, badge description, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson17.md.

export const warayLesson17: StructuredLesson = {
  lessonId: "waray_17",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 17,
  title: "Ordering Food",
  level: "Intermediate",
  unit: "Practical Conversations",
  estimatedDuration: "40–50 minutes",
  prerequisite: "Lessons 1–16",
  intro: [
    "Food is an important part of everyday communication. Whether eating at a restaurant, ordering at a local eatery, or buying food from a small food stall, knowing how to communicate your preferences is useful.",
    "In this lesson, learners will practice common expressions used when ordering food in Waray.",
    "For example:",
    "• Ano an iyo pagkaon yana? – What food do you have today?",
    "• Karuyag ko hin kan-on ngan isda. – I would like rice and fish.",
    "• Pira ini? – How much is this?",
    "• Tubig la, alayon. – Just water, please.",
    "Learners will also practice asking questions, making requests, and responding to restaurant staff.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Waray vocabulary related to restaurants, food, and beverages.",
    "Ask about available meals and drinks.",
    "Order food and make simple requests in Waray.",
    "Ask about prices and quantities.",
    "Participate in short restaurant conversations using polite expressions.",
  ],
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following expressions into Waray.",
      items: [
        "I would like rice and chicken.",
        "How much is this?",
        "Do you have fish?",
        "Water, please.",
        "May I have the bill?",
        "The food is delicious.",
        "I am full.",
        "What food do you have today?",
      ],
    },
    {
      title: "Choose the Appropriate Response",
      kind: "choice",
      instructions: "Read each situation and choose an appropriate Waray response.",
      items: [
        "A server asks what you would like to drink.",
        "You want to know the price of a meal.",
        "You want to request the menu.",
        "You have finished eating and want to pay.",
        "Someone thanks you for ordering.",
      ],
    },
    {
      title: "Restaurant Role-Play",
      kind: "roleplay",
      instructions: "Work with a partner. One learner acts as a customer, while the other acts as a restaurant server.\nYour conversation must include:",
      items: [
        "A greeting.",
        "Asking about available food.",
        "Ordering at least two food items.",
        "Ordering a drink.",
        "Asking about the price.",
        "Requesting the bill.",
        "A polite expression of thanks.",
      ],
      note: "Use the vocabulary and phrases from the lesson to create your own dialogue.",
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each English word with its correct Waray equivalent.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Cooked rice", answer: "Kan-on" },
      { id: "2", term: "Fish", answer: "Isda" },
      { id: "3", term: "Water", answer: "Tubig" },
      { id: "4", term: "Restaurant", answer: "Restawrant" },
      { id: "5", term: "Bill", answer: "Bayranan" },
    ],
    // Fix: the English extra "Menu" is left out (the answers are Waray); Manok and Bugas stay.
    distractors: ["Manok","Bugas"],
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
    badge: {"name":"Restaurant Communicator Badge","description":"Awarded after successfully completing Lesson 17."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Recognize common food and restaurant vocabulary.",
    "Ask about available meals and beverages.",
    "Order food using simple Waray expressions.",
    "Ask about prices and quantities.",
    "Make polite requests and communicate with restaurant staff.",
    "Participate in basic restaurant conversations.",
  ],
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does “Pira ini?” mean when ordering food or buying something?",
        options: [
          { key: "A", text: "What is this?" },
          { key: "B", text: "How much is this?" },
          { key: "C", text: "Where is this?" },
          { key: "D", text: "Who ordered this?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which Waray expression means “I would like fish”?",
        options: [
          { key: "A", text: "Karuyag ko hin manok." },
          { key: "B", text: "Karuyag ko hin kan-on." },
          { key: "C", text: "Karuyag ko hin isda." },
          { key: "D", text: "Karuyag ko hin tubig." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "A server asks, “Ano an iyo iinumon?” What is the server asking?",
        options: [
          { key: "A", text: "What would you like to eat?" },
          { key: "B", text: "What would you like to drink?" },
          { key: "C", text: "How much is your food?" },
          { key: "D", text: "Would you like the bill?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "What does “Busog na ako” mean?",
        options: [
          { key: "A", text: "I am hungry." },
          { key: "B", text: "I am thirsty." },
          { key: "C", text: "I am already full." },
          { key: "D", text: "I am still eating." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "Which expression would you use to politely request the bill?",
        options: [
          { key: "A", text: "Mahimo ba ako mangaro han bayranan?" },
          { key: "B", text: "May isda ba kamo?" },
          { key: "C", text: "Karuyag ko hin tubig." },
          { key: "D", text: "Ano an iyo pagkaon?" },
        ],
        answerKey: "A",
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
      // Fix: the questionnaire gives no spare tiles; added "busog" (#5) and "iinumon" (#4).
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["karuyag","ko","hin","kan-on","ngan","isda"],
        answer: ["karuyag","ko","hin","kan-on","ngan","isda"],
        display: "Karuyag ko hin kan-on ngan isda.",
        meaning: "I would like rice and fish.",
        situation: "At a small eatery, the server asks what you'd like to order. Ask for rice with a serving of fish.",
        distractors: ["busog","iinumon"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["tubig","la","alayon"],
        answer: ["tubig","la","alayon"],
        display: "Tubig la, alayon.",
        meaning: "Just water, please.",
        situation: "The server asks if you'd like juice or soda with your meal. You only want something plain to drink. Answer politely.",
        distractors: ["manok","ito"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Fix: the questionnaire gives no spare tiles; added "ngan" (#7) and "busog" (#5).
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["mahimo","ba","ako","mangaro","han","bayranan"],
        answer: ["mahimo","ba","ako","mangaro","han","bayranan"],
        display: "Mahimo ba ako mangaro han bayranan?",
        meaning: "May I have the bill?",
        situation: "You've finished eating at a restaurant and are ready to pay. Politely ask the server for what you owe.",
        distractors: ["ngan","busog"],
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
        prompt: "What is the Waray word for “uncooked rice”?",
        options: [
          { key: "A", text: "Kan-on", audioUrl: require("../../assets/audio/waray/kan-on.aac") },
          { key: "B", text: "Bugas", audioUrl: require("../../assets/audio/waray/bugas.aac") },
          { key: "C", text: "Tinapay" },
          { key: "D", text: "Sabaw" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does “Amo la ito” mean?",
        options: [
          { key: "A", text: "That is all." },
          { key: "B", text: "I want more." },
          { key: "C", text: "Please wait." },
          { key: "D", text: "I am already full." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which expression means “Do you have fish?”",
        options: [
          { key: "A", text: "May manok ba kamo?" },
          { key: "B", text: "May isda ba kamo?" },
          { key: "C", text: "Ano an iyo pagkaon?" },
          { key: "D", text: "Pira an pagkaon?" },
        ],
        answerKey: "B",
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_17",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Say: “What food do you have today?”
      {
        id: "1",
        text: "Ano an iyo pagkaon yana?",
        meaning: "What food do you have today?",
      },
      // From speaker questionnaire (Part 2), item #11: Say: “I would like chicken.”
      {
        id: "2",
        text: "Karuyag ko hin manok.",
        meaning: "I would like chicken.",
      },
      // From speaker questionnaire (Part 2), item #12: Say: “Thank you very much.”
      {
        id: "3",
        text: "Damo nga salamat.",
        meaning: "Thank you very much.",
        audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Ordering at a Local Eatery.",
    lead: "You can begin by saying:",
    line: "Maupay nga aga.",
    translation: "Good morning.",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson17.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Kan-on", meaning: "Cooked rice", audioUrl: require("../../assets/audio/waray/L06 Kan-on.aac") },
    { term: "Isda", meaning: "Fish", audioUrl: require("../../assets/audio/waray/L06 Isda.aac") },
    { term: "Tubig", meaning: "Water", audioUrl: require("../../assets/audio/waray/L06 Tubig.aac") },
    { term: "Restawrant", meaning: "Restaurant", audioUrl: require("../../assets/audio/waray/restawrant.aac") },
    { term: "Bayranan", meaning: "Bill" },
  ],
  greetings: [
    {
      term: "Tubig",
      meaning: "Water",
      pronunciation: "Tu-big",
      usage: "From this lesson's word list: drinks and desserts.",
      example: [
        {
          speaker: "A",
          text: "Ano an iyo iinumon?",
          translation: "What would you like to drink?",
        },
        {
          speaker: "B",
          text: "Tubig la, alayon.",
          translation: "Just water, please.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L06 Tubig.aac"),
    },
    {
      term: "Gatas",
      meaning: "Milk",
      pronunciation: "Ga-tas",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Kape",
      meaning: "Coffee",
      pronunciation: "Ka-pe",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Tsaa",
      meaning: "Tea",
      pronunciation: "Tsaa",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Dyus",
      meaning: "Juice",
      pronunciation: "Dyus",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Tubig han lubi",
      meaning: "Coconut water",
      pronunciation: "Tu-big han lu-bi",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Softdrinks",
      meaning: "Soft drink",
      pronunciation: "Soft-drinks",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Yelo",
      meaning: "Ice",
      pronunciation: "Ye-lo",
      usage: "From this lesson's word list: drinks and desserts.",
      example: [
        {
          speaker: "",
          text: "Waray yelo, alayon.",
          translation: "No ice, please.",
        },
      ],
    },
    {
      term: "Asukar",
      meaning: "Sugar",
      pronunciation: "A-su-kar",
      usage: "From this lesson's word list: drinks and desserts.",
      example: [
        {
          speaker: "",
          text: "Waray asukar, alayon.",
          translation: "Without sugar, please.",
        },
      ],
    },
    {
      term: "Panghimagas",
      meaning: "Dessert",
      pronunciation: "Pang-hi-ma-gas",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Saging",
      meaning: "Banana",
      pronunciation: "Sa-ging",
      usage: "From this lesson's word list: drinks and desserts.",
    },
    {
      term: "Mangga",
      meaning: "Mango",
      pronunciation: "Mang-ga",
      usage: "From this lesson's word list: drinks and desserts.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Ordering Food",
      pattern: "Karuyag ko hin + Food.",
      examples: [
        "Karuyag ko hin kan-on.",
        "Karuyag ko hin isda.",
        "Karuyag ko hin manok.",
      ],
    },
    {
      label: "Pattern 2: Saying How Many Servings",
      pattern: "Number + nga serving, alayon.",
      examples: [
        "Usa nga serving, alayon.",
        "Duha nga serving, alayon.",
      ],
    },
    {
      label: "Pattern 3: Making a Special Request",
      pattern: "Waray + Item, alayon.",
      examples: [
        "Waray asukar, alayon.",
        "Waray yelo, alayon.",
      ],
    },
  ],
  sentences: [
    {
      text: "Ano an iyo pagkaon?",
      meaning: "What food do you have?",
      pronunciation: "A-no an i-yo pag-ka-on",
    },
    {
      text: "Ano an aada yana?",
      meaning: "What is available today?",
      pronunciation: "A-no an a-a-da ya-na",
    },
    {
      text: "May isda ba kamo?",
      meaning: "Do you have fish?",
      pronunciation: "May is-da ba ka-mo",
    },
    {
      text: "May manok ba kamo?",
      meaning: "Do you have chicken?",
      pronunciation: "May ma-nok ba ka-mo",
    },
    {
      text: "Aada ba ini?",
      meaning: "Is this available?",
      pronunciation: "A-a-da ba i-ni",
    },
    {
      text: "Ano an iyo mairerekomendar?",
      meaning: "What do you recommend?",
      pronunciation: "A-no an i-yo ma-i-re-re-ko-men-dar",
    },
    {
      text: "Karuyag ko hin kan-on.",
      meaning: "I would like rice.",
      pronunciation: "Ka-ru-yag ko hin kan-on",
    },
    {
      text: "Karuyag ko hin isda.",
      meaning: "I would like fish.",
      pronunciation: "Ka-ru-yag ko hin is-da",
    },
    {
      text: "Karuyag ko hin manok.",
      meaning: "I would like chicken.",
      pronunciation: "Ka-ru-yag ko hin ma-nok",
    },
    {
      text: "Karuyag ko hin tubig.",
      meaning: "I want water.",
      pronunciation: "Ka-ru-yag ko hin tu-big",
    },
    {
      text: "Usa nga serving, alayon.",
      meaning: "One serving, please.",
      pronunciation: "U-sa nga ser-ving, a-la-yon",
    },
    {
      text: "Duha nga serving, alayon.",
      meaning: "Two servings, please.",
      pronunciation: "Du-ha nga ser-ving, a-la-yon",
    },
    {
      text: "Amo la ito.",
      meaning: "That is all. / That's all",
      pronunciation: "A-mo la i-to",
    },
    {
      text: "Alayon, ihatag ha akon an menu.",
      meaning: "Please give me the menu.",
      pronunciation: "A-la-yon, i-ha-tag ha a-kon an me-nu",
    },
    {
      text: "Waray asukar, alayon.",
      meaning: "Without sugar, please.",
      pronunciation: "Wa-ray a-su-kar, a-la-yon",
    },
    {
      text: "Gutiay la nga asin, alayon.",
      meaning: "Less salt, please.",
      pronunciation: "Gu-ti-ay la nga a-sin, a-la-yon",
    },
    {
      text: "Dugangi pa an kan-on, alayon.",
      meaning: "More rice, please.",
      pronunciation: "Du-gan-gi pa an kan-on, a-la-yon",
    },
    {
      text: "Waray yelo, alayon.",
      meaning: "No ice, please.",
      pronunciation: "Wa-ray ye-lo, a-la-yon",
    },
    {
      text: "Alayon, ipainit ini.",
      meaning: "Please make it hot.",
      pronunciation: "A-la-yon, i-pa-i-nit i-ni",
    },
    {
      text: "Mahimo ba ako mangaro hin tubig?",
      meaning: "Can I have some water?",
      pronunciation: "Ma-hi-mo ba a-ko mang-a-ro hin tu-big",
    },
    {
      text: "Pira ini?",
      meaning: "How much is this?",
      audioUrl: require("../../assets/audio/Lesson Waray/pira ini.aac"),
    },
    {
      text: "Pira an pagkaon?",
      meaning: "How much is the meal?",
    },
    {
      text: "Pira an usa nga serving?",
      meaning: "How much is one serving?",
    },
    {
      text: "Mahal ba ini?",
      meaning: "Is this expensive?",
    },
    {
      text: "May mas barato ba hini?",
      meaning: "Is there a cheaper one?",
    },
    {
      text: "Pira?",
      meaning: "How many?",
      audioUrl: require("../../assets/audio/waray/L03 Pira.aac"),
    },
    {
      text: "Pira ini nga pagkaon?",
      meaning: "How much is this food?",
    },
    {
      text: "Singkwenta pesos.",
      meaning: "Fifty pesos.",
    },
    {
      text: "May iba pa ba nga pagkaon?",
      meaning: "Is there any other food?",
    },
    {
      text: "Oo, may manok ngan isda pa.",
      meaning: "Yes, there is also chicken and fish.",
    },
    {
      text: "Damo nga salamat",
      meaning: "Thank you very much",
      audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
    },
    {
      text: "Hulat anay, alayon",
      meaning: "Please wait",
    },
    {
      text: "Lami an pagkaon.",
      meaning: "The food is delicious.",
    },
    {
      text: "Mainit an pagkaon.",
      meaning: "The food is hot.",
    },
    {
      text: "Matugnaw an pagkaon.",
      meaning: "The food is cold.",
    },
    {
      text: "Busog na ako.",
      meaning: "I am full.",
    },
    {
      text: "Gutom ako.",
      meaning: "I am hungry.",
    },
    {
      text: "Uhaw ako.",
      meaning: "I am thirsty.",
    },
    {
      text: "Mahimo ba ako mangaro han bayranan?",
      meaning: "Can I have the bill?",
    },
    {
      text: "Salamat ha pagkaon.",
      meaning: "Thank you for the food.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Ordering at a Local Eatery",
      lines: [
        {
          speaker: "Customer",
          text: "Maupay nga aga.",
          translation: "Good morning.",
          audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
        },
        {
          speaker: "Server",
          text: "Maupay nga aga. Ano an iyo karuyag?",
          translation: "Good morning. What would you like?",
        },
        {
          speaker: "Customer",
          text: "Karuyag ko hin kan-on ngan isda.",
          translation: "I would like rice and fish.",
        },
        {
          speaker: "Server",
          text: "May ada kami sinugbang isda yana.",
          translation: "We have grilled fish today.",
        },
        {
          speaker: "Customer",
          text: "Sige, usa nga serving, alayon.",
          translation: "Okay, one serving, please.",
        },
        {
          speaker: "Server",
          text: "Ano an iyo iinumon?",
          translation: "What would you like to drink?",
        },
        {
          speaker: "Customer",
          text: "Tubig la, alayon.",
          translation: "Just water, please.",
        },
        {
          speaker: "Server",
          text: "Sige.",
          translation: "Okay.",
          audioUrl: require("../../assets/audio/Lesson Waray/sige.aac"),
        },
      ],
      situation: "Customer and Server: Ordering at a Local Eatery.",
    },
    {
      title: "Conversation B: Asking About the Menu",
      lines: [
        {
          speaker: "Maria",
          text: "Alayon, mahimo ba ako mangaro han menu?",
          translation: "Excuse me, may I have the menu?",
        },
        {
          speaker: "Server",
          text: "Oo, ini an menu.",
          translation: "Yes, here is the menu.",
        },
        {
          speaker: "Maria",
          text: "May manok ba kamo?",
          translation: "Do you have chicken?",
        },
        {
          speaker: "Server",
          text: "Oo, may piniritong manok kami.",
          translation: "Yes, we have fried chicken.",
        },
        {
          speaker: "Maria",
          text: "Pira an usa nga serving?",
          translation: "How much is one serving?",
        },
        {
          speaker: "Server",
          text: "Usa ka gatos pesos.",
          translation: "One hundred pesos.",
        },
        {
          speaker: "Maria",
          text: "Sige, usa nga serving, alayon.",
          translation: "Okay, one serving, please.",
        },
      ],
      situation: "Maria and Server: Asking About the Menu.",
    },
    {
      title: "Conversation C: Asking for the Bill",
      lines: [
        {
          speaker: "Carlo",
          text: "Busog na ako.",
          translation: "I am full.",
        },
        {
          speaker: "Mark",
          text: "Lami an pagkaon, diri ba?",
          translation: "The food is delicious, isn't it?",
        },
        {
          speaker: "Carlo",
          text: "Oo, lami gud.",
          translation: "Yes, it really is delicious.",
        },
        {
          speaker: "Mark",
          text: "Alayon, mahimo ba kami mangaro han bayranan?",
          translation: "Excuse us, may we have the bill?",
        },
        {
          speaker: "Server",
          text: "Oo, makadiyot la.",
          translation: "Yes, just a moment.",
        },
        {
          speaker: "Carlo",
          text: "Damo nga salamat.",
          translation: "Thank you very much.",
          audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
        },
        {
          speaker: "Server",
          text: "Waray sapayan.",
          translation: "You're welcome.",
          audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
        },
      ],
      situation: "Carlo and Mark and Server: Asking for the Bill.",
    },
  ],
  languageNotes: [
    {
      title: "Asking About Prices and Quantities",
      body: [
        "Knowing how to ask about prices and quantities is useful when ordering food.",
      ],
    },
    {
      title: "A. Asking About Prices",
      table: {
        leftHeading: "English",
        rightHeading: "Waray · Pronunciation Guide",
        rows: [
          {
            left: "How much is this?",
            right: "Pira ini? · Pi-ra i-ni",
          },
          {
            left: "How much is the meal?",
            right: "Pira an pagkaon? · Pi-ra an pag-ka-on",
          },
          {
            left: "How much is one serving?",
            right: "Pira an usa nga serving? · Pi-ra an u-sa nga ser-ving",
          },
          {
            left: "Is this expensive?",
            right: "Mahal ba ini? · Ma-hal ba i-ni",
          },
          {
            left: "Is there a cheaper one?",
            right: "May mas barato ba hini? · May mas ba-ra-to ba hi-ni",
          },
        ],
      },
    },
    {
      title: "B. Asking About Quantities",
      table: {
        leftHeading: "English",
        rightHeading: "Waray · Pronunciation Guide",
        rows: [
          {
            left: "One",
            right: "Usa · U-sa",
          },
          {
            left: "Two",
            right: "Duha · Du-ha",
          },
          {
            left: "Three",
            right: "Tulo · Tu-lo",
          },
          {
            left: "How many?",
            right: "Pira? · Pi-ra",
          },
          {
            left: "A little",
            right: "Gutiay · Gu-ti-ay",
          },
          {
            left: "A lot / Many",
            right: "Damo · Da-mo",
          },
          {
            left: "More",
            right: "Dugang · Du-gang",
          },
          {
            left: "Enough",
            right: "Igo · I-go",
          },
        ],
      },
    },
    {
      title: "C. Sample Exchanges",
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Pira ini nga pagkaon?",
            right: "How much is this food?",
          },
          {
            left: "Singkwenta pesos.",
            right: "Fifty pesos.",
          },
          {
            left: "May iba pa ba nga pagkaon?",
            right: "Is there any other food?",
          },
          {
            left: "Oo, may manok ngan isda pa.",
            right: "Yes, there is also chicken and fish.",
          },
        ],
      },
    },
    {
      title: "Polite Expressions and Restaurant Etiquette",
      body: [
        "Polite expressions help make conversations more respectful and comfortable.",
      ],
    },
    {
      title: "A. Common Expressions",
      table: {
        leftHeading: "English",
        rightHeading: "Waray · Pronunciation Guide",
        rows: [
          {
            left: "Please",
            right: "Alayon · A-la-yon",
          },
          {
            left: "Thank you",
            right: "Salamat · Sa-la-mat",
          },
          {
            left: "Thank you very much",
            right: "Damo nga salamat · Da-mo nga sa-la-mat",
          },
          {
            left: "You're welcome",
            right: "Waray sapayan · Wa-ray sa-pa-yan",
          },
          {
            left: "Excuse me",
            right: "Pasayloa ako / Alayon · Pa-say-lo-a a-ko / A-la-yon",
          },
          {
            left: "I'm sorry",
            right: "Pasayloa ako · Pa-say-lo-a a-ko",
          },
          {
            left: "Please wait",
            right: "Hulat anay, alayon · Hu-lat a-nay, a-la-yon",
          },
          {
            left: "That's all",
            right: "Amo la ito · A-mo la i-to",
          },
        ],
      },
    },
    {
      title: "B. Useful Restaurant Expressions",
      table: {
        leftHeading: "English",
        rightHeading: "Waray",
        rows: [
          {
            left: "The food is delicious.",
            right: "Lami an pagkaon.",
          },
          {
            left: "The food is hot.",
            right: "Mainit an pagkaon.",
          },
          {
            left: "The food is cold.",
            right: "Matugnaw an pagkaon.",
          },
          {
            left: "I am full.",
            right: "Busog na ako.",
          },
          {
            left: "I am hungry.",
            right: "Gutom ako.",
          },
          {
            left: "I am thirsty.",
            right: "Uhaw ako.",
          },
          {
            left: "Can I have the bill?",
            right: "Mahimo ba ako mangaro han bayranan?",
          },
          {
            left: "Thank you for the food.",
            right: "Salamat ha pagkaon.",
          },
        ],
      },
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pattern",
    "choice",
    "arrange",
    "wrong options",
    "pass mark",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
