import {
  LessonExpressionGroup,
  StructuredLesson,
} from "../../types/structuredLesson";
import {
  dialogue,
  sentences,
  words,
} from "./lessonHelpers";

// Kapampangan Lesson 7 — copied from "Kapampangan_Lesson_7.docx", a
// translation of the Tagalog Lesson 7. The color, shape and sentence
// translations are working translations, not checked by a native speaker.
// Nothing was corrected. Instructions, activities and the assessment keep
// the document's English.
//
// The document marks some phrases "(?)" — the least certain ones, to be
// checked by a native Kapampangan speaker. The marks are left out of what
// learners see; the phrases are listed in kapampanganReviewItems below.

// Phrases the document marks "(?)", exactly as written (without the mark),
// in the document's order.
export const kapampanganReviewItems: string[] = [
  "Ing kulay at hugis bayu la ning aldo-aldo a kapaligiran tamu. Makit tamu la king damit, gamit king eskwela, bale, pamangan, laruan, at aliwang bagay.",
  "Keng Kapampangan, ding kulay ila ding kulay, at ding hugis ila ding hugis.",
  "Bughaw",
  "Luntian",
  "Maitim",
  "Ginto / Bulawan",
  "Mapusyaw a asul – Light blue",
  "Madilim a berde – Dark green",
  "Matingkad a pula – Bright red",
  "Matingkad a rosas – Bright pink",
  "Pusu",
  "Nanung kulay ini?",
  "Pula ing kulay na.",
  "Nanung kulay ing paburitu mu?",
  "Paburitu ku ing asul.",
  "Buri ku ing kulay berde.",
  "Atin kang pulang lapis?",
  "Nanung hugis ini?",
  "Bilog ing hugis na.",
  "Nanu ing hugis ning bula?",
  "Kuwadrado ing hugis ning kahun.",
  "Pilan a gilid ing atin ing tatsulok?",
  "Maragul ya ing pulang bula.",
  "Maliit ya ing asul a kahun.",
  "Bilog ya ing orasan.",
  "Parihaba ya ing pintu.",
  "Dilaw ya ing lapis ku.",
  "Atin kung maitim a bag.",
  "To ask about an object's color, use: Nanung kulay ini?",
  "To answer, use: [Color] ing kulay na.",
  "Pula ing kulay na. – Its color is red.",
  "Dilaw ing kulay na. – Its color is yellow.",
  "Berde ing kulay na. – Its color is green.",
  "Pulang bula – Red ball",
  "Asul a bag – Blue bag",
  "Dilaw a lapis – Yellow pencil",
  "Maitim a sapatus – Black shoes",
  "To ask about the shape of an object, use: Nanung hugis ini?",
  "To answer, use: [Shape] ing hugis na.",
  "Bilog ing hugis na. – Its shape is round.",
  "Kuwadrado ing hugis na. – Its shape is square.",
  "Tatsulok ing hugis na. – Its shape is triangular.",
  "Pula ya ing bula at bilog ing hugis na. – The ball is red and round.",
  "Parihaba ya ing papel at puti ing kulay na. – The paper is rectangular and white.",
  "Dilaw ya ing bituin king larawan. – The star in the picture is yellow.",
  "Maitim ya ing bag ku at maragul ya. – My bag is black and big.",
  "Maliit ya ing asul a kahun. – The blue box is small.",
  "Maragul a mesa – Big table",
  "Maliit a bula – Small ball",
  "Mahabang lapis – Long pencil",
  "Maikling guhit – Short line",
  "Malapad a pintu – Wide door",
  "Makitid a dalan – Narrow road",
  "Maragul ya ing mesa mi. – Our table is big.",
  "Maliit ya ing lapis ku. – My pencil is small.",
  "Mahaba ya ing ruler ku. – My ruler is long.",
];

