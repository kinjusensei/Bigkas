import {
  LessonSpeaking,
  StructuredLesson,
} from "../../types/structuredLesson";

// Tagalog Lesson 30 — imported from "Lesson Plan.pdf", pages 606–631.
// The Tagalog and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
//
// Advanced mode: 20 items (1 matching activity with 5 pairs, 4 multiple
// choice, 3 fill in the blanks, 4 Arrange the Words, 4 speaking sentences,
// 4 assessment questions). Items left out are in
// docs/advanced-mode-removed/tagalog-lesson30.md.

const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Listen to the model pronunciation, then repeat the following sentences.",
  phrases: [
    // Added for Advanced mode, from Lesson 21 (review), Conversation 2; to be
    // confirmed by the lesson author.
    {
      id: "1",
      text: "Nagpapasalamat din ako sa mga taong tumulong sa akin.",
      meaning: "I am also grateful to the people who helped me.",
      audioUrl: require("../../assets/audio/Tagalog/Nagpapasalamat din ako sa mga taong tumulong sa akin..m4a"),
    },
    // Added for Advanced mode, from Lesson 22 (review), Useful Phrases (C.
    // Giving Examples); to be confirmed by the lesson author.
    {
      id: "2",
      text: "Gaya ng pagbabasa, nakatutulong din ang pagsusulat sa pagkatuto.",
      meaning: "Like reading, writing also helps in learning.",
      audioUrl: require("../../assets/audio/Tagalog/Gaya ng pagbabasa, nakatutulong din ang pagsusulat sa pagkatuto..m4a"),
    },
    // Added for Advanced mode, from Lesson 24 (review), Useful Phrases and
    // Sentences; to be confirmed by the lesson author.
    {
      id: "3",
      text: "Samantalang naghahanda ang mga guro, inaayos naman ng mga mag-aaral ang silid.",
      meaning: "While the teachers are preparing, the students are arranging the room.",
      audioUrl: require("../../assets/audio/Tagalog/Samantalang naghahanda ang mga guro, inaayos naman ng mga mag-aaral ang silid..m4a"),
    },
    // Added for Advanced mode, from Lesson 26 (review), table "C. Common
    // Filipino Proverbs"; to be confirmed by the lesson author.
    {
      id: "4",
      text: "Kapag may itinanim, may aanihin.",
      meaning: "Whatever is planted will eventually be harvested.",
      audioUrl: require("../../assets/audio/Tagalog/Kapag may itinanim, may aanihin..m4a"),
    },
  ],
};

