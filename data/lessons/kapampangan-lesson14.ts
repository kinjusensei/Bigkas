import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 14 (Intermediate mode: 15 items; pass mark 66%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 2 · Intermediate), copied exactly except for the mechanical fixes
// noted on each item. The English intro, titles and instructions are not
// from the questionnaire.
//
// #1 (Itamu pair), #2 and #15 were held and are now filled from the
// speaker's answers (kapampangan-intermediate-11-items-for-speaker.docx,
// Part B, items 7–9).

export const kapampanganLesson14: StructuredLesson = {
  lessonId: "kapampangan_14",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 14,
  title: "Pronouns and Common Verbs",
  level: "Intermediate",
  unit: "Unit 2 – Grammar and Sentence Construction",

  intro: [
    "Pronouns let you talk about yourself and others without repeating names, and verbs show whether an action is done, ongoing or still to come.",
    "In this lesson you will practice Kapampangan pronouns and common verbs, and how to tell completed, ongoing and contemplated actions apart.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan words before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 2), item #1.
    { term: "Yaku", meaning: "I", audioUrl: require("../../assets/audio/kapampangan/yaku.m4a") },
    { term: "Iya", meaning: "He / She", audioUrl: require("../../assets/audio/kapampangan/iya.m4a") },
    { term: "Ikayu", meaning: "You (plural or respectful singular)", audioUrl: require("../../assets/audio/kapampangan/ikayu.m4a") },
    { term: "Ila", meaning: "They", audioUrl: require("../../assets/audio/kapampangan/Ila.m4a") },
    // Speaker-confirmed (speaker: Itamu = tayo).
    { term: "Itamu", meaning: "We, including the listener", audioUrl: require("../../assets/audio/kapampangan/itamu.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Pronouns",
    instructions: "Match the Kapampangan pronoun with its English meaning.",
    // From speaker questionnaire (Part 2), item #1.
    pairs: [
      { id: "1", term: "Yaku", answer: "I" },
      { id: "2", term: "Iya", answer: "He / She" },
      { id: "3", term: "Ikayu", answer: "You (plural or respectful singular)" },
      { id: "4", term: "Ila", answer: "They" },
      // Speaker-confirmed (speaker: Itamu = tayo). The questionnaire's key
      // paired it with "Ours, including the listener", now a distractor.
      { id: "5", term: "Itamu", answer: "We, including the listener" },
    ],
    // From speaker questionnaire (Part 2): its unused English options, and
    // "Ours, including the listener" (the earlier Itamu meaning).
    distractors: ["Mine", "Our, excluding the listener", "Ours, including the listener"],
  },

  // Multiple choice (5 questions: #2, #3, #4, #5, #6).
  choiceActivity: {
    title: "Choose the Correct Pronoun",
    questions: [
      // From speaker questionnaire (Part 2), item #2, prompt changed on
      // developer's instruction, to confirm by speaker: the first sentence ("Ika at yaku munta kata king
      // aklatan.") is removed because it contained the answer "kata", and
      // the English now reads "You and I will study there." Not yet
      // speaker-confirmed: the speaker left this question blank on the
      // check sheet (item 8).
      {
        id: 1,
        prompt: "Mag-aral ______ karin. (You and I will study there.)",
        options: [
          { key: "A", text: "kami" },
          { key: "B", text: "la" },
          { key: "C", text: "kata" },
          { key: "D", text: "mi" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 2), item #3, prompt changed on
      // developer's instruction, to confirm by speaker: the first sentence
      // ("Yaku at deng kakaluguran ku mako kami, pero e ka kayabe.") is
      // removed because it contained the answer "kami". Options and answer
      // unchanged.
      {
        id: 2,
        prompt: "Mako ______ pota. (My friends and I are leaving, but you are not coming along. We are leaving later.)",
        options: [
          { key: "A", text: "tamu" },
          { key: "B", text: "kami" },
          { key: "C", text: "kayu" },
          { key: "D", text: "ya" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #4.
      {
        id: 3,
        title: "Identify the Verb Aspect",
        prompt: "Mengan kung ugtuan.",
        options: [
          { key: "A", text: "Completed" },
          { key: "B", text: "Ongoing" },
          { key: "C", text: "Contemplated" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 2), item #5.
      {
        id: 4,
        title: "Identify the Verb Aspect",
        prompt: "Mamasa yang libru.",
        options: [
          { key: "A", text: "Completed" },
          { key: "B", text: "Ongoing" },
          { key: "C", text: "Contemplated" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #6.
      {
        id: 5,
        title: "Identify the Verb Aspect",
        prompt: "Munta kami king iskwela bukas.",
        options: [
          { key: "A", text: "Completed" },
          { key: "B", text: "Ongoing" },
          { key: "C", text: "Contemplated" },
        ],
        answerKey: "C",
      },
    ],
  },

  // Arrange the Words (#7, #8, #9). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // Arrange: distractor tile "kami" left out: it is a correct answer of another step in this lesson.
      // From speaker questionnaire (Part 2), item #7.
      {
        id: "1",
        words: ["tuki", "kung", "Malyari"],
        answer: ["Malyari", "kung", "tuki"],
        display: "Malyari kung tuki?",
        meaning: "Can I come along?",
        situation: "Your friends are going to the park on Saturday. Ask if you can join them.",
        distractors: ["tamu", "wari"],
      },
      // From speaker questionnaire (Part 2), item #8.
      {
        id: "2",
        words: ["Nanung", "oras", "tamu", "mako"],
        answer: ["Nanung", "oras", "tamu", "mako"],
        display: "Nanung oras tamu mako?",
        meaning: "What time will we leave?",
        situation: "You’re going on a trip with your friends. Ask what time all of you will leave.",
        distractors: ["nukarin", "la"],
      },
      // From speaker questionnaire (Part 2), item #9.
      {
        id: "3",
        words: ["ing", "ginawa", "king", "proyektu", "Ninu"],
        answer: ["Ninu", "ing", "ginawa", "king", "proyektu"],
        display: "Ninu ing ginawa king proyektu?",
        meaning: "Who made the project?",
        situation: "You’re a teacher looking at a finished class project. Ask who made it.",
        distractors: ["kapilan", "nukarin"],
      },
    ],
  },

  // Speaking (3 phrases: #10, #11, #12).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 2), item #10.
      { id: "1", text: "Nanu ing gagawan mu balang abak?", meaning: "What do you do every morning?" },
      // From speaker questionnaire (Part 2), item #11.
      { id: "2", text: "Gigising kung maranun at magsadya kung almusal.", meaning: "I wake up early and prepare breakfast." },
      // From speaker questionnaire (Part 2), item #12.
      { id: "3", text: "Siyempre! Malyari kang tuki kekami.", meaning: "Of course! You can join us." },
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
        prompt: "Which sentence means “I am eating breakfast”?",
        options: [
          { key: "A", text: "Mengan kung almusal." },
          { key: "B", text: "Mamangan kung almusal." },
          { key: "C", text: "Mangan kung almusal." },
          { key: "D", text: "Matudtud kung almusal." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #14.
      {
        id: 2,
        prompt: "What does “Kanaku ya ing bag a ini” mean?",
        options: [
          { key: "A", text: "This bag is yours." },
          { key: "B", text: "This bag is mine." },
          { key: "C", text: "This bag is theirs." },
          { key: "D", text: "This bag is ours." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 2), item #15, with the options as
      // written. Speaker-confirmed: the answer is "Mi" (option C; the
      // questionnaire's Answer line said "C. Kekami").
      {
        id: 3,
        prompt: "Which pronoun form commonly expresses “our” while excluding the listener?",
        options: [
          { key: "A", text: "Tamu" },
          { key: "B", text: "Kekatamu" },
          { key: "C", text: "Mi" },
          { key: "D", text: "Kekami" },
        ],
        answerKey: "C",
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
