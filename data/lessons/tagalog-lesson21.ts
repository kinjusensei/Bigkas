import {
  LessonSpeaking,
  StructuredLesson,
} from "../../types/structuredLesson";

// Tagalog Lesson 21 — imported from "Lesson Plan.pdf", pages 388–406.
// The Tagalog and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
//
// Advanced mode: 20 items (1 matching activity with 5 pairs, 4 multiple
// choice, 3 fill in the blanks, 4 Arrange the Words, 4 speaking sentences,
// 4 assessment questions). Items left out are in
// docs/advanced-mode-removed/tagalog-lesson21.md.

const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Listen to the model pronunciation, then repeat the following sentences.",
  phrases: [
    // Added for Advanced mode, from the Useful Phrases (A. Expressing
    // Personal Opinions); to be confirmed by the lesson author.
    {
      id: "1",
      text: "Sa palagay ko, magandang ideya ito.",
      meaning: "In my opinion, this is a good idea.",
      audioUrl: require("../../assets/audio/Tagalog/Sa palagay ko, magandang ideya ito..m4a"),
    },
    // Added for Advanced mode, from the Useful Phrases (A. Expressing
    // Personal Opinions); to be confirmed by the lesson author.
    {
      id: "2",
      text: "Kung ako ang tatanungin, pipiliin ko ang unang opsyon.",
      meaning: "If you ask me, I would choose the first option.",
      audioUrl: require("../../assets/audio/Tagalog/Kung ako ang tatanungin, pipiliin ko ang unang opsyon..m4a"),
    },
    // Added for Advanced mode, from the Useful Phrases (D. Responding to
    // Different Perspectives); to be confirmed by the lesson author.
    {
      id: "3",
      text: "Nauunawaan ko ang iyong punto.",
      meaning: "I understand your point.",
      audioUrl: require("../../assets/audio/Tagalog/Nauunawaan ko ang iyong punto..m4a"),
    },
    // Added for Advanced mode, from Conversation 2; to be confirmed by the
    // lesson author.
    {
      id: "4",
      text: "Masaya at magaan ang pakiramdam ko.",
      meaning: "I feel happy and relieved.",
      audioUrl: require("../../assets/audio/Tagalog/Masaya at magaan ang pakiramdam ko..m4a"),
    },
  ],
};

