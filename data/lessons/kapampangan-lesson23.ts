import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 23 (Advanced mode: 20 items; pass mark 70%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.

export const kapampanganLesson23: StructuredLesson = {
  lessonId: "kapampangan_23",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 23,
  title: "Agreeing and Disagreeing",
  level: "Advanced",
  unit: "Unit 1 – Advanced Communication",

  intro: [
    "In this lesson you will practice Kapampangan expressions for agreeing and disagreeing respectfully.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Makatwiran ya ing kekang paliwanag.", meaning: "Your explanation is reasonable.", audioUrl: require("../../assets/audio/kapampangan/makatwiran ya ing kekang paliwanag.m4a") },
    { term: "Akakit ke ing kekang sangkan.", meaning: "I see your reason.", audioUrl: require("../../assets/audio/kapampangan/akakit ke ing kekang sangkan.m4a") },
    { term: "Atin kung buring idagdag.", meaning: "I would like to add something.", audioUrl: require("../../assets/audio/kapampangan/atin kung buring idagdag.m4a") },
    { term: "Malyari ya muring lawan ini king aliwang paralan.", meaning: "This can also be viewed another way." },
    { term: "Ikokonsidera ke ing kekang opinyun.", meaning: "I am considering your opinion.", audioUrl: require("../../assets/audio/kapampangan/ikokonsidera ke ing kekang opinyun.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Makatwiran ya ing kekang paliwanag.", answer: "Your explanation is reasonable." },
      { id: "2", term: "Akakit ke ing kekang sangkan.", answer: "I see your reason." },
      { id: "3", term: "Atin kung buring idagdag.", answer: "I would like to add something." },
      { id: "4", term: "Malyari ya muring lawan ini king aliwang paralan.", answer: "This can also be viewed another way." },
      { id: "5", term: "Ikokonsidera ke ing kekang opinyun.", answer: "I am considering your opinion." },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["I have another point.", "I understand your perspective", "You make a good point."],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "Which sentence is an example of respectful disagreement?",
        options: [
          { key: "A", text: "E mu balu ing sasabyan mu." },
          { key: "B", text: "Aintindyan ke ing kekang puntu, pero atin kung aliwang panlalawe." },
          { key: "C", text: "E da ka pakiramdaman." },
          { key: "D", text: "Mali ngan ing ideya mu." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3. Status: Added, to confirm (from the extra “Choose the Most Appropriate Response”, item 1; the extra has no answer key).
      {
        id: 2,
        prompt: "Your classmate presents an idea that you completely support. What should you say?",
        options: [
          { key: "A", text: "Ala kung pakialam." },
          { key: "B", text: "Lubus kung sasang-ayun king kekang mungkahi." },
          { key: "C", text: "Mali ya ing ideya mu." },
          { key: "D", text: "E da ka pakiramdaman." },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #4. Status: Added, to confirm (from the extra “Choose the Most Appropriate Response”, item 3; the extra has no answer key).
      {
        id: 3,
        prompt: "Someone asks why you disagree with their suggestion.",
        options: [
          { key: "A", text: "Uling e ku mu buri." },
          { key: "B", text: "E mu aintindyan." },
          { key: "C", text: "E ku sasang-ayun uling atin pang aliwang bage a dapat ikonsidera." },
          { key: "D", text: "Tuknang ka na." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #5. Status: Added, to confirm (from the extra “Choose the Most Appropriate Response”, item 4; the extra has no answer key).
      {
        id: 4,
        prompt: "You do not have enough information to make a decision.",
        options: [
          { key: "A", text: "Siguradung mali yan." },
          { key: "B", text: "E ku pa makapagdesisyun uling kailangan ku pang impormasyun." },
          { key: "C", text: "Lubus kung sasang-ayun." },
          { key: "D", text: "Ala kung pakialam." },
        ],
        answerKey: "B",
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
        situation: "Carlo agrees that technology makes learning easier. Mia adds another advantage.",
        sentence: "Ustu. ________, atin pang aplikasyun a babye interaktibung pamagsane.",
        hint: "In addition",
        answer: "Bukud kaniti",
        wordBank: ["Inya", "Makanyan man", "Bukud kaniti", "Alimbawa"],
        meaning: "That’s right. In addition, there are applications that provide interactive exercises.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        situation: "Your group is deciding how to share the project work. Say the project will go well on one condition: everyone does a part.",
        sentence: "Ustu. Mas maging maayus ing proyektu ________ ing balang metung atin yang ambag.",
        hint: "if",
        answer: "nung",
        wordBank: ["pero", "dapot", "nung", "inya"],
        meaning: "That’s right. The project will be more organized if everyone contributes.",
      },
      // From speaker questionnaire (Part 3), item #8. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        situation: "Ella wants to present in person, but you prefer a recorded video. Give your reason.",
        sentence: "Mas buri ke naman ing recorded video ________ malyari teng i-edit bayu ipasa.",
        hint: "because",
        answer: "uling",
        wordBank: ["ba", "inya", "uling", "pero"],
        meaning: "I prefer a recorded video because we can edit it before submitting it.",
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
        words: ["iisipan", "a", "kata", "keni", "tungkul", "Parehu"],
        answer: ["Parehu", "kata", "a", "iisipan", "tungkul", "keni"],
        display: "Parehu kata a iisipan tungkul keni.",
        meaning: "We think alike about this.",
        situation: "Your classmate shares an idea that is exactly what you had in mind. Say you both think the same.",
        distractors: ["kami", "miyaliwa"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From lesson; distractors added, to confirm.
      {
        id: "2",
        words: ["ing", "mungkahi", "Susuportan", "ke", "kekang"],
        answer: ["Susuportan", "ke", "ing", "kekang", "mungkahi"],
        display: "Susuportan ke ing kekang mungkahi.",
        meaning: "I support your suggestion.",
        situation: "A groupmate proposes meeting every Friday, and you back the idea. Tell them.",
        distractors: ["karelang", "e"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From lesson; distractors added, to confirm.
      {
        id: "3",
        words: ["ing", "panlalawe", "tungkul", "keni", "kekang", "Nanu"],
        answer: ["Nanu", "ing", "kekang", "panlalawe", "tungkul", "keni"],
        display: "Nanu ing kekang panlalawe tungkul keni?",
        meaning: "What is your perspective about this?",
        situation: "A quiet groupmate hasn’t spoken during the discussion. Ask for their view on the topic.",
        distractors: ["kapilan", "ninu"],
      },
      // From speaker questionnaire (Part 3), item #12. Status: From lesson; distractors added, to confirm.
      {
        id: "4",
        words: ["king", "kumbinsidu", "ideyang", "lubus", "ku", "E", "yan", "a"],
        answer: ["E", "ku", "lubus", "a", "kumbinsidu", "king", "ideyang", "yan"],
        display: "E ku lubus a kumbinsidu king ideyang yan.",
        meaning: "I am not entirely convinced by that idea.",
        situation: "A classmate argues that homework should be removed, but you still have doubts. Say so politely.",
        distractors: ["ini", "sasang-ayun"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Ustu ya ing kekang puntu.", meaning: "Your point is correct." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Sasang-ayun ku king ideya, pero atin mapilang bage a dapat ikonsidera.", meaning: "I agree with the idea, but there are some things to consider." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Malyari tamung magtakdang malino obra at iskedyul para king balang metung.", meaning: "We can set clear tasks and schedules for everyone." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Malyari tamung piyabe reng adwang paralan.", meaning: "We can combine both methods." },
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
        prompt: "Which expression communicates partial agreement?",
        options: [
          { key: "A", text: "Sasang-ayun ku king mapilang dake ning sinabi mu." },
          { key: "B", text: "Lubus kung sasang-ayun king sabla." },
          { key: "C", text: "Ala kung pakialam." },
          { key: "D", text: "E ku dimdam." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Which expression is used to ask for someone’s reason?",
        options: [
          { key: "A", text: "Nanu ing basehan ning kekang opinyun?" },
          { key: "B", text: "Komusta ka?" },
          { key: "C", text: "Nukarin ka munta?" },
          { key: "D", text: "Nanung oras na?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which expression introduces an alternative viewpoint?",
        options: [
          { key: "A", text: "King kabilang banda" },
          { key: "B", text: "Mayap a abak" },
          { key: "C", text: "Alang nanuman" },
          { key: "D", text: "Dakal a salamat" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "What is a good way to resolve a disagreement?",
        options: [
          { key: "A", text: "Refuse to listen." },
          { key: "B", text: "Insist that only one person is correct." },
          { key: "C", text: "Find common ground and consider a compromise." },
          { key: "D", text: "Stop communicating." },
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
