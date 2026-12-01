import {
  LessonExpressionGroup,
  StructuredLesson,
} from "../../types/structuredLesson";
import {
  dialogue,
  sentences,
  words,
} from "./lessonHelpers";

// Kapampangan Lesson 5 — copied from "Kapampangan_Lesson_5.docx", a
// translation of the Tagalog Lesson 5. Per the document, the family words
// and sentences are working translations, not checked by a native
// speaker. Instructions, activities and the assessment keep the
// document's English.
//
// The document marks the least certain phrases "(?)". The marks are left
// out of what learners see; the phrases are listed in
// kapampanganReviewItems below.

// Phrases the document marks "(?)", exactly as written (without the mark).
export const kapampanganReviewItems: string[] = [
  // 3. Lesson Introduction
  "Maragul ya ing papel ning pamilya king kultura at aldo-aldo a pamagsalita. Madalas pamagsalitaan ning tau ding magulang, kapatad, apu, kamag-anak, at aliwang kayabe king pamilya istung magpakilala ya o magkuwenta ning karanasan.",
  "Ima – Mother",
  "Tatang – Father",
  "Apung lalaki – Grandfather",
  "Apung babai – Grandmother",
  // 4. Vocabulary
  "Ima",
  "Inang",
  "Tatang",
  "Ama",
  "Magulang",
  "Ding magulang",
  "Ima and tatang are commonly used in everyday conversations.",
  "Inang and ama are also used for mother and father, often in more formal contexts.",
  "Apung lalaki",
  "Apung babai",
  "Apu",
  "Pinsan",
  "Pamangkin",
  "Pamangkin a lalaki",
  "Pamangkin a babai",
  "Biyenan",
  "Bayaw",
  "Hipag",
  "Manugang",
  "Magulang at anak",
  "Panganay",
  "Gitnang anak",
  "Nag-iisang anak",
  "Bahagi ning pamilya",
  "Kayabe king pamilya",
  "Ibig ku ing pamilya ku. – I love my family.",
  "Maragul ya ing pamilya da. – Their family is big.",
  // 5. Useful Phrases and Sentences
  "Pilan la kayung magkakapatad?",
  "Pilan la ding kapatad mu?",
  "Sinu ya ing bunsu keng kayu?",
  "Sinu ya ing panganay?",
  "Maragul ya ing pamilya ku.",
  "Maliit la mu ing pamilya mi.",
  "Apat kami magkakapatad.",
  "Nag-iisang anak ku.",
  "Aku ing panganay.",
  "Matira kami king Angeles City.",
  "Mabait ding magulang ku.",
  "Masaya kami a magkayabe.",
  // 6. Lesson Proper
  "Kapampangan has specific words for a person's position among siblings.",
  "Pangadwa",
  "Pangatlu",
  "Pang-apat",
  "Aku ing panganay keng magkakapatad mi. – I am the eldest among our siblings.",
  "Pangadwa ku keng apat a magkakapatad. – I am the second of four siblings.",
  "Ya ing bunsu king pamilya da. – He/She is the youngest in their family.",
  "Mabait ya ing ima ku. – My mother is kind.",
  "Atiu ya king bale ing kuya mu. – Your older brother is at home.",
  "Masaya ya ing pamilya mi. – Our family is happy.",
  "Use Atin ka bang ... ? to ask whether someone has a particular family member.",
  "Ing lagyu ku i Ana. Maragul ya ing pamilya ku. Atin kung ima, tatang, metung a kuya, at metung a ate. Aku ing bunsu keng magkakapatad mi. Mabait at masaya ya ing pamilya ku.",
];

// Not marked in the document, but worth checking too.
export const kapampanganLesson5Notes: string[] = [
  'Activity 4 item 4: the tiles are "kapatad / ba / atin / ka" but the answer key is "Atin ka bang kapatad?", so the tile "ba" is shown as "bang".',
  'Activity 3 item 1 reads "Ing inang at ama ya ding mag ____." with the answer "Magulang" (kept as written).',
  "Activity 5: the word bank is lowercase, so the answers use the word bank's spelling; the answer key capitalizes them.",
  'Conversation 3 uses "ding apu mu" for "your grandparents", while the vocabulary gives Apu = Grandchild (kept as written).',
  'Speaking: "Aku ing bunsu king pamilya mi." has no English in the document; "I am the youngest in our family." is inferred.',
  'Speaking: "Matira kami a kayabe ding apu mi." has no English in the document; "We live with our grandparents." is inferred from the Tagalog lesson.',
];