export const tagalogLesson21: StructuredLesson = {
  lessonId: "tagalog_21",
  dialect: "tagalog",
  dialectLabel: "Tagalog",
  lessonNumber: 21,
  title: "Expressing Opinions and Feelings",
  level: "Advanced",
  unit: "Unit 1 – Advanced Communication",
  estimatedDuration: "45–55 minutes",
  prerequisite: "Completion of Beginner Lessons 1–10 and Intermediate Lessons 11–20",
  intro: [
    "In everyday communication, people often share what they think, how they feel, and what they believe about different situations. They express opinions when discussing school activities, community issues, personal experiences, entertainment, and other topics.",
    "In Filipino, there are several expressions that help communicate these ideas.",
    "For example:",
    "• Sa palagay ko, mahalaga ang edukasyon. – In my opinion, education is important.",
    "• Masaya ako dahil nakapasa ako sa pagsusulit. – I am happy because I passed the examination.",
    "• Hindi ako sang-ayon sa ideyang iyon. – I do not agree with that idea.",
    "• Nauunawaan ko ang iyong pananaw. – I understand your point of view.",
    "Expressing an opinion is not simply stating whether something is good or bad. A good speaker can explain the reason behind their viewpoint, acknowledge other perspectives, and communicate disagreement respectfully.",
    "In this lesson, learners will practice expressing opinions and feelings in different situations.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Filipino expressions used to communicate personal opinions and feelings.",
    "Express agreement, disagreement, preferences, and personal viewpoints.",
    "Explain the reasons behind their opinions using appropriate Filipino expressions.",
    "Describe emotional experiences and personal reactions in complete sentences.",
    "Distinguish between statements of fact, personal opinions, and emotional responses.",
    "Participate in conversations involving different perspectives.",
    "Express opinions politely while respecting the views of others.",
  ],
  expressionGroups: [
    {
      title: "A. Expressions for Giving Opinions",
      items: [
        {
          term: "Sa palagay ko",
          meaning: "In my opinion",
          pronunciation: "sa pa-la-gay ko",
        },
        {
          term: "Para sa akin",
          meaning: "For me / In my view",
          pronunciation: "pa-ra sa a-kin",
        },
        {
          term: "Sa tingin ko",
          meaning: "I think",
          pronunciation: "sa ti-ngin ko",
        },
        {
          term: "Naniniwala ako",
          meaning: "I believe",
          pronunciation: "na-ni-ni-wa-la a-ko",
        },
        {
          term: "Para sa pananaw ko",
          meaning: "From my perspective",
          pronunciation: "pa-ra sa pa-na-naw ko",
        },
        {
          term: "Sa aking opinyon",
          meaning: "In my opinion",
          pronunciation: "sa a-king o-pi-nyon",
        },
        {
          term: "Kung ako ang tatanungin",
          meaning: "If you ask me",
          pronunciation: "kung a-ko ang ta-ta-nung-in",
        },
        {
          term: "Ang masasabi ko",
          meaning: "What I can say",
          pronunciation: "ang ma-sa-sa-bi ko",
        },
        {
          term: "Sa pagkakaintindi ko",
          meaning: "As I understand it",
          pronunciation: "sa pag-ka-ka-in-tin-di ko",
        },
        {
          term: "Para sa akin, mas mabuti",
          meaning: "For me, it is better",
          pronunciation: "pa-ra sa a-kin mas ma-bu-ti",
        },
      ],
    },
    {
      title: "B. Expressions for Feelings and Emotions",
      items: [
        {
          term: "Masaya",
          meaning: "Happy",
          pronunciation: "ma-sa-ya",
        },
        {
          term: "Malungkot",
          meaning: "Sad",
          pronunciation: "ma-lung-kot",
        },
        {
          term: "Nasasabik",
          meaning: "Excited / Looking forward to something",
          pronunciation: "na-sa-sa-bik",
        },
        {
          term: "Kinakabahan",
          meaning: "Nervous",
          pronunciation: "ki-na-ka-ba-han",
        },
        {
          term: "Nag-aalala",
          meaning: "Worried",
          pronunciation: "nag-a-a-la-la",
        },
        {
          term: "Nadidismaya",
          meaning: "Disappointed",
          pronunciation: "na-di-dis-ma-ya",
        },
        {
          term: "Naiinis",
          meaning: "Annoyed",
          pronunciation: "na-i-i-nis",
        },
        {
          term: "Galit",
          meaning: "Angry",
          pronunciation: "ga-lit",
        },
        {
          term: "Nagulat",
          meaning: "Surprised",
          pronunciation: "nag-u-lat",
        },
        {
          term: "Nahihiya",
          meaning: "Embarrassed / Shy",
          pronunciation: "na-hi-hi-ya",
        },
        {
          term: "Nagpapasalamat",
          meaning: "Grateful",
          pronunciation: "nag-pa-pa-sa-la-mat",
        },
        {
          term: "Nasiyahan",
          meaning: "Pleased / Satisfied",
          pronunciation: "na-si-ya-han",
        },
        {
          term: "Nababahala",
          meaning: "Concerned",
          pronunciation: "na-ba-ba-ha-la",
        },
        {
          term: "Panatag",
          meaning: "At ease / Assured",
          pronunciation: "pa-na-tag",
        },
        {
          term: "Nasisiyahan",
          meaning: "Satisfied",
          pronunciation: "na-si-si-ya-han",
        },
      ],
    },
    {
      title: "C. Expressions for Agreement and Disagreement",
      items: [
        {
          term: "Sang-ayon ako.",
          meaning: "I agree.",
        },
        {
          term: "Lubos akong sumasang-ayon.",
          meaning: "I completely agree.",
        },
        {
          term: "Tama ka.",
          meaning: "You are right.",
        },
        {
          term: "Ganoon din ang iniisip ko.",
          meaning: "I think so too.",
        },
        {
          term: "May punto ka.",
          meaning: "You have a point.",
        },
        {
          term: "Hindi ako sang-ayon.",
          meaning: "I disagree.",
        },
        {
          term: "May ibang pananaw ako.",
          meaning: "I have a different perspective.",
        },
        {
          term: "Hindi ako lubos na sumasang-ayon.",
          meaning: "I do not entirely agree.",
        },
        {
          term: "Naiintindihan ko ang punto mo, pero...",
          meaning: "I understand your point, but...",
        },
        {
          term: "Iginagalang ko ang iyong opinyon.",
          meaning: "I respect your opinion.",
        },
      ],
    },
    {
      title: "D. Words for Explaining Opinions",
      items: [
        {
          term: "Dahil",
          meaning: "Because",
        },
        {
          term: "Sapagkat",
          meaning: "Because / Since",
        },
        {
          term: "Samakatuwid",
          meaning: "Therefore",
        },
        {
          term: "Gayunpaman",
          meaning: "However / Nevertheless",
        },
        {
          term: "Bukod dito",
          meaning: "Furthermore / In addition",
        },
        {
          term: "Sa kabilang banda",
          meaning: "On the other hand",
        },
        {
          term: "Halimbawa",
          meaning: "For example",
        },
        {
          term: "Bunga nito",
          meaning: "As a result",
        },
        {
          term: "Kaya naman",
          meaning: "Therefore / Because of this",
        },
        {
          term: "Bagama't",
          meaning: "Although",
        },
        {
          term: "Sa madaling salita",
          meaning: "In other words",
        },
        {
          term: "Sa kabuuan",
          meaning: "Overall / In summary",
        },
      ],
    },
    {
      title: "E. Words for Describing Personal Reactions",
      items: [
        {
          term: "Nakakatuwa",
          meaning: "Delightful / Amusing",
        },
        {
          term: "Nakakainis",
          meaning: "Annoying",
        },
        {
          term: "Nakakagulat",
          meaning: "Surprising",
        },
        {
          term: "Nakakabahala",
          meaning: "Concerning",
        },
        {
          term: "Nakakapagod",
          meaning: "Tiring",
        },
        {
          term: "Nakakainspire",
          meaning: "Inspiring",
        },
        {
          term: "Nakakadismaya",
          meaning: "Disappointing",
        },
        {
          term: "Nakakatulong",
          meaning: "Helpful",
        },
        {
          term: "Makabuluhan",
          meaning: "Meaningful",
        },
        {
          term: "Mahalaga",
          meaning: "Important",
        },
        {
          term: "Nakaaapekto",
          meaning: "Affects / Has an impact",
        },
        {
          term: "Kapana-panabik",
          meaning: "Exciting / Thrilling",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "A. Understanding Opinions and Feelings",
      body: [
        "An opinion is a personal belief, judgment, or viewpoint about a particular subject. It may be influenced by personal experiences, knowledge, values, or preferences.",
        "A feeling refers to an emotional response or personal experience.",
        "Compare the following:",
        "Opinion:",
        "Sa palagay ko, mas epektibo ang pag-aaral kapag may aktuwal na pagsasanay.",
        "In my opinion, studying is more effective when there is practical application.",
        "Feeling:",
        "Masaya ako dahil natapos ko ang aking proyekto.",
        "I am happy because I finished my project.",
        "Opinion and Feeling Together:",
        "Sa palagay ko, kapaki-pakinabang ang proyektong ito, at masaya akong naging bahagi ako nito.",
        "In my opinion, this project is useful, and I am happy to have been part of it.",
        "Understanding the difference helps learners communicate their thoughts more clearly.",
      ],
    },
    {
      title: "B. Expressing Opinions Using Different Sentence Patterns",
      body: [
        "There are several ways to introduce an opinion.",
        "• Sa palagay ko...",
        "Used to introduce a personal viewpoint.",
        "• Sa palagay ko, mahalaga ang pagbabasa.",
        "• Sa palagay ko, dapat pangalagaan ang ating wika.",
        "• Sa tingin ko...",
        "A common expression for introducing what you think about something.",
        "• Sa tingin ko, kailangan natin ng mas maayos na plano.",
        "• Sa tingin ko, mas madaling matutuhan ang isang wika kapag palagi itong ginagamit.",
        "• Para sa akin...",
        "Used when emphasizing a personal perspective or preference.",
        "• Para sa akin, mahalaga ang oras kasama ang pamilya.",
        "• Para sa akin, mas mabuting maghanda nang maaga.",
        "• Naniniwala ako na...",
        "Used to express a belief or conviction.",
        "• Naniniwala ako na mahalaga ang pagkakaisa.",
        "• Naniniwala ako na may kakayahan ang bawat isa na matuto.",
        "• Kung ako ang tatanungin...",
        "Used when responding to a question asking for a personal opinion.",
        "• Kung ako ang tatanungin, dapat nating unahin ang kaligtasan.",
        "• Kung ako ang tatanungin, mas mabuting pag-usapan muna natin ang problema.",
      ],
    },
    {
      title: "C. Expressing the Intensity of Feelings",
      body: [
        "Feelings can be expressed with different degrees of intensity.",
      ],
      table: {
        leftHeading: "Filipino",
        rightHeading: "English",
        rows: [
          {
            left: "Medyo kinakabahan ako.",
            right: "I am a little nervous.",
          },
          {
            left: "Kinakabahan ako.",
            right: "I am nervous.",
          },
          {
            left: "Sobrang kinakabahan ako.",
            right: "I am extremely nervous.",
          },
          {
            left: "Talagang masaya ako.",
            right: "I am truly happy.",
          },
          {
            left: "Labis akong nagpapasalamat.",
            right: "I am very grateful.",
          },
        ],
      },
    },
    {
      title: "C. Expressing the Intensity of Feelings",
      body: [
        "Other expressions:",
      ],
      examples: [
        {
          text: "Hindi ako mapakali sa sobrang kaba.",
          meaning: "I cannot stay calm because I am so nervous.",
        },
        {
          text: "Lubos akong nasiyahan sa resulta.",
          meaning: "I was very satisfied with the result.",
        },
        {
          text: "Medyo nababahala ako sa sitwasyon.",
          meaning: "I am somewhat concerned about the situation.",
        },
      ],
      remember: "Words such as medyo, sobrang, talagang, and lubos help communicate the degree or intensity of a feeling.",
    },
    {
      title: "D. Supporting an Opinion with Reasons",
      body: [
        "A well-developed opinion usually includes an explanation.",
        "One useful structure is:",
        "Opinion + Reason + Example or Explanation",
        "Sa palagay ko, mahalaga ang pag-aaral ng mga katutubong wika dahil bahagi ang mga ito ng ating kultura. Halimbawa, naipapasa sa pamamagitan ng wika ang mga kuwento, tradisyon, at kaalaman ng isang pamayanan.",
        "English:",
        "In my opinion, learning indigenous languages is important because they are part of our culture. For example, stories, traditions, and knowledge of a community are passed down through language.",
        "Another example:",
        "Naniniwala ako na makatutulong ang teknolohiya sa edukasyon sapagkat mas maraming mapagkukunan ng impormasyon ang mga mag-aaral. Gayunpaman, mahalaga pa ring gamitin ito nang responsable.",
        "English:",
        "I believe technology can help education because students have access to more sources of information. Nevertheless, it is still important to use it responsibly.",
      ],
    },
    {
      title: "E. Agreeing and Disagreeing Politely",
      body: [
        "When discussing different viewpoints, it is important to communicate respectfully.",
        "Agreeing:",
        "• Sang-ayon ako sa iyong sinabi.",
        "• Tama ka. Mahalaga nga ang bagay na iyan.",
        "• Lubos akong sumasang-ayon dahil malinaw ang iyong paliwanag.",
        "Partially Agreeing:",
        "• May punto ka, ngunit may iba pa akong nais idagdag.",
        "• Sumasang-ayon ako sa ilang bahagi ng iyong sinabi.",
        "• Nauunawaan ko ang iyong pananaw, pero may isa pa akong konsiderasyon.",
        "Disagreeing:",
        "• Iginagalang ko ang iyong opinyon, ngunit iba ang aking pananaw.",
        "• Hindi ako lubos na sumasang-ayon dahil may ilang bagay na dapat isaalang-alang.",
        "• Sa palagay ko, may mas angkop na paraan upang malutas ang suliranin.",
        "A respectful disagreement focuses on the idea rather than attacking the person.",
      ],
    },
    {
      title: "F. Distinguishing Facts, Opinions, and Feelings",
      body: [
        "Understanding these differences helps prevent misunderstandings.",
      ],
      table: {
        leftHeading: "Type",
        rightHeading: "Description · Example",
        rows: [
          {
            left: "Fact",
            right: "A statement that can be verified · Ang Pilipinas ay isang kapuluan.",
          },
          {
            left: "Opinion",
            right: "A personal viewpoint · Sa palagay ko, mas masarap ang lutong-bahay.",
          },
          {
            left: "Feeling",
            right: "An emotional response · Masaya ako sa aming paglalakbay.",
          },
        ],
      },
    },
    {
      title: "F. Distinguishing Facts, Opinions, and Feelings",
      body: [
        "Practice identifying the type:",
      ],
      examples: [
        {
          text: "Ang Maynila ang kabisera ng Pilipinas.",
          meaning: "Fact",
        },
        {
          text: "Mas maganda ang pag-aaral sa umaga.",
          meaning: "Opinion",
        },
        {
          text: "Nalulungkot ako sa balita.",
          meaning: "Feeling",
        },
      ],
    },
    {
      title: "G. Building a Longer Opinion Statement",
      body: [
        "At the advanced level, learners should be able to combine multiple ideas into a coherent response.",
        "Consider this structure:",
        "• Introduce your opinion.",
        "• Explain your reason.",
        "• Provide an example.",
        "• Acknowledge another perspective.",
        "• End with a conclusion.",
        "Example topic: Should students learn local Philippine languages?",
        "Sa palagay ko, mahalagang matutuhan ng mga mag-aaral ang mga lokal na wika sa Pilipinas. Bahagi ng ating pagkakakilanlan at kultura ang mga wikang ito. Halimbawa, sa pamamagitan ng pag-aaral ng isang lokal na wika, mas nauunawaan natin ang mga tradisyon at karanasan ng mga taong gumagamit nito.",
        "Maaaring sabihin ng ilan na sapat na ang pag-aaral ng mga pangunahing wikang ginagamit sa paaralan at trabaho. Nauunawaan ko ang pananaw na iyon, ngunit naniniwala akong hindi dapat kalimutan ang mga lokal na wika. Sa kabuuan, mahalagang magkaroon ng balanse sa pag-aaral ng iba't ibang wika.",
        "English:",
        "In my opinion, it is important for students to learn local Philippine languages. These languages are part of our identity and culture. For example, by learning a local language, we can better understand the traditions and experiences of the people who use it.",
        "Some may say that learning the main languages used in school and work is enough. I understand that perspective, but I believe local languages should not be forgotten. Overall, it is important to maintain a balance in learning different languages.",
      ],
    },
  ],
  situationsTitle: "Useful Phrases and Sentences",
  situationGroups: [
    {
      title: "A. Expressing Personal Opinions",
      items: [
        {
          term: "Sa palagay ko, magandang ideya ito.",
          meaning: "In my opinion, this is a good idea.",
          audioUrl: require("../../assets/audio/Tagalog/Sa palagay ko, magandang ideya ito..m4a"),
        },
        {
          term: "Para sa akin, mahalaga ang edukasyon.",
          meaning: "For me, education is important.",
        },
        {
          term: "Sa tingin ko, kailangan natin itong pag-isipan.",
          meaning: "I think we need to think about this.",
        },
        {
          term: "Naniniwala akong makatutulong ito sa mga estudyante.",
          meaning: "I believe this will help students.",
        },
        {
          term: "Kung ako ang tatanungin, pipiliin ko ang unang opsyon.",
          meaning: "If you ask me, I would choose the first option.",
          audioUrl: require("../../assets/audio/Tagalog/Kung ako ang tatanungin, pipiliin ko ang unang opsyon..m4a"),
        },
      ],
    },
    {
      title: "B. Expressing Feelings",
      items: [
        {
          term: "Masaya ako sa naging resulta.",
          meaning: "I am happy with the result.",
        },
        {
          term: "Medyo kinakabahan ako tungkol sa pagsusulit.",
          meaning: "I am a little nervous about the examination.",
        },
        {
          term: "Nalulungkot ako sa nangyari.",
          meaning: "I feel sad about what happened.",
        },
        {
          term: "Nagpapasalamat ako sa inyong tulong.",
          meaning: "I am grateful for your help.",
        },
        {
          term: "Nasasabik akong matuto ng bagong bagay.",
          meaning: "I am excited to learn something new.",
        },
      ],
    },
    {
      title: "C. Explaining Reasons",
      items: [
        {
          term: "Sang-ayon ako dahil makatutulong ito sa lahat.",
          meaning: "I agree because this will help everyone.",
        },
        {
          term: "Hindi ako sang-ayon sapagkat may ilang suliranin pa.",
          meaning: "I disagree because there are still some problems.",
        },
        {
          term: "Mahalaga ito dahil nakaaapekto ito sa ating kinabukasan.",
          meaning: "This is important because it affects our future.",
        },
        {
          term: "Pinili ko ito dahil mas angkop ito sa aking pangangailangan.",
          meaning: "I chose this because it is more suitable for my needs.",
        },
      ],
    },
    {
      title: "D. Responding to Different Perspectives",
      items: [
        {
          term: "Nauunawaan ko ang iyong punto.",
          meaning: "I understand your point.",
          audioUrl: require("../../assets/audio/Tagalog/Nauunawaan ko ang iyong punto..m4a"),
        },
        {
          term: "May punto ka rin naman.",
          meaning: "You also have a point.",
        },
        {
          term: "Iginagalang ko ang iyong pananaw.",
          meaning: "I respect your perspective.",
        },
        {
          term: "Maaari mo bang ipaliwanag pa?",
          meaning: "Could you explain further?",
        },
        {
          term: "Bakit ganoon ang iyong palagay?",
          meaning: "Why do you think so?",
        },
        {
          term: "Maganda ang iyong paliwanag.",
          meaning: "Your explanation is good.",
        },
      ],
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Sharing an Opinion About Education",
      lines: [
        {
          speaker: "Mia",
          text: "Sa palagay mo, mahalaga ba ang pagkakaroon ng mga gawaing panggrupo sa paaralan?",
          translation: "In your opinion, are group activities in school important?",
        },
        {
          speaker: "Leo",
          text: "Oo, sa tingin ko ay mahalaga ang mga ito dahil natututo ang mga estudyante na makipagtulungan.",
          translation: "Yes, I think they are important because students learn how to cooperate.",
        },
        {
          speaker: "Mia",
          text: "Sang-ayon ako. Nakakatulong din ito sa paglinang ng kakayahan sa pakikipag-usap.",
          translation: "I agree. They also help develop communication skills.",
        },
        {
          speaker: "Leo",
          text: "Tama. Gayunpaman, dapat magkaroon ng pantay na partisipasyon ang bawat miyembro.",
          translation: "That's right. However, every member should participate equally.",
        },
        {
          speaker: "Mia",
          text: "May punto ka. Mas nagiging makabuluhan ang gawain kapag lahat ay may ambag.",
          translation: "You have a point. The activity becomes more meaningful when everyone contributes.",
        },
      ],
    },
    {
      title: "Conversation 2: Expressing Feelings About an Achievement",
      lines: [
        {
          speaker: "Carla",
          text: "Kumusta ang pakiramdam mo pagkatapos mong maipasa ang iyong proyekto?",
          translation: "How do you feel after submitting your project?",
        },
        {
          speaker: "Daniel",
          text: "Masaya at magaan ang pakiramdam ko. Matagal ko rin itong pinaghandaan.",
          translation: "I feel happy and relieved. I prepared for it for a long time.",
        },
        {
          speaker: "Carla",
          text: "Siguro ay nakakapagod ang proseso.",
          translation: "The process must have been tiring.",
        },
        {
          speaker: "Daniel",
          text: "Oo, pero sulit naman ang lahat ng pagsisikap ko.",
          translation: "Yes, but all my efforts were worth it.",
        },
        {
          speaker: "Carla",
          text: "Ipinagmamalaki mo ba ang naging resulta?",
          translation: "Are you proud of the result?",
        },
        {
          speaker: "Daniel",
          text: "Oo. Nagpapasalamat din ako sa mga taong tumulong sa akin.",
          translation: "Yes. I am also grateful to the people who helped me.",
        },
      ],
    },
    {
      title: "Conversation 3: Respectfully Disagreeing",
      lines: [
        {
          speaker: "Ella",
          text: "Sa tingin ko, dapat puro online activities na lang ang gamitin sa pag-aaral.",
          translation: "I think only online activities should be used for learning.",
        },
        {
          speaker: "Francis",
          text: "Naiintindihan ko ang iyong punto, pero hindi ako lubos na sumasang-ayon.",
          translation: "I understand your point, but I do not entirely agree.",
        },
        {
          speaker: "Ella",
          text: "Bakit naman?",
          translation: "Why?",
        },
        {
          speaker: "Francis",
          text: "Dahil may mga estudyanteng mas natututo kapag may aktuwal na talakayan at personal na pakikipag-ugnayan.",
          translation: "Because some students learn better through actual discussions and personal interaction.",
        },
        {
          speaker: "Ella",
          text: "May punto ka. Pero nakakatulong din naman ang online activities sa mga estudyanteng malayo sa paaralan.",
          translation: "You have a point. But online activities can also help students who live far from school.",
        },
        {
          speaker: "Francis",
          text: "Sang-ayon ako roon. Sa palagay ko, mas mabuting pagsamahin ang dalawang paraan.",
          translation: "I agree with that. In my opinion, it would be better to combine both methods.",
        },
        {
          speaker: "Ella",
          text: "Magandang ideya iyan. Mas maraming estudyante ang maaaring makinabang.",
          translation: "That's a good idea. More students could benefit.",
        },
      ],
    },
  ],
  // Advanced mode: 1 matching activity (5 pairs), 4 multiple choice, 3 fill
  // in the blanks, 4 Arrange the Words, 4 speaking sentences, 4 assessment
  // questions.
  // Added for Advanced mode, from the extra "Vocabulary Matching" and the
  // expression tables; to be confirmed by the lesson author.
  matchActivity: {
    title: "Match the Expressions",
    instructions: "Match each Tagalog expression with its English meaning.",
    pairs: [
      {
        id: "1",
        term: "Sa palagay ko",
        answer: "In my opinion",
      },
      {
        id: "2",
        term: "Nag-aalala ako",
        answer: "I am worried",
      },
      {
        id: "3",
        term: "Para sa akin",
        answer: "For me / In my view",
      },
      {
        id: "4",
        term: "Hindi ako sang-ayon",
        answer: "I disagree",
      },
      {
        id: "5",
        term: "Gayunpaman",
        answer: "Nevertheless",
      },
    ],
    // Added for Advanced mode, from the lesson's own tables; to be confirmed
    // by the lesson author. Wrong answers for the matching step.
    distractors: [
      "I completely agree",
      "You have a point",
      "On the other hand",
      "I respect your opinion",
    ],
  },
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // Advanced mode: moved here from the lesson assessment (question 6).
      {
        id: 1,
        prompt: "Which response demonstrates respectful disagreement?",
        options: [
          {
            key: "A",
            text: "Wala kang alam.",
          },
          {
            key: "B",
            text: "Mali ang lahat ng sinabi mo.",
          },
          {
            key: "C",
            text: "Iginagalang ko ang iyong opinyon, ngunit iba ang aking pananaw.",
          },
          {
            key: "D",
            text: "Hindi kita pakikinggan.",
          },
        ],
        answerKey: "C",
      },
      // Advanced mode: moved here from the lesson assessment (question 14).
      {
        id: 2,
        prompt: "Which expression is appropriate when asking someone to explain further?",
        options: [
          {
            key: "A",
            text: "Maaari mo bang ipaliwanag pa?",
          },
          {
            key: "B",
            text: "Tumigil ka na.",
          },
          {
            key: "C",
            text: "Mali ka.",
          },
          {
            key: "D",
            text: "Ayoko sa ideya mo.",
          },
        ],
        answerKey: "A",
      },
      // Added for Advanced mode, from the extra "Choose the Most Respectful
      // Response" (item 2, answer inferred); to be confirmed by the lesson
      // author.
      {
        id: 3,
        prompt: "Someone asks why you support a school activity. What should you say?",
        options: [
          {
            key: "A",
            text: "Dahil lang.",
          },
          {
            key: "B",
            text: "Wala akong pakialam.",
          },
          {
            key: "C",
            text: "Sang-ayon ako dahil nakatutulong ito sa pagtutulungan ng mga estudyante.",
          },
          {
            key: "D",
            text: "Hindi ko alam.",
          },
        ],
        answerKey: "C",
      },
      // Added for Advanced mode, from the Useful Phrases (B. Expressing
      // Feelings and D. Responding to Different Perspectives); to be
      // confirmed by the lesson author.
      {
        id: 4,
        prompt: "You've just heard good news about your test result. Which sentence fits?",
        options: [
          {
            key: "A",
            text: "Masaya ako sa naging resulta.",
          },
          {
            key: "B",
            text: "Nalulungkot ako sa nangyari.",
          },
          {
            key: "C",
            text: "Medyo kinakabahan ako tungkol sa pagsusulit.",
          },
          {
            key: "D",
            text: "Bakit ganoon ang iyong palagay?",
          },
        ],
        answerKey: "A",
      },
    ],
  },
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // Added for Advanced mode, from Conversation 1; to be confirmed by the
      // lesson author.
      {
        id: "1",
        situation: "Leo says every group member should take part equally. You agree and say what makes group work meaningful.",
        sentence: "May punto ka. Mas nagiging makabuluhan ang gawain ________ lahat ay may ambag.",
        hint: "when",
        answer: "kapag",
        wordBank: ["kapag", "kaya", "ngunit", "bagama't"],
        meaning: "You have a point. The activity becomes more meaningful when everyone contributes.",
      },
      // Added for Advanced mode, from Conversation 2; to be confirmed by the
      // lesson author.
      {
        id: "2",
        situation: "Carla says finishing your project must have been tiring. Agree, and say it was worth it.",
        sentence: "Oo, ________ sulit naman ang lahat ng pagsisikap ko.",
        hint: "but",
        answer: "pero",
        wordBank: ["pero", "dahil", "kaya", "upang"],
        meaning: "Yes, but all my efforts were worth it.",
      },
      // Added for Advanced mode, from the Useful Phrases (C. Explaining
      // Reasons); to be confirmed by the lesson author.
      {
        id: "3",
        situation: "Your class wants to adopt a plan right away, but you think it still has some problems. Disagree and give your reason.",
        sentence: "Hindi ako sang-ayon ________ may ilang suliranin pa.",
        hint: "because",
        answer: "sapagkat",
        wordBank: ["sapagkat", "samakatuwid", "halimbawa", "bagama't"],
        meaning: "I disagree because there are still some problems.",
      },
    ],
  },
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // Added for Advanced mode, from the Useful Phrases (B. Expressing
      // Feelings); to be confirmed by the lesson author.
      {
        id: "1",
        words: ["ako", "inyong", "Nagpapasalamat", "sa", "tulong"],
        answer: ["Nagpapasalamat", "ako", "sa", "inyong", "tulong"],
        display: "Nagpapasalamat ako sa inyong tulong.",
        meaning: "I am grateful for your help.",
        situation: "Your teachers stayed after class to help you prepare for a contest. Thank them.",
        distractors: ["iyong", "kanilang"],
      },
      // Added for Advanced mode, from the Useful Phrases (B. Expressing
      // Feelings); to be confirmed by the lesson author.
      {
        id: "2",
        words: ["akong", "ng", "bagay", "Nasasabik", "matuto", "bagong"],
        answer: ["Nasasabik", "akong", "matuto", "ng", "bagong", "bagay"],
        display: "Nasasabik akong matuto ng bagong bagay.",
        meaning: "I am excited to learn something new.",
        situation: "Tomorrow you start a new class, and you can't wait. Tell your friend how you feel.",
        distractors: ["kinakabahan", "lumang"],
      },
      // Added for Advanced mode, from the Useful Phrases (C. Explaining
      // Reasons); to be confirmed by the lesson author.
      {
        id: "3",
        words: [
          "ito",
          "nakaaapekto",
          "sa",
          "kinabukasan",
          "Mahalaga",
          "dahil",
          "ito",
          "ating",
        ],
        answer: [
          "Mahalaga",
          "ito",
          "dahil",
          "nakaaapekto",
          "ito",
          "sa",
          "ating",
          "kinabukasan",
        ],
        display: "Mahalaga ito dahil nakaaapekto ito sa ating kinabukasan.",
        meaning: "This is important because it affects our future.",
        situation: "Your class is discussing caring for the environment. Say why the topic matters to everyone.",
        distractors: ["kaya", "pero"],
      },
      // Added for Advanced mode, from Conversation 3; to be confirmed by the
      // lesson author.
      {
        id: "4",
        words: ["maraming", "ang", "makinabang", "Mas", "estudyante", "maaaring"],
        answer: ["Mas", "maraming", "estudyante", "ang", "maaaring", "makinabang"],
        display: "Mas maraming estudyante ang maaaring makinabang.",
        meaning: "More students could benefit.",
        situation: "Your class agrees to mix online and in-person lessons. Say why the plan is good for students.",
        distractors: ["kaunting", "ako"],
      },
    ],
  },
  assessment: {
    instructions: "Choose the correct answer.",
    // Advanced mode: 70% of 4 questions = 3 correct.
    passPercent: 70,
    questions: [
      {
        id: 1,
        prompt: "Which sentence expresses a feeling?",
        options: [
          {
            key: "A",
            text: "Sa tingin ko, mahalaga ang edukasyon.",
          },
          {
            key: "B",
            text: "Ang Pilipinas ay isang kapuluan.",
          },
          {
            key: "C",
            text: "Kinakabahan ako sa pagsusulit.",
          },
          {
            key: "D",
            text: "Naniniwala ako sa kahalagahan ng wika.",
          },
        ],
        answerKey: "C",
      },
      {
        id: 2,
        prompt: "Which expression introduces a personal belief?",
        options: [
          {
            key: "A",
            text: "Naniniwala ako na...",
          },
          {
            key: "B",
            text: "Malungkot ako.",
          },
          {
            key: "C",
            text: "Dahil dito...",
          },
          {
            key: "D",
            text: "Halimbawa...",
          },
        ],
        answerKey: "A",
      },
      {
        id: 3,
        prompt: "Which statement is a fact?",
        options: [
          {
            key: "A",
            text: "Mas masarap ang adobo kaysa sinigang.",
          },
          {
            key: "B",
            text: "Sa tingin ko, maganda ang pelikula.",
          },
          {
            key: "C",
            text: "Ang Pilipinas ay matatagpuan sa Timog-Silangang Asya.",
          },
          {
            key: "D",
            text: "Nakakatuwa ang palabas.",
          },
        ],
        answerKey: "C",
      },
      {
        id: 4,
        prompt: "Which sentence combines an opinion and a reason?",
        options: [
          {
            key: "A",
            text: "Masaya ako ngayon.",
          },
          {
            key: "B",
            text: "Sa palagay ko, mahalaga ang pagbabasa dahil nagpapalawak ito ng kaalaman.",
          },
          {
            key: "C",
            text: "Maganda ang bahay.",
          },
          {
            key: "D",
            text: "Malungkot siya kahapon.",
          },
        ],
        answerKey: "B",
      },
    ],
  },
  // Advanced mode: speaking practice (4 sentences).
  speaking,
  extraActivities: [
    {
      title: "Vocabulary Matching",
      kind: "match",
      instructions: "Match each Filipino expression with its correct English meaning.",
      items: [
        "Filipino",
        "Sa palagay ko",
        "Nag-aalala ako",
        "Sang-ayon ako",
        "Hindi ako sang-ayon",
        "Gayunpaman",
      ],
      choices: [
        "Choices",
        "I am worried",
        "In my opinion",
        "I disagree",
        "I agree",
        "Nevertheless",
      ],
    },
    {
      title: "Identify the Statement",
      kind: "choice",
      instructions: "Identify whether each statement is a Fact, Opinion, or Feeling.",
      items: [
        "Masaya ako sa aking natanggap na regalo.",
        "Ang Pilipinas ay matatagpuan sa Timog-Silangang Asya.",
        "Sa palagay ko, mas epektibo ang pag-aaral sa umaga.",
        "Kinakabahan ako sa aking presentasyon.",
        "Naniniwala ako na dapat pangalagaan ang mga lokal na wika.",
      ],
    },
    {
      title: "Complete the Sentences",
      kind: "fill",
      instructions: "Choose an appropriate expression to complete each sentence.",
      items: [
        "__________, mahalaga ang pagtutulungan sa isang pangkat.",
        "__________ ako sa iyong paliwanag dahil malinaw ito.",
        "__________, may iba pa akong pananaw tungkol sa paksa.",
        "__________ ako dahil bukas na ang aming pagsusulit.",
        "__________, dapat nating isaalang-alang ang lahat ng panig.",
      ],
      choices: [
        "Sa palagay ko",
        "Sang-ayon",
        "Gayunpaman",
        "Kinakabahan",
        "Sa kabuuan",
      ],
    },
    {
      title: "Choose the Most Respectful Response",
      kind: "choice",
      items: [
        "Your classmate expresses an opinion different from yours. What should you say? A. Mali ka at wala kang alam. B. Iginagalang ko ang iyong pananaw, ngunit iba ang aking opinyon. C. Huwag ka nang magsalita. D. Walang saysay ang sinabi mo.",
        "Someone asks why you support a school activity. A. Dahil lang. B. Wala akong pakialam. C. Sang-ayon ako dahil nakatutulong ito sa pagtutulungan ng mga estudyante. D. Hindi ko alam.",
        "You want to ask someone to explain their opinion further. A. Maaari mo bang ipaliwanag pa ang iyong pananaw? B. Tumahimik ka na. C. Mali ang iyong sinabi. D. Ayoko nang makinig.",
      ],
    },
    {
      title: "Arrange the Words",
      kind: "arrange",
      instructions: "Arrange the words to create a complete Filipino sentence.",
      items: [
        "ko / sa / mahalaga / palagay / edukasyon / ang",
        "ako / dahil / masaya / nakapasa / ako",
        "sang-ayon / hindi / ako / iyong / sa / opinyon",
        "pananaw / ang / ko / igalang / iyong / ko",
        "dahil / mahalaga / wika / kultura / ang / ating / bahagi / ito / ng",
      ],
    },
    {
      title: "Translate into Filipino",
      kind: "translate",
      instructions: "Translate the following sentences into Filipino.",
      items: [
        "In my opinion, education is important.",
        "I am nervous about my presentation.",
        "I agree with your explanation.",
        "I respect your opinion, but I have a different perspective.",
        "I believe that learning local languages helps preserve culture.",
      ],
    },
    {
      title: "Opinion Writing Challenge",
      kind: "open",
      instructions: "Choose ONE topic and write a paragraph expressing your opinion.\nTopics:",
      items: [
        "Should students learn Philippine local languages?",
        "Is technology helpful in education?",
        "Should students participate in community activities?",
        "Is teamwork important in achieving a goal?",
        "Should schools provide more opportunities for creative activities?",
      ],
      note: "Requirements:\n• Write at least 6–8 complete Filipino sentences.\n• Begin with an expression of opinion.\n• Include at least two supporting reasons.\n• Provide at least one example.\n• Use at least two connecting expressions.\n• Acknowledge a different perspective or possible opposing opinion.\n• End with a clear concluding statement.",
    },
  ],
  rewards: {
    items: [
      {
        section: "vocabulary",
        label: "Complete the vocabulary section",
        xp: 10,
      },
      // Adjusted for Advanced mode
      {
        section: "conversation",
        label: "Complete the lesson proper + Finish Activities 1–3 + Finish Activities 4–7",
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
        xp: 15,
      },
      // Adjusted for Advanced mode
      {
        section: "speaking",
        label: "Complete speaking practice",
        xp: 15,
      },
      {
        section: "assessment",
        label: "Pass the lesson assessment",
        xp: 20,
      },
    ],
    total: 80,
    badge: {
      name: "Thoughtful Communicator Badge",
    },
    completionRequirement: "Finish the vocabulary and lesson proper sections. Complete the guided conversation activities. Complete the required practice exercises. Obtain at least 70% in the lesson assessment.",
  },
  expectedOutcomes: [
    "Advanced Level Progress: Lesson 21 of 30.",
    "The next lesson will develop these skills further by teaching learners how to give explanations, clarify ideas, and present reasons using more complex Filipino expressions.",
  ],
};