export const tagalogLesson30: StructuredLesson = {
  lessonId: "tagalog_30",
  dialect: "tagalog",
  dialectLabel: "Tagalog",
  lessonNumber: 30,
  title: "Comprehensive Language Assessment",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",
  estimatedDuration: "60–75 minutes",
  prerequisite: "Lessons 1–29",
  intro: [
    "The Comprehensive Language Assessment is designed to evaluate the learner's accumulated knowledge and practical communication skills after completing the 30 lessons in the Filipino language course.",
    "The assessment covers the major learning areas introduced throughout the curriculum, including:",
    "• Vocabulary and expressions.",
    "• Grammar and sentence construction.",
    "• Reading comprehension.",
    "• Listening comprehension.",
    "• Practical communication.",
    "• Storytelling and narration.",
    "Learners will demonstrate their ability to recognize Filipino words, understand written and spoken information, construct meaningful sentences, and communicate appropriately in different situations.",
    "This final assessment also provides an opportunity for learners to review their progress and identify areas that may require additional practice.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Demonstrate knowledge of Filipino vocabulary and commonly used expressions.",
    "Apply appropriate grammar rules and sentence structures.",
    "Understand written Filipino passages and identify important information.",
    "Understand spoken Filipino expressions and conversations.",
    "Construct meaningful sentences and paragraphs.",
    "Participate in practical conversations using appropriate expressions.",
    "Demonstrate their ability to communicate in Filipino across different everyday situations.",
    "Identify their strengths and areas for improvement in language learning.",
  ],
  expressionGroups: [
    {
      title: "A. Everyday Vocabulary",
      intro: [
        "Before beginning the final assessment, learners should review the vocabulary and expressions introduced throughout the course.",
      ],
      items: [
        {
          term: "Pamilya",
          meaning: "Family",
        },
        {
          term: "Kaibigan",
          meaning: "Friend",
        },
        {
          term: "Paaralan",
          meaning: "School",
        },
        {
          term: "Guro",
          meaning: "Teacher",
        },
        {
          term: "Pagkain",
          meaning: "Food",
        },
        {
          term: "Inumin",
          meaning: "Drink",
        },
        {
          term: "Hayop",
          meaning: "Animal",
        },
        {
          term: "Kalikasan",
          meaning: "Nature",
        },
        {
          term: "Trabaho",
          meaning: "Work",
        },
        {
          term: "Tahanan",
          meaning: "Home",
        },
        {
          term: "Pamayanan",
          meaning: "Community",
        },
        {
          term: "Karanasan",
          meaning: "Experience",
        },
      ],
    },
    {
      title: "B. Common Expressions",
      items: [
        {
          term: "Magandang umaga.",
          meaning: "Good morning.",
        },
        {
          term: "Kumusta ka?",
          meaning: "How are you?",
        },
        {
          term: "Maraming salamat.",
          meaning: "Thank you very much.",
          audioUrl: require("../../assets/audio/Tagalog/maraming salamat.aac"),
        },
        {
          term: "Walang anuman.",
          meaning: "You're welcome.",
          audioUrl: require("../../assets/audio/Tagalog/walang anuman.aac"),
        },
        {
          term: "Paumanhin po.",
          meaning: "Excuse me / I apologize.",
        },
        {
          term: "Maaari po ba akong magtanong?",
          meaning: "May I ask a question?",
        },
        {
          term: "Hindi ko nauunawaan.",
          meaning: "I do not understand.",
        },
        {
          term: "Maaari mo bang ulitin?",
          meaning: "Could you repeat that?",
        },
        {
          term: "Sa aking palagay...",
          meaning: "In my opinion...",
        },
        {
          term: "Sang-ayon ako.",
          meaning: "I agree.",
        },
        {
          term: "Gayunpaman...",
          meaning: "However...",
        },
        {
          term: "Sa huli...",
          meaning: "In the end...",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "Vocabulary",
      body: [
        "C. Grammar Review",
        "Learners should remember the following concepts:",
        "• Personal pronouns and possessive forms.",
        "• Common verbs and their aspects.",
        "• Sentence construction and word order.",
        "• The use of ang, ng, and sa.",
        "• Connecting words and conjunctions.",
        "• Descriptive words and linkers.",
        "• Question formation.",
        "• Formal and informal expressions.",
        "• Sequencing expressions in narration.",
      ],
    },
    {
      title: "Final Course Summary",
      body: [
        "Congratulations on reaching the final lesson of the Filipino language course!",
        "Throughout the 30 lessons, learners explored different aspects of the Filipino language, beginning with basic greetings and vocabulary and gradually progressing toward more complex communication.",
      ],
    },
    {
      title: "Curriculum Completion Overview",
      table: {
        leftHeading: "Level",
        rightHeading: "Lessons · Main Learning Focus",
        rows: [
          {
            left: "Beginner",
            right: "1–10 · Basic vocabulary, greetings, everyday expressions, and simple communication",
          },
          {
            left: "Intermediate",
            right: "11–20 · Everyday conversations, grammar, sentence construction, and practical communication",
          },
          {
            left: "Advanced",
            right: "21–30 · Complex communication, opinions, explanations, narration, role-playing, and comprehensive assessment",
          },
        ],
      },
    },
    {
      title: "Skills Developed Throughout the Course",
      body: [
        "By completing the curriculum, learners have practiced:",
        "• Recognizing and using common Filipino vocabulary.",
        "• Introducing themselves and other people.",
        "• Asking and answering questions.",
        "• Discussing everyday activities.",
        "• Constructing simple and complex sentences.",
        "• Expressing opinions and feelings.",
        "• Giving explanations and reasons.",
        "• Participating in academic and professional conversations.",
        "• Narrating experiences and telling stories.",
        "• Communicating in different real-life situations.",
      ],
    },
    {
      title: "Final Message",
      body: [
        "\"Congratulations on completing all 30 lessons!",
        "Learning a language is a continuous process. Completing this course is an important achievement, but the best way to improve is to continue practicing Filipino in everyday conversations, reading, listening, and writing.",
        "Keep learning, keep communicating, and continue discovering the richness of the Filipino language!\"",
      ],
    },
  ],
  // Advanced mode: 1 matching activity (5 pairs), 4 multiple choice, 3 fill
  // in the blanks, 4 Arrange the Words, 4 speaking sentences, 4 assessment
  // questions.
  // Advanced mode review: each pair is from the lesson named above it; to be
  // confirmed by the lesson author.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Tagalog expression with its English meaning.",
    pairs: [
      // Added for Advanced mode, from Lesson 21 (review); to be confirmed by
      // the lesson author.
      {
        id: "1",
        term: "Sa pagkakaintindi ko",
        answer: "As I understand it",
      },
      // Added for Advanced mode, from Lesson 23 (review); to be confirmed by
      // the lesson author.
      {
        id: "2",
        term: "Hindi lamang iyan ang dapat isaalang-alang.",
        answer: "That is not the only thing that should be considered.",
      },
      // Added for Advanced mode, from Lesson 26 (review); to be confirmed by
      // the lesson author.
      {
        id: "3",
        term: "Sige lang",
        answer: "Go ahead / Keep going",
      },
      // Added for Advanced mode, from Lesson 28 (review); to be confirmed by
      // the lesson author.
      {
        id: "4",
        term: "Hindi nagtagal",
        answer: "Before long",
      },
      // Added for Advanced mode, from Lesson 29 (review); to be confirmed by
      // the lesson author.
      {
        id: "5",
        term: "Ipagpaumanhin mo.",
        answer: "Excuse me / Please forgive me.",
      },
    ],
    // Added for Advanced mode, from the meanings in Lessons 21–29; to be
    // confirmed by the lesson author. Wrong answers for the matching step.
    distractors: [
      "In other words",
      "Until next time!",
      "I have another point.",
      "Just a moment.",
    ],
  },
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // Advanced mode: moved here from the lesson assessment (question 44).
      {
        id: 1,
        prompt: "A stranger asks you where the nearest hospital is. You know the location. What should you say?",
        options: [
          {
            key: "A",
            text: "\"Hindi ko problema iyan.\"",
          },
          {
            key: "B",
            text: "\"Dumiretso po kayo at makikita ninyo ang ospital sa kanan.\"",
          },
          {
            key: "C",
            text: "\"Huwag kang magtanong.\"",
          },
          {
            key: "D",
            text: "\"Wala akong alam.\"",
          },
        ],
        answerKey: "B",
        instructions: "Choose the most appropriate response for each situation.",
      },
      // Advanced mode: moved here from the lesson assessment (question 45).
      {
        id: 2,
        prompt: "Your teacher gives an instruction that you do not understand. What should you say?",
        options: [
          {
            key: "A",
            text: "\"Hindi ko gagawin iyan.\"",
          },
          {
            key: "B",
            text: "\"Maaari po ba ninyong ipaliwanag muli ang panuto?\"",
          },
          {
            key: "C",
            text: "\"Bahala na po.\"",
          },
          {
            key: "D",
            text: "\"Ayoko na.\"",
          },
        ],
        answerKey: "B",
        instructions: "Choose the most appropriate response for each situation.",
      },
      // Advanced mode: moved here from the lesson assessment (question 46).
      {
        id: 3,
        prompt: "Your colleague suggests a solution during a meeting. You agree with the idea. What should you\nsay?",
        options: [
          {
            key: "A",
            text: "\"Walang saysay iyan.\"",
          },
          {
            key: "B",
            text: "\"Sang-ayon ako sa inyong mungkahi.\"",
          },
          {
            key: "C",
            text: "\"Hindi ko kailangan iyan.\"",
          },
          {
            key: "D",
            text: "\"Huwag na nating pag-usapan.\"",
          },
        ],
        answerKey: "B",
        instructions: "Choose the most appropriate response for each situation.",
      },
      // Advanced mode: moved here from the lesson assessment (question 48).
      {
        id: 4,
        prompt: "You are ordering food at a restaurant. Which expression is most appropriate?",
        options: [
          {
            key: "A",
            text: "\"Bigyan mo ako ng pagkain.\"",
          },
          {
            key: "B",
            text: "\"Maaari po akong umorder ng isang plato ng adobo?\"",
          },
          {
            key: "C",
            text: "\"Kumain ka na.\"",
          },
          {
            key: "D",
            text: "\"Wala akong gusto.\"",
          },
        ],
        answerKey: "B",
        instructions: "Choose the most appropriate response for each situation.",
      },
    ],
  },
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // Added for Advanced mode, from Lesson 27 (review), Dialogue 2; to be
      // confirmed by the lesson author. The English is added for Advanced
      // mode (the lesson line has none).
      {
        id: "1",
        situation: "Your group's presentation topics are out of order. Suggest a meeting so everyone can talk about the order.",
        sentence: "Sa palagay ko, kailangan nating magpulong ________ mapag-usapan ang pagkakasunod-sunod ng mga paksa.",
        hint: "so that",
        answer: "upang",
        wordBank: ["upang", "kaya", "ngunit", "kapag"],
        meaning: "In my opinion, we need to hold a meeting so that we can discuss the order of the topics.",
      },
      // Added for Advanced mode, from Lesson 29 (review), Situation 5; to be
      // confirmed by the lesson author. The English is added for Advanced
      // mode (the lesson line has none).
      {
        id: "2",
        situation: "Your supervisor asks when the problem with the data program started. It started yesterday afternoon.",
        sentence: "________ po ito kahapon ng hapon.",
        hint: "started",
        answer: "Nagsimula",
        wordBank: ["Nagsimula", "Nagsisimula", "Magsisimula"],
        meaning: "It started yesterday afternoon.",
      },
      // Added for Advanced mode, from Lesson 22 (review), Conversation 2; to
      // be confirmed by the lesson author.
      {
        id: "3",
        situation: "Your friend asks why the computer isn't working. You think the power connection is to blame.",
        sentence: "Posibleng ________ problema sa koneksiyon ng kuryente.",
        hint: "because of",
        answer: "dahil sa",
        wordBank: ["dahil sa", "kaya", "bagaman", "samantala"],
        meaning: "It may be because of a problem with the electrical connection.",
      },
    ],
  },
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // Added for Advanced mode, from Lesson 27 (review), Dialogue 2; to be
      // confirmed by the lesson author. The English is added for Advanced
      // mode (the lesson line has none).
      {
        id: "1",
        words: ["natin", "iba", "mga", "Ipaalam", "sa", "nating", "kasapi"],
        answer: ["Ipaalam", "natin", "sa", "iba", "nating", "mga", "kasapi"],
        display: "Ipaalam natin sa iba nating mga kasapi.",
        meaning: "Let's inform our other members.",
        situation: "You and Ana have set a group meeting for tomorrow afternoon. Suggest that the two of you tell the rest of the group.",
        distractors: ["namin", "ninyo"],
      },
      // Added for Advanced mode, from Lesson 28 (review), Dialogue 2; to be
      // confirmed by the lesson author. The English is added for Advanced
      // mode (the lesson line has none).
      {
        id: "2",
        words: ["muna", "sa", "tindahan", "Sumilong", "ako", "isang"],
        answer: ["Sumilong", "muna", "ako", "sa", "isang", "tindahan"],
        display: "Sumilong muna ako sa isang tindahan.",
        meaning: "I took shelter in a store first.",
        situation: "Jessa asks what you did when heavy rain caught you on the way home.",
        distractors: ["umalis", "bahay"],
      },
      // Added for Advanced mode, from Lesson 25 (review), Conversation 2; to
      // be confirmed by the lesson author. The English is added for Advanced
      // mode (the lesson line has none).
      {
        id: "3",
        words: ["ko", "lamang", "ilang", "Inaayos", "na", "ang", "detalye"],
        answer: ["Inaayos", "ko", "na", "lamang", "ang", "ilang", "detalye"],
        display: "Inaayos ko na lamang ang ilang detalye.",
        meaning: "I am just fixing a few details.",
        situation: "A groupmate asks if your part of the presentation is done. It's almost finished; only small things are left.",
        distractors: ["ninyo", "lahat"],
      },
      // Added for Advanced mode, from Lesson 23 (review), Useful Phrases (D.
      // Asking About Someone's Viewpoint); to be confirmed by the lesson
      // author.
      {
        id: "4",
        words: ["iba", "pa", "dahilan", "May", "ka", "bang"],
        answer: ["May", "iba", "ka", "pa", "bang", "dahilan"],
        display: "May iba ka pa bang dahilan?",
        meaning: "Do you have another reason?",
        situation: "Your classmate gave one reason for their opinion. Ask whether they have any other reason.",
        distractors: ["sino", "kami"],
      },
    ],
  },
  assessment: {
    // Advanced mode: 75% of 4 questions = 3 correct.
    passPercent: 75,
    questions: [
      {
        id: 1,
        prompt: "Ano ang pangunahing layunin ng gawaing pangkomunidad?",
        options: [
          {
            key: "A",
            text: "Magdaos ng paligsahan.",
          },
          {
            key: "B",
            text: "Makatulong sa pagpapanatili ng kalinisan sa lugar.",
          },
          {
            key: "C",
            text: "Magtayo ng bagong paaralan.",
          },
          {
            key: "D",
            text: "Maghanda para sa pagsusulit.",
          },
        ],
        answerKey: "B",
        title: "PART C: Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        passage: "Passage: Isang Makabuluhang Karanasan\n\"Noong nakaraang buwan, nagkaroon ng pagkakataon ang mga mag-aaral sa aming paaralan na magsagawa ng isang gawaing pangkomunidad. Layunin ng gawaing ito na makatulong sa pagpapanatili ng kalinisan sa aming lugar.\nMaaga kaming nagtipon sa harap ng paaralan upang pag-usapan ang mga responsibilidad ng bawat pangkat. Ang ilan ay naatasang maglinis ng mga kalsada, samantalang ang iba naman ay nagtanim ng mga puno at halaman.\nSa simula, naging mahirap ang gawain dahil mainit ang panahon at maraming basura ang kailangang pulutin. Gayunpaman, nagtulungan ang lahat upang matapos ang kanilang mga tungkulin.\nNang matapos ang gawain, kapansin-pansin ang pagbabago sa aming kapaligiran. Mas naging malinis at maayos ang lugar. Nagpasalamat ang mga residente sa aming ginawa.\nSa huli, napagtanto namin na hindi kailangang gumawa ng malalaking bagay upang makatulong sa pamayanan. Kahit ang simpleng pagtutulungan ay maaaring magkaroon ng positibong epekto sa ating kapaligiran.\"",
      },
      {
        id: 2,
        prompt: "Bakit naging mahirap ang gawain sa simula?",
        options: [
          {
            key: "A",
            text: "Walang dumating na mag-aaral.",
          },
          {
            key: "B",
            text: "Mainit ang panahon at maraming basura.",
          },
          {
            key: "C",
            text: "Walang sapat na silid-aralan.",
          },
          {
            key: "D",
            text: "Hindi sila pinayagang maglinis.",
          },
        ],
        answerKey: "B",
        title: "PART C: Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        passage: "Passage: Isang Makabuluhang Karanasan\n\"Noong nakaraang buwan, nagkaroon ng pagkakataon ang mga mag-aaral sa aming paaralan na magsagawa ng isang gawaing pangkomunidad. Layunin ng gawaing ito na makatulong sa pagpapanatili ng kalinisan sa aming lugar.\nMaaga kaming nagtipon sa harap ng paaralan upang pag-usapan ang mga responsibilidad ng bawat pangkat. Ang ilan ay naatasang maglinis ng mga kalsada, samantalang ang iba naman ay nagtanim ng mga puno at halaman.\nSa simula, naging mahirap ang gawain dahil mainit ang panahon at maraming basura ang kailangang pulutin. Gayunpaman, nagtulungan ang lahat upang matapos ang kanilang mga tungkulin.\nNang matapos ang gawain, kapansin-pansin ang pagbabago sa aming kapaligiran. Mas naging malinis at maayos ang lugar. Nagpasalamat ang mga residente sa aming ginawa.\nSa huli, napagtanto namin na hindi kailangang gumawa ng malalaking bagay upang makatulong sa pamayanan. Kahit ang simpleng pagtutulungan ay maaaring magkaroon ng positibong epekto sa ating kapaligiran.\"",
      },
      {
        id: 3,
        prompt: "Ano ang naging resulta ng kanilang pagtutulungan?",
        options: [
          {
            key: "A",
            text: "Naging mas marumi ang lugar.",
          },
          {
            key: "B",
            text: "Naging malinis at maayos ang kapaligiran.",
          },
          {
            key: "C",
            text: "Natigil ang kanilang mga gawain.",
          },
          {
            key: "D",
            text: "Lumipat ang mga residente.",
          },
        ],
        answerKey: "B",
        title: "PART C: Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        passage: "Passage: Isang Makabuluhang Karanasan\n\"Noong nakaraang buwan, nagkaroon ng pagkakataon ang mga mag-aaral sa aming paaralan na magsagawa ng isang gawaing pangkomunidad. Layunin ng gawaing ito na makatulong sa pagpapanatili ng kalinisan sa aming lugar.\nMaaga kaming nagtipon sa harap ng paaralan upang pag-usapan ang mga responsibilidad ng bawat pangkat. Ang ilan ay naatasang maglinis ng mga kalsada, samantalang ang iba naman ay nagtanim ng mga puno at halaman.\nSa simula, naging mahirap ang gawain dahil mainit ang panahon at maraming basura ang kailangang pulutin. Gayunpaman, nagtulungan ang lahat upang matapos ang kanilang mga tungkulin.\nNang matapos ang gawain, kapansin-pansin ang pagbabago sa aming kapaligiran. Mas naging malinis at maayos ang lugar. Nagpasalamat ang mga residente sa aming ginawa.\nSa huli, napagtanto namin na hindi kailangang gumawa ng malalaking bagay upang makatulong sa pamayanan. Kahit ang simpleng pagtutulungan ay maaaring magkaroon ng positibong epekto sa ating kapaligiran.\"",
      },
      {
        id: 4,
        prompt: "Ano ang napagtanto ng mga mag-aaral sa pagtatapos ng gawain?",
        options: [
          {
            key: "A",
            text: "Tanging malalaking proyekto lamang ang makatutulong sa pamayanan.",
          },
          {
            key: "B",
            text: "Hindi mahalaga ang pagtutulungan.",
          },
          {
            key: "C",
            text: "Kahit simpleng pagtutulungan ay maaaring magkaroon ng positibong epekto.",
          },
          {
            key: "D",
            text: "Hindi kailangang pangalagaan ang kapaligiran.",
          },
        ],
        answerKey: "C",
        title: "PART C: Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        passage: "Passage: Isang Makabuluhang Karanasan\n\"Noong nakaraang buwan, nagkaroon ng pagkakataon ang mga mag-aaral sa aming paaralan na magsagawa ng isang gawaing pangkomunidad. Layunin ng gawaing ito na makatulong sa pagpapanatili ng kalinisan sa aming lugar.\nMaaga kaming nagtipon sa harap ng paaralan upang pag-usapan ang mga responsibilidad ng bawat pangkat. Ang ilan ay naatasang maglinis ng mga kalsada, samantalang ang iba naman ay nagtanim ng mga puno at halaman.\nSa simula, naging mahirap ang gawain dahil mainit ang panahon at maraming basura ang kailangang pulutin. Gayunpaman, nagtulungan ang lahat upang matapos ang kanilang mga tungkulin.\nNang matapos ang gawain, kapansin-pansin ang pagbabago sa aming kapaligiran. Mas naging malinis at maayos ang lugar. Nagpasalamat ang mga residente sa aming ginawa.\nSa huli, napagtanto namin na hindi kailangang gumawa ng malalaking bagay upang makatulong sa pamayanan. Kahit ang simpleng pagtutulungan ay maaaring magkaroon ng positibong epekto sa ating kapaligiran.\"",
      },
    ],
  },
  // Advanced mode: speaking practice (4 sentences).
  speaking,
  extraActivities: [
    {
      title: "Lesson Assessment – PART D: Listening Comprehension",
      kind: "assessment",
      instructions: "Listen to the audio recording of each dialogue and answer the questions.",
      items: [
        "For application development, the following scripts may be recorded by Filipino speakers and played to learners. Learners should hear the audio without seeing the transcript during the actual assessment.\nAudio Script 1: Asking for Information\n\"Magandang umaga po. Nais ko po sanang magtanong tungkol sa iskedyul ng pagpapatala.\nAng pagtanggap ng mga aplikasyon ay magsisimula sa Lunes at magtatapos sa Biyernes. Kailangan lamang ninyong dalhin ang inyong mga kinakailangang dokumento at punan ang application form.\"\nAno ang nais malaman ng nagsasalita?\nA. Iskedyul ng pagpapatala.\nB. Oras ng pagkain.\nC. Presyo ng mga produkto.\nD. Lugar ng pagpupulong.",
        "For application development, the following scripts may be recorded by Filipino speakers and played to learners. Learners should hear the audio without seeing the transcript during the actual assessment.\nAudio Script 1: Asking for Information\n\"Magandang umaga po. Nais ko po sanang magtanong tungkol sa iskedyul ng pagpapatala.\nAng pagtanggap ng mga aplikasyon ay magsisimula sa Lunes at magtatapos sa Biyernes. Kailangan lamang ninyong dalhin ang inyong mga kinakailangang dokumento at punan ang application form.\"\nKailan matatapos ang pagtanggap ng mga aplikasyon?\nA. Lunes.\nB. Martes.\nC. Biyernes.\nD. Linggo.",
        "For application development, the following scripts may be recorded by Filipino speakers and played to learners. Learners should hear the audio without seeing the transcript during the actual assessment.\nAudio Script 1: Asking for Information\n\"Magandang umaga po. Nais ko po sanang magtanong tungkol sa iskedyul ng pagpapatala.\nAng pagtanggap ng mga aplikasyon ay magsisimula sa Lunes at magtatapos sa Biyernes. Kailangan lamang ninyong dalhin ang inyong mga kinakailangang dokumento at punan ang application form.\"\nAno ang kailangang dalhin ng aplikante?\nA. Pagkain at inumin.\nB. Mga kinakailangang dokumento.\nC. Mga aklat lamang.\nD. Laruan at damit.",
        "Audio Script 2: A Workplace Update\n\"Magandang hapon. Nais ko pong ipaalam na natapos na namin ang unang bahagi ng proyekto. Kasalukuyan naming sinusuri ang mga datos para sa ikalawang bahagi. May ilang impormasyon pa kaming kailangang beripikahin bago maisumite ang pinal na ulat.\"\nAno ang natapos na ng pangkat?\nA. Ang buong proyekto.\nB. Ang unang bahagi ng proyekto.\nC. Ang pinal na ulat.\nD. Ang ikalawang bahagi.",
        "Audio Script 2: A Workplace Update\n\"Magandang hapon. Nais ko pong ipaalam na natapos na namin ang unang bahagi ng proyekto. Kasalukuyan naming sinusuri ang mga datos para sa ikalawang bahagi. May ilang impormasyon pa kaming kailangang beripikahin bago maisumite ang pinal na ulat.\"\nAno ang kasalukuyang ginagawa ng pangkat?\nA. Sinusuri ang mga datos.\nB. Nagpaplano ng bakasyon.\nC. Naghahanda ng pagkain.\nD. Naglilinis ng opisina.",
        "Audio Script 2: A Workplace Update\n\"Magandang hapon. Nais ko pong ipaalam na natapos na namin ang unang bahagi ng proyekto. Kasalukuyan naming sinusuri ang mga datos para sa ikalawang bahagi. May ilang impormasyon pa kaming kailangang beripikahin bago maisumite ang pinal na ulat.\"\nBakit hindi pa maisusumite ang pinal na ulat?\nA. Wala pang nagsisimula ng proyekto.\nB. May impormasyong kailangan pang beripikahin.\nC. Hindi na kailangan ang ulat.\nD. Walang nakatalagang pangkat.",
        "Audio Script 2: A Workplace Update\n\"Magandang hapon. Nais ko pong ipaalam na natapos na namin ang unang bahagi ng proyekto. Kasalukuyan naming sinusuri ang mga datos para sa ikalawang bahagi. May ilang impormasyon pa kaming kailangang beripikahin bago maisumite ang pinal na ulat.\"\nAnong uri ng komunikasyon ang ipinakita sa ikalawang audio script?\nA. Pagkukuwento ng isang alamat.\nB. Pagbibigay ng propesyonal na ulat.\nC. Pag-order ng pagkain.\nD. Paghingi ng direksiyon.",
      ],
      answers: [
        "A",
        "C",
        "B",
        "B",
        "A",
        "B",
        "B",
      ],
    },
    {
      title: "Lesson Assessment – PART F: Writing and Narration",
      kind: "assessment",
      instructions: "Complete the following written tasks.",
      items: [
        "These activities should be evaluated using a rubric rather than exact sentence matching.\nTask 1: Sentence Construction\nWrite five complete Filipino sentences using the following words or expressions:\nKaranasan",
        "These activities should be evaluated using a rubric rather than exact sentence matching.\nTask 1: Sentence Construction\nWrite five complete Filipino sentences using the following words or expressions:\nPamayanan",
        "These activities should be evaluated using a rubric rather than exact sentence matching.\nTask 1: Sentence Construction\nWrite five complete Filipino sentences using the following words or expressions:\nMungkahi",
        "These activities should be evaluated using a rubric rather than exact sentence matching.\nTask 1: Sentence Construction\nWrite five complete Filipino sentences using the following words or expressions:\nGayunpaman",
        "These activities should be evaluated using a rubric rather than exact sentence matching.\nTask 1: Sentence Construction\nWrite five complete Filipino sentences using the following words or expressions:\nPagkatapos\nEach sentence should demonstrate appropriate vocabulary and sentence construction.\nTask 2: Short Narrative\nWrite a short narrative consisting of 8–10 sentences about one of the following topics:\nYour narrative should contain:\nTask 3: Situational Response\nWrite a short Filipino dialogue between two people in one of the following situations:\nYour dialogue should contain at least six exchanges and demonstrate appropriate expressions for the situation.\nIsang hindi malilimutang karanasan.\nIsang araw kasama ang iyong pamilya.\nIsang suliraning nalutas mo.\nIsang karanasang nagturo sa iyo ng mahalagang aral.\nA clear beginning.\nA description of the setting.\nAt least two events arranged in logical order.\nAppropriate sequencing expressions.\nA clear conclusion.\nA student asking a teacher for clarification.\nA customer asking for assistance at a store.\nTwo classmates coordinating a project.\nAn employee reporting a problem to a supervisor.",
      ],
      answers: [
        "B",
        "A",
        "A",
        "B",
        "C",
      ],
    },
  ],
  rewards: {
    items: [
      // Adjusted for Advanced mode
      {
        section: "vocabulary",
        label: "Vocabulary and grammar review",
        xp: 10,
      },
      // Adjusted for Advanced mode
      {
        section: "match",
        label: "Complete matching activity",
        xp: 10,
      },
      // Adjusted for Advanced mode
      {
        section: "sentences",
        label: "Complete sentence exercises",
        xp: 25,
      },
      // Adjusted for Advanced mode
      {
        section: "speaking",
        label: "Complete speaking practice",
        xp: 20,
      },
      // Adjusted for Advanced mode
      {
        section: "assessment",
        label: "Pass the Comprehensive Language Assessment",
        xp: 35,
      },
    ],
    total: 100,
    badge: {
      name: "Filipino Language Master Badge",
    },
    // Adjusted for Advanced mode (was 80%).
    completionRequirement: "Complete all 30 lessons. Complete the Comprehensive Language Assessment. Obtain at least 75% in the final assessment. Submit all required written and practical communication activities.",
  },
};
