import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 13 — imported from "Lesson Plan.pdf", pages 831–843.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pattern, arrange, speaking phrase, target pitch and mood, respelling, example situation, pronunciation tip, completion requirement.
// Intermediate mode (15 items; pass mark 66%): the vocabulary, matching,
// multiple choice, arrange the words, speaking and assessment are from the
// Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt), copied exactly except for the
// mechanical fixes noted on each item; each is marked "// From speaker
// questionnaire (Part 2), item #N". The arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/intermediate-mode-removed/waray-lesson13.md.

export const warayLesson13: StructuredLesson = {
  lessonId: "waray_13",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 13,
  title: "Asking for Information",
  level: "Intermediate",
  unit: "Unit 1 – Everyday Communication",
  estimatedDuration: "40–50 minutes",
  prerequisite: "Lessons 1–12",
  languageVariety: "Waray-Waray",
  intro: [
    "People ask questions every day to learn new information, understand instructions, and solve problems. Whether you are asking about a school schedule, checking the price of an item, or requesting details about an event, knowing how to ask questions clearly is important.",
    "At the Beginner Level, you learned basic question words such as ano (what), hin-o (who), diin (where), and san-o (when). In the previous lesson, you practiced using questions to ask for directions.",
    "In this lesson, you will expand those skills by learning how to request more specific information, ask follow-up questions, and clarify details in Waray.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Recognize common Waray expressions used when requesting information.",
    "Ask questions to obtain specific details about people, places, events, and activities.",
    "Request clarification when they do not understand something.",
    "Provide relevant answers to information-seeking questions.",
    "Participate in conversations involving inquiries and explanations.",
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
        prompt: "Which Waray word means “answer”?",
        options: [
          { key: "A", text: "Baton" },
          { key: "B", text: "Pakiana", audioUrl: require("../../assets/audio/waray/pakiana.aac") },
          { key: "C", text: "Rason" },
          { key: "D", text: "Presyo" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Where can you use the expression “Alayon, hinay-hinay la an pagyakan”?",
        options: [
          { key: "A", text: "When asking someone to speak slowly." },
          { key: "B", text: "When asking someone to go straight." },
          { key: "C", text: "When inviting someone to eat." },
          { key: "D", text: "When asking someone to leave." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Salamat ha pagsaysay” mean?",
        options: [
          { key: "A", text: "Thank you for the information." },
          { key: "B", text: "Thank you for the explanation." },
          { key: "C", text: "You are welcome." },
          { key: "D", text: "I understand now." },
        ],
        answerKey: "B",
      },
    ],
  },
  extraActivities: [
    {
      title: "Translate into Waray",
      kind: "translate",
      instructions: "Translate the following English expressions into Waray.",
      items: [
        "May I ask something?",
        "Can you repeat that?",
        "What is the reason?",
        "I need more details.",
        "Thank you for the information.",
      ],
    },
    {
      title: "Information-Seeking Role-Play",
      kind: "roleplay",
      instructions: "Imagine that you are visiting a school office to ask about an upcoming activity.\nCreate a conversation in Waray that includes:",
      items: [
        "Asking about the date and time.",
        "Asking where the activity will be held.",
        "Asking what materials are required.",
        "Requesting clarification about one instruction.",
        "Thanking the person for providing the information.",
      ],
      note: "Write at least eight exchanges between the speakers.",
    },
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 2), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Vocabulary",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Pakiana", answer: "Question", audioUrl: require("../../assets/audio/waray/pakiana.aac") },
      { id: "2", term: "Baton", answer: "Answer" },
      { id: "3", term: "Kahulugan", answer: "Meaning", audioUrl: require("../../assets/audio/waray/kahulugan.aac") },
      { id: "4", term: "Presyo", answer: "Price" },
      { id: "5", term: "Pagsaysay", answer: "Explanation" },
    ],
    // From speaker questionnaire (Part 2): its extra options.
    distractors: ["Reason","Information","Schedule"],
  },
  // Multiple choice (5 questions: #2–6).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "What does “May pakiana ako” mean?",
        options: [
          { key: "A", text: "I have an answer." },
          { key: "B", text: "I have a question." },
          { key: "C", text: "I need directions." },
          { key: "D", text: "I am going home." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Which Waray expression means “What does this mean?”",
        options: [
          { key: "A", text: "Hain an balay?" },
          { key: "B", text: "Pira ini?" },
          { key: "C", text: "Ano an kahulogan hini?" },
          { key: "D", text: "San-o ka makadto?" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "What does “Mahimo mo ba utrahon ito?” mean?",
        options: [
          { key: "A", text: "Can you explain this?" },
          { key: "B", text: "Can you repeat that?" },
          { key: "C", text: "Can you help me?" },
          { key: "D", text: "Can you give me information?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Which Waray word means “because”?",
        options: [
          { key: "A", text: "Pero" },
          { key: "B", text: "Kay" },
          { key: "C", text: "Salit" },
          { key: "D", text: "Ngan" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        prompt: "What does “Diri ko nasasabtan” mean?",
        options: [
          { key: "A", text: "I understand now." },
          { key: "B", text: "I know the answer." },
          { key: "C", text: "I don't understand." },
          { key: "D", text: "I need more information." },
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
    badge: {"name":"Information Seeker Badge","description":"Awarded after successfully completing the lesson assessment with at least 70%."},
    // Pass mark changed from 70% to 66% for Intermediate mode.
    completionRequirement: "Obtain at least 66% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Ask for general and specific information.",
    "Request explanations and additional details.",
    "Clarify unfamiliar words and instructions.",
    "Give relevant answers to information-seeking questions.",
    "Participate in conversations that involve inquiries and explanations.",
    "Complete the vocabulary review.",
    "Study the useful phrases and lesson explanations.",
    "Finish the guided conversation exercises.",
    "Complete all practice activities.",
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
      // Fix: the questionnaire lists "ako" twice; the second copy (a spare tile equal to an answer word) is left out.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["may","pakiana","ako"],
        answer: ["may","pakiana","ako"],
        display: "May pakiana ako.",
        meaning: "I have a question.",
        situation: "Your teacher has just finished explaining the lesson, and one part is still unclear to you. Let the teacher know you want to ask something.",
        distractors: ["baton","impormasyon"],
      },
      // From speaker questionnaire (Part 2), item #8.
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["ano","an","rason"],
        answer: ["ano","an","rason"],
        display: "Ano an rason?",
        meaning: "What is the reason?",
        situation: "Your class trip has been cancelled, and nobody has said why. Ask your teacher about it.",
        distractors: ["kahulugan","hini","pira"],
      },
      // From speaker questionnaire (Part 2), item #9.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["nasasabtan","ko","na","yana"],
        answer: ["nasasabtan","ko","na","yana"],
        display: "Nasasabtan ko na yana.",
        meaning: "I understand now.",
        situation: "Your friend explains a math problem a second time, and at last it makes sense. Tell your friend it's clear to you now.",
        distractors: ["diri","pakiana"],
      },
    ],
  },
  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_13",
    phrases: [
      // From speaker questionnaire (Part 2), item #10: Ask someone politely, “Can you explain this?”
      {
        id: "1",
        text: "Mahimo mo ba ini igsaysay?",
        meaning: "Can you explain this?",
      },
      // From speaker questionnaire (Part 2), item #11: You did not understand what someone said. Tell them, “I don't understand.”
      {
        id: "2",
        text: "Diri ko nasasabtan.",
        meaning: "I don't understand.",
        audioUrl: require("../../assets/audio/Lesson Waray/diri ko nasasabtan.aac"),
      },
      // From speaker questionnaire (Part 2), item #12: Ask someone, “How much is the payment?”
      {
        id: "3",
        text: "Pira an bayad?",
        meaning: "How much is the payment?",
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Asking About a School Program.",
    lead: "You can begin by saying:",
    line: "May pakiana ako mahitungod han programa.",
    translation: "I have a question about the program.",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Intermediate mode). The
  // earlier list is in docs/intermediate-mode-removed/waray-lesson13.md.
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Pakiana", meaning: "Question", audioUrl: require("../../assets/audio/waray/pakiana.aac") },
    { term: "Baton", meaning: "Answer", audioUrl: require("../../assets/audio/waray/baton.aac") },
    { term: "Kahulugan", meaning: "Meaning", audioUrl: require("../../assets/audio/waray/kahulugan.aac") },
    { term: "Presyo", meaning: "Price", audioUrl: require("../../assets/audio/waray/presyo.aac") },
    { term: "Pagsaysay", meaning: "Explanation", audioUrl: require("../../assets/audio/waray/pagsaysay.aac") },
  ],
  greetings: [
    {
      term: "Ano",
      meaning: "What",
      pronunciation: "AH-noh",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Ano ito nga pakiana?",
          translation: "What is your question?",
        },
        {
          speaker: "B",
          text: "San-o an programa?",
          translation: "When is the program?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Ano.aac"),
    },
    {
      term: "Hin-o",
      meaning: "Who",
      pronunciation: "HIN-oh",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "",
          text: "Hin-o an magtututdo han klase?",
          translation: "Who will teach the class?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Hin-o.aac"),
    },
    {
      term: "Diin",
      meaning: "Where",
      pronunciation: "DEE-in",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Buwas ha alas-nuwebe han aga.",
          translation: "Tomorrow at nine in the morning.",
        },
        {
          speaker: "B",
          text: "Diin ini paghihimoon?",
          translation: "Where will it be held?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Diin.aac"),
    },
    {
      term: "San-o",
      meaning: "When",
      pronunciation: "SAHN-oh",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "San-o an programa?",
          translation: "When is the program?",
        },
        {
          speaker: "B",
          text: "Buwas ha alas-nuwebe han aga.",
          translation: "Tomorrow at nine in the morning.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 San-o.aac"),
    },
    {
      term: "Kay ano",
      meaning: "Why",
      pronunciation: "KAI AH-noh",
      usage: "A question and clarification expression.",
      audioUrl: require("../../assets/audio/waray/L09 Kay ano.aac"),
    },
    {
      term: "Paonan-o",
      meaning: "How",
      pronunciation: "pah-oh-NAHN-oh",
      usage: "A question and clarification expression.",
    },
    {
      term: "Hain",
      meaning: "Which",
      pronunciation: "HAH-in",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Hain nga bahin an diri mo nasasabtan?",
          translation: "Which part don't you understand?",
        },
        {
          speaker: "B",
          text: "Ini nga bahin. Mahimo mo ba igsaysay?",
          translation: "This part. Can you explain it?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L09 Hain.aac"),
    },
    {
      term: "Pira",
      meaning: "How many / How much",
      pronunciation: "PEE-rah",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "",
          text: "Pira an bayad?",
          translation: "How much is the payment?",
        },
      ],
      audioUrl: require("../../assets/audio/waray/L03 Pira.aac"),
    },
    {
      term: "Ano nga klase",
      meaning: "What kind",
      pronunciation: "AH-noh ngah KLAH-seh",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "",
          text: "Ano nga klase hin dokumento an kinahanglan?",
          translation: "What kind of document is needed?",
        },
      ],
    },
    {
      term: "Para hin ano",
      meaning: "What for",
      pronunciation: "PAH-rah heen AH-noh",
      usage: "A question and clarification expression.",
    },
    {
      term: "Ano an kahulogan hini?",
      meaning: "What does it mean?",
      pronunciation: "AH-noh ahn kah-hoo-LOH-gahn HEE-nee",
      usage: "A question and clarification expression.",
    },
    {
      term: "Mahimo mo ba igsaysay?",
      meaning: "Can you explain?",
      pronunciation: "mah-HEE-moh moh bah ig-sah-SAI",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Ini nga bahin. Mahimo mo ba igsaysay?",
          translation: "This part. Can you explain it?",
        },
        {
          speaker: "B",
          text: "Kinahanglan mo anay basahon an mga pakiana, katapos batonon ito.",
          translation: "You need to read the questions first, then answer them.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/mahimo mo ba igsaysay.aac"),
    },
    {
      term: "Mahimo mo ba utrahon?",
      meaning: "Can you repeat?",
      pronunciation: "mah-HEE-moh moh bah oo-trah-HOHN",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Kinahanglan mo anay basahon an mga pakiana, katapos batonon ito.",
          translation: "You need to read the questions first, then answer them.",
        },
        {
          speaker: "B",
          text: "Mahimo mo ba utrahon an kataposan nga bahin?",
          translation: "Can you repeat the last part?",
        },
      ],
    },
    {
      term: "Diri ko nasasabtan",
      meaning: "I don't understand",
      pronunciation: "DEE-ree koh nah-sah-SAHB-tahn",
      usage: "A question and clarification expression.",
      example: [
        {
          speaker: "A",
          text: "Pasayloa ako, diri ko nasasabtan an instruksyon.",
          translation: "Excuse me, I don't understand the instruction.",
        },
        {
          speaker: "B",
          text: "Hain nga bahin an diri mo nasasabtan?",
          translation: "Which part don't you understand?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/diri ko nasasabtan.aac"),
    },
    {
      term: "Alayon, igsaysay",
      meaning: "Please explain",
      pronunciation: "ah-LAH-yohn ig-sah-SAI",
      usage: "A question and clarification expression.",
    },
    {
      term: "Kay",
      meaning: "Because",
      pronunciation: "KAI",
      usage: "From this lesson's word list: useful response words.",
      example: [
        {
          speaker: "",
          text: "Kay may klase ako.",
          translation: "Because I have a class.",
        },
      ],
      audioUrl: require("../../assets/audio/waray/kay.aac"),
    },
    {
      term: "Salit",
      meaning: "Therefore / So",
      pronunciation: "sah-LEET",
      usage: "From this lesson's word list: useful response words.",
      audioUrl: require("../../assets/audio/waray/salit.aac"),
    },
    {
      term: "Gihapon",
      meaning: "Also",
      pronunciation: "gee-HAH-pohn",
      usage: "From this lesson's word list: useful response words.",
    },
    {
      term: "La",
      meaning: "Only",
      pronunciation: "lah",
      usage: "From this lesson's word list: useful response words.",
      example: [
        {
          speaker: "A",
          text: "May bayad ba an pagsulod?",
          translation: "Is there an entrance fee?",
        },
        {
          speaker: "B",
          text: "Waray, libre la an pagsulod.",
          translation: "No, admission is free.",
        },
      ],
    },
    {
      term: "Bangin",
      meaning: "Maybe",
      pronunciation: "bah-NGEEN",
      usage: "From this lesson's word list: useful response words.",
      audioUrl: require("../../assets/audio/waray/L02 Bangin.aac"),
    },
    {
      term: "Sigurado",
      meaning: "Certainly",
      pronunciation: "see-goo-RAH-doh",
      usage: "From this lesson's word list: useful response words.",
    },
    {
      term: "Husto",
      meaning: "Correct",
      pronunciation: "HOOS-toh",
      usage: "From this lesson's word list: useful response words.",
      audioUrl: require("../../assets/audio/Lesson Waray/husto.aac"),
    },
    {
      term: "Sayop",
      meaning: "Incorrect",
      pronunciation: "SAH-yop",
      usage: "From this lesson's word list: useful response words.",
    },
    {
      term: "Igo",
      meaning: "Enough",
      pronunciation: "EE-goh",
      usage: "From this lesson's word list: useful response words.",
    },
    {
      term: "Dugang",
      meaning: "More",
      pronunciation: "doo-GAHNG",
      usage: "From this lesson's word list: useful response words.",
      example: [
        {
          speaker: "",
          text: "Diin ako makakakuha hin dugang nga impormasyon?",
          translation: "Where can I get more information?",
        },
      ],
      audioUrl: require("../../assets/audio/Lesson Waray/dugang.aac"),
    },
    {
      term: "Kulang",
      meaning: "Less",
      pronunciation: "KOO-lahng",
      usage: "From this lesson's word list: useful response words.",
      audioUrl: require("../../assets/audio/Lesson Waray/kulang.aac"),
    },
    {
      term: "Pareho",
      meaning: "Same",
      pronunciation: "pah-REH-hoh",
      usage: "From this lesson's word list: useful response words.",
      audioUrl: require("../../assets/audio/waray/pareho.aac"),
    },
    {
      term: "Iba",
      meaning: "Different",
      pronunciation: "EE-bah",
      usage: "From this lesson's word list: useful response words.",
      example: [
        {
          speaker: "",
          text: "May iba pa ba ako nga kinahanglan hibaroan?",
          translation: "Is there anything else I need to know?",
        },
      ],
    },
    {
      term: "May-ada",
      meaning: "Available",
      pronunciation: "mah-yah-DAH",
      usage: "From this lesson's word list: useful response words.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Saying What Your Question Is About",
      pattern: "May pakiana ako mahitungod han + Topic.",
      examples: [
        "May pakiana ako mahitungod han programa.",
        "May pakiana ako mahitungod han piyesta.",
      ],
    },
    {
      label: "Pattern 2: Asking When",
      pattern: "San-o an + Event?",
      examples: [
        "San-o an programa?",
        "San-o an piyesta?",
      ],
    },
    {
      label: "Pattern 3: Making a Request",
      pattern: "Mahimo mo ba + Action?",
      examples: [
        "Mahimo mo ba igsaysay?",
        "Mahimo mo ba utrahon?",
      ],
    },
  ],
  sentences: [
    {
      text: "May pakiana ako.",
      meaning: "I have a question.",
      pronunciation: "MAI pah-kee-AH-nah AH-koh",
    },
    {
      text: "Pwede ba ako magpakiana?",
      meaning: "May I ask something?",
      pronunciation: "PWEH-deh bah AH-koh mahg-pah-kee-AH-nah",
    },
    {
      text: "Mahimo mo ba ako tagan hin impormasyon?",
      meaning: "Can you give me information?",
      pronunciation: "mah-HEE-moh moh bah AH-koh tah-GAHN heen im-por-mah-SYOHN",
    },
    {
      text: "Ano an kahulogan hini?",
      meaning: "What does this mean?",
      pronunciation: "AH-noh ahn kah-hoo-LOH-gahn HEE-nee",
    },
    {
      text: "Mahimo mo ba ini igsaysay?",
      meaning: "Can you explain it? / Can you explain this?",
      pronunciation: "mah-HEE-moh moh bah EE-nee ig-sah-SAI",
    },
    {
      text: "Mahimo mo ba utrahon ito?",
      meaning: "Can you repeat that?",
      pronunciation: "mah-HEE-moh moh bah oo-trah-HOHN EE-toh",
    },
    {
      text: "Alayon, hinay-hinay la an pagyakan.",
      meaning: "Please speak slowly.",
      pronunciation: "ah-LAH-yohn HEE-nai HEE-nai lah ahn pahg-YAH-kahn",
    },
    {
      text: "Waray ko ikaw mabatii.",
      meaning: "I did not hear you.",
      pronunciation: "wah-RAI koh EE-kahw mah-bah-TEE-ee",
    },
    {
      text: "Ano an rason?",
      meaning: "What is the reason?",
      pronunciation: "AH-noh ahn rah-SOHN",
    },
    {
      text: "Diin ako makakakuha hin dugang nga impormasyon?",
      meaning: "Where can I get more information?",
      pronunciation: "DEE-in AH-koh mah-kah-koo-HAH heen doo-GAHNG ngah im-por-mah-SYOHN",
    },
    {
      text: "May iba pa ba ako nga kinahanglan hibaroan?",
      meaning: "Is there anything else I need to know?",
      pronunciation: "MAI EE-bah pah bah AH-koh ngah kee-nahng-LAHN hee-bah-ROH-ahn",
    },
    {
      text: "Salamat ha pagsaysay.",
      meaning: "Thank you for the explanation.",
      pronunciation: "sah-LAH-maht hah pahg-sah-SAI",
    },
    {
      text: "Nasasabtan ko na yana.",
      meaning: "I understand now.",
      pronunciation: "nah-sah-SAHB-tahn koh nah YAH-nah",
    },
    {
      text: "Kinahanglan ko hin dugang nga detalye.",
      meaning: "I need more details.",
      pronunciation: "kee-nahng-LAHN koh heen doo-GAHNG ngah deh-TAHL-yeh",
    },
    {
      text: "Ano ini?",
      meaning: "What is this?",
    },
    {
      text: "Diin ako makakakuha hin impormasyon?",
      meaning: "Where can I get information?",
    },
    {
      text: "Ano nga klase hin dokumento an kinahanglan?",
      meaning: "What kind of document is needed?",
    },
    {
      text: "Pira an bayad?",
      meaning: "How much is the payment?",
    },
    {
      text: "San-o an petsa han programa?",
      meaning: "When is the date of the program?",
    },
    {
      text: "Hin-o an magtututdo han klase?",
      meaning: "Who will teach the class?",
    },
    {
      text: "Ano an karuyag mo sidngon?",
      meaning: "What do you mean?",
    },
    {
      text: "Kay may klase ako.",
      meaning: "Because I have a class.",
    },
    {
      text: "Kay hirayo an amon balay.",
      meaning: "Because our house is far.",
    },
    {
      text: "Kay kinahanglan ko mag-adal.",
      meaning: "Because I need to study.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Asking About a School Program",
      lines: [
        {
          speaker: "Ana",
          text: "May pakiana ako mahitungod han programa.",
          translation: "I have a question about the program.",
        },
        {
          speaker: "Teacher",
          text: "Ano ito nga pakiana?",
          translation: "What is your question?",
        },
        {
          speaker: "Ana",
          text: "San-o an programa?",
          translation: "When is the program?",
        },
        {
          speaker: "Teacher",
          text: "Buwas ha alas-nuwebe han aga.",
          translation: "Tomorrow at nine in the morning.",
        },
        {
          speaker: "Ana",
          text: "Diin ini paghihimoon?",
          translation: "Where will it be held?",
        },
        {
          speaker: "Teacher",
          text: "Ha sulod han eskwelahan.",
          translation: "Inside the school.",
        },
        {
          speaker: "Ana",
          text: "May kinahanglan ba kami dad-on?",
          translation: "Do we need to bring anything?",
        },
        {
          speaker: "Teacher",
          text: "Oo, pagdara hin notebook ngan bolpen.",
          translation: "Yes, bring a notebook and a pen.",
        },
        {
          speaker: "Ana",
          text: "Salamat ha impormasyon!",
          translation: "Thank you for the information!",
        },
        {
          speaker: "Teacher",
          text: "Waray sapayan.",
          translation: "You're welcome.",
          audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
        },
      ],
      situation: "Ana and Teacher: Asking About a School Program.",
    },
    {
      title: "Conversation B: Requesting Clarification",
      lines: [
        {
          speaker: "Mark",
          text: "Pasayloa ako, diri ko nasasabtan an instruksyon.",
          translation: "Excuse me, I don't understand the instruction.",
        },
        {
          speaker: "Liza",
          text: "Hain nga bahin an diri mo nasasabtan?",
          translation: "Which part don't you understand?",
        },
        {
          speaker: "Mark",
          text: "Ini nga bahin. Mahimo mo ba igsaysay?",
          translation: "This part. Can you explain it?",
        },
        {
          speaker: "Liza",
          text: "Kinahanglan mo anay basahon an mga pakiana, katapos batonon ito.",
          translation: "You need to read the questions first, then answer them.",
        },
        {
          speaker: "Mark",
          text: "Mahimo mo ba utrahon an kataposan nga bahin?",
          translation: "Can you repeat the last part?",
        },
        {
          speaker: "Liza",
          text: "Oo. Basaha anay an mga pakiana, katapos batonon.",
          translation: "Yes. Read the questions first, then answer them.",
        },
        {
          speaker: "Mark",
          text: "Nasasabtan ko na. Salamat!",
          translation: "I understand now. Thank you!",
        },
        {
          speaker: "Liza",
          text: "Waray sapayan.",
          translation: "You're welcome.",
          audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
        },
      ],
      situation: "Mark and Liza: Requesting Clarification.",
    },
    {
      title: "Conversation C: Asking About an Event",
      lines: [
        {
          speaker: "Carlo",
          text: "May pakiana ako mahitungod han piyesta.",
          translation: "I have a question about the festival.",
        },
        {
          speaker: "Resident",
          text: "Ano man ito?",
          translation: "What is it?",
        },
        {
          speaker: "Carlo",
          text: "San-o an piyesta?",
          translation: "When is the festival?",
        },
        {
          speaker: "Resident",
          text: "Ha sunod nga semana.",
          translation: "Next week.",
        },
        {
          speaker: "Carlo",
          text: "Diin ini paghihimoon?",
          translation: "Where will it be held?",
        },
        {
          speaker: "Resident",
          text: "Ha sentro han bungto.",
          translation: "At the town center.",
        },
        {
          speaker: "Carlo",
          text: "May bayad ba an pagsulod?",
          translation: "Is there an entrance fee?",
        },
        {
          speaker: "Resident",
          text: "Waray, libre la an pagsulod.",
          translation: "No, admission is free.",
        },
        {
          speaker: "Carlo",
          text: "Salamat ha imo pagsaysay.",
          translation: "Thank you for explaining.",
        },
        {
          speaker: "Resident",
          text: "Waray sapayan.",
          translation: "You're welcome.",
          audioUrl: require("../../assets/audio/waray/L02 Waray sapayan.aac"),
        },
      ],
      situation: "Carlo and Resident: Asking About an Event.",
    },
  ],
  languageNotes: [
    {
      title: "A. Asking for General Information",
      body: [
        "When you need information about something, begin with a clear question.",
      ],
      examples: [
        {
          text: "Ano ini?",
          meaning: "What is this?",
        },
        {
          text: "Ano an kahulogan hini?",
          meaning: "What does this mean?",
        },
        {
          text: "Diin ako makakakuha hin impormasyon?",
          meaning: "Where can I get information?",
        },
        {
          text: "May pakiana ako.",
          meaning: "I have a question.",
        },
      ],
    },
    {
      title: "A. Asking for General Information",
      body: [
        "You can use these expressions when speaking with teachers, classmates, employees, or other people who can provide the information you need.",
      ],
    },
    {
      title: "B. Asking for Specific Details",
      body: [
        "Sometimes a general answer is not enough. You may need to ask additional questions to obtain more specific details.",
      ],
      examples: [
        {
          text: "Ano nga klase hin dokumento an kinahanglan?",
          meaning: "What kind of document is needed?",
        },
        {
          text: "Pira an bayad?",
          meaning: "How much is the payment?",
        },
        {
          text: "San-o an petsa han programa?",
          meaning: "When is the date of the program?",
        },
        {
          text: "Hin-o an magtututdo han klase?",
          meaning: "Who will teach the class?",
        },
      ],
    },
    {
      title: "B. Asking for Specific Details",
      body: [
        "Follow-up questions help make sure that the information you receive is complete.",
      ],
    },
    {
      title: "C. Requesting Clarification",
      body: [
        "When you do not understand a statement, you can politely ask the speaker to repeat or explain it.",
      ],
      examples: [
        {
          text: "Diri ko nasasabtan.",
          meaning: "I don't understand.",
        },
        {
          text: "Mahimo mo ba utrahon ito?",
          meaning: "Can you repeat that?",
        },
        {
          text: "Mahimo mo ba ini igsaysay?",
          meaning: "Can you explain this?",
        },
        {
          text: "Ano an karuyag mo sidngon?",
          meaning: "What do you mean?",
        },
      ],
    },
    {
      title: "C. Requesting Clarification",
      body: [
        "When asking for clarification, speak politely and give the other person enough time to explain.",
      ],
    },
    {
      title: "D. Explaining Reasons",
      body: [
        "When someone asks why something happened, you can provide a reason using kay (because).",
      ],
      examples: [
        {
          text: "Kay may klase ako.",
          meaning: "Because I have a class.",
        },
        {
          text: "Kay hirayo an amon balay.",
          meaning: "Because our house is far.",
        },
        {
          text: "Kay kinahanglan ko mag-adal.",
          meaning: "Because I need to study.",
        },
      ],
    },
    {
      title: "D. Explaining Reasons",
      body: [
        "You can also ask:",
        "Kay ano nga waray ka kumadto?",
        "Why didn't you go?",
      ],
    },
    {
      title: "E. Giving Complete Answers",
      body: [
        "An effective response should answer the question directly and provide relevant details when necessary.",
        "Question: San-o an iyo programa?",
        "When is your program?",
        "Short answer: Buwas.",
        "Tomorrow.",
        "More complete answer: Buwas ha alas-nuwebe han aga an amon programa.",
        "Our program is tomorrow at nine in the morning.",
        "Another example:",
        "Question: Diin ako makakakuha hin impormasyon?",
        "Where can I get information?",
        "Answer: Makakakuha ka hin impormasyon ha opisina han eskwelahan.",
        "You can get information at the school office.",
      ],
    },
    {
      title: "Useful Phrases and Sentences",
      body: [
        "Study the following expressions for asking questions and requesting additional information.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pattern",
    "arrange",
    "speaking phrase",
    "target pitch and mood",
    "respelling",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