// 4. Vocabulary
const expressionGroups: LessonExpressionGroup[] = [
  {
    title: "A. Immediate Family Members",
    intro: [
      "Ima and tatang are commonly used in everyday conversations. Inang and ama are also used for mother and father, often in more formal contexts.",
      "Kapatad is a general word for a sibling. It does not tell whether the sibling is male or female.",
      // Spelling aligned to speaker (Nov 24); was "kuya"
      "Ate refers to an older sister, while koya refers to an older brother. These terms are also commonly used as respectful forms of address for older people.",
    ],
    items: words([
      ["Pamilya", "Family", "pa-MIL-ya"],
      ["Ima", "Mother / Mom", "I-ma", require("../../assets/audio/kapampangan/Ima.m4a")],
      ["Inang", "Mother", "I-nang"],
      ["Tatang", "Father / Dad", "TA-tang"],
      ["Ama", "Father", "A-ma"],
      ["Pengari", "Parent", "pe-nga-ri", require("../../assets/audio/kapampangan/Pengari.m4a")],
      ["Ding magulang", "Parents", "ding ma-GU-lang"],
      ["Anak", "Child / Son / Daughter", "A-nak"],
      ["Anak a lalaki", "Son", "A-nak a la-LA-ki"],
      ["Anak a babai", "Daughter", "A-nak a ba-BA-i"],
      ["Kapatad", "Sibling / Brother / Sister", "ka-PA-tad"],
      ["Ate", "Older sister", "A-te"],
      // Spelling aligned to speaker (Nov 24); was "Kuya"
      ["Koya", "Older brother", "KU-ya", require("../../assets/audio/kapampangan/Koya.m4a")],
      ["Bunsu", "Youngest child / Sibling", "BUN-su", require("../../assets/audio/kapampangan/Bunsu.m4a")],
      ["Asawa", "Spouse", "a-SA-wa"],
      ["Asawang lalaki", "Husband", "a-SA-wang la-LA-ki"],
      ["Asawang babai", "Wife", "a-SA-wang ba-BA-i"],
    ]),
  },
  {
    title: "B. Extended Family Members",
    items: words([
      ["Apung lalaki", "Grandfather", "A-pung la-LA-ki"],
      ["Apung babai", "Grandmother", "A-pung ba-BA-i", require("../../assets/audio/kapampangan/Apung babai.m4a")],
      ["Apu", "Grandchild", "A-pu"],
      ["Tiyu / Tito", "Uncle", "TI-yu / TI-to"],
      ["Tiya / Tita", "Aunt", "TI-ya / TI-ta"],
      ["Pinsan", "Cousin", "PIN-san", require("../../assets/audio/kapampangan/Pinsan.m4a")],
      ["Pamangkin", "Niece / Nephew", "pa-MANG-kin"],
      ["Pamangkin a lalaki", "Nephew", "pa-MANG-kin a la-LA-ki"],
      ["Pamangkin a babai", "Niece", "pa-MANG-kin a ba-BA-i"],
      ["Biyenan", "Parent-in-law", "bi-YE-nan"],
      ["Bayaw", "Brother-in-law", "ba-YAW"],
      ["Hipag", "Sister-in-law", "HI-pag"],
      ["Manugang", "Son-in-law / Daughter-in-law", "ma-NU-gang"],
    ]),
  },
  {
    title: "C. Family Relationship Vocabulary",
    items: words([
      ["Kamag-anak", "Relative"],
      ["Magkapatad", "Siblings"],
      ["Mag-asawa", "Married couple / Spouses"],
      ["Magulang at anak", "Parent and child"],
      ["Magkakapatad", "Brothers and sisters / Siblings"],
      // Spelling aligned to speaker (Nov 24); was "Panganay"
      ["Pangane", "Eldest child"],
      ["Gitnang anak", "Middle child"],
      ["Bunsu", "Youngest child", undefined, require("../../assets/audio/kapampangan/Bunsu.m4a")],
      ["Nag-iisang anak", "Only child"],
      ["Bahagi ning pamilya", "Part of the family"],
      ["Kayabe king pamilya", "Included in the family"],
    ]),
  },
];

