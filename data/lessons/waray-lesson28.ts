import { StructuredLesson } from "../../types/structuredLesson";

// Waray Lesson 28 — imported from "Lesson Plan.pdf", pages 1101–1118.
// The Waray and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
// Fields not given by the plan are INFERRED from this lesson's own content and
// listed in docs/waray-inferred-keys.md: situation, usage, example, pronunciation, pattern, match, choice, speaking phrase, respelling, target pitch and mood, example situation, pronunciation tip, completion requirement.
// Advanced mode (20 items; pass mark 70%): the vocabulary, matching,
// multiple choice, fill in the blanks, arrange the words, speaking and
// assessment are from the Waray speaker questionnaire, Part 3 · Advanced
// (docs/waray/waray-advanced-questionnaire.txt), copied exactly except for the
// developer edits noted on each item; each is marked "// From speaker
// questionnaire (Part 3), item #N". The fill and arrange situations are
// developer-written, to confirm. The inferred drafts they replaced are in
// docs/advanced-mode-removed/waray-lesson28.md.

export const warayLesson28: StructuredLesson = {
  lessonId: "waray_28",
  dialect: "waray",
  dialectLabel: "Waray",
  lessonNumber: 28,
  title: "Storytelling and Narration",
  level: "Advanced",
  unit: "Unit 3 – Real-Life Communication",
  estimatedDuration: "45–60 minutes",
  prerequisite: "Lessons 21–27",
  languageVariety: "Contemporary Waray spoken in Western Samar",
  intro: [
    "Storytelling is one of the ways people share experiences, preserve memories, and communicate ideas. People tell stories about their childhood, family, travels, school experiences, community events, and everyday activities.",
    "A good narrative usually contains a beginning, a series of events, and an ending. It may also include descriptions of the people involved, the place where events happened, and the feelings or lessons connected to the experience.",
    "In this lesson, learners will practice narrating events in Waray. They will learn expressions for introducing a story, describing what happened, connecting events, and explaining how a situation ended.",
    "The lesson will also help learners distinguish between describing an ongoing action and narrating an event that has already happened.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify vocabulary and expressions commonly used in storytelling and narration.",
    "Narrate personal experiences and past events in Waray.",
    "Arrange events in a logical and chronological sequence.",
    "Use appropriate connecting words to link events and ideas.",
    "Describe characters, settings, and actions in a short narrative.",
    "Retell a short story while maintaining its main ideas and sequence of events.",
  ],
  // Lesson assessment (4 questions: #17–20). Pass mark 70% (3 of 4 correct).
  assessment: {
    instructions: "Choose the correct answer for each question.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Part 3), item #17.
      {
        id: 1,
        prompt: "What is the purpose of a narrative?",
        options: [
          { key: "A", text: "To describe or tell connected events." },
          { key: "B", text: "To list random vocabulary." },
          { key: "C", text: "To provide mathematical solutions." },
          { key: "D", text: "To give only instructions." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #18.
      {
        id: 2,
        prompt: "What is the purpose of the middle part of a narrative?",
        options: [
          { key: "A", text: "To explain the events and developments." },
          { key: "B", text: "To introduce only the title." },
          { key: "C", text: "To provide the answer key." },
          { key: "D", text: "To end the story immediately." },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #19.
      {
        id: 3,
        prompt: "Which expression describes an unexpected event?",
        options: [
          { key: "A", text: "Tigda" },
          { key: "B", text: "Siyahan" },
          { key: "C", text: "Buwas" },
          { key: "D", text: "Kada adlaw" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #20.
      {
        id: 4,
        prompt: "Why are connecting words important in storytelling?",
        options: [
          { key: "A", text: "They help organize and connect events." },
          { key: "B", text: "They replace all the characters." },
          { key: "C", text: "They remove the need for a beginning." },
          { key: "D", text: "They make the story unrelated." },
        ],
        answerKey: "A",
      },
    ],
  },
  extraActivities: [
    {
      title: "Create a Short Narrative",
      kind: "open",
      instructions: "Write a short Waray narrative about one of the following topics:",
      items: [
        "A memorable childhood experience.",
        "A school activity you participated in.",
        "A family trip or gathering.",
        "An unexpected event that happened to you.",
        "A time when someone helped you.",
      ],
      note: "Your narrative should contain:\n• A beginning, middle, and ending.\n• At least five connected sentences.\n• At least three sequence or connecting expressions.\n• A description of at least one person, place, or experience.\n• An English translation.",
    },
  ],
  // Fill in the Blanks (#6, #7, #8). The situation carries the English;
  // the questionnaire gives no English for the fill sentences.
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // From speaker questionnaire (Part 3), item #6.
      // Choices: this lesson's shared word bank.
      // Alternative ruled out by the situation: other time words also fit the sentence: the situation says the very start.
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        situation: "You start telling about your school trip. Say what you did at the very start: getting your things ready.",
        sentence: "______, nag-andam kami han amon mga gamit.",
        answer: "Siyahan",
        wordBank: ["Siyahan","Katapos hito","Sunod","Tigda","Ha katapusan","Buwas","Kakulop","Yana"],
      },
      // From speaker questionnaire (Part 3), item #7.
      // Choices: this lesson's shared word bank.
      // "Sunod" is left out of the choices: it means about the same as "Katapos hito".
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        situation: "Continue the story: once your things were ready, say what came after that.",
        sentence: "______, kinadto kami ha eskwelahan.",
        answer: "Katapos hito",
        wordBank: ["Siyahan","Katapos hito","Tigda","Ha katapusan","Buwas","Kakulop","Yana"],
      },
      // From speaker questionnaire (Part 3), item #8.
      // Choices: this lesson's shared word bank.
      // Alternative ruled out by the situation: other time words also fit the sentence: the situation says how the day finished.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        situation: "End the story: say how the day finished.",
        sentence: "______, inuli kami katapos han amon klase.",
        answer: "Ha katapusan",
        wordBank: ["Siyahan","Katapos hito","Sunod","Tigda","Ha katapusan","Buwas","Kakulop","Yana"],
      },
    ],
  },
  // Arrange the Words (#9–12). The card shows the situation ("What would
  // you say?"); the English meaning shows after the check. Tiles are
  // lower-case except names; spare tiles are the questionnaire's extra words.
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // From speaker questionnaire (Part 3), item #9.
      // Developer edit: multi-word tiles "Usa ka adlaw", "ha baybayon", "han akon pamilya" split into single words.
      // Developer edit: the questionnaire gives no spare tiles; added "malipayon" and "pira" (this lesson's words).
      // Exception: 10 words (speaker's design).
      // Status: developer-written situation, to confirm.
      {
        id: "1",
        words: ["usa","ka","adlaw","kinadto","kami","han","akon","pamilya","ha","baybayon"],
        answer: ["usa","ka","adlaw","kinadto","kami","han","akon","pamilya","ha","baybayon"],
        display: "Usa ka adlaw, kinadto kami han akon pamilya ha baybayon.",
        meaning: "One day, my family and I went to the beach.",
        situation: "You begin telling your class about a family trip to the seaside. Start the story.",
        distractors: ["malipayon","pira"],
      },
      // From speaker questionnaire (Part 3), item #10.
      // Developer edit: added the tile "nga", which the answer needs and the questionnaire's tiles leave out.
      // Developer edit: the questionnaire gives no spare tiles; added "baybayon" and "pamilya" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "2",
        words: ["samtang","nag-uuyag","kami","tigda","nga","nag-uran"],
        answer: ["samtang","nag-uuyag","kami","tigda","nga","nag-uran"],
        display: "Samtang nag-uuyag kami, tigda nga nag-uran.",
        meaning: "While we were playing, it suddenly rained.",
        situation: "Continue your story: in the middle of your game outside, the weather changed without warning. Tell what happened.",
        distractors: ["baybayon","pamilya"],
      },
      // From speaker questionnaire (Part 3), item #11.
      // Developer edit: multi-word tile "Ha kataposan" split into single words.
      // Developer edit: added the tile "nga", which the answer needs and the questionnaire's tiles leave out.
      // Alternative ruled out by the situation: "kapoy" (…nga kapoy): the situation says a cheerful mood.
      // Status: developer-written situation, to confirm.
      {
        id: "3",
        words: ["ha","kataposan","inuli","kami","nga","malipayon"],
        answer: ["ha","kataposan","inuli","kami","nga","malipayon"],
        display: "Ha kataposan, inuli kami nga malipayon.",
        meaning: "Finally, we went home happily.",
        situation: "End your story: after the trip, everyone went back home in a cheerful mood.",
        distractors: ["kapoy"],
      },
      // From speaker questionnaire (Part 3), item #12.
      // Developer edit: multi-word tile "mga sangkay" split into single words.
      // Developer edit: added the tile "ko", which the answer needs and the questionnaire's tiles leave out.
      // Developer edit: the questionnaire gives no spare tiles; added "tigda" and "hitabo" (this lesson's words).
      // Status: developer-written situation, to confirm.
      {
        id: "4",
        words: ["nalipay","ako","kay","nakita","ko","an","akon","mga","sangkay"],
        answer: ["nalipay","ako","kay","nakita","ko","an","akon","mga","sangkay"],
        display: "Nalipay ako kay nakita ko an akon mga sangkay.",
        meaning: "I was happy because I saw my friends.",
        situation: "Your mother asks how the school reunion went. You were glad because your old friends were there. Tell her how you felt and why.",
        distractors: ["tigda","hitabo"],
      },
    ],
  },
  // Every step earns XP; total 80 (same rows as Tagalog Advanced, which also
  // keeps its guided conversations).
  rewards: {
    items: [
      { section: "vocabulary", label: "Complete vocabulary learning", xp: 10 },
      { section: "conversation", label: "Finish guided conversation", xp: 10 },
      { section: "match", label: "Complete matching activity", xp: 10 },
      { section: "sentences", label: "Complete sentence exercises", xp: 15 },
      { section: "speaking", label: "Complete speaking practice", xp: 15 },
      { section: "assessment", label: "Pass lesson assessment", xp: 20 },
    ],
    total: 80,
    badge: {"name":"Storyteller Badge","description":"Awarded to learners who demonstrate the ability to organize events and communicate personal experiences through Waray narration."},
    completionRequirement: "Obtain at least 70% in the lesson assessment. Learners may repeat the activities and assessment if they do not meet the requirement.",
  },
  expectedOutcomes: [
    "Recognize vocabulary related to storytelling.",
    "Introduce and narrate personal experiences.",
    "Organize events chronologically.",
    "Use connecting expressions to link ideas.",
    "Describe people, places, and situations.",
    "Retell a short story in a clear and understandable manner.",
    "Lesson Completion Criteria:",
    "Complete the vocabulary review.",
    "Finish the event-sequencing exercises.",
    "Complete the guided narration activities.",
    "Write a short Waray narrative.",
    "Obtain at least 70% in the lesson assessment.",
    "Earn up to 60 XP and unlock the Storyteller Badge.",
  ],
  // Matching (5 pairs): from the speaker questionnaire (Part 3), item #1;
  // its extra options are the distractors.
  matchActivity: {
    title: "Match the Words",
    instructions: "Match each Waray word or expression with its correct English meaning.",
    // From speaker questionnaire (Part 3), item #1.
    pairs: [
      { id: "1", term: "Istorya", answer: "Story" },
      { id: "2", term: "Pagsaysay", answer: "Narration" },
      { id: "3", term: "Hitabo", answer: "Event" },
      { id: "4", term: "Tinikangan", answer: "Beginning" },
      { id: "5", term: "Kataposan", answer: "Ending" },
    ],
    // From speaker questionnaire (Part 3): its extra options.
    distractors: ["Character","Memory","Problem"],
  },
  // Multiple choice (4 questions: #2–5).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Part 3), item #2.
      {
        id: 1,
        prompt: "What does “Siyahan” mean?",
        options: [
          { key: "A", text: "Finally" },
          { key: "B", text: "First" },
          { key: "C", text: "Suddenly" },
          { key: "D", text: "Yesterday" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Part 3), item #3.
      {
        id: 2,
        prompt: "Which expression is appropriate for introducing a story?",
        options: [
          { key: "A", text: "Usa ka adlaw..." },
          { key: "B", text: "Pira ini?" },
          { key: "C", text: "Ano an imo ngaran?" },
          { key: "D", text: "Hain an merkado?" },
        ],
        answerKey: "A",
      },
      // From speaker questionnaire (Part 3), item #4.
      {
        id: 3,
        prompt: "What does “Ha katapusan” mean?",
        options: [
          { key: "A", text: "At the beginning" },
          { key: "B", text: "Suddenly" },
          { key: "C", text: "Finally" },
          { key: "D", text: "Tomorrow" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Part 3), item #5.
      {
        id: 4,
        prompt: "Which connector means “while”?",
        options: [
          { key: "A", text: "Pero" },
          { key: "B", text: "Kay" },
          { key: "C", text: "Samtang" },
          { key: "D", text: "Ngan" },
        ],
        answerKey: "C",
      },
    ],
  },
  // Speaking (4 phrases: #13–16).
  speaking: {
    title: "Speaking Practice",
    instructions: "Read the following sentences aloud.",
    note: "Learners should listen to the model pronunciation before recording their own voice.",
    practiceLessonId: "waray_28",
    phrases: [
      // From speaker questionnaire (Part 3), item #13: Say: “I want to tell you a story.”
      {
        id: "1",
        text: "Karuyag ko magsumat ha imo hin istorya.",
        meaning: "I want to tell you a story.",
      },
      // From speaker questionnaire (Part 3), item #14: Say: “One day...”
      {
        id: "2",
        text: "Usa ka adlaw...",
        meaning: "One day...",
      },
      // From speaker questionnaire (Part 3), item #15: Say: “I was very happy.”
      {
        id: "3",
        text: "Nalipay gud ako.",
        meaning: "I was very happy.",
      },
      // From speaker questionnaire (Part 3), item #16: Say: “Finally...”
      {
        id: "4",
        text: "Ha katapusan...",
        meaning: "Finally...",
        audioUrl: require("../../assets/audio/waray/ha katapusan.aac"),
      },
    ],
  },
  exampleSituation: {
    description: "Imagine this situation from the lesson: Sharing a Childhood Memory.",
    lead: "You can begin by saying:",
    line: "May hinunumdoman ka ba nga makalilipay nga eksperyensya han imo kabataan?",
    translation: "Do you remember a happy experience from your childhood?",
  },
  vocabularyIntro: "Learn the following words and expressions before proceeding to the activities.",
  pronunciationTip: "Read each syllable clearly. Avoid rushing through longer expressions.",
  selfIntroIntro: "Use these patterns and phrases from the lesson.",
  // Vocabulary: only the matching pairs below (Advanced mode). The
  // earlier list is in docs/advanced-mode-removed/waray-lesson28.md.
  vocabulary: [
    // From speaker questionnaire (Part 3), item #1.
    { term: "Istorya", meaning: "Story" },
    { term: "Pagsaysay", meaning: "Narration", audioUrl: require("../../assets/audio/waray/pagsaysay.aac") },
    { term: "Hitabo", meaning: "Event" },
    { term: "Tinikangan", meaning: "Beginning" },
    { term: "Kataposan", meaning: "Ending" },
  ],
  greetings: [
    {
      term: "Malipayon",
      meaning: "Happy",
      pronunciation: "Ma-li-pa-yon",
      usage: "From this lesson's word list: descriptive vocabulary.",
      audioUrl: require("../../assets/audio/waray/malipayon.aac"),
    },
    {
      term: "Nasusubo",
      meaning: "Sad",
      pronunciation: "Na-su-su-bo",
      usage: "From this lesson's word list: descriptive vocabulary.",
      audioUrl: require("../../assets/audio/waray/nasusubo.aac"),
    },
    {
      term: "Nahahadlok",
      meaning: "Afraid",
      pronunciation: "Na-hahad-lok",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Nahipausa",
      meaning: "Surprised",
      pronunciation: "Na-hi-pa-u-sa",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Eksitado",
      meaning: "Excited",
      pronunciation: "Eks-i-ta-do",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Kapoy",
      meaning: "Tired",
      pronunciation: "Ka-poy",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Matahom",
      meaning: "Beautiful",
      pronunciation: "Ma-ta-hom",
      usage: "From this lesson's word list: descriptive vocabulary.",
      audioUrl: require("../../assets/audio/waray/matahom.aac"),
    },
    {
      term: "Hilom",
      meaning: "Quiet",
      pronunciation: "Hi-lom",
      usage: "From this lesson's word list: descriptive vocabulary.",
      audioUrl: require("../../assets/audio/waray/hilom.aac"),
    },
    {
      term: "Matawo",
      meaning: "Crowded",
      pronunciation: "Ma-ta-wo",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Makuri",
      meaning: "Difficult",
      pronunciation: "Ma-ku-ri",
      usage: "From this lesson's word list: descriptive vocabulary.",
      example: [
        {
          speaker: "",
          text: "Makuri adto nga adlaw.",
          translation: "It was a difficult day.",
        },
      ],
    },
    {
      term: "Masayon",
      meaning: "Easy",
      pronunciation: "Ma-sa-yon",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Makapainteres",
      meaning: "Interesting",
      pronunciation: "Ma-ka-pa-in-te-res",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Matinabangon",
      meaning: "Helpful",
      pronunciation: "Ma-ti-na-ba-ngon",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
    {
      term: "Maisog",
      meaning: "Brave",
      pronunciation: "Ma-i-sog",
      usage: "From this lesson's word list: descriptive vocabulary.",
    },
  ],
  patterns: [
    {
      label: "Pattern 1: Starting a Story",
      pattern: "Story opener + Event.",
      examples: [
        "Usa ka adlaw...",
        "Hadto pa nga panahon...",
      ],
    },
    {
      label: "Pattern 2: Telling Events in Order",
      pattern: "Sequence word + Event.",
      examples: [
        "Siyahan...",
        "Katapos hito...",
        "Sunod...",
        "Ha katapusan...",
      ],
    },
  ],
  sentences: [
    {
      text: "Karuyag ko magsumat ha imo hin istorya.",
      meaning: "I want to tell you a story.",
    },
    {
      text: "Nahitabo ini ha akon hadto.",
      meaning: "This happened to me before.",
    },
    {
      text: "Usa ka adlaw...",
      meaning: "One day...",
    },
    {
      text: "Hadto pa nga panahon...",
      meaning: "A long time ago...",
    },
    {
      text: "Nahinunumdoman ko han...",
      meaning: "I remember when...",
    },
    {
      text: "Susumatan ko ikaw kon ano an nahitabo.",
      meaning: "Let me tell you what happened.",
    },
    {
      text: "Siyahan...",
      meaning: "First...",
      audioUrl: require("../../assets/audio/waray/siyahan.aac"),
    },
    {
      text: "Katapos hito...",
      meaning: "After that...",
    },
    {
      text: "Sunod...",
      meaning: "Then...",
    },
    {
      text: "Tigda...",
      meaning: "Suddenly...",
    },
    {
      text: "Hito nga takna...",
      meaning: "At that moment...",
    },
    {
      text: "Samtang nahitatabo ito...",
      meaning: "While that was happening...",
    },
    {
      text: "Ha katapusan...",
      meaning: "Finally...",
      audioUrl: require("../../assets/audio/waray/ha katapusan.aac"),
    },
    {
      text: "Amo ito an paagi han pagkahitabo hito.",
      meaning: "That was how it happened.",
    },
    {
      text: "Nalipay gud ako.",
      meaning: "I was very happy.",
    },
    {
      text: "Nahadlok ako.",
      meaning: "I was afraid.",
    },
    {
      text: "Waray ko laoman nga mahitatabo ito.",
      meaning: "I did not expect that to happen.",
    },
    {
      text: "Diri ko ito hingangalimtan nga eksperyensya.",
      meaning: "It was a memorable experience.",
    },
    {
      text: "May nahibaroan ako tikang hito nga eksperyensya.",
      meaning: "I learned something from that experience.",
    },
    {
      text: "Makuri adto nga adlaw.",
      meaning: "It was a difficult day.",
    },
    {
      text: "Nalipay kami ha amon pag-upod.",
      meaning: "We enjoyed our time together.",
    },
  ],
  conversations: [
    {
      title: "Conversation A: Sharing a Childhood Memory",
      lines: [
        {
          speaker: "Ana",
          text: "May hinunumdoman ka ba nga makalilipay nga eksperyensya han imo kabataan?",
          translation: "Do you remember a happy experience from your childhood?",
        },
        {
          speaker: "Ben",
          text: "Oo. Nahinunumdoman ko han nagkadto kami ha baybayon han akon pamilya.",
          translation: "Yes. I remember when my family and I went to the beach.",
        },
        {
          speaker: "Ana",
          text: "Ano an iyo ginbuhat didto?",
          translation: "What did you do there?",
        },
        {
          speaker: "Ben",
          text: "Nag-uyag kami ha baybayon ngan nagkaon hin pagkaon nga amon gindara.",
          translation: "We played at the beach and ate the food we brought.",
        },
        {
          speaker: "Ana",
          text: "Nalipay ba kamo?",
          translation: "Were you happy?",
        },
        {
          speaker: "Ben",
          text: "Oo, makalilipay gud adto nga adlaw.",
          translation: "Yes, that was a very happy day.",
        },
      ],
      situation: "Ana and Ben: Sharing a Childhood Memory.",
    },
    {
      title: "Conversation B: Narrating an Unexpected Event",
      lines: [
        {
          speaker: "Carlo",
          text: "Ano an nahitabo ha imo kahapon?",
          translation: "What happened to you yesterday?",
        },
        {
          speaker: "Dina",
          text: "Kinadto ako ha merkado, pero tigda nga nag-uran.",
          translation: "I went to the market, but it suddenly rained.",
        },
        {
          speaker: "Carlo",
          text: "May dara ka ba nga payong?",
          translation: "Did you bring an umbrella?",
        },
        {
          speaker: "Dina",
          text: "Waray. Salit naghulat anay ako ha tindahan.",
          translation: "No. So I waited at the store for a while.",
        },
        {
          speaker: "Carlo",
          text: "Ano an imo ginbuhat katapos hito?",
          translation: "What did you do after that?",
        },
        {
          speaker: "Dina",
          text: "Han humunong na an uran, inuli ako.",
          translation: "When the rain stopped, I went home.",
        },
      ],
      situation: "Carlo and Dina: Narrating an Unexpected Event.",
    },
    {
      title: "Narrative C: A Memorable School Experience",
      lines: [
        {
          speaker: "",
          text: "Usa ka adlaw, may programa ha amon eskwelahan. Siyahan, nag-andam kami han amon mga kinahanglanon. Katapos hito, nagkatirok an ngatanan nga estudyante ha programa. Nagpresentar kami han amon proyekto ngan namati ha mga presentasyon han iba nga grupo.",
          translation: "One day, there was a program at our school. First, we prepared the things we needed. After that, all the students gathered for the program. We presented our project and listened to the presentations of the other groups.",
        },
        {
          speaker: "",
          text: "Ha tinikangan, kinulbaan ako kay damu an nanan-aw ha amon. Pero han nagtitikang na kami, nagin komportable ako. Ha kataposan, nalipay kami kay nahuman namon an amon presentasyon.",
          translation: "At first, I was nervous because many people were watching us. But when we started, I became comfortable. Finally, we were happy because we finished our presentation.",
        },
      ],
      situation: ": A Memorable School Experience.",
    },
  ],
  languageNotes: [
    {
      title: "A. Parts of a Narrative",
      body: [
        "A narrative is a spoken or written account of connected events. It usually contains three important parts.",
        "• Beginning",
        "The beginning introduces the characters, setting, and situation.",
        "• Waray: Usa ka adlaw, kinadto kami han akon pamilya ha baybayon.",
        "• English: One day, my family and I went to the beach.",
        "• Middle",
        "The middle explains what happened. It may introduce a problem, an unexpected event, or an important experience.",
        "• Waray: Samtang nag-uuyag kami, tigda nga nag-uran.",
        "• English: While we were playing, it suddenly rained.",
        "• Ending",
        "The ending explains how the events concluded.",
        "• Waray: Ha kataposan, inuli kami nga malipayon bisan nabasa kami han uran.",
        "• English: Finally, we went home happily even though we got wet in the rain.",
      ],
    },
    {
      title: "B. Organizing Events Chronologically",
      body: [
        "A chronological narrative presents events in the order in which they happened.",
        "The following expressions help organize a story:",
      ],
      table: {
        leftHeading: "Expression",
        rightHeading: "Purpose",
        rows: [
          {
            left: "Siyahan",
            right: "Introduces the first event.",
          },
          {
            left: "Katapos hito",
            right: "Introduces an event that follows.",
          },
          {
            left: "Sunod",
            right: "Introduces the next event.",
          },
          {
            left: "Samtang",
            right: "Describes two actions happening at the same time.",
          },
          {
            left: "Tigda",
            right: "Introduces an unexpected event.",
          },
          {
            left: "Ha katapusan",
            right: "Introduces the final event.",
          },
        ],
      },
    },
    {
      title: "B. Organizing Events Chronologically",
      body: [
        "Example Narrative:",
        "• Siyahan, nag-andam kami han amon mga gamit.",
        "• Katapos hito, kinadto kami ha eskwelahan.",
        "• Sunod, nagkita kami han amon mga sangkay.",
        "• Ha kataposan, inuli kami katapos han amon klase.",
        "English Translation:",
        "• First, we prepared our belongings.",
        "• After that, we went to school.",
        "• Next, we met our friends.",
        "• Finally, we went home after our classes.",
      ],
    },
    {
      title: "C. Describing Characters and Settings",
      body: [
        "A story becomes easier to understand when the narrator describes the people and places involved.",
        "Describing a Character",
        "• Buotan hiya ngan matinabangon.",
        "• He/She is kind and helpful.",
        "• Maisog an bata.",
        "• The child is brave.",
        "Describing a Place",
        "• Matahom an lugar.",
        "• The place is beautiful.",
        "• Matawo an merkado.",
        "• The market is crowded.",
        "Describing an Experience",
        "• Makalilipay adto nga adlaw.",
        "• That was a memorable/happy day.",
        "• Makuri adto nga eksperyensya.",
        "• That was a difficult experience.",
      ],
    },
    {
      title: "D. Connecting Events and Ideas",
      body: [
        "Connecting words help make a narrative flow naturally.",
      ],
      table: {
        leftHeading: "Waray Connector",
        rightHeading: "English Meaning · Example",
        rows: [
          {
            left: "Ngan",
            right: "And · Kinadto kami ha merkado ngan namalit hin pagkaon.",
          },
          {
            left: "Pero",
            right: "But · Karuyag ko umupod, pero waray ako panahon.",
          },
          {
            left: "Kay",
            right: "Because · Nalipay ako kay nakita ko an akon mga sangkay.",
          },
          {
            left: "Kun",
            right: "If / When · Kon may panahon ako, kinadto ako ha ira.",
          },
          {
            left: "Samtang",
            right: "While · Samtang nagbabasa hiya, namamati ako hin musika.",
          },
          {
            left: "Katapos",
            right: "After · Katapos han klase, inuli kami.",
          },
        ],
      },
    },
    {
      title: "D. Connecting Events and Ideas",
      body: [
        "English Translation of Examples:",
        "• We went to the market and bought food.",
        "• I wanted to come along, but I did not have time.",
        "• I was happy because I saw my friends.",
        "• If I have time, I will visit them.",
        "• While he/she was reading, I was listening to music.",
        "• After class, we went home.",
      ],
    },
    {
      title: "C. Descriptive Vocabulary",
      body: [
        "Note: The vocabulary includes borrowed and descriptive terms. Some expressions may have alternative forms in Western Samar communities and should be reviewed before implementation.",
      ],
    },
  ],
  inferredFields: [
    "situation",
    "usage",
    "example",
    "pronunciation",
    "pattern",
    "match",
    "choice",
    "speaking phrase",
    "respelling",
    "target pitch and mood",
    "example situation",
    "pronunciation tip",
    "completion requirement",
  ],
};
