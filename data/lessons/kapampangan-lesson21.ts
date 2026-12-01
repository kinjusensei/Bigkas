import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 21 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson21: StructuredLesson = {
  lessonId: "kapampangan_21",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 21,
  title: "Expressing Opinions and Feelings",
  level: "Advanced",
  unit: "Unit 1 – Advanced Communication",

  intro: [
    "In this lesson you will practice Kapampangan expressions for giving opinions, sharing feelings and disagreeing politely.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "King isip ku", meaning: "In my opinion", audioUrl: require("../../assets/audio/kapampangan/king isip ku.m4a") },
    { term: "Migaganaka ku", meaning: "I am worried", audioUrl: require("../../assets/audio/kapampangan/migaganaka ku.m4a") },
    { term: "Para kanaku", meaning: "For me / In my view", audioUrl: require("../../assets/audio/kapampangan/para kanaku.m4a") },
    { term: "E ku sang-ayun", meaning: "I disagree", audioUrl: require("../../assets/audio/kapampangan/Eku sang ayun.m4a") },
    { term: "Makanyan man", meaning: "Nevertheless", audioUrl: require("../../assets/audio/kapampangan/makanyan man.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "King isip ku", answer: "In my opinion" },
      { id: "2", term: "Migaganaka ku", answer: "I am worried" },
      { id: "3", term: "Para kanaku", answer: "For me / In my view" },
      { id: "4", term: "E ku sang-ayun", answer: "I disagree" },
      { id: "5", term: "Makanyan man", answer: "Nevertheless" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["You have a point", "I respect your opinion", "On the other hand", "I completely agree"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "Which response demonstrates respectful disagreement?",
        options: [
          { key: "A", text: "Ala kang balu." },
          { key: "B", text: "Mali ngan ing sinabi mu." },
          { key: "C", text: "Rerespetuan ke ing kekang opinyun, pero aliwa ing kanakung panlalawe." },
          { key: "D", text: "E da ka pakiramdaman." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which expression is appropriate when asking someone to explain further?",
        options: [
          { key: "A", text: "Malyari me pang ipaliwanag?" },
          { key: "B", text: "Tuknang ka na." },
          { key: "C", text: "Mali ka." },
          { key: "D", text: "E ke buri ing ideya mu." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the extra “Choose the Most Respectful Response” (item 2, answer inferred)).
      {
        id: 3,
        prompt: "Someone asks why you support a school activity. What should you say?",
        options: [
          { key: "A", text: "Uling mu." },
          { key: "B", text: "Ala kung pakialam." },
          { key: "C", text: "Sang-ayun ku uling makasaup ya ini king pamiyabe-yabe da reng estudyanti." },
          { key: "D", text: "E ku balu." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the Useful Phrases (B. Expressing Feelings and D. Responding to Different Perspectives)).
      {
        id: 4,
        prompt: "You’ve just heard good news about your test result. Which sentence fits?",
        options: [
          { key: "A", text: "Masaya ku king meging resulta." },
          { key: "B", text: "Malungkut ku king melyari." },
          { key: "C", text: "Medyu kakabahan ku tungkul king iksamen." },
          { key: "D", text: "Obat makanyan ing isip mu?" },
        ],
        answerKey: "A",
      },
    ],
  },

  // Fill in the blanks (3 items: #6–8). The situation shows above the
  // sentence; the choices are the speaker's.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // From speaker questionnaire (Part 3), item #6. Status: From lesson; distractors added, to confirm.
      {
        id: "1",
        situation: "Leo says every group member should take part equally. You agree and say what makes group work meaningful.",
        sentence: "Atin kang puntu. Mas maging makabuluhan ing obra ________ ing balang metung atin yang ambag.",
        hint: "when",
        answer: "potang",
        wordBank: ["agyang", "inya", "potang", "pero"],
        meaning: "You have a point. The activity becomes more meaningful when everyone contributes.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        situation: "Carla says finishing your project must have been tiring. Agree, and say it was worth it.",
        sentence: "Wa, ________ sulit naman ing sablang pamagsikap ku.",
        hint: "but",
        answer: "pero",
        wordBank: ["uling", "ba", "pero", "inya"],
        meaning: "Yes, but all my efforts were worth it.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        situation: "Your class wants to adopt a plan right away, but you think it still has some problems. Disagree and give your reason.",
        sentence: "E ku sang-ayun ________ atin pang mapilang problema.",
        hint: "because",
        answer: "uling",
        wordBank: ["agyang", "alimbawa", "uling", "inya"],
        meaning: "I disagree because there are still some problems.",
      },
    ],
  },

  // Arrange the Words (4 items: #9–12). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9. Status: From lesson; distractors added, to confirm.
      {
        id: "1",
        words: ["kekayung", "saup", "ku", "king", "Pasalamat"],
        answer: ["Pasalamat", "ku", "king", "kekayung", "saup"],
        display: "Pasalamat ku king kekayung saup.",
        meaning: "I am grateful for your help.",
        situation: "Your teachers stayed after class to help you prepare for a contest. Thank them.",
        distractors: ["kekang", "karelang"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        words: ["ning", "Manaya", "bage", "kung", "bayung", "mabiasa"],
        answer: ["Manaya", "kung", "mabiasa", "ning", "bayung", "bage"],
        display: "Manaya kung mabiasa ning bayung bage.",
        meaning: "I am excited to learn something new.",
        situation: "Tomorrow you start a new class, and you can’t wait. Tell your friend how you feel.",
        distractors: ["lumang", "kakabahan"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; distractors added, to confirm.
      // Developer's instruction: distractor "pero" (a correct answer in this lesson) replaced with "agyang" (#6 and #8 fill choice).
      {
        id: "3",
        words: ["makaapektu", "Maulaga", "ini", "uling", "kekatamung", "king", "ini", "paindulutan"],
        answer: ["Maulaga", "ini", "uling", "makaapektu", "ini", "king", "kekatamung", "paindulutan"],
        display: "Maulaga ini uling makaapektu ini king kekatamung paindulutan.",
        meaning: "This is important because it affects our future.",
        situation: "Your class is discussing caring for the environment. Say why the topic matters to everyone.",
        distractors: ["agyang", "inya"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; distractors added, to confirm.
      // Developer's fix: tile "a" added (it is in the answer).
      {
        id: "4",
        words: ["dakal", "malyaring", "estudyanti", "makinabang", "Mas", "reng", "a"],
        answer: ["Mas", "dakal", "reng", "estudyanti", "a", "malyaring", "makinabang"],
        display: "Mas dakal reng estudyanti a malyaring makinabang.",
        meaning: "More students could benefit.",
        situation: "Your class agrees to mix online and in-person lessons. Say why the plan is good for students.",
        distractors: ["ku", "ditak"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "King isip ku, mayap yang ideya ini.", meaning: "In my opinion, this is a good idea." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Nung yaku ing kutnan mu, pilinan ke ing mumunang opsyon.", meaning: "If you ask me, I would choose the first option." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Aintindyan ke ing kekang puntu.", meaning: "I understand your point." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Masaya at mayan ing panamdaman ku.", meaning: "I feel happy and relieved." },
    ],
  },

  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "Which sentence expresses a feeling?",
        options: [
          { key: "A", text: "King isip ku, maulaga ing edukasyun." },
          { key: "B", text: "Ing Pilipinas metung yang kapuluan." },
          { key: "C", text: "Kakabahan ku king iksamen." },
          { key: "D", text: "Maniwala ku king kaulagan ning amanu." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which expression introduces a personal belief?",
        options: [
          { key: "A", text: "Maniwala ku na…" },
          { key: "B", text: "Malungkut ku." },
          { key: "C", text: "Uling kaniti…" },
          { key: "D", text: "Alimbawa…" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which statement is a fact?",
        options: [
          { key: "A", text: "Mas manyaman ing adobu kesa king sigang." },
          { key: "B", text: "King isip ku, mayap ya ing pelikula." },
          { key: "C", text: "Ing Pilipinas mayayakit ya king Mauling-Aslagang Asya." },
          { key: "D", text: "Makatula ya ing palage." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Which sentence combines an opinion and a reason?",
        options: [
          { key: "A", text: "Masaya ku ngeni." },
          { key: "B", text: "King isip ku, maulaga ing pamamasa uling palawakan na niti ing beluan." },
          { key: "C", text: "Malagu ya ing bale." },
          { key: "D", text: "Malungkut ya napun." },
        ],
        answerKey: "B",
      },
    ],
  },

  // Every step earns XP; total 80.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      { section: "match", label: "Complete the Matching Activity", xp: 10 },
      { section: "sentences", label: "Complete Practice Activities", xp: 25 },
      { section: "speaking", label: "Complete Speaking Practice", xp: 15 },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 20 },
    ],
    total: 80,
  },
};