// 5. Useful Phrases and Sentences
const situationGroups: LessonExpressionGroup[] = [
  {
    title: "A. Introducing Family Members",
    items: words([
      ["Oyni ing ima ku.", "This is my mother."],
      ["Oyni ing tatang ku.", "This is my father."],
      ["Oyni ing ate ku.", "This is my older sister."],
      // Spelling aligned to speaker (Nov 24); was "kuya"
      ["Oyni ing koya ku.", "This is my older brother."],
      ["Oyni ing bunsu mi.", "This is our youngest child or sibling."],
      ["Ila ing pamilya ku.", "They are my family."],
      ["Oyni ding kapatad ku.", "These are my siblings."],
    ]),
  },
  {
    title: "B. Asking About Someone's Family",
    items: words([
      [
        "Pilan la kayung magkakapatad?",
        "How many siblings are there in your family?",
      ],
      ["Atin kang kapatad?", "Do you have any siblings?"],
      ["Pilan la ding kapatad mu?", "How many siblings do you have?"],
      // Spelling aligned to speaker (Nov 24); was "kuya"
      ["Atin kang koya?", "Do you have an older brother?"],
      ["Atin kang ate?", "Do you have an older sister?"],
      ["Sinu ya ing bunsu keng kayu?", "Who is the youngest among you?"],
      // Spelling aligned to speaker (Nov 24); was "panganay"
      ["Sinu ya ing pangane?", "Who is the eldest?"],
      // Spelling aligned to speaker (Nov 24); was "Kumusta"
      ["Comusta ya ing pamilya mu?", "How is your family?"],
    ]),
  },
  {
    title: "C. Describing Your Family",
    items: words([
      ["Maragul ya ing pamilya ku.", "My family is big."],
      ["Maliit la mu ing pamilya mi.", "Our family is small."],
      ["Apat kami magkakapatad.", "There are four siblings in our family."],
      ["Nag-iisang anak ku.", "I am an only child."],
      // Spelling aligned to speaker (Nov 24); was "panganay"
      ["Aku ing pangane.", "I am the eldest."],
      ["Aku ing bunsu.", "I am the youngest."],
      ["Matira kami king Angeles City.", "We live in Angeles City."],
      ["Mabait ding magulang ku.", "My parents are kind."],
      ["Masaya kami a magkayabe.", "We are happy together."],
    ]),
  },
];

