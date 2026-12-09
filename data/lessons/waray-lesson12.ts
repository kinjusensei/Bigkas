import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 12 — imported from "Lesson Plan.pdf", pages 818–830.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, fill-in, arrange, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson12.md.

export const warayLesson12: StructuredLesson = {
  lessonId: "waray_12",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 12,
  title: "Giving Directions and Locations",
  level: "Intermediate",
  unit: "Unit 1 – Everyday Communication",
  estimatedDuration: "40–50 minutes",
  prerequisite: "Lessons 1–11",
  languageVariety: "Waray-Waray",
  intro: [
    "Knowing how to ask for and give directions is an important everyday communication skill. People often need directions when visiting unfamiliar places, looking for establishments, or explaining where something is located.",
    "In Waray, learners can use expressions such as diin, hain, and ngain in location-related questions. They can also use words such as hirani (near), hirayo (far), and atubangan (in front) to describe locations.",
    "In this lesson, you will learn how to ask for directions, explain where places are, and guide someone toward a destination using simple Waray expressions.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize common Waray vocabulary for places and locations.",
    "Ask where familiar places and establishments are located.",
    "Understand and use basic expressions for giving directions.",
    "Describe the relative location of people, objects, and places.",
    "Participate in short conversations involving directions and destinations.",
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
        prompt: "What does “Diretso la” mean?",
        options: [
          { key: "A", text: "Turn left." },
          { key: "B", text: "Go straight." },
          { key: "C", text: "Stop." },
          { key: "D", text: "Turn right." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does “Aada ha luyo han balay” mean?",
        options: [
          { key: "A", text: "In front of the house." },
          { key: "B", text: "Beside the house." },
          { key: "C", text: "Behind the house." },
          { key: "D", text: "Inside the house." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "Which Waray expression means “Please show me the way”?",
        options: [
          { key: "A", text: "Alayon, pakita ha akon an dalan." },
          { key: "B", text: "Salamat ha paghatag hin direksyon." },
          { key: "C", text: "Ginbibiling ko an ospital." },
          { key: "D", text: "Hirayo ba ito tikang dinhi?" },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate each English sentence into Waray.",
      items: [
        "Where is the market?",
        "Turn right.",
        "The school is near the church.",
        "Is the hospital far from here?",
        "Please show me the way.",
      ],
    },
    {
      title: "Give Directions",
      kind: "other",
      instructions: "Imagine that a visitor asks you how to get to a familiar place in your community.\nWrite at least five Waray sentences explaining how to reach the destination. Include:",
      items: [
        "The destination.",
        "At least two direction instructions.",
        "One location expression.",
        "One statement about distance.",
        "A polite closing expression.",
      ],
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Location Words",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Hirani", answer: "Near", audioUrl: require("../../assets/audio/waray/L12 Hirani.aac") },
      { id: "2", term: "Hirayo", answer: "Far", audioUrl: require("../../assets/audio/waray/L12 Hirayo.aac") },
      { id: "3", term: "Luyo", answer: "Behind" },
      { id: "4", term: "Tuo", answer: "Right" },
      { id: "5", term: "Wala", answer: "Left" },
    ],
    // From speaker questionnaire (Part 2): its extra options.
    distractors: ["Outside","Straight ahead","Beside"],
  },
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does “Hain an eskwelahan?” mean?",
        options: [
          { key: "A", text: "Where is the market?" },
          { key: "B", text: "Where is the school?" },
          { key: "C", text: "Where is the hospital?" },
          { key: "D", text: "Where is the church?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which Waray expression means “Turn right”?",
        options: [
          { key: "A", text: "Liko ha wala." },
          { key: "B", text: "Diretso la." },
          { key: "C", text: "Liko ha tuo." },
          { key: "D", text: "Tabok ha dalan." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does “Hirani” mean?",
        options: [
          { key: "A", text: "Far" },
          { key: "B", text: "Behind" },
          { key: "C", text: "Near" },
          { key: "D", text: "Across" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which expression means “Go straight ahead”?",
        options: [
          { key: "A", text: "Diretso la." },
          { key: "B", text: "Liko ha tuo." },
          { key: "C", text: "Liko ha wala." },
          { key: "D", text: "Undang anay." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Aada ito ha sapit han singbahan” mean?",
        options: [
          { key: "A", text: "It is behind the church." },
          { key: "B", text: "It is beside the church." },
          { key: "C", text: "It is inside the church." },
          { key: "D", text: "It is in front of the church." },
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
    badge: {"name":"Direction Navigator Badge","description":"Awarded after successfully completing the lesson assessment with at least 70%."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Identify familiar places and establishments in Waray.",
    "Ask where a destination is located.",
    "Give simple directions using common expressions.",
    "Describe the relative location of places and objects.",
    "Participate in conversations involving directions and destinations.",
    "Complete the vocabulary review.",
    "Study the useful phrases and lesson explanations.",
    "Finish the guided conversation exercises.",
    "Complete the practice activities.",
    "Obtain at least 70% in the lesson assessment.",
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
        words: ["liko","ha","tuo"],
        answer: ["liko","ha","tuo"],
        display: "Liko ha tuo.",
        meaning: "Turn right.",
        situation: "You're giving a driver directions, and the street you need is on the right-hand side. Tell them which way to go at the corner.",
        distractors: ["wala","diretso","balay"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["an","tindahan","aada","ha","luyo","han","balay"],
        answer: ["an","tindahan","aada","ha","luyo","han","balay"],
        display: "An tindahan aada ha luyo han balay.",
        meaning: "The store is behind the house.",
        situation: "A neighbor asks where the little shop is. It's at the back of your home. Tell them where to find it.",
        distractors: ["sapit"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["makadto","ako","ha","merkado"],
        answer: ["makadto","ako","ha","merkado"],
        display: "Makadto ako ha merkado.",
        meaning: "I am going to the market.",
        situation: "A friend sees you carrying an empty basket and asks where you're headed. Say you're on your way to buy food.",
        distractors: ["ospital","hirani"],
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_12",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Someone asks you, “Hain an merkado?” Answer by saying that the market is near the church.
      // Status: developer-written meaning from the prompt (the market is near the church), to confirm.
      {
        id: "1",
        text: "Aada ito hirani ha singbahan.",
        meaning: "It is near the church.",
      },
      // From speaker questionnaire (Part 2), item #11: Give the Waray instruction for “Turn left.”
      {
        id: "2",
        text: "Liko ha wala.",
        meaning: "Turn left.",
      },
      // From speaker questionnaire (Part 2), item #12: Someone asks, “Hirayo ba ito tikang dinhi?” Respond that the place is just nearby.
      // Status: developer-written meaning from the prompt (the place is just nearby), to confirm.
      {
        id: "3",
        text: "Diri, hirani la ito.",
        meaning: "No, it is just nearby.",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Finding the Market.",
    lead: "You can begin by saying:",
    line: "Pasayloa ako. Hain an merkado?",
    translation: "Excuse me. Where is the market?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson12.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Hirani", meaning: "Near", audioUrl: require("../../assets/audio/waray/L12 Hirani.aac") },
    { term: "Hirayo", meaning: "Far", audioUrl: require("../../assets/audio/waray/L12 Hirayo.aac") },
    { term: "Luyo", meaning: "Behind", audioUrl: require("../../assets/audio/waray/L12 Luyo.aac") },
    { term: "Tuo", meaning: "Right", audioUrl: require("../../assets/audio/waray/L12 Tuo.aac") },
    { term: "Wala", meaning: "Left", audioUrl: require("../../assets/audio/waray/L12 Wala.aac") },
  ],
  greetings: [
    {
      term: "Kadto",
      meaning: "Go",
      pronunciation: "KAHD-toh",
      usage: "From this lesson's word list: direction and movement words.",
      example: [
        {
          speaker: "",
          text: "Kadto ha atubangan han eskwelahan.",
          translation: "Go to the front of the school.",
        },
      ],
    },
    {
      term: "Kadi",
      meaning: "Come",
      pronunciation: "kah-DEE",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Liko",
      meaning: "Turn",
      pronunciation: "lee-KOH",
      usage: "From this lesson's word list: direction and movement words.",
      example: [
        {
          speaker: "A",
          text: "Liko ha tuo. Makikita mo an ospital.",
          translation: "Turn right. You will see the hospital.",
        },
        {
          speaker: "B",
          text: "Salamat ha imo bulig.",
          translation: "Thank you for your help.",
        },
      ],
    },
    {
      term: "Lakat",
      meaning: "Walk",
      pronunciation: "lah-KAHT",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Tabok",
      meaning: "Cross",
      pronunciation: "tah-BOHK",
      usage: "From this lesson's word list: direction and movement words.",
      example: [
        {
          speaker: "",
          text: "Tabok ha dalan.",
          translation: "Cross the road.",
        },
      ],
    },
    {
      term: "Sunod",
      meaning: "Follow",
      pronunciation: "SOO-nod",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Undang",
      meaning: "Stop",
      pronunciation: "oon-DAHNG",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Padayon",
      meaning: "Continue",
      pronunciation: "pah-DAH-yohn",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Sulod",
      meaning: "Enter",
      pronunciation: "SOO-lod",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Gawas",
      meaning: "Exit / Go out",
      pronunciation: "GAH-wahs",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Destinasyon",
      meaning: "Destination",
      pronunciation: "des-tee-nah-SYOHN",
      usage: "From this lesson's word list: direction and movement words.",
    },
    {
      term: "Direksyon",
      meaning: "Direction",
      pronunciation: "dee-rehk-SYOHN",
      usage: "From this lesson's word list: direction and movement words.",
      example: [
        {
          speaker: "",
          text: "Salamat ha paghatag hin direksyon.",
          translation: "Thank you for the directions.",
        },
      ],
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Asking Where a Place Is",
      pattern: "Hain an + Place?",
      examples: [
        "Hain an eskwelahan?",
        "Hain an merkado?",
        "Hain an ospital?",
      ],
    },
    {
      label: "Pattern 2: Saying What It Is Beside",
      pattern: "Aada ito ha sapit han + Place.",
      examples: [
        "Aada ito ha sapit han singbahan.",
        "Aada ito ha sapit han botika.",
      ],
    },
    {
      label: "Pattern 3: Giving a Direction",
      pattern: "Liko ha + Direction.",
      examples: [
        "Liko ha tuo.",
        "Liko ha wala.",
      ],
    },
  ],
  sentences: [
    {
      text: "Hain an eskwelahan?",
      meaning: "Where is the school?",
      pronunciation: "HAH-in ahn es-kweh-LAH-hahn",
    },
    {
      text: "Hain an merkado?",
      meaning: "Where is the market?",
      pronunciation: "HAH-in ahn mehr-KAH-doh",
    },
    {
      text: "Paonan-o ako makadto didto?",
      meaning: "How can I get there?",
      pronunciation: "pah-oh-NAHN-oh AH-koh mah-kahd-TOH DEED-toh",
    },
    {
      text: "Hirayo ba ito tikang dinhi?",
      meaning: "Is it far from here?",
      pronunciation: "hee-RAH-yoh bah EE-toh tee-KAHNG DEEN-hee",
    },
    {
      text: "Hirani ba ito?",
      meaning: "Is it near?",
      pronunciation: "hee-RAH-nee bah EE-toh",
    },
    {
      text: "Diretso la.",
      meaning: "Go straight ahead. / Just go straight.",
      pronunciation: "dee-REHT-soh lah",
      audioUrl: require("../../assets/audio/waray/L12 Diretso la.aac"),
    },
    {
      text: "Liko ha tuo.",
      meaning: "Turn right.",
      pronunciation: "lee-KOH hah TOO-oh",
    },
    {
      text: "Liko ha wala.",
      meaning: "Turn left.",
      pronunciation: "lee-KOH hah WAH-lah",
    },
    {
      text: "Aada ito ha sapit han singbahan.",
      meaning: "It is beside the church.",
      pronunciation: "ah-AH-dah EE-toh hah SAH-peet hahn sing-BAH-hahn",
    },
    {
      text: "Aada ito ha atubangan han eskwelahan.",
      meaning: "It is in front of the school.",
      pronunciation: "ah-AH-dah EE-toh hah ah-too-BAH-ngahn hahn es-kweh-LAH-hahn",
    },
    {
      text: "An tindahan aada ha luyo han balay.",
      meaning: "The store is behind the house.",
      pronunciation: "ahn tin-DAH-hahn ah-AH-dah hah LOO-yoh hahn BAH-lai",
    },
    {
      text: "Alayon, pakita ha akon an dalan.",
      meaning: "Please show me the way.",
      pronunciation: "ah-LAH-yohn pah-kee-TAH hah AH-kohn ahn DAH-lahn",
    },
    {
      text: "Salamat ha paghatag hin direksyon.",
      meaning: "Thank you for the directions.",
      pronunciation: "sah-LAH-maht hah pahg-HAH-tahg heen dee-rehk-SYOHN",
    },
    {
      text: "Ginbibiling ko an ospital.",
      meaning: "I am looking for the hospital.",
      pronunciation: "gin-bee-BEE-ling koh ahn ohs-pee-TAHL",
    },
    {
      text: "Makadto ako ha merkado.",
      meaning: "I am going to the market.",
      pronunciation: "mah-kahd-TOH AH-koh hah mehr-KAH-doh",
    },
    {
      text: "Hain an ospital?",
      meaning: "Where is the hospital?",
    },
    {
      text: "Diin an imo balay?",
      meaning: "Where is your house?",
    },
    {
      text: "Aada an tindahan ha sapit han merkado.",
      meaning: "The store is beside the market.",
    },
    {
      text: "Aada an eskwelahan ha atubangan han parke.",
      meaning: "The school is in front of the park.",
    },
    {
      text: "Aada an iro ha luyo han balay.",
      meaning: "The dog is behind the house.",
    },
    {
      text: "Hirani an botika ha ospital.",
      meaning: "The pharmacy is near the hospital.",
    },
    {
      text: "Tabok ha dalan.",
      meaning: "Cross the road.",
    },
    {
      text: "Kadto ha atubangan han eskwelahan.",
      meaning: "Go to the front of the school.",
    },
    {
      text: "Hirani la an merkado.",
      meaning: "The market is just nearby.",
    },
    {
      text: "Hirayo an ospital.",
      meaning: "The hospital is far.",
    },
    {
      text: "Hirani ito ha eskwelahan.",
      meaning: "It is near the school.",
    },
    {
      text: "Diri ito hirayo tikang dinhi.",
      meaning: "It is not far from here.",
    },
    {
      text: "Pasayloa ako, nalilito ako ha dalan.",
      meaning: "Excuse me, I am confused about the way.",
    },
    {
      text: "Alayon, buligi ako pamiling han ospital.",
      meaning: "Please help me find the hospital.",
    },
    {
      text: "Diri ako maaram kon diin ako makadto.",
      meaning: "I do not know where to go.",
    },
    {
      text: "Pwede mo ba ako buligan?",
      meaning: "Can you help me?",
      audioUrl: require("../../assets/audio/Lesson Waray/puydi mo ba ako buligan.aac"),
    },
  ],
  conversations: [
    {
      title: "Conversation A: Finding the Market",
      lines: [
        {
          speaker: "Mark",
          text: "Pasayloa ako. Hain an merkado?",
          translation: "Excuse me. Where is the market?",
        },
        {
          speaker: "Resident",
          text: "Aada ito hirani ha singbahan.",
          translation: "It is near the church.",
        },
        {
          speaker: "Mark",
          text: "Paonan-o ako makadto didto?",
          translation: "How can I get there?",
        },
        {
          speaker: "Resident",
          text: "Diretso la, katapos liko ha wala.",
          translation: "Just go straight, then turn left.",
        },
        {
          speaker: "Mark",
          text: "Hirayo ba ito tikang dinhi?",
          translation: "Is it far from here?",
        },
        {
          speaker: "Resident",
          text: "Diri, hirani la ito.",
          translation: "No, it is just nearby.",
        },
        {
          speaker: "Mark",
          text: "Damo nga salamat!",
          translation: "Thank you very much!",
          audioUrl: require("../../assets/audio/waray/L02 Damo nga salamat.aac"),
        },
        {
          speaker: "Resident",
          text: "Waray sapayan.",
          translation: "You're welcome.",
          audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
        },
      ],
      situation: "Mark and Resident: Finding the Market.",
    },
    {
      title: "Conversation B: Looking for a Hospital",
      lines: [
        {
          speaker: "Ana",
          text: "Alayon, hain an ospital?",
          translation: "Please, where is the hospital?",
        },
        {
          speaker: "Ben",
          text: "Aada ito ha sapit han botika.",
          translation: "It is beside the pharmacy.",
        },
        {
          speaker: "Ana",
          text: "Hirayo ba ito?",
          translation: "Is it far?",
        },
        {
          speaker: "Ben",
          text: "Diri, makakadto ka didto pinaagi hin paglakat.",
          translation: "No, you can get there by walking.",
        },
        {
          speaker: "Ana",
          text: "Ano an akon bubuhaton kon makaabot ako ha merkado?",
          translation: "What should I do when I reach the market?",
        },
        {
          speaker: "Ben",
          text: "Liko ha tuo. Makikita mo an ospital.",
          translation: "Turn right. You will see the hospital.",
        },
        {
          speaker: "Ana",
          text: "Salamat ha imo bulig.",
          translation: "Thank you for your help.",
        },
        {
          speaker: "Ben",
          text: "Waray sapayan. Pag-amping!",
          translation: "You're welcome. Take care!",
        },
      ],
      situation: "Ana and Ben: Looking for a Hospital.",
    },
    {
      title: "Conversation C: Explaining Where a Place Is",
      lines: [
        {
          speaker: "Carlo",
          text: "Diin kamo naukoy?",
          translation: "Where do you live?",
        },
        {
          speaker: "Mia",
          text: "Nauukoy kami hirani ha baybayon.",
          translation: "We live near the beach.",
        },
        {
          speaker: "Carlo",
          text: "Hirayo ba ito tikang ha sentro han bungto?",
          translation: "Is it far from the town center?",
        },
        {
          speaker: "Mia",
          text: "Diri man. Diri ito hirayo.",
          translation: "Not really. It is not far.",
        },
        {
          speaker: "Carlo",
          text: "May tindahan ba hirani ha iyo balay?",
          translation: "Is there a store near your house?",
        },
        {
          speaker: "Mia",
          text: "Oo, aada an tindahan ha sapit han amon balay.",
          translation: "Yes, the store is beside our house.",
        },
        {
          speaker: "Carlo",
          text: "Maupay ngay-an an iyo lokasyon.",
          translation: "Your location is nice, then.",
        },
        {
          speaker: "Mia",
          text: "Oo, masayon la an pagkadto ha bungto.",
          translation: "Yes, it is easy to go to town.",
        },
      ],
      situation: "Carlo and Mia: Explaining Where a Place Is.",
    },
  ],
  languageNotes: [
    {
      title: "A. Asking Where a Place Is Located",
      body: [
        "When asking about the location of a place, you can use hain or diin, depending on the sentence and local usage.",
      ],
      examples: [
        {
          text: "Hain an eskwelahan?",
          meaning: "Where is the school?",
        },
        {
          text: "Hain an merkado?",
          meaning: "Where is the market?",
        },
        {
          text: "Hain an ospital?",
          meaning: "Where is the hospital?",
        },
        {
          text: "Diin an imo balay?",
          meaning: "Where is your house?",
        },
      ],
    },
    {
      title: "A. Asking Where a Place Is Located",
      body: [
        "You can also mention your destination when asking someone for directions.",
        "Pasayloa ako. Hain an botika?",
        "Excuse me. Where is the pharmacy?",
      ],
    },
    {
      title: "B. Describing the Location of Places",
      body: [
        "Use location words to explain where a place or object is situated.",
      ],
      examples: [
        {
          text: "Aada an tindahan ha sapit han merkado.",
          meaning: "The store is beside the market.",
        },
        {
          text: "Aada an eskwelahan ha atubangan han parke.",
          meaning: "The school is in front of the park.",
        },
        {
          text: "Aada an iro ha luyo han balay.",
          meaning: "The dog is behind the house.",
        },
        {
          text: "Hirani an botika ha ospital.",
          meaning: "The pharmacy is near the hospital.",
        },
      ],
    },
    {
      title: "B. Describing the Location of Places",
      body: [
        "The words ha, han, and other linking expressions help connect the location to the place being described. Their usage should be learned through complete examples rather than translated word-for-word.",
      ],
    },
    {
      title: "C. Giving Simple Directions",
      body: [
        "When giving directions, use short instructions that explain where a person should go.",
      ],
      examples: [
        {
          text: "Diretso la.",
          meaning: "Just go straight.",
          audioUrl: require("../../assets/audio/waray/L12 Diretso la.aac"),
        },
        {
          text: "Liko ha tuo.",
          meaning: "Turn right.",
        },
        {
          text: "Liko ha wala.",
          meaning: "Turn left.",
        },
        {
          text: "Tabok ha dalan.",
          meaning: "Cross the road.",
        },
        {
          text: "Kadto ha atubangan han eskwelahan.",
          meaning: "Go to the front of the school.",
        },
      ],
    },
    {
      title: "C. Giving Simple Directions",
      body: [
        "You can combine these expressions to provide more detailed directions.",
        "Diretso la, katapos liko ha tuo.",
        "Just go straight, then turn right.",
      ],
    },
    {
      title: "D. Explaining Distance",
      body: [
        "You can use distance-related words to tell someone whether a destination is near or far.",
      ],
      examples: [
        {
          text: "Hirani la an merkado.",
          meaning: "The market is just nearby.",
        },
        {
          text: "Hirayo an ospital.",
          meaning: "The hospital is far.",
        },
        {
          text: "Hirani ito ha eskwelahan.",
          meaning: "It is near the school.",
        },
        {
          text: "Diri ito hirayo tikang dinhi.",
          meaning: "It is not far from here.",
        },
      ],
    },
    {
      title: "D. Explaining Distance",
      body: [
        "These expressions are useful when someone asks whether a place can be reached by walking or needs transportation.",
      ],
    },
    {
      title: "E. Asking for Help When Lost",
      body: [
        "When you do not know where to go, you can politely ask another person for assistance.",
      ],
      examples: [
        {
          text: "Pasayloa ako, nalilito ako ha dalan.",
          meaning: "Excuse me, I am confused about the way.",
        },
        {
          text: "Alayon, buligi ako pamiling han ospital.",
          meaning: "Please help me find the hospital.",
        },
        {
          text: "Diri ako maaram kon diin ako makadto.",
          meaning: "I do not know where to go.",
        },
        {
          text: "Pwede mo ba ako buligan?",
          meaning: "Can you help me?",
        },
      ],
    },
    {
      title: "E. Asking for Help When Lost",
      body: [
        "Remember to use polite greetings and expressions of gratitude when asking strangers for directions.",
      ],
    },
    {
      title: "Useful Phrases and Sentences",
      body: [
        "Study these expressions to learn how to ask about locations and give directions.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pattern",
    "fill-in",
    "arrange",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