// Not marked in the document, but worth checking too.
export const kapampanganLesson7Notes: string[] = [
  'Introduction: "Keng Kapampangan, ding kulay ila ding kulay, at ding hugis ila ding hugis." reads as "colors are colors, shapes are shapes" — kept as written (the Tagalog says colors are called mga kulay and shapes mga hugis).',
  'Vocabulary: "Maitim" is given as both Black (Common Colors) and Dark-colored (Shades).',
  'Speaking: "Dilaw ing kulay ning lapis ku." has no English in the document; "My pencil is yellow." is inferred from "Dilaw ya ing lapis ku."',
  'Speaking: "Bilog ing hugis ning orasan." has no English in the document; "The clock is round." is inferred from "Bilog ya ing orasan."',
];

// 4. Vocabulary
const expressionGroups: LessonExpressionGroup[] = [
  {
    title: "A. Common Colors",
    intro: [
      // Spelling aligned to speaker (Nov 24); was "Berde"
      "Asul and bughaw are both used for blue. Berdi and luntian are both used for green.",
      "Some color names have different everyday and formal or literary uses.",
    ],
    items: words([
      ["Malutu", "Red", "ma-lu-tu", require("../../assets/audio/kapampangan/Malutu.m4a")],
      ["Asul", "Blue", "A-sul", require("../../assets/audio/kapampangan/Asul.m4a")],
      ["Bughaw", "Blue", "BUG-haw"],
      ["Dilu", "Yellow", "di-LU", require("../../assets/audio/kapampangan/Dilu.m4a")],
      // Spelling aligned to speaker (Nov 24); was "Berde"
      ["Berdi", "Green", "BER-de"],
      ["Luntian", "Green", "lun-TI-an"],
      ["Maitim", "Black", "ma-I-tim"],
      ["Puti", "White", "PU-ti"],
      ["Kahel", "Orange", "KA-hel"],
      ["Lila", "Purple", "LI-la"],
      ["Rosas", "Pink", "RO-sas"],
      ["Kayumanggi", "Brown", "ka-yu-MANG-gi"],
      ["Abu", "Gray", "A-bu"],
      ["Ginto / Bulawan", "Gold", "GIN-to / bu-LA-wan"],
      ["Pilak", "Silver", "PI-lak"],
    ]),
  },
  {
    title: "B. Shades and Color Descriptions",
    intro: [
      // Spelling aligned to speaker (Nov 24); was "berde"
      "Examples: Mapusyaw a asul – Light blue, Madilim a berdi – Dark green, Matingkad a pula – Bright red, Matingkad a rosas – Bright pink.",
    ],
    items: words([
      ["Mapusyaw", "Light / Pale"],
      ["Madilim", "Dark"],
      ["Matingkad", "Vivid / Bright"],
      ["Malinaw", "Clear"],
      ["Makulay", "Colorful"],
      ["Maputla", "Pale"],
      ["Maitim", "Dark-colored"],
      ["Maputi", "White / Fair-colored, depending on context"],
    ]),
  },
  {
    title: "C. Basic Shapes",
    items: words([
      ["Mabilug", "Circle / Round", "ma-BI-lug", require("../../assets/audio/kapampangan/Mabilug.m4a")],
      // Spelling aligned to speaker (Nov 24); was "Kuwadrado"
      ["Kwadradu", "Square", "ku-wa-DRA-do"],
      ["Parihaba", "Rectangle", "pa-ri-HA-ba"],
      // Spelling aligned to speaker (Nov 24); was "Tatsulok"
      ["Tatsuluk", "Triangle", "tat-SU-lok", require("../../assets/audio/kapampangan/Tatsuluk.m4a")],
      ["Oval", "Oval", "O-val"],
      ["Diyamante", "Diamond", "di-ya-MAN-te"],
      ["Bituin", "Star", "bi-TU-in"],
      ["Pusu", "Heart", "PU-su"],
      ["Gasuklay", "Crescent", "ga-suk-LAY"],
      ["Pentagono", "Pentagon", "pen-ta-GO-no"],
      ["Hexagono", "Hexagon", "hek-sa-GO-no"],
    ]),
  },
  {
    title: "D. Descriptive Vocabulary",
    items: words([
      // Spelling aligned to speaker (Nov 24); was "Kulay"
      ["Kule", "Color"],
      // Spelling aligned to speaker (Nov 24); was "Hugis"
      ["Ugis", "Shape"],
      ["Sukat", "Size / Measurement"],
      ["Maragul", "Big"],
      ["Maliit", "Small"],
      ["Mahaba", "Long"],
      ["Maikli", "Short"],
      ["Malapad", "Wide"],
      ["Makitid", "Narrow"],
      ["Pantay", "Even / Level"],
      ["Makinis", "Smooth"],
      ["Magaspang", "Rough"],
      ["Bagay", "Object / Thing"],
      ["Larawan", "Picture"],
      ["Guhit", "Line / Drawing"],
      ["Disenyo", "Design"],
    ]),
  },
  {
    title: "E. Common Objects and Their Colors or Shapes",
    items: words([
      ["Bula", "Ball"],
      ["Libru", "Book"],
      ["Papel", "Paper"],
      ["Lapis", "Pencil"],
      ["Mesa", "Table"],
      ["Pintu", "Door"],
      ["Bintana", "Window"],
      ["Orasan", "Clock"],
      ["Barya", "Coin"],
      ["Kahun", "Box"],
      ["Bandila", "Flag"],
      ["Bituin", "Star"],
    ]),
  },
];

