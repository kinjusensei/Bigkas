import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 22 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson22: StructuredLesson = {
  lessonId: "kapampangan_22",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 22,
  title: "Giving Explanations and Reasons",
  level: "Advanced",
  unit: "Unit 1 – Advanced Communication",

  intro: [
    "In this lesson you will practice Kapampangan expressions for explaining ideas and giving reasons.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Bunga niti", meaning: "As a result", audioUrl: require("../../assets/audio/kapampangan/bunga niti.m4a") },
    { term: "Inya pin", meaning: "Therefore", audioUrl: require("../../assets/audio/kapampangan/inya pin.m4a") },
    { term: "King madaling salita", meaning: "In other words", audioUrl: require("../../assets/audio/kapampangan/king madaling salita.m4a") },
    { term: "Bilang pamaglinaw", meaning: "By way of clarification", audioUrl: require("../../assets/audio/kapampangan/bilang pamaglinaw.m4a") },
    { term: "Dagdag pa keni", meaning: "In addition", audioUrl: require("../../assets/audio/kapampangan/dagdag pa keni.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Bunga niti", answer: "As a result" },
      { id: "2", term: "Inya pin", answer: "Therefore" },
      { id: "3", term: "King madaling salita", answer: "In other words" },
      { id: "4", term: "Bilang pamaglinaw", answer: "By way of clarification" },
      { id: "5", term: "Dagdag pa keni", answer: "In addition" },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["Meanwhile", "Because of this", "Likewise", "For example"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "Which sentence uses uling king appropriately?",
        options: [
          { key: "A", text: "E kami mituluy uling king masikan a uran." },
          { key: "B", text: "E kami mituluy uling king minuran." },
          { key: "C", text: "E kami uling king mituluy." },
          { key: "D", text: "Uling king kami minuran." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which statement is an appropriate clarification?",
        options: [
          { key: "A", text: "Ing buri kung sabyan kailangan tamung surian ing impormasyun." },
          { key: "B", text: "E ku na sabyan." },
          { key: "C", text: "Mali ngan ing sinabi mu." },
          { key: "D", text: "Ala kung pakialam." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the Useful Phrases (A. Explaining Why Something Happened and D. Explaining Results)).
      {
        id: 3,
        prompt: "The school program started late because the microphone and speakers stopped working. Which sentence explains what happened?",
        options: [
          { key: "A", text: "Meantala ing programa uling king problema king gamit." },
          { key: "B", text: "Meging matagumpe ing proyektu uling king pamisaup-saup." },
          { key: "C", text: "E ya mekadalo uling atin yang maulagang obra." },
          { key: "D", text: "Miras iti king mas makabang pisasabyan." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the Useful Phrases (B. Explaining How Something Works and D. Explaining Results)).
      {
        id: 4,
        prompt: "You’re teaching a friend how to use a new app and want to give the first step. Which sentence fits?",
        options: [
          { key: "A", text: "Mumuna, kailangang buklat ing aplikasyun." },
          { key: "B", text: "King paralan a ini, mas malagwang mayari ing prosesu." },
          { key: "C", text: "Bunga niti, meging mas maayus ing obra." },
          { key: "D", text: "Kaybat niti, pilinan ing buri mung opsyon." },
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
        situation: "Ana asks why local languages are important to study. Give your reason.",
        sentence: "Maulaga la reni ________ dake la reni ning kekatamung kultura.",
        hint: "because",
        answer: "uling",
        wordBank: ["makanyan mu rin", "uling", "ba", "kabang"],
        meaning: "They are important because they are part of our culture.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        situation: "Ben explained that local languages may slowly disappear if no one uses them. Ana draws the conclusion.",
        sentence: "________ maulagang patuluy tamung gamitan at ituru iti king tutuking henerasyun.",
        hint: "That is why",
        answer: "Inya",
        wordBank: ["Ba", "Inya", "Makanyan mu rin", "Uling"],
        meaning: "That is why it is important to continue using and teaching it to the next generation.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        situation: "Your town opened a free reading center, and since then many residents have used it. Explain the result.",
        sentence: "________, mas dakal a tau reng mekinabang.",
        hint: "Because of this",
        answer: "Uling kaniti",
        wordBank: ["Uling kaniti", "Kabang", "Mumuna", "Makanyan mu rin"],
        meaning: "Because of this, more people benefited.",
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
      // Developer's instruction: distractor "inya" (a correct answer in this lesson) replaced with "kabang" (#6 fill choice).
      {
        id: "1",
        words: ["ku", "ing", "buri", "Mekyabe", "uling", "kagiwan", "subukan", "kanakung", "kung"],
        answer: ["Mekyabe", "ku", "uling", "buri", "kung", "subukan", "ing", "kanakung", "kagiwan"],
        display: "Mekyabe ku uling buri kung subukan ing kanakung kagiwan.",
        meaning: "I joined because I wanted to test my abilities.",
        situation: "Mara asks why you decided to join the competition. Give your reason.",
        distractors: ["kekang", "kabang"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: Added, to confirm (sentence from lesson; situation and distractors added).
      {
        id: "2",
        words: ["gagana", "ing", "kompyuter", "e", "Obat"],
        answer: ["Obat", "e", "gagana", "ing", "kompyuter"],
        display: "Obat e gagana ing kompyuter?",
        meaning: "Why isn’t the computer working?",
        situation: "You switch on the classroom computer, but nothing happens. Ask the technician the reason.",
        distractors: ["makananu", "kapilan"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: Added, to confirm (sentence from lesson; situation and distractors added).
      // Developer's fix: tile "kami" changed to "kaming" (the answer's word).
      {
        id: "3",
        words: ["migdesisyun", "obat", "sangkan", "ing", "nung", "Ini", "manaya", "kaming"],
        answer: ["Ini", "ing", "sangkan", "nung", "obat", "migdesisyun", "kaming", "manaya"],
        display: "Ini ing sangkan nung obat migdesisyun kaming manaya.",
        meaning: "This is the reason why we decided to wait.",
        situation: "Your group didn’t leave when the heavy rain started. Explain that this is why you all chose to stay.",
        distractors: ["kapilan", "meko", "a"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: Added, to confirm (sentence from lesson; situation and distractors added).
      {
        id: "4",
        words: ["kareng", "panggrupu", "ini", "Mayayakit", "obrang"],
        answer: ["Mayayakit", "ini", "kareng", "obrang", "panggrupu"],
        display: "Mayayakit ini kareng obrang panggrupu.",
        meaning: "This can be seen in group activities.",
        situation: "You said students learn teamwork at school. Point out where this can be seen.",
        distractors: ["miyayabe", "alimbawa", "ning"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Medyu kakabahan ku, pero maniwala kung mayap yang pamikatagun ini ba kung mabiasa.", meaning: "I am a little nervous, but I believe this is a good opportunity to learn." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Manaya kung mika bayung karanasan at mabiasa kareng aliwang kalahok.", meaning: "I hope to gain new experiences and learn from the other participants." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Gagana ya ini king pamagkonekta king internet.", meaning: "It works by connecting to the internet." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Alimbawa, malyaring gumamit a larawan king pamanuru.", meaning: "For example, pictures can be used in teaching." },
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
        prompt: "Which sentence correctly explains a reason?",
        options: [
          { key: "A", text: "Masaya ku uling mekapasa ku." },
          { key: "B", text: "Bunga niti uling ku." },
          { key: "C", text: "Alimbawa ku king iksamen." },
          { key: "D", text: "Inya pin uling masaya." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "What does sangkan commonly mean?",
        options: [
          { key: "A", text: "Cause" },
          { key: "B", text: "Opinion" },
          { key: "C", text: "Feeling" },
          { key: "D", text: "Description" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which is the best order for explaining a process?",
        options: [
          { key: "A", text: "Conclusion, example, first step, main idea." },
          { key: "B", text: "First step, next step, following step, final step." },
          { key: "C", text: "Random steps without sequence." },
          { key: "D", text: "Example, unrelated opinion, greeting, conclusion." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "What makes an explanation effective?",
        options: [
          { key: "A", text: "Using complicated words without context." },
          { key: "B", text: "Giving only a conclusion." },
          { key: "C", text: "Presenting a clear idea, supporting reasons, examples, and logical organization." },
          { key: "D", text: "Repeating the same sentence several times." },
        ],
        answerKey: "C",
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
