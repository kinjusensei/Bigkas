import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 18 — imported from "Lesson Plan.pdf", pages 900–920.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: usage, example, pattern, fill-in, arrange, speaking phrase, target pitch and mood, respelling, example situation, unit, pronunciation tip, badge description, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson18.md.

export const warayLesson18: StructuredLesson = {
  lessonId: "waray_18",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 18,
  title: "Shopping and Buying",
  level: "Intermediate",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Lesson 17 – Ordering Food",
  languageVariety: "Shopping vocabulary, asking about prices, describing products, quantities, and completing a purchase.",
  intro: [
    "Shopping is a common activity that requires learners to understand prices, ask questions about products, compare choices, and communicate with sellers.",
    "In this lesson, learners will practice useful Waray expressions for shopping in markets, stores, and other places where goods are sold. They will learn how to ask how much an item costs, inquire about available sizes and colors, express preferences, and complete a simple purchase.",
    "Imagine that you are visiting a local market to buy a shirt, some fruits, or other household necessities. You see something you want to purchase, but you need to ask the seller about its price, size, or availability.",
    "Knowing basic shopping expressions helps you communicate more confidently and understand everyday conversations.",
    "In Waray, some useful questions include:",
    "• Pira ini? – How much is this?",
    "• May iba pa kamo nga kolor? – Do you have other colors?",
    "• May mas dako pa hini? – Is there a bigger one?",
    "• Karuyag ko ini. – I want this.",
    "• Pwede ko ba ini paliton? – Can I buy this?",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Waray vocabulary related to shopping and buying.",
    "Ask and answer questions about product prices.",
    "Express preferences when choosing products.",
    "Describe basic product characteristics, such as color, size, and quantity.",
    "Use polite expressions when communicating with sellers.",
    "Participate in a simple shopping conversation in Waray.",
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
        prompt: "What is the Waray word for “seller”?",
        options: [
          { key: "A", text: "Parapamalit" },
          { key: "B", text: "Parag-baligya", audioUrl: require("../../assets/audio/waray/parag-baligya.aac") },
          { key: "C", text: "Kustomer", audioUrl: require("../../assets/audio/waray/kustomer.aac") },
          { key: "D", text: "Kautangan" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which expression asks whether a seller has a bigger item?",
        options: [
          { key: "A", text: "May mas gutiay pa hini?" },
          { key: "B", text: "May iba pa kamo nga kolor?" },
          { key: "C", text: "May mas dako pa hini?" },
          { key: "D", text: "Pira ini nga butang?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Iyo na an sukli” mean?",
        options: [
          { key: "A", text: "Here is your payment." },
          { key: "B", text: "Keep the change." },
          { key: "C", text: "I want to buy this." },
          { key: "D", text: "Please give me the receipt." },
        ],
        answerKey: "B",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate each English sentence into Waray.",
      items: [
        "How much is this?",
        "I want to buy this.",
        "This is expensive.",
        "Do you have another color?",
        "I will buy two.",
      ],
    },
    {
      title: "Shopping Role-Play",
      kind: "roleplay",
      instructions: "Work with a partner. One learner will act as the seller, while the other will act as the customer.\nYour conversation must include:",
      items: [
        "A greeting.",
        "A question about the price.",
        "A question about product availability, size, or color.",
        "A statement expressing what you want to buy.",
        "A payment-related expression.",
        "A polite closing.",
      ],
      note: "Challenge: Complete the conversation using Waray without reading the sample dialogues.",
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Merkado", answer: "Market" },
      { id: "2", term: "Sukli", answer: "Change" },
      { id: "3", term: "Barato", answer: "Inexpensive" },
      { id: "4", term: "Mahal", answer: "Expensive" },
      { id: "5", term: "Presyo", answer: "Price" },
    ],
    // Fix: the questionnaire's extras (Kwarta, Resibo, Bayad) are Waray but the answers are English, so they are replaced by three wrong English options from this lesson's own multiple choice, as written there: "This is new." and "This is big." (#4), "Please give me the receipt." (#15).
    distractors: ["This is new.","This is big.","Please give me the receipt."],
  },
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does “Pira ini?” mean?",
        options: [
          { key: "A", text: "Where is this?" },
          { key: "B", text: "How much is this?" },
          { key: "C", text: "What is this?" },
          { key: "D", text: "Who owns this?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which Waray word means “change” in a payment transaction?",
        options: [
          { key: "A", text: "Bayad", audioUrl: require("../../assets/audio/waray/bayad.aac") },
          { key: "B", text: "Kwarta", audioUrl: require("../../assets/audio/waray/kwarta.aac") },
          { key: "C", text: "Presyo" },
          { key: "D", text: "Sukli" },
        ],
        answerKey: "D",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does “Barato ini” mean?",
        options: [
          { key: "A", text: "This is expensive." },
          { key: "B", text: "This is new." },
          { key: "C", text: "This is inexpensive." },
          { key: "D", text: "This is big." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which expression means “Do you have other colors?”",
        options: [
          { key: "A", text: "May iba pa kamo nga kolor?" },
          { key: "B", text: "Pira ini?" },
          { key: "C", text: "Mahal ba ini?" },
          { key: "D", text: "Karuyag mo ba ini?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Duha an akon paliton” mean?",
        options: [
          { key: "A", text: "I have two items." },
          { key: "B", text: "I will buy two." },
          { key: "C", text: "I want another one." },
          { key: "D", text: "I paid two pesos." },
        ],
        answerKey: "B",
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
    badge: {"name":"Smart Shopper Badge","description":"Awarded after successfully completing Lesson 18."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Before proceeding to the next lesson, learners should be able to:",
    "Recognize common shopping-related vocabulary.",
    "Ask how much an item costs.",
    "Express what they want to purchase.",
    "Ask about available colors and sizes.",
    "Describe whether an item is expensive or inexpensive.",
    "Participate in a simple shopping conversation.",
    "Achieve at least 70% in the lesson assessment.",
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
        words: ["karuyag","ko","paliton","ini"],
        answer: ["karuyag","ko","paliton","ini"],
        display: "Karuyag ko paliton ini.",
        meaning: "I want to buy this.",
        situation: "At the market, you find a shirt you really like. Tell the seller you'd like to purchase it.",
        distractors: ["mahal"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["mahal","ini"],
        answer: ["mahal","ini"],
        display: "Mahal ini.",
        meaning: "This is expensive.",
        situation: "The seller tells you the price of a pair of shoes, and it's far more than you expected. Tell the seller what you think of the price.",
        distractors: ["barato","ito"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["duha","an","akon","paliton"],
        answer: ["duha","an","akon","paliton"],
        display: "Duha an akon paliton.",
        meaning: "I will buy two.",
        situation: "The seller asks how many mangoes you'd like. You need one for yourself and one for your brother. Tell the seller how many you'll take.",
        distractors: ["usa","ini"],
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_18",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Say: “How much is this item?”
      {
        id: "1",
        text: "Pira ini nga butang?",
        meaning: "How much is this item?",
      },
      // From speaker questionnaire (Part 2), item #11: Say: “I want the blue one.”
      {
        id: "2",
        text: "Karuyag ko an asul.",
        meaning: "I want the blue one.",
      },
      // From speaker questionnaire (Part 2), item #12: Say: “Here is my payment.”
      {
        id: "3",
        text: "Ini an akon bayad.",
        meaning: "Here is my payment.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Buying a Shirt.",
    lead: "You can begin by saying:",
    line: "Maupay nga aga.",
    translation: "Good morning.",
  },
  unit: "Practical Conversations",
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson18.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Merkado", meaning: "Market", audioUrl: require("../../assets/audio/waray/L12 Merkado.aac") },
    { term: "Sukli", meaning: "Change", audioUrl: require("../../assets/audio/waray/sukli.aac") },
    { term: "Barato", meaning: "Inexpensive", audioUrl: require("../../assets/audio/waray/barato.aac") },
    { term: "Mahal", meaning: "Expensive" },
    { term: "Presyo", meaning: "Price", audioUrl: require("../../assets/audio/waray/presyo.aac") },
  ],
  greetings: [
    {
      term: "Pira?",
      meaning: "How much?",
      pronunciation: "pi-ra",
      usage: "From this lesson's word list: useful shopping words.",
      example: [
        {
          speaker: "A",
          text: "Pira ini nga bado?",
          translation: "How much is this shirt?",
        },
        {
          speaker: "B",
          text: "Dos syentos pesos ini.",
          translation: "This is two hundred pesos.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L03 Pira.aac"),
    },
    {
      term: "Ini",
      meaning: "This",
      pronunciation: "i-ni",
      usage: "From this lesson's word list: useful shopping words.",
      example: [
        {
          speaker: "A",
          text: "Dos syentos pesos ini.",
          translation: "This is two hundred pesos.",
        },
        {
          speaker: "B",
          text: "May iba pa kamo nga kolor?",
          translation: "Do you have other colors?",
        },
      ],
    },
    {
      term: "Ito",
      meaning: "That",
      pronunciation: "i-to",
      usage: "From this lesson's word list: useful shopping words.",
      example: [
        {
          speaker: "A",
          text: "Tulo ka gatos pesos.",
          translation: "Three hundred pesos.",
        },
        {
          speaker: "B",
          text: "Pira man ito?",
          translation: "How much is that one?",
        },
      ],
    },
    {
      term: "Dinhi",
      meaning: "Here",
      pronunciation: "din-hi",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "Didto",
      meaning: "There",
      pronunciation: "did-to",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "Karuyag",
      meaning: "Want",
      pronunciation: "ka-ru-yag",
      usage: "From this lesson's word list: useful shopping words.",
      example: [
        {
          speaker: "A",
          text: "Oo, may asul ngan pula pa kami.",
          translation: "Yes, we still have blue and red.",
        },
        {
          speaker: "B",
          text: "Karuyag ko an asul.",
          translation: "I want the blue one.",
        },
      ],
    },
    {
      term: "Palit",
      meaning: "Buy",
      pronunciation: "pa-lit",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "Baligya",
      meaning: "Sell",
      pronunciation: "ba-lig-ya",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "Pagpili",
      meaning: "Choose",
      pronunciation: "pag-pi-li",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "Hatag",
      meaning: "Give",
      pronunciation: "ha-tag",
      usage: "From this lesson's word list: useful shopping words.",
    },
    {
      term: "May",
      meaning: "Have / There is",
      pronunciation: "may",
      usage: "From this lesson's word list: useful shopping words.",
      example: [
        {
          speaker: "A",
          text: "May iba pa kamo nga kolor?",
          translation: "Do you have other colors?",
        },
        {
          speaker: "B",
          text: "Oo, may asul ngan pula pa kami.",
          translation: "Yes, we still have blue and red.",
        },
      ],
    },
    {
      term: "Waray",
      meaning: "No / None",
      pronunciation: "wa-ray",
      usage: "From this lesson's word list: useful shopping words.",
      audioUrl: require("../../assets/audio/waray/L30 Waray.aac"),
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Asking the Price",
      pattern: "Pira ini nga + Item?",
      examples: [
        "Pira ini nga libro?",
        "Pira ini nga bado?",
        "Pira ini nga bag?",
      ],
    },
    {
      label: "Pattern 2: Saying What You Want",
      pattern: "Karuyag ko hin + Choice.",
      examples: [
        "Karuyag ko hin duha.",
        "Karuyag ko hin pula.",
        "Karuyag ko hin gutiay.",
      ],
    },
    {
      label: "Pattern 3: Describing an Item",
      pattern: "Description + ini.",
      examples: [
        "Mahal ini.",
        "Barato ini.",
        "Bag-o ini.",
      ],
    },
  ],
  sentences: [
    {
      text: "Pira ini?",
      meaning: "How much is this?",
      audioUrl: require("../../assets/audio/Lesson Waray/pira ini.aac"),
    },
    {
      text: "Pira ini nga butang?",
      meaning: "How much is this item?",
    },
    {
      text: "Pira an presyo hini?",
      meaning: "What is the price of this?",
    },
    {
      text: "Karuyag ko paliton ini.",
      meaning: "I want to buy this.",
    },
    {
      text: "Karuyag ko ini.",
      meaning: "I want this one. / I want this. / I want this. / I want this.",
    },
    {
      text: "May iba pa kamo?",
      meaning: "Do you have another one?",
    },
    {
      text: "May iba pa kamo nga kolor?",
      meaning: "Do you have another color? / Do you have other colors? / Do you have other colors?",
    },
    {
      text: "May mas dako pa hini?",
      meaning: "Do you have a bigger one? / Is there a bigger one?",
    },
    {
      text: "May mas gutiay pa hini?",
      meaning: "Do you have a smaller one? / Is there a smaller one?",
    },
    {
      text: "Mahal ini.",
      meaning: "This is expensive.",
    },
    {
      text: "Barato ini.",
      meaning: "This is inexpensive.",
    },
    {
      text: "Duha an akon paliton.",
      meaning: "I will buy two.",
    },
    {
      text: "Usa ka kilo an akon paliton.",
      meaning: "I will buy one kilo.",
    },
    {
      text: "Pwede ko ba ini paliton?",
      meaning: "Can I buy this?",
    },
    {
      text: "Alayon, ihatag ha akon ini.",
      meaning: "Please give me this one.",
    },
    {
      text: "Ini an akon bayad.",
      meaning: "Here is the payment. / This is my payment.",
    },
    {
      text: "Iyo na an sukli.",
      meaning: "Keep the change.",
    },
    {
      text: "Salamat.",
      meaning: "Thank you.",
      audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
    },
    {
      text: "Pira an presyo hini nga bado?",
      meaning: "How much is this shirt?",
    },
    {
      text: "Karuyag ko hin duha.",
      meaning: "I want two.",
    },
    {
      text: "Pira ini nga libro?",
      meaning: "How much is this book?",
    },
    {
      text: "Pira an presyo hini nga sapatos?",
      meaning: "How much are these shoes?",
    },
    {
      text: "Pira an usa ka kilo nga bugas?",
      meaning: "How much is one kilo of rice?",
    },
    {
      text: "Karuyag ko hin bag-o nga sapatos.",
      meaning: "I want new shoes.",
    },
    {
      text: "Usa an akon paliton.",
      meaning: "I will buy one.",
    },
    {
      text: "May iba pa kamo nga sugad hini?",
      meaning: "Do you have another one like this?",
    },
    {
      text: "Karuyag ko hin pula.",
      meaning: "I want a red one.",
    },
    {
      text: "Karuyag ko hin mas dako.",
      meaning: "I want a bigger one.",
    },
    {
      text: "Karuyag ko hin gutiay.",
      meaning: "I want a small one.",
    },
    {
      text: "Mas mahal ini.",
      meaning: "This is more expensive.",
    },
    {
      text: "Mas barato ito.",
      meaning: "That is less expensive.",
    },
    {
      text: "Bag-o ini.",
      meaning: "This is new.",
    },
    {
      text: "Daan ito.",
      meaning: "That is old.",
    },
    {
      text: "Dako ini.",
      meaning: "This is big.",
    },
    {
      text: "Gutiay ito.",
      meaning: "That is small.",
    },
    {
      text: "Paliton ko ini.",
      meaning: "I will buy this.",
    },
    {
      text: "Ihatag ha akon an sukli, alayon.",
      meaning: "Please give me my change.",
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Buying a Shirt",
      situation: "A customer visits a clothing store and asks about the price of a shirt.",
      lines: [
        {
          speaker: "Customer",
          text: "Maupay nga aga.",
          translation: "Good morning.",
          audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
        },
        {
          speaker: "Seller",
          text: "Maupay nga aga. Ano an imo kinahanglan?",
          translation: "Good morning. What do you need?",
        },
        {
          speaker: "Customer",
          text: "Pira ini nga bado?",
          translation: "How much is this shirt?",
        },
        {
          speaker: "Seller",
          text: "Dos syentos pesos ini.",
          translation: "This is two hundred pesos.",
        },
        {
          speaker: "Customer",
          text: "May iba pa kamo nga kolor?",
          translation: "Do you have other colors?",
        },
        {
          speaker: "Seller",
          text: "Oo, may asul ngan pula pa kami.",
          translation: "Yes, we still have blue and red.",
        },
        {
          speaker: "Customer",
          text: "Karuyag ko an asul.",
          translation: "I want the blue one.",
        },
        {
          speaker: "Seller",
          text: "Sige.",
          translation: "All right.",
          audioUrl: require("../../assets/audio/Lesson Waray/sige.aac"),
        },
        {
          speaker: "Customer",
          text: "Ini an akon bayad.",
          translation: "Here is my payment.",
        },
        {
          speaker: "Seller",
          text: "Salamat.",
          translation: "Thank you.",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
    },
    {
      title: "Conversation 2: Buying Fruits at the Market",
      situation: "A customer wants to buy mangoes and bananas at a local market.",
      lines: [
        {
          speaker: "Customer",
          text: "Maupay nga aga.",
          translation: "Good morning.",
          audioUrl: require("../../assets/audio/waray/L01 Maupay nga aga.aac"),
        },
        {
          speaker: "Seller",
          text: "Maupay nga aga. Ano an imo papaliton?",
          translation: "Good morning. What would you like to buy?",
        },
        {
          speaker: "Customer",
          text: "Pira an usa ka kilo nga mangga?",
          translation: "How much is one kilo of mangoes?",
        },
        {
          speaker: "Seller",
          text: "Usa ka gatos pesos an kilo.",
          translation: "One hundred pesos per kilo.",
        },
        {
          speaker: "Customer",
          text: "Sige, usa ka kilo la.",
          translation: "All right, just one kilo.",
        },
        {
          speaker: "Seller",
          text: "May iba ka pa nga papaliton?",
          translation: "Do you have anything else to buy?",
        },
        {
          speaker: "Customer",
          text: "Oo, karuyag ko liwat hin saging.",
          translation: "Yes, I also want bananas.",
        },
        {
          speaker: "Seller",
          text: "Pira nga saging?",
          translation: "How many bananas?",
        },
        {
          speaker: "Customer",
          text: "Lima la, alayon.",
          translation: "Just five, please.",
        },
        {
          speaker: "Seller",
          text: "Sige.",
          translation: "All right.",
          audioUrl: require("../../assets/audio/Lesson Waray/sige.aac"),
        },
        {
          speaker: "Customer",
          text: "Salamat.",
          translation: "Thank you.",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
    },
    {
      title: "Conversation 3: Comparing Products",
      situation: "A customer is choosing between two bags.",
      lines: [
        {
          speaker: "Customer",
          text: "Pira ini nga bag?",
          translation: "How much is this bag?",
        },
        {
          speaker: "Seller",
          text: "Tulo ka gatos pesos.",
          translation: "Three hundred pesos.",
        },
        {
          speaker: "Customer",
          text: "Pira man ito?",
          translation: "How much is that one?",
        },
        {
          speaker: "Seller",
          text: "Duha ka gatos ngan singkwenta pesos.",
          translation: "Two hundred and fifty pesos.",
        },
        {
          speaker: "Customer",
          text: "Mas barato ito.",
          translation: "That one is less expensive.",
        },
        {
          speaker: "Seller",
          text: "Oo, pero mas dako ini.",
          translation: "Yes, but this one is bigger.",
        },
        {
          speaker: "Customer",
          text: "Karuyag ko an mas dako.",
          translation: "I want the bigger one.",
        },
        {
          speaker: "Seller",
          text: "Sige, ini an imo bag.",
          translation: "All right, here is your bag.",
        },
        {
          speaker: "Customer",
          text: "Salamat.",
          translation: "Thank you.",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
      instructions: "The number expressions in these dialogues are examples. Learners should also recognize that prices and number forms may be expressed differently by individual speakers.",
    },
  ],
  languageNotes: [
    {
      title: "A. Asking About Prices",
      body: [
        "One of the most important things to know when shopping is how to ask about prices.",
        "You can use:",
        "• Pira ini?",
        "• Pira an presyo hini?",
        "The word pira is used when asking about quantity or amount. In shopping conversations, it is commonly used to ask how much something costs.",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Pira ini nga libro?",
            right: "How much is this book?",
          },
          {
            left: "Pira an presyo hini nga sapatos?",
            right: "How much are these shoes?",
          },
          {
            left: "Pira an usa ka kilo nga bugas?",
            right: "How much is one kilo of rice?",
          },
        ],
      },
    },
    {
      title: "B. Expressing What You Want to Buy",
      body: [
        "Use Karuyag ko when expressing what you want.",
      ],
      examples: [
        {
          text: "Karuyag ko ini.",
          meaning: "I want this.",
        },
        {
          text: "Karuyag ko paliton ini.",
          meaning: "I want to buy this.",
        },
        {
          text: "Karuyag ko hin bag-o nga sapatos.",
          meaning: "I want new shoes.",
        },
      ],
    },
    {
      title: "B. Expressing What You Want to Buy",
      body: [
        "You may also mention the quantity of the items you want.",
      ],
      examples: [
        {
          text: "Usa an akon paliton.",
          meaning: "I will buy one.",
        },
        {
          text: "Duha an akon paliton.",
          meaning: "I will buy two.",
        },
        {
          text: "Usa ka kilo an akon paliton.",
          meaning: "I will buy one kilo.",
        },
      ],
    },
    {
      title: "C. Asking About Sizes and Colors",
      body: [
        "When buying clothes, shoes, or other products, you may need to ask about available sizes and colors.",
        "Useful expressions include:",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "May iba pa kamo nga kolor?",
            right: "Do you have other colors?",
          },
          {
            left: "May mas dako pa hini?",
            right: "Is there a bigger one?",
          },
          {
            left: "May mas gutiay pa hini?",
            right: "Is there a smaller one?",
          },
          {
            left: "May iba pa kamo nga sugad hini?",
            right: "Do you have another one like this?",
          },
        ],
      },
    },
    {
      title: "C. Asking About Sizes and Colors",
      body: [
        "You can also describe what you prefer:",
      ],
      examples: [
        {
          text: "Karuyag ko hin pula.",
          meaning: "I want a red one.",
        },
        {
          text: "Karuyag ko hin mas dako.",
          meaning: "I want a bigger one.",
        },
        {
          text: "Karuyag ko hin gutiay.",
          meaning: "I want a small one.",
        },
      ],
    },
    {
      title: "D. Comparing Prices and Products",
      body: [
        "Sometimes, buyers compare products before deciding what to purchase.",
        "You can use the following expressions:",
      ],
      table: {
        leftHeading: "Waray",
        rightHeading: "English",
        rows: [
          {
            left: "Mahal ini.",
            right: "This is expensive.",
          },
          {
            left: "Barato ini.",
            right: "This is inexpensive.",
          },
          {
            left: "Mas mahal ini.",
            right: "This is more expensive.",
          },
          {
            left: "Mas barato ito.",
            right: "That is less expensive.",
          },
          {
            left: "Bag-o ini.",
            right: "This is new.",
          },
          {
            left: "Daan ito.",
            right: "That is old.",
          },
          {
            left: "Dako ini.",
            right: "This is big.",
          },
          {
            left: "Gutiay ito.",
            right: "That is small.",
          },
        ],
      },
    },
    {
      title: "D. Comparing Prices and Products",
      body: [
        "Remember that comparing products does not only involve their prices. Buyers may also consider their size, quality, appearance, and usefulness.",
      ],
    },
    {
      title: "E. Completing a Purchase",
      body: [
        "After choosing a product, you need to communicate your decision and pay the seller.",
        "Useful expressions:",
      ],
      examples: [
        {
          text: "Karuyag ko ini.",
          meaning: "I want this.",
        },
        {
          text: "Paliton ko ini.",
          meaning: "I will buy this.",
        },
        {
          text: "Ini an akon bayad.",
          meaning: "This is my payment.",
        },
        {
          text: "Ihatag ha akon an sukli, alayon.",
          meaning: "Please give me my change.",
        },
        {
          text: "Salamat.",
          meaning: "Thank you.",
          audioUrl: require("../../assets/audio/waray/L30 Salamat.aac"),
        },
      ],
    },
    {
      title: "E. Completing a Purchase",
      body: [
        "A simple shopping conversation usually follows this order:",
        "• Greet the seller.",
        "• Ask about the product.",
        "• Ask about its price.",
        "• Choose the item.",
        "• Tell the seller how many you want.",
        "• Pay for the purchase.",
        "• Receive your change, if applicable.",
        "• Thank the seller.",
      ],
    },
    {
      title: "D. Useful Shopping Words",
      body: [
        "Note: Some shopping terms are borrowed words commonly encountered in everyday speech. Local word choices may differ between speakers and communities.",
      ],
    },
    {
      title: "USEFUL PHRASES AND SENTENCES",
      body: [
        "The following expressions can help learners communicate when shopping.",
      ],
    },
    {
      title: "Important Expression Patterns",
      body: [
        "• Asking about prices",
        "Use Pira ini? or Pira an presyo hini? when asking how much an item costs.",
        "Examples:",
        "• Expressing preferences",
        "Use Karuyag ko... to express what you want.",
        "Examples:",
        "• Asking about available choices",
        "Use May... pa kamo? to ask whether the seller has more options or additional items.",
        "Examples:",
        "• Describing prices",
        "Use these expressions when comparing prices:",
      ],
    },
  ],
  inferredFields: [
    "usage",
    "example",
    "pattern",
    "fill-in",
    "arrange",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "unit",
    "pronunciation tip",
    "badge description",
    "completion requirement",
  ],
};
