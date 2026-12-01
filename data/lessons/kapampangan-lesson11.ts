import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 11 (Intermediate mode: 15 of 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.

export const kapampanganLesson11: StructuredLesson = {
  lessonId: "kapampangan_11",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 11,
  title: "Common Daily Conversations",
  level: "Intermediate",
  unit: "Unit 1 – Everyday Communication",

  intro: [
    "Everyday conversations let people share news, react to what others say, make plans and accept or decline invitations.",
    "In this lesson you will practice common Kapampangan expressions for daily conversations: responding to good and bad news, talking about plans, and keeping a conversation going.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Siyempre", meaning: "Of course", audioUrl: require("../../assets/audio/kapampangan/syrempri.m4a") },
    { term: "Sayang naman", meaning: "That’s unfortunate" },
    { term: "Misan-misan", meaning: "Sometimes" },
    { term: "Maralas", meaning: "Usually", audioUrl: require("../../assets/audio/kapampangan/Maralas.m4a") },
    { term: "King tutuki na mu", meaning: "Maybe next time", audioUrl: require("../../assets/audio/kapampangan/King tutuki namu.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Siyempre", answer: "Of course" },
      { id: "2", term: "Sayang naman", answer: "That’s unfortunate" },
      { id: "3", term: "Misan-misan", answer: "Sometimes" },
      { id: "4", term: "Maralas", answer: "Usually" },
      { id: "5", term: "King tutuki na mu", answer: "Maybe next time" },
    ],
    // From speaker questionnaire (Part 2): its unused English options.
    distractors: ["Always", "Rarely", "Just a moment"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Expression",
    questions: [
      // From speaker questionnaire (Part 2), item #2.
      {
        id: 1,
        prompt: "Your friend tells you that they passed an examination. What would be an appropriate response?",
        options: [
          { key: "A", text: "Sayang naman!" },
          { key: "B", text: "Mayap naman!" },
          { key: "C", text: "E bali na!" },
          { key: "D", text: "Naku!" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #3.
      {
        id: 2,
        prompt: "Your friend tells you something surprising. What can you say?",
        options: [
          { key: "A", text: "Talaga?" },
          { key: "B", text: "Paalam." },
          { key: "C", text: "Salamat." },
          { key: "D", text: "Saguli mu." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        prompt: "You cannot attend an event because you have something important to finish. What is an appropriate response?",
        options: [
          { key: "A", text: "Siyempre, tuki ku." },
          { key: "B", text: "Pasensya na, e ku makatuki." },
          { key: "C", text: "Tara na!" },
          { key: "D", text: "Alang problema." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        prompt: "Your friend asks if you have plans tomorrow, but you have not decided yet. What can you say?",
        options: [
          { key: "A", text: "Atin na kung planu." },
          { key: "B", text: "Ala ku pang planu." },
          { key: "C", text: "Siguradu ku." },
          { key: "D", text: "Bukas na mu." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Identify the Appropriate Response",
        prompt: "Your friend says, “E ku makapunta bukas uling masakit ku.”",
        options: [
          { key: "A", text: "Mayap naman!" },
          { key: "B", text: "Sana kumayap ka agad." },
          { key: "C", text: "Magkanu ing pamasahe?" },
          { key: "D", text: "Tara na!" },
        ],
        answerKey: "B",
      },
    ],
  },

  // Arrange the Words (#7, #8, #9). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 2), item #7.
      {
        id: "1",
        words: ["kata", "Mikit", "Sabadu", "king"],
        answer: ["Mikit", "kata", "king", "Sabadu"],
        display: "Mikit kata king Sabadu.",
        meaning: "See you on Saturday!",
        situation: "You and a friend have agreed to go to the park this weekend. Say you’ll meet on Saturday.",
        distractors: ["pota", "bukas"],
      },
      // Arrange: tiles changed so they build "Dakal kayu waring obra?": added "kayu", "waring" (from the answer); the speaker's other tiles stay as distractors.
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["Dakal", "obra", "kayu", "waring"],
        answer: ["Dakal", "kayu", "waring", "obra"],
        display: "Dakal kayu waring obra?",
        meaning: "Do you have a lot of assignments?",
        situation: "Your friend says they’ve been busy with school. Ask if they have a lot of assignments.",
        distractors: ["parati", "wari", "bihira", "kayung"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["lulub", "ka", "oras", "Nanung"],
        answer: ["Nanung", "oras", "ka", "lulub"],
        display: "Nanung oras ka lulub?",
        meaning: "What time do you go to school?",
        situation: "You’re comparing routines with a classmate. Ask what time they go to school.",
        distractors: ["pilan", "nukarin"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // Spelling (Easy choice): "Komusta ing aldo mu?" → "Comusta ing aldo mu?".
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Comusta ing aldo mu?", meaning: "How is your day?" },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Dakal kung gewa napun.", meaning: "I did many things yesterday." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Buri mung tuki kekami?", meaning: "Would you like to come with us?" },
    ],
  },

  // Lesson assessment (3 questions: #13, #14, #15). Pass mark 66%
  // (2 of 3 correct).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 66,
    questions: [
      // From speaker questionnaire (Part 2), item #13.
      {
        id: 1,
        prompt: "Which sentence means “I wake up early every day”?",
        options: [
          { key: "A", text: "Maranun kung gigising aldo-aldo." },
          { key: "B", text: "Matudtud ku mabilug a aldo." },
          { key: "C", text: "Mag-aral ku balang bengi." },
          { key: "D", text: "Pota kung muli." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "Which expression is used to share an opinion?",
        options: [
          { key: "A", text: "King isip ku…" },
          { key: "B", text: "Saguli mu…" },
          { key: "C", text: "Paalam…" },
          { key: "D", text: "Nukarin ka…" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #15.
      {
        id: 3,
        prompt: "What does “Kaybat” mean?",
        options: [
          { key: "A", text: "Before" },
          { key: "B", text: "After" },
          { key: "C", text: "During" },
          { key: "D", text: "Tomorrow" },
        ],
        answerKey: "B",
      },
    ],
  },

  // Every step earns XP; total 60.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      { section: "match", label: "Complete the Matching Activity", xp: 10 },
      { section: "sentences", label: "Complete Practice Activities", xp: 15 },
      { section: "speaking", label: "Complete Speaking Practice", xp: 10 },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 15 },
    ],
    total: 60,
  },
};
