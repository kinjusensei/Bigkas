import { StructuredLesson } from "../../types/structuredLesson";

// Kapampangan Lesson 30 (Advanced mode: 20 items; pass mark 75%).
// Every Kapampangan word, sentence and answer is from the speaker
// questionnaire (docs/kapampangan/kapampangan-questionnaire-with-answers.docx,
// Part 3 · Advanced), copied exactly except for the developer's fixes noted
// on each item. The English intro, titles and instructions are not from the
// questionnaire.
//
// Can't be released yet: the reading passage for the assessment (#17–20) is
// held for the speaker (docs/kapampangan/speaker-checklist.md).

export const kapampanganLesson30: StructuredLesson = {
  lessonId: "kapampangan_30",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 30,
  title: "Comprehensive Language Assessment",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",

  intro: [
    "This lesson reviews the Advanced lessons with a comprehensive assessment.",
  ],

  // Vocabulary: only the matching pairs below.
  vocabularyIntro: "Learn these Kapampangan expressions before the activities.",
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "King pamagintindi ku", meaning: "As I understand it", audioUrl: require("../../assets/audio/kapampangan/king pamagintindi ku.m4a") },
    { term: "E mu yan ing dapat ikonsidera.", meaning: "That is not the only thing that should be considered.", audioUrl: require("../../assets/audio/kapampangan/E mu Yan ing dapat ikomsidera.m4a") },
    { term: "Sige mu", meaning: "Go ahead / Keep going", audioUrl: require("../../assets/audio/kapampangan/Sige mu.m4a") },
    { term: "E melambat", meaning: "Before long", audioUrl: require("../../assets/audio/kapampangan/E malambat.m4a") },
    { term: "Pasensya na ka.", meaning: "Excuse me / Please forgive me.", audioUrl: require("../../assets/audio/kapampangan/pasensya naka.m4a") },
  ],

  // Matching (5 pairs): the pairs follow the answer key's letters; the
  // English options it doesn't use are the distractors.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Kapampangan expression with its English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "King pamagintindi ku", answer: "As I understand it" },
      { id: "2", term: "E mu yan ing dapat ikonsidera.", answer: "That is not the only thing that should be considered." },
      { id: "3", term: "Sige mu", answer: "Go ahead / Keep going" },
      { id: "4", term: "E melambat", answer: "Before long" },
      { id: "5", term: "Pasensya na ka.", answer: "Excuse me / Please forgive me." },
    ],
    // From speaker questionnaire (Part 3): its unused English options.
    distractors: ["I have another point.", "Just a moment", "Until next time!", "In other words"],
  },

  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "A stranger asks you where the nearest hospital is. You know the location. What should you say?",
        options: [
          { key: "A", text: "“E ku problema yan.”" },
          { key: "B", text: "“Dumiretsu pu kayu at akit ye ing ospital king wanan.”" },
          { key: "C", text: "“E ka mangutang.”" },
          { key: "D", text: "“Ala kung balu.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Your teacher gives an instruction that you do not understand. What should you say?",
        options: [
          { key: "A", text: "“E ku gawan yan.”" },
          { key: "B", text: "“Malyari yu pu waring ipaliwanag pasibayu ing panutu?”" },
          { key: "C", text: "“Bahala na pu.”" },
          { key: "D", text: "“E ku na buri.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "Your colleague suggests a solution during a meeting. You agree with the idea. What should you say?",
        options: [
          { key: "A", text: "“Alang kabaldugan yan.”" },
          { key: "B", text: "“Sasang-ayun ku king kekayung mungkahi.”" },
          { key: "C", text: "“E ku kailangan yan.”" },
          { key: "D", text: "“E ta na pisasabyan.”" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "You are ordering food at a restaurant. Which expression is most appropriate?",
        options: [
          { key: "A", text: "“Dinan mu kung pamangan.”" },
          { key: "B", text: "“Malyari ku pu waring umorder ning metung a pinggang adobu?”" },
          { key: "C", text: "“Mangan ka na.”" },
          { key: "D", text: "“Ala kung buri.”" },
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
      // From speaker questionnaire (Part 3), item #6. Status: From Lesson 27 (review); English added, to confirm.
      {
        id: "1",
        situation: "Your group’s presentation topics are out of order. Suggest a meeting so everyone can talk about the order.",
        sentence: "King isip ku, kailangan tamung mipulung ________ pisabyan ing pamituki-tuki da reng paksa.",
        hint: "so that",
        answer: "ba tamung",
        wordBank: ["potang", "ba tamung", "pero", "inya"],
        meaning: "In my opinion, we need to hold a meeting so that we can discuss the order of the topics.",
      },
      // From speaker questionnaire (Part 3), item #7. Status: From Lesson 29 (review); English added, to confirm.
      {
        id: "2",
        situation: "Your supervisor asks when the problem with the data program started. It started yesterday afternoon.",
        sentence: "________ pu ini napun ning gatpanapun.",
        hint: "started",
        answer: "Meg-umpisa",
        wordBank: ["Mag-umpisa", "Meg-umpisa", "Mag-umpisa pa"],
        meaning: "It started yesterday afternoon.",
      },
      // From speaker questionnaire (Part 3), item #8.
      {
        id: "3",
        situation: "Your friend asks why the computer isn’t working. You think the power connection is to blame.",
        sentence: "Posibling ________ problema king koneksyun ning kuryenti.",
        hint: "because of",
        answer: "uling king",
        wordBank: ["agyang", "uling king", "inya", "kabang"],
        meaning: "It may be because of a problem with the electrical connection.",
      },
    ],
  },

  // Arrange the Words (4 items: #9–12). The card shows the situation ("What
  // would you say?"); the English meaning shows after the check.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9. Status: From Lesson 27 (review); English added, to confirm.
      {
        id: "1",
        words: ["tamung", "kareng", "tamu", "Ipabalu", "kayabe", "aliwa"],
        answer: ["Ipabalu", "tamu", "kareng", "aliwa", "tamung", "kayabe"],
        display: "Ipabalu tamu kareng aliwa tamung kayabe.",
        meaning: "Let’s inform our other members.",
        situation: "You and Ana have set a group meeting for tomorrow afternoon. Suggest that the two of you tell the rest of the group.",
        distractors: ["reng", "mi", "yu"],
      },
      // From speaker questionnaire (Part 3), item #10. Status: From Lesson 28 (review); English added, to confirm.
      // Developer's fix: tile "metung a" split into "metung" and "a".
      {
        id: "2",
        words: ["Sinilong", "king", "pa", "metung", "a", "ku", "tindahan"],
        answer: ["Sinilong", "ku", "pa", "king", "metung", "a", "tindahan"],
        display: "Sinilong ku pa king metung a tindahan.",
        meaning: "I took shelter in a store first.",
        situation: "Jessa asks what you did when heavy rain caught you on the way home.",
        distractors: ["meko", "bale"],
      },
      // From speaker questionnaire (Part 3), item #11. Status: From Lesson 25 (review); English added, to confirm.
      {
        id: "3",
        words: ["mapilang", "mu", "na", "detalye", "ing", "Aayusan", "ku"],
        answer: ["Aayusan", "ku", "na", "mu", "ing", "mapilang", "detalye"],
        display: "Aayusan ku na mu ing mapilang detalye.",
        meaning: "I am just fixing a few details.",
        situation: "A groupmate asks if your part of the presentation is done. It’s almost finished; only small things are left.",
        distractors: ["yu", "sabla"],
      },
      // From speaker questionnaire (Part 3), item #12.
      {
        id: "4",
        words: ["sangkan", "pa", "aliwang", "ka", "Atin", "waring"],
        answer: ["Atin", "ka", "pa", "waring", "aliwang", "sangkan"],
        display: "Atin ka pa waring aliwang sangkan?",
        meaning: "Do you have another reason?",
        situation: "Your classmate gave one reason for their opinion. Ask whether they have any other reason.",
        distractors: ["ninu", "kami"],
      },
    ],
  },

  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Say each sentence aloud in Kapampangan.",
    phrases: [
      // From speaker questionnaire (Part 3), item #13.
      { id: "1", text: "Magpasalamat ku mu rin kareng taung sinaup kanaku.", meaning: "I am also grateful to the people who helped me." },
      // From speaker questionnaire (Part 3), item #14.
      { id: "2", text: "Kalupa ning pamamasa, makasaup mu rin ing pamanyulat king pamag-aral.", meaning: "Like reading, writing also helps in learning." },
      // From speaker questionnaire (Part 3), item #15.
      { id: "3", text: "Kabang magsadya la reng mestra, aayusan da naman deng estudyanti ing silid.", meaning: "While the teachers are preparing, the students are arranging the room." },
      // From speaker questionnaire (Part 3), item #16.
      { id: "4", text: "Nung ating tenam, ating pupulan.", meaning: "Whatever is planted will eventually be harvested." },
    ],
  },

  // Lesson assessment (4 questions: #17–20). Pass mark 75% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 75,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "Nanu ing pun a layunin ning obrang pangkomunidad?",
        options: [
          { key: "A", text: "Magdaus a ligligan." },
          { key: "B", text: "Makasaup king pamanatili ning kalinisan king lugar." },
          { key: "C", text: "Mitalakad a bayung iskwela." },
          { key: "D", text: "Magsadya para king iksamen." },
        ],
        answerKey: "B",
        title: "Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        // HELD: the Kapampangan passage "Metung a Makabuluhang Karanasan" is
        // not in the questionnaire (docs/kapampangan/l30-passage-for-speaker.md).
        // No passage is shown until the speaker translates it.
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "Obat meging masakit ing obra king umpisa?",
        options: [
          { key: "A", text: "Alang dinatang a estudyanti." },
          { key: "B", text: "Mapali ing panaun at dakal a basura." },
          { key: "C", text: "Alang sapat a silid-aralan." },
          { key: "D", text: "E la pepaintulutan maglinis." },
        ],
        answerKey: "B",
        title: "Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        // HELD: the Kapampangan passage "Metung a Makabuluhang Karanasan" is
        // not in the questionnaire (docs/kapampangan/l30-passage-for-speaker.md).
        // No passage is shown until the speaker translates it.
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Nanu ing meging resulta ning karelang pamisaup-saup?",
        options: [
          { key: "A", text: "Meging mas marinat ing lugar." },
          { key: "B", text: "Meging malinis at maayus ing kapaligiran." },
          { key: "C", text: "Tinuknang la reng karelang obra." },
          { key: "D", text: "Minaliwa la reng residente." },
        ],
        answerKey: "B",
        title: "Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        // HELD: the Kapampangan passage "Metung a Makabuluhang Karanasan" is
        // not in the questionnaire (docs/kapampangan/l30-passage-for-speaker.md).
        // No passage is shown until the speaker translates it.
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Nanu ing abalu da reng estudyanti king kapupusan ning obra?",
        options: [
          { key: "A", text: "Deng maragul mu a proyektu reng makasaup king komunidad." },
          { key: "B", text: "E maulaga ing pamisaup-saup." },
          { key: "C", text: "Agyang simpleng pamisaup-saup malyaring mika positibung epektu." },
          { key: "D", text: "E kailangang ingatan ing kapaligiran." },
        ],
        answerKey: "C",
        title: "Reading Comprehension",
        instructions: "Read the passage carefully and answer the questions.",
        // HELD: the Kapampangan passage "Metung a Makabuluhang Karanasan" is
        // not in the questionnaire (docs/kapampangan/l30-passage-for-speaker.md).
        // No passage is shown until the speaker translates it.
      },
    ],
  },

  // Every step earns XP; total 100.
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete Vocabulary Learning", xp: 10 },
      { section: "match", label: "Complete the Matching Activity", xp: 10 },
      { section: "sentences", label: "Complete Practice Activities", xp: 25 },
      { section: "speaking", label: "Complete Speaking Practice", xp: 20 },
      { section: "assessment", label: "Pass Lesson Assessment", xp: 35 },
    ],
    total: 100,
  },
};