export const kapampanganLesson5: StructuredLesson = {
  lessonId: "kapampangan_5",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 5,
  title: "Family Members and Relationships",
  level: "Beginner",
  unit: "Everyday Vocabulary",

  // 3. Lesson Introduction
  intro: [
    "Maragul ya ing papel ning pamilya king kultura at aldo-aldo a pamagsalita. Madalas pamagsalitaan ning tau ding magulang, kapatad, apu, kamag-anak, at aliwang kayabe king pamilya istung magpakilala ya o magkuwenta ning karanasan.",
    "Keng Kapampangan, atin aliwang lagyu para king miyembru ning pamilya, depende king relasyun at minsan king edad.",
    // Spelling aligned to speaker (Nov 24); was "Kuya"
    "For example: Ima – Mother, Tatang – Father, Ate – Older sister, Koya – Older brother, Bunsu – Youngest child or sibling, Apung lalaki – Grandfather, Apung babai – Grandmother.",
    // Spelling aligned to speaker (Nov 24); was "mag-aral"
    "Keng leksyun a ini, magpraktis ding magaral a gamitan ding salitang ini at gumawa ning simple a pamagsalita tungkul king pamilya da.",
  ],

  // 2. Learning Objectives
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common family members using their Kapampangan names.",
    "Understand the differences between immediate and extended family relationships.",
    "Use possessive words such as ku, mu, and na when talking about family members.",
    "Introduce and describe their family using simple Kapampangan sentences.",
    "Participate in short conversations about family members and relationships.",
  ],

  expressionsIntro:
    "Tap the speaker to hear each word. Read each syllable clearly.",
  expressionGroups,

  // 4D. Possessive Words and 6. Lesson Proper
  languageNotes: [
    {
      title: "Possessive Words",
      body: [
        "These words help learners express who a family member belongs to or is related to.",
      ],
      table: {
        leftHeading: "Kapampangan",
        rightHeading: "English (example)",
        rows: [
          { left: "Ku", right: "My (Ima ku – My mother)" },
          { left: "Mu", right: "Your (Tatang mu – Your father)" },
          { left: "Na", right: "His / Her (Ate na – His/Her older sister)" },
          {
            left: "Mi",
            right: "Our, excluding the listener (Pamilya mi – Our family)",
          },
          {
            left: "Tamu",
            right: "Our, including the listener (Pamilya tamu – Our family)",
          },
          { left: "Da", right: "Their (Bale da – Their house)" },
        ],
      },
      examples: sentences([
        ["Ibig ku ing pamilya ku.", "I love my family."],
        // Spelling aligned to speaker (Nov 24); was "Kumusta"
        ["Comusta ya ing pamilya mu?", "How is your family?"],
        ["Maragul ya ing pamilya da.", "Their family is big."],
      ]),
      remember:
        "Mi is used when the person being spoken to is not included. Tamu is used when the person being spoken to is included.",
    },
    {
      title: "A. Identifying Family Members",
      body: [
        "Learners should understand the basic family relationships before using them in sentences.",
        // Spelling aligned to speaker (Nov 24); was "Kuya"
        "Example family structure: Grandparents: Apung lalaki and Apung babai. Parents: Ima and Tatang. Children: Ate, Koya, and Bunsu.",
        "A family may have different structures and sizes. Not every family has the same number of parents, children, or relatives.",
      ],
      examples: sentences([
        ["Si Ana ing ima ku.", "Ana is my mother."],
        ["Si Pedro ing tatang ku.", "Pedro is my father."],
        ["Si Maria ing ate ku.", "Maria is my older sister."],
        // Spelling aligned to speaker (Nov 24); was "kuya"
        ["Si Juan ing koya ku.", "Juan is my older brother."],
        ["Si Ben ing bunsu mi.", "Ben is the youngest in our family."],
      ]),
    },
    {
      title: "B. Understanding Family Positions",
      body: [
        "Kapampangan has specific words for a person's position among siblings.",
      ],
      table: {
        leftHeading: "Kapampangan",
        rightHeading: "English",
        rows: [
          // Spelling aligned to speaker (Nov 24); was "Panganay"
          { left: "Pangane", right: "Eldest" },
          { left: "Pangadwa", right: "Second" },
          { left: "Pangatlu", right: "Third" },
          { left: "Pang-apat", right: "Fourth" },
          { left: "Bunsu", right: "Youngest" },
        ],
      },
      examples: sentences([
        [
          // Spelling aligned to speaker (Nov 24); was "panganay"
          "Aku ing pangane keng magkakapatad mi.",
          "I am the eldest among our siblings.",
        ],
        [
          "Pangadwa ku keng apat a magkakapatad.",
          "I am the second of four siblings.",
        ],
        [
          "Ya ing bunsu king pamilya da.",
          "He/She is the youngest in their family.",
        ],
      ]),
    },
    {
      title: "C. Using Possessive Words",
      body: [
        "Possessive words are used to show ownership or relationships.",
        "Pattern: Family member + possessive word. Ima ku – My mother, Tatang mu – Your father, Kapatad na – His/Her sibling, Apung lalaki mi – Our grandfather, Pinsan da – Their cousin.",
      ],
      examples: sentences([
        ["Mabait ya ing ima ku.", "My mother is kind."],
        // Spelling aligned to speaker (Nov 24); was "kuya"
        ["Atiu ya king bale ing koya mu.", "Your older brother is at home."],
        ["Estudyante ya ing kapatad na.", "His/Her sibling is a student."],
        ["Masaya ya ing pamilya mi.", "Our family is happy."],
      ]),
    },
    {
      title: "D. Asking and Answering About Siblings",
      body: [
        "Use Atin ka bang ... ? to ask whether someone has a particular family member.",
      ],
      examples: sentences([
        [
          "Atin kang kapatad? – Wa, atin kung adwang kapatad.",
          "Do you have siblings? Yes, I have two siblings.",
        ],
        [
          // Spelling aligned to speaker (Nov 24); was "kuya"
          "Atin kang koya? – Alang koya ku, pero atin kung ate.",
          "Do you have an older brother? I don't have an older brother, but I have an older sister.",
        ],
        [
          "Pilan la kayung magkakapatad? – Atlu kami magkakapatad.",
          "How many siblings are there in your family? There are three of us.",
        ],
      ]),
    },
    {
      title: "E. Describing Your Family",
      body: [
        "Learners can combine family vocabulary and descriptive words to introduce their families.",
      ],
      examples: sentences([
        [
          // Spelling aligned to speaker (Nov 24); was "kuya"
          "Ing lagyu ku i Ana. Maragul ya ing pamilya ku. Atin kung ima, tatang, metung a koya, at metung a ate. Aku ing bunsu keng magkakapatad mi. Mabait at masaya ya ing pamilya ku.",
          "My name is Ana. I have a big family. I have a mother, father, one older brother, and one older sister. I am the youngest among our siblings. My family is kind and cheerful.",
        ],
      ]),
    },
  ],

  situationsTitle: "Useful phrases and sentences",
  situationGroups,

  // 7. Guided Conversations
  conversations: [
    {
      situation: "Conversation 1: Asking About Family",
      lines: dialogue([
        ["Person A", "Atin kang kapatad?", "Do you have siblings?"],
        [
          "Person B",
          "Wa, atin kung adwang kapatad.",
          "Yes, I have two siblings.",
        ],
        // Spelling aligned to speaker (Nov 24); was "kuya"
        ["Person A", "Atin kang koya?", "Do you have an older brother?"],
        [
          "Person B",
          // Spelling aligned to speaker (Nov 24); was "kuya"
          "Wa, atin kung metung a koya at metung a ate.",
          "Yes, I have one older brother and one older sister.",
        ],
        ["Person A", "Ika ba ing bunsu?", "Are you the youngest?"],
        [
          "Person B",
          "Wa, aku ing bunsu keng kami.",
          "Yes, I am the youngest among us.",
        ],
      ]),
    },
    {
      situation: "Conversation 2: Introducing Family Members",
      lines: dialogue([
        [
          "Person A",
          "Sinu ya ing kayabe mu king litrato?",
          "Who is with you in the picture?",
        ],
        ["Person B", "Pamilya ku ila.", "They are my family."],
        ["Person A", "Sinu ya ing keng bandi mu?", "Who is beside you?"],
        ["Person B", "Ing ate ku.", "My older sister."],
        ["Person A", "Masaya naman!", "How nice!"],
        [
          "Person B",
          "Wa, masaya kami a magkayabe.",
          "Yes, we are happy together.",
        ],
      ]),
    },
    {
      situation: "Conversation 3: Talking About Grandparents",
      lines: dialogue([
        [
          "Person A",
          "Malapit ka ba keng ding apu mu?",
          "Are you close to your grandparents?",
        ],
        [
          "Person B",
          "Wa, madalas kung bisitan ya.",
          "Yes, I often visit them.",
        ],
        // Spelling aligned to speaker (Nov 24); was "Nokarin"
        ["Person A", "Nukarin la matira?", "Where do they live?"],
        ["Person B", "Keng probinsya la matira.", "They live in the province."],
        [
          "Person A",
          "Mayap sigurung bisitan ya.",
          "It must be nice to visit them.",
        ],
      ]),
    },
  ],

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson5.md.
  matchActivity: {
    title: "Matching Type",
    instructions:
      "Match the Kapampangan words in Column A with their English meanings in Column B.",
    // From speaker questionnaire (Nov 24), item #1.
    pairs: [
      { id: "1", term: "Ima", answer: "Mother" },
      { id: "2", term: "Koya", answer: "Older brother" },
      { id: "3", term: "Apung babai", answer: "Grandmother" },
      { id: "4", term: "Pinsan", answer: "Cousin" },
      { id: "5", term: "Bunsu", answer: "Youngest child" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["Uncle", "Older sister", "Father"],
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
        prompt: "What is the Kapampangan word for father?",
        options: [
          { key: "A", text: "Ima" },
          { key: "B", text: "Tata" },
          { key: "C", text: "Atsi" },
          { key: "D", text: "Apung babai" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #3.
      {
        id: 2,
        prompt: "What does pangane mean?",
        options: [
          { key: "A", text: "Youngest child" },
          { key: "B", text: "Eldest child" },
          { key: "C", text: "Cousin" },
          { key: "D", text: "Grandparent" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #4. Spelling aligned (Nov
      // 24): "Pisan" → "Pinsan".
      {
        id: 3,
        prompt: "What is the Kapampangan word for grandfather?",
        options: [
          { key: "A", text: "Apung lalaki" },
          { key: "B", text: "Apung babai" },
          { key: "C", text: "Bapa" },
          { key: "D", text: "Pinsan" },
        ],
        answerKey: "A",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    items: [
      // From speaker questionnaire (Nov 24), item #5. Spelling aligned (Nov
      // 24): "Bungsu" → "Bunsu", "Pisan" → "Pinsan".
      // Its distractors "Tiyu" are the earlier Easy distractors (from the
      // lesson), added because the questionnaire's other chips are answers
      // elsewhere in this lesson; to be confirmed by a Kapampangan speaker.
      {
        id: "1",
        sentence: "Ing ima at tata ilang ________.",
        answer: "Pengari",
        title: "Fill in the Blanks",
        instructions:
          "Complete each sentence with the correct Kapampangan word.",
        wordBank: ["Pengari", "Atsi"],
        distractors: ["Tiyu"],
      },
      // From speaker questionnaire (Nov 24), item #6. Spelling aligned (Nov
      // 24): "Bungsu" → "Bunsu", "Pisan" → "Pinsan".
      // Its distractors "Tiyu" are the earlier Easy distractors (from the
      // lesson), added because the questionnaire's other chips are answers
      // elsewhere in this lesson; to be confirmed by a Kapampangan speaker.
      {
        id: "2",
        sentence: "Ing kapatad a babai a mas matwa keka ausan deng ________.",
        answer: "Atsi",
        title: "Fill in the Blanks",
        instructions:
          "Complete each sentence with the correct Kapampangan word.",
        wordBank: ["Pengari", "Atsi"],
        distractors: ["Tiyu"],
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
        words: ["maragul", "pamilya", "ing", "ku"],
        answer: ["maragul", "ing", "pamilya", "ku"],
        display: "Maragul ing pamilya ku.",
        meaning: "My family is big.",
        distractors: ["mu", "da"],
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
        prompt: "What does kapatad mean?",
        options: [
          { key: "A", text: "Parent" },
          { key: "B", text: "Cousin" },
          { key: "C", text: "Sibling" },
          { key: "D", text: "Grandparent" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt: "What does Maganaka la reng pengari ku mean?",
        options: [
          { key: "A", text: "My parents are kind." },
          { key: "B", text: "My siblings are kind." },
          { key: "C", text: "My grandparents are kind." },
          { key: "D", text: "My cousins are kind." },
        ],
        answerKey: "A",
      },
    ],
  },

  // 8. Activity 6: Listening and Pronunciation (Parts A–D). English
  // meanings are from the vocabulary and phrase tables; two are inferred
  // (see kapampanganLesson5Notes).
  // Easy mode keeps one phrase: the speaker questionnaire's item #8. The
  // phrases replaced are in docs/easy-mode-removed/kapampangan-lesson5.md.
  speaking: {
    title: "Listening and Pronunciation",
    instructions: "Listen to the recorded words and repeat them aloud.",
    phrases: [
      // From speaker questionnaire (Nov 24), item #8.
      { id: "1", text: "Ini ing ima ku.", meaning: "This is my mother." },
    ],
  },

  // 10. Gamification Integration. Same mapping as the Tagalog Lesson 5:
  // family relationship practice = the matching activity; sentence
  // construction = the multiple choice, fill-in and arrange exercises.
  // Easy mode: every step earns XP (vocabulary 10, conversation 10, matching
  // 5, exercises 10, speaking 10, assessment 15; total 60). Rows marked
  // "Adjusted for Easy mode" were added or had their XP changed; the original
  // rows are in docs/easy-mode-removed/kapampangan-lesson5.md.
  rewards: {
    items: [
      { section: "vocabulary", label: "Vocabulary Review", xp: 10 },
      // Adjusted for Easy mode
      { section: "match", label: "Family Relationship Practice", xp: 5 },
      { section: "sentences", label: "Sentence Construction", xp: 10 },
      { section: "conversation", label: "Guided Conversation", xp: 10 },
      // Adjusted for Easy mode
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      // Adjusted for Easy mode
      { section: "assessment", label: "Lesson Assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "Family Connector Badge",
      description:
        "Unlock this badge after completing the lesson assessment with a score of at least 70%.",
    },
    completionRequirement:
      "Finish the vocabulary review, complete the practice activities, and obtain at least 70% in the lesson assessment. Learners who do not reach the passing score may review the lesson and retake the assessment.",
  },
};