// 5. Useful Phrases and Sentences
const situationGroups: LessonExpressionGroup[] = [
  {
    title: "A. Asking About Colors",
    items: words([
      // Spelling aligned to speaker (Nov 24); was "kulay"
      ["Nanung kule ini?", "What color is this?"],
      // Spelling aligned to speaker (Nov 24); was "kulay"
      ["Pula ing kule na.", "Its color is red."],
      // Spelling aligned to speaker (Nov 24); was "paburitu", "kulay"
      ["Nanung kule ing paboritu mu?", "What is your favorite color?"],
      // Spelling aligned to speaker (Nov 24); was "Paburitu"
      ["Paboritu ku ing asul.", "My favorite color is blue."],
      // Spelling aligned to speaker (Nov 24); was "berde", "kulay"
      ["Buri ku ing kule berdi.", "I like the color green."],
      ["Atin kang pulang lapis?", "Do you have a red pencil?"],
    ]),
  },
  {
    title: "B. Asking About Shapes",
    items: words([
      // Spelling aligned to speaker (Nov 24); was "hugis"
      ["Nanung ugis ini?", "What shape is this?"],
      // Spelling aligned to speaker (Nov 24); was "hugis"
      ["Bilog ing ugis na.", "Its shape is round."],
      // Spelling aligned to speaker (Nov 24); was "hugis"
      ["Nanu ing ugis ning bula?", "What is the shape of a ball?"],
      // Spelling aligned to speaker (Nov 24); was "Kuwadrado", "hugis"
      ["Kwadradu ing ugis ning kahun.", "The box is square-shaped."],
      [
        // Spelling aligned to speaker (Nov 24); was "tatsulok"
        "Pilan a gilid ing atin ing tatsuluk?",
        "How many sides does a triangle have?",
      ],
    ]),
  },
  {
    title: "C. Describing Objects",
    items: words([
      ["Maragul ya ing pulang bula.", "The red ball is big."],
      ["Maliit ya ing asul a kahun.", "The blue box is small."],
      ["Bilog ya ing orasan.", "The clock is round."],
      ["Parihaba ya ing pintu.", "The door is rectangular."],
      ["Dilaw ya ing lapis ku.", "My pencil is yellow."],
      ["Atin kung maitim a bag.", "I have a black bag."],
    ]),
  },
];

export const kapampanganLesson7: StructuredLesson = {
  lessonId: "kapampangan_7",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 7,
  title: "Colors and Shapes",
  level: "Beginner",
  unit: "Everyday Vocabulary",

  // 3. Lesson Introduction
  intro: [
    // Spelling aligned to speaker (Nov 24); was "hugis", "kulay"
    "Ing kule at ugis bayu la ning aldo-aldo a kapaligiran tamu. Makit tamu la king damit, gamit king eskwela, bale, pamangan, laruan, at aliwang bagay.",
    // Spelling aligned to speaker (Nov 24); was "hugis", "kulay"
    "Keng Kapampangan, ding kule ila ding kule, at ding ugis ila ding ugis.",
    // Spelling aligned to speaker (Nov 24); was "Tatsulok", "Kuwadrado"
    "For example: Pula – Red, Asul – Blue, Dilaw – Yellow, Bilog – Circle, Kwadradu – Square, Tatsuluk – Triangle.",
    "Ing pamag-aral ning salitang ini makatulung king pamaglawe ning bagay at pamagsalita tungkul king nakikit tamu.",
  ],

  // 2. Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify and pronounce common colors in Kapampangan.",
    "Recognize basic geometric shapes using their Kapampangan names.",
    "Describe the colors and shapes of familiar objects.",
    "Ask and answer simple questions about colors and shapes.",
    "Construct basic sentences using descriptive words.",
  ],

  expressionsIntro:
    "Tap the speaker to hear each word. Read each syllable clearly.",
  expressionGroups,

  // 6. Lesson Proper
  languageNotes: [
    {
      title: "A. Identifying Colors",
      body: [
        // Spelling aligned to speaker (Nov 24); was "kulay"
        "To ask about an object's color, use: Nanung kule ini? To answer, use: [Color] ing kule na.",
        "Learners can also place the color before the object when describing it: Pulang bula – Red ball, Asul a bag – Blue bag, Dilaw a lapis – Yellow pencil, Maitim a sapatus – Black shoes.",
      ],
      examples: sentences([
        // Spelling aligned to speaker (Nov 24); was "kulay"
        ["Pula ing kule na.", "Its color is red."],
        // Spelling aligned to speaker (Nov 24); was "kulay"
        ["Dilaw ing kule na.", "Its color is yellow."],
        // Spelling aligned to speaker (Nov 24); was "Berde", "kulay"
        ["Berdi ing kule na.", "Its color is green."],
      ]),
      remember:
        "When a color word comes before a noun, its form may change depending on the ending of the word: Pula + bula = Pulang bula, Asul + bag = Asul a bag, Dilaw + lapis = Dilaw a lapis. The linker a is used between descriptive words and nouns. Words ending in a vowel use -ng instead. (This is the same linker pattern as in Tagalog, with a replacing na.)",
    },
    {
      title: "B. Identifying Shapes",
      body: [
        // Spelling aligned to speaker (Nov 24); was "hugis"
        "To ask about the shape of an object, use: Nanung ugis ini? To answer, use: [Shape] ing ugis na.",
        "Learners should also recognize the basic properties of common shapes.",
      ],
      table: {
        leftHeading: "Shape",
        rightHeading: "Number of sides · Description",
        rows: [
          { left: "Bilog", right: "0 straight sides · Round, with no corners" },
          // Spelling aligned to speaker (Nov 24); was "Tatsulok"
          { left: "Tatsuluk", right: "3 · Three sides and three corners" },
          // Spelling aligned to speaker (Nov 24); was "Kuwadrado"
          { left: "Kwadradu", right: "4 · Four equal sides" },
          { left: "Parihaba", right: "4 · Four sides, with opposite sides equal" },
          { left: "Pentagono", right: "5 · Five sides" },
          { left: "Hexagono", right: "6 · Six sides" },
        ],
      },
      examples: sentences([
        // Spelling aligned to speaker (Nov 24); was "hugis"
        ["Bilog ing ugis na.", "Its shape is round."],
        // Spelling aligned to speaker (Nov 24); was "Kuwadrado", "hugis"
        ["Kwadradu ing ugis na.", "Its shape is square."],
        // Spelling aligned to speaker (Nov 24); was "Tatsulok", "hugis"
        ["Tatsuluk ing ugis na.", "Its shape is triangular."],
      ]),
    },
    {
      title: "C. Describing Objects Using Colors and Shapes",
      examples: sentences([
        [
          // Spelling aligned to speaker (Nov 24); was "hugis"
          "Pula ya ing bula at bilog ing ugis na.",
          "The ball is red and round.",
        ],
        [
          // Spelling aligned to speaker (Nov 24); was "kulay"
          "Parihaba ya ing papel at puti ing kule na.",
          "The paper is rectangular and white.",
        ],
        [
          "Dilaw ya ing bituin king larawan.",
          "The star in the picture is yellow.",
        ],
        ["Maitim ya ing bag ku at maragul ya.", "My bag is black and big."],
        ["Maliit ya ing asul a kahun.", "The blue box is small."],
      ]),
    },
    {
      title: "D. Using Descriptive Words",
      body: [
        "Maragul a mesa – Big table, Maliit a bula – Small ball, Mahabang lapis – Long pencil, Maikling guhit – Short line, Malapad a pintu – Wide door, Makitid a dalan – Narrow road.",
      ],
      examples: sentences([
        ["Maragul ya ing mesa mi.", "Our table is big."],
        ["Maliit ya ing lapis ku.", "My pencil is small."],
        ["Mahaba ya ing ruler ku.", "My ruler is long."],
      ]),
    },
  ],

  situationsTitle: "Useful phrases and sentences",
  situationGroups,

  // 7. Guided Conversations
  conversations: [
    {
      situation: "Conversation 1: Asking About a Favorite Color",
      lines: dialogue([
        [
          "Person A",
          // Spelling aligned to speaker (Nov 24); was "paburitu", "kulay"
          "Nanung kule ing paboritu mu?",
          "What is your favorite color?",
        ],
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        ["Person B", "Paboritu ku ing asul.", "My favorite color is blue."],
        ["Person A", "Nanung dahilan buri mu ing asul?", "Why do you like blue?"],
        [
          "Person B",
          "Uling magaganda ya king mata ku.",
          "Because it looks beautiful to me.",
        ],
        ["Person A", "Buri ku mu ing asul!", "I also like blue!"],
      ]),
    },
    {
      situation: "Conversation 2: Identifying Shapes",
      lines: dialogue([
        // Spelling aligned to speaker (Nov 24); was "hugis"
        ["Person A", "Nanung ugis ini?", "What shape is this?"],
        // Spelling aligned to speaker (Nov 24); was "Tatsulok", "hugis"
        ["Person B", "Tatsuluk ing ugis na.", "It is triangular."],
        [
          "Person A",
          "Pilan a gilid ing atin ya?",
          "How many sides does it have?",
        ],
        ["Person B", "Atin yang atlung gilid.", "It has three sides."],
        ["Person A", "Tutu!", "That's right!"],
      ]),
    },
    {
      situation: "Conversation 3: Describing Objects",
      lines: dialogue([
        ["Person A", "Nanu ing atiu king mesa?", "What is on the table?"],
        [
          "Person B",
          "Atin pulang bula at asul a kahun.",
          "There is a red ball and a blue box.",
        ],
        [
          "Person A",
          // Spelling aligned to speaker (Nov 24); was "hugis"
          "Nanung ugis ning bula?",
          "What is the shape of the ball?",
        ],
        // Spelling aligned to speaker (Nov 24); was "hugis"
        ["Person B", "Bilog ing ugis na.", "It is round."],
        ["Person A", "Nung ing kahun?", "How about the box?"],
        // Spelling aligned to speaker (Nov 24); was "Kuwadrado", "hugis"
        ["Person B", "Kwadradu ing ugis na.", "It is square-shaped."],
      ]),
    },
  ],

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson7.md.
  matchActivity: {
    title: "Matching Type",
    instructions:
      "Match the Kapampangan words in Column A with their English meanings in Column B.",
    // From speaker questionnaire (Nov 24), item #1.
    pairs: [
      { id: "1", term: "Malutu", answer: "Red" },
      { id: "2", term: "Dilu", answer: "Yellow" },
      { id: "3", term: "Asul", answer: "Blue" },
      { id: "4", term: "Mabilug", answer: "Circle" },
      { id: "5", term: "Tatsuluk", answer: "Triangle" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["Square", "Black", "Green"],
  },

  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Nov 24), item #2.
      {
        id: 1,
        prompt: "What is the Kapampangan word for green?",
        options: [
          { key: "A", text: "Malutu" },
          { key: "B", text: "Berdi" },
          { key: "C", text: "Dilu" },
          { key: "D", text: "Matuling" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #3.
      {
        id: 2,
        prompt: "What does maputi mean?",
        options: [
          { key: "A", text: "Black" },
          { key: "B", text: "White" },
          { key: "C", text: "Gray" },
          { key: "D", text: "Brown" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #4.
      {
        id: 3,
        prompt: "What does maragul mean?",
        options: [
          { key: "A", text: "Small" },
          { key: "B", text: "Long" },
          { key: "C", text: "Big" },
          { key: "D", text: "Narrow" },
        ],
        answerKey: "C",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    items: [
      // From speaker questionnaire (Nov 24), item #5.
      {
        id: "1",
        sentence: "Ing kule ning uling ay ________.",
        answer: "Matuling",
        title: "Fill in the Blanks",
        instructions:
          "Complete each sentence using the correct Kapampangan word.",
        wordBank: ["Maputi", "Batuin", "Matuling"],
      },
      // From speaker questionnaire (Nov 24), item #6.
      {
        id: "2",
        sentence: "A square floor tile ________",
        answer: "Kwadradu",
        title: "Fill in the Blanks",
        instructions:
          "Complete each sentence using the correct Kapampangan word.",
        wordBank: ["Batuin", "Kwadradu", "Maputi", "Parikaba"],
      },
    ],
  },

  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Kapampangan: …").
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Kapampangan sentence.",
    items: [
      // From speaker questionnaire (Nov 24), item #7.
      {
        id: "1",
        words: ["ugis", "ing", "niti", "mabilug"],
        answer: ["mabilug", "ing", "ugis", "niti"],
        display: "Mabilug ing ugis niti.",
        meaning: "Its shape is round.",
        distractors: ["kule"],
      },
    ],
  },

  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Nov 24), item #9.
      {
        id: 1,
        prompt: "What does Nanung kule ini? mean?",
        options: [
          { key: "A", text: "What shape is this?" },
          { key: "B", text: "What color is this?" },
          { key: "C", text: "How big is this?" },
          { key: "D", text: "What is this called?" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt: "Which word means purple?",
        options: [
          { key: "A", text: "Kahel" },
          { key: "B", text: "Ubi" },
          { key: "C", text: "Rosas" },
          { key: "D", text: "Abu" },
        ],
        answerKey: "B",
      },
    ],
  },

  // 8. Activity 6: Listening and Pronunciation (Parts A–D). English
  // meanings are from the vocabulary and phrase tables; two are inferred
  // (see kapampanganLesson7Notes).
  // Easy mode keeps one phrase: the speaker questionnaire's item #8. The
  // phrases replaced are in docs/easy-mode-removed/kapampangan-lesson7.md.
  speaking: {
    title: "Listening and Pronunciation",
    instructions: "Listen to the recorded words and repeat them aloud.",
    phrases: [
      // From speaker questionnaire (Nov 24), item #8.
      { id: "1", text: "Nanung ugis ini?", meaning: "What shape is this?" },
    ],
  },

  // 10. Gamification Integration. Same mapping as the Tagalog Lesson 7:
  // color identification = the matching activity; shape identification =
  // the multiple choice, fill-in and arrange exercises.
  // Easy mode: every step earns XP (vocabulary 10, conversation 10, matching
  // 5, exercises 10, speaking 10, assessment 15; total 60). Rows marked
  // "Adjusted for Easy mode" were added or had their XP changed; the original
  // rows are in docs/easy-mode-removed/kapampangan-lesson7.md.
  rewards: {
    items: [
      { section: "vocabulary", label: "Vocabulary Review", xp: 10 },
      // Adjusted for Easy mode
      { section: "match", label: "Color Identification", xp: 5 },
      { section: "sentences", label: "Shape Identification", xp: 10 },
      { section: "conversation", label: "Guided Conversation", xp: 10 },
      // Adjusted for Easy mode
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      // Adjusted for Easy mode
      { section: "assessment", label: "Lesson Assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "Color and Shape Explorer Badge",
      description:
        "Unlock this badge after successfully completing the lesson assessment with a score of at least 70%.",
    },
    completionRequirement:
      "Finish the vocabulary review, complete the practice activities, and obtain at least 70% in the lesson assessment. Learners who do not reach the passing score may review the lesson and retake the assessment.",
  },
};
