import {
  LessonSpeaking,
  StructuredLesson,
} from "../../types/structuredLesson";

// Tagalog Lesson 26 — imported from "Lesson Plan.pdf", pages 509–533.
// The Tagalog and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
//
// Advanced mode: 20 items (1 matching activity with 5 pairs, 4 multiple
// choice, 3 fill in the blanks, 4 Arrange the Words, 4 speaking sentences,
// 4 assessment questions). Items left out are in
// docs/advanced-mode-removed/tagalog-lesson26.md.

const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Listen to the model pronunciation, then repeat the following sentences.",
  phrases: [
    // Added for Advanced mode, from Conversation 1; to be confirmed by the
    // lesson author. The English is added for Advanced mode (the lesson line
    // has none).
    {
      id: "1",
      text: "Ako rin ay nagtitipid para sa mga susunod na pangangailangan.",
      meaning: "I am also saving up for future needs.",
      audioUrl: require("../../assets/audio/Tagalog/Ako rin ay nagtitipid para sa mga susunod na pangangailangan..m4a"),
    },
    // Added for Advanced mode, from Conversation 2; to be confirmed by the
    // lesson author. The English is added for Advanced mode (the lesson line
    // has none).
    {
      id: "2",
      text: "Kailangan ko lang talagang pagbutihin ang pag-aaral ko.",
      meaning: "I just really need to improve my studying.",
      audioUrl: require("../../assets/audio/Tagalog/Kailangan ko lang talagang pagbutihin ang pag-aaral ko..m4a"),
    },
    // Added for Advanced mode, from Conversation 3; to be confirmed by the
    // lesson author. The English is added for Advanced mode (the lesson line
    // has none).
    {
      id: "3",
      text: "Kailangan niyang maging responsable dahil umaasa sa kaniya ang buong pangkat.",
      meaning: "He needs to be responsible because the whole group depends on him.",
      audioUrl: require("../../assets/audio/Tagalog/Kailangan niyang maging responsable dahil umaasa sa kaniya ang buong pangkat..m4a"),
    },
    // Added for Advanced mode, from Conversation 2; to be confirmed by the
    // lesson author. The English is added for Advanced mode (the lesson line
    // has none).
    {
      id: "4",
      text: "Patuloy ka lang sa pagsasanay.",
      meaning: "Just keep on practicing.",
      audioUrl: require("../../assets/audio/Tagalog/Patuloy ka lang sa pagsasanay..m4a"),
    },
  ],
};

export const tagalogLesson26: StructuredLesson = {
  lessonId: "tagalog_26",
  dialect: "tagalog",
  dialectLabel: "Tagalog",
  lessonNumber: 26,
  title: "Idiomatic Expressions and Common Sayings",
  level: "Advanced",
  unit: "Unit 2 – Language Development",
  estimatedDuration: "50–60 minutes",
  prerequisite: "Completion of Lessons 1–25",
  intro: [
    "Languages are not made up of literal words alone. People also use expressions that communicate ideas indirectly through comparisons, symbolism, humor, and cultural references.",
    "These expressions are called idiomatic expressions.",
    "For example:",
    "Filipino: Butas ang bulsa.",
    "Literal translation: The pocket has a hole.",
    "Figurative meaning: Someone has little or no money.",
    "The expression does not necessarily mean that a person's pocket is physically damaged. Instead, it is commonly used to describe someone who has spent too much money or has run out of money.",
    "Another example:",
    "Filipino: Balat-sibuyas.",
    "Literal translation: Onion-skinned.",
    "Figurative meaning: Someone who is easily offended or sensitive.",
    "Understanding these expressions helps learners communicate more naturally and understand Filipino conversations, stories, and everyday interactions.",
    "Filipino idioms and sayings also reflect cultural experiences, values, humor, and traditional wisdom.",
    "Real-life applications:",
    "• Understanding casual conversations.",
    "• Reading Filipino stories and literary texts.",
    "• Interpreting jokes and figurative statements.",
    "• Expressing feelings and opinions more naturally.",
    "• Understanding Filipino cultural references.",
    "• Participating in conversations with native speakers.",
  ],
  objectivesIntro: "By the end of this lesson, learners should be able to:",
  objectives: [
    "Define idiomatic expressions and distinguish them from literal expressions.",
    "Recognize commonly used Filipino idioms and their figurative meanings.",
    "Interpret Filipino proverbs and common sayings based on their context.",
    "Identify the cultural values and lessons reflected in selected Filipino expressions.",
    "Use appropriate idiomatic expressions in everyday conversations.",
    "Distinguish between formal, informal, humorous, and figurative expressions.",
    "Interpret expressions that cannot be translated word for word into English.",
    "Construct sentences and short conversations using idioms and common sayings appropriately.",
  ],
  expressionGroups: [
    {
      title: "A. Important Terms",
      items: [
        {
          term: "Sawikain",
          meaning: "Idiomatic expression",
        },
        {
          term: "Salawikain",
          meaning: "Proverb or traditional saying",
        },
        {
          term: "Kasabihan",
          meaning: "Saying or common expression",
        },
        {
          term: "Tayutay",
          meaning: "Figure of speech",
        },
        {
          term: "Pahiwatig",
          meaning: "Implication or indirect meaning",
        },
        {
          term: "Matalinghagang kahulugan",
          meaning: "Figurative meaning",
        },
        {
          term: "Konteksto",
          meaning: "Context",
        },
        {
          term: "Aral",
          meaning: "Lesson or moral",
        },
        {
          term: "Karunungan",
          meaning: "Wisdom",
        },
        {
          term: "Pagpapahalaga",
          meaning: "Value or appreciation",
        },
        {
          term: "Kultura",
          meaning: "Culture",
        },
        {
          term: "Simbolismo",
          meaning: "Symbolism",
        },
        {
          term: "Paghahambing",
          meaning: "Comparison",
        },
      ],
    },
    {
      title: "B. Common Filipino Idiomatic Expressions (Sawikain)",
      intro: [
        "Important: Idioms can have different interpretations depending on the situation and the speaker. The meanings above are common instructional interpretations rather than strict definitions for every context.",
      ],
      items: [
        {
          term: "Balat-sibuyas",
          meaning: "Onion-skinned",
          usage: "Figurative Meaning: Easily offended or sensitive",
        },
        {
          term: "Butas ang bulsa",
          meaning: "Hole in the pocket",
          usage: "Figurative Meaning: Having little or no money",
        },
        {
          term: "Bukas-palad",
          meaning: "Open-handed",
          usage: "Figurative Meaning: Generous",
        },
        {
          term: "Taingang-kawali",
          meaning: "Frying-pan ears",
          usage: "Figurative Meaning: Pretending not to hear",
        },
        {
          term: "Makapal ang mukha",
          meaning: "Thick-faced",
          usage: "Figurative Meaning: Shameless or lacking embarrassment",
        },
        {
          term: "Nagbibilang ng poste",
          meaning: "Counting electric posts",
          usage: "Figurative Meaning: Unemployed or looking for work",
        },
        {
          term: "Nagpanting ang tainga",
          meaning: "Ears became hot",
          usage: "Figurative Meaning: Became angry after hearing something",
        },
        {
          term: "Maitim ang budhi",
          meaning: "Dark conscience",
          usage: "Figurative Meaning: Having malicious intentions",
        },
        {
          term: "Mahaba ang kamay",
          meaning: "Long hands",
          usage: "Figurative Meaning: Having a tendency to steal",
        },
        {
          term: "Kapit sa patalim",
          meaning: "Clinging to a blade",
          usage: "Figurative Meaning: Being forced to take desperate measures",
        },
        {
          term: "Isang kahig, isang tuka",
          meaning: "One scratch, one peck",
          usage: "Figurative Meaning: Living day to day with barely enough",
        },
        {
          term: "Namamangka sa dalawang ilog",
          meaning: "Riding a boat on two rivers",
          usage: "Figurative Meaning: Trying to support two opposing sides or interests",
        },
        {
          term: "Nagdilang-anghel",
          meaning: "Became an angel's tongue",
          usage: "Figurative Meaning: A prediction or statement came true",
        },
        {
          term: "Itaga sa bato",
          meaning: "Carve it in stone",
          usage: "Figurative Meaning: Treat something as certain or firmly promised",
        },
        {
          term: "Nagbukas ng dibdib",
          meaning: "Opened one's chest",
          usage: "Figurative Meaning: Shared personal feelings or thoughts",
        },
        {
          term: "Nagbukas ng isipan",
          meaning: "Opened the mind",
          usage: "Figurative Meaning: Became more aware or receptive to new ideas",
        },
      ],
    },
    {
      title: "C. Common Filipino Proverbs (Salawikain)",
      items: [
        {
          term: "Filipino Proverb",
          meaning: "English Meaning",
          usage: "Lesson",
        },
        {
          term: "Kung may tiyaga, may nilaga.",
          meaning: "If there is perseverance, there is something to gain.",
          usage: "Hard work and patience bring results.",
        },
        {
          term: "Nasa Diyos ang awa, nasa tao ang gawa.",
          meaning: "Mercy is with God, but action is with people.",
          usage: "Hope should be accompanied by effort.",
        },
        {
          term: "Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan.",
          meaning: "Someone who does not look back at where they came from will not reach their destination.",
          usage: "Remember your roots and the people who helped you.",
        },
        {
          term: "Habang may buhay, may pag-asa.",
          meaning: "While there is life, there is hope.",
          usage: "Never give up while there is still a chance.",
        },
        {
          term: "Daig ng maagap ang masipag.",
          meaning: "Being early can be better than simply being hardworking.",
          usage: "Preparation and punctuality are important.",
        },
        {
          term: "Pag may isinuksok, may madudukot.",
          meaning: "If something has been put away, something can be taken out.",
          usage: "Saving money prepares us for future needs.",
        },
        {
          term: "Ang taong nagigipit, sa patalim kumakapit.",
          meaning: "A desperate person clings to a blade.",
          usage: "Difficult circumstances can lead people to desperate decisions.",
        },
        {
          term: "Kapag may itinanim, may aanihin.",
          meaning: "Whatever is planted will eventually be harvested.",
          usage: "Actions have consequences.",
          audioUrl: require("../../assets/audio/Tagalog/Kapag may itinanim, may aanihin..m4a"),
        },
        {
          term: "Aanhin pa ang damo kung patay na ang kabayo?",
          meaning: "What is grass for when the horse is already dead?",
          usage: "Help or solutions are useless when they come too late.",
        },
        {
          term: "Ang mabuting halimbawa ay higit na mabisa kaysa salita.",
          meaning: "A good example is more effective than words.",
          usage: "Actions can teach more effectively than promises.",
        },
      ],
    },
    {
      title: "D. Expressions Used in Everyday Conversations",
      items: [
        {
          term: "Filipino Expression",
          meaning: "English Meaning",
          usage: "Common Usage",
        },
        {
          term: "Bahala na",
          meaning: "Leave it to fate / We'll see what happens",
          usage: "Facing an uncertain situation",
        },
        {
          term: "Sige lang",
          meaning: "Go ahead / Keep going",
          usage: "Encouraging someone",
        },
        {
          term: "Wala sa sarili",
          meaning: "Not oneself",
          usage: "Appearing distracted or emotionally unsettled",
        },
        {
          term: "Nasa alanganin",
          meaning: "In a difficult position",
          usage: "Describing uncertainty or risk",
        },
        {
          term: "Nagmamadali",
          meaning: "In a hurry",
          usage: "Describing urgency",
        },
        {
          term: "May pakialam",
          meaning: "To care or be concerned",
          usage: "Expressing involvement",
        },
        {
          term: "Walang kibo",
          meaning: "Silent or unresponsive",
          usage: "Describing someone who does not speak",
        },
        {
          term: "Nagpapakitang-tao",
          meaning: "Showing off for others",
          usage: "Acting to impress people",
        },
        {
          term: "Nagkibit-balikat",
          meaning: "Shrugged one's shoulders",
          usage: "Showing indifference or uncertainty",
        },
        {
          term: "Nag-uumapaw ang saya",
          meaning: "Overflowing with happiness",
          usage: "Expressing great happiness",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "A. Understanding Idiomatic Expressions",
      body: [
        "An idiomatic expression is a phrase whose intended meaning is different from the literal meaning of its individual words.",
        "For example:",
        "Expression: Butas ang bulsa.",
        "• Literal meaning: The pocket has a hole.",
        "• Figurative meaning: Someone has little or no money.",
        "Example sentence:",
        "Pagkatapos kong bumili ng mga kailangan sa paaralan, butas na ang bulsa ko.",
        "English: After buying the things I needed for school, I was almost out of money.",
        "Another example:",
        "Expression: Taingang-kawali.",
        "• Literal meaning: Frying-pan ears.",
        "• Figurative meaning: Pretending not to hear something.",
        "Example sentence:",
        "Paulit-ulit siyang pinagsasabihan ng kaniyang ina, ngunit nagtaingang-kawali lamang siya.",
        "English: His mother repeatedly reminded him, but he simply pretended not to hear.",
      ],
      remember: "Do not translate idioms word for word. Instead, identify the intended meaning by considering the entire expression and its context.",
    },
    {
      title: "B. Literal Meaning vs. Figurative Meaning",
      body: [
        "The same words can communicate different meanings depending on whether they are used literally or figuratively.",
        "Example 1: Mahaba ang kamay",
        "Literal interpretation:",
        "• Someone physically has long arms or hands.",
        "Figurative interpretation:",
        "• Someone has a tendency to steal.",
        "Sentence:",
        "Mag-ingat sa kaniya dahil kilala siyang mahaba ang kamay.",
        "English: Be careful around him because he is known to steal.",
        "Example 2: Bukas-palad",
        "Literal interpretation:",
        "• Someone has an open palm.",
        "Figurative interpretation:",
        "• Someone is generous and willing to share.",
        "Sentence:",
        "Bukas-palad ang kanilang pamilya sa pagtulong sa mga nangangailangan.",
        "English: Their family is generous in helping those in need.",
        "Example 3: Balat-sibuyas",
        "Literal interpretation:",
        "• Skin resembling an onion.",
        "Figurative interpretation:",
        "• Someone who is easily offended.",
        "Sentence:",
        "Huwag kang maging balat-sibuyas sa bawat biro ng iyong mga kaibigan.",
        "English: Do not be so sensitive about every joke your friends make.",
      ],
    },
    {
      title: "C. Understanding Filipino Proverbs",
      body: [
        "A proverb, or salawikain, is a traditional saying that communicates wisdom, advice, or a moral lesson.",
        "Unlike many idioms, proverbs usually express a complete idea or lesson.",
        "Example 1: Kung may tiyaga, may nilaga.",
        "Meaning: Patience and perseverance can lead to positive results.",
        "Explanation:",
        "The proverb reminds people that worthwhile achievements often require time, effort, and determination.",
        "Example situation:",
        "A student struggles with programming exercises but continues practicing every day. Eventually, the student becomes more confident in writing code.",
        "The proverb encourages the student to remain patient and persistent.",
        "Example 2: Pag may isinuksok, may madudukot.",
        "Meaning: Saving something now can provide resources when needed later.",
        "Explanation:",
        "This proverb emphasizes the importance of saving money and preparing for unexpected expenses.",
        "Example situation:",
        "A student regularly saves a small portion of their allowance. When an unexpected school expense occurs, the student has money available.",
        "Example 3: Habang may buhay, may pag-asa.",
        "Meaning: There is hope as long as life continues.",
        "Explanation:",
        "This saying encourages people not to give up when facing difficulties.",
        "Example situation:",
        "A student receives a low score on an examination but decides to review the lessons and try again.",
      ],
    },
    {
      title: "D. Interpreting Idioms Through Context",
      body: [
        "Sometimes, learners may encounter an idiom without knowing its meaning. Context can help them understand what the speaker intends to communicate.",
        "Consider the following conversation:",
        "Ana: Bakit hindi sumasagot si Mark?",
        "Leo: Kanina pa siya tinatawag ng guro, pero nagtaingang-kawali lamang siya.",
        "Ana: Ibig sabihin, ayaw niyang makinig?",
        "The surrounding statements reveal that nagtaingang-kawali means pretending not to hear.",
        "Steps for understanding unfamiliar idioms:",
        "• Read or listen to the entire sentence.",
        "• Identify the situation being described.",
        "• Look for clues from the speaker's response.",
        "• Consider whether the literal interpretation makes sense.",
        "• Determine the likely figurative meaning.",
        "• Check whether the expression is appropriate for the context.",
      ],
    },
    {
      title: "E. Using Idioms in Everyday Conversations",
      body: [
        "Idioms can make conversations more expressive and natural when used appropriately.",
        "Example 1: Talking About Money",
        "Mika: Bakit hindi ka sumama sa amin kahapon?",
        "Rina: Pasensya na. Butas ang bulsa ko pagkatapos kong bayaran ang mga gastusin sa paaralan.",
        "Mika: Naiintindihan ko. Mag-ipon na lang tayo para sa susunod nating lakad.",
        "Example 2: Talking About Someone's Behavior",
        "Carlo: Bakit hindi pa rin ginagawa ni Ben ang kaniyang bahagi sa proyekto?",
        "Lea: Ilang beses na namin siyang pinaalalahanan, pero nagtaingang-kawali lamang siya.",
        "Carlo: Kailangan na talaga namin siyang kausapin nang maayos.",
        "Example 3: Encouraging a Friend",
        "Ella: Nahihirapan akong matutuhan ang bagong paksa.",
        "Nico: Huwag kang susuko. Tandaan mo, kung may tiyaga, may nilaga.",
        "Ella: Tama ka. Kailangan ko lamang magpatuloy sa pagsasanay.",
        "Nico: Oo. Habang may buhay, may pag-asa.",
      ],
    },
    {
      title: "F. Understanding Cultural Values in Filipino Sayings",
      body: [
        "Many Filipino sayings reflect values that are commonly emphasized in families and communities.",
      ],
      table: {
        leftHeading: "",
        rightHeading: "",
        rows: [
          {
            left: "Value",
            right: "Related Saying · Meaning",
          },
          {
            left: "Perseverance",
            right: "Kung may tiyaga, may nilaga. · Success requires effort and patience.",
          },
          {
            left: "Gratitude",
            right: "Ang hindi marunong lumingon sa pinanggalingan... · Remember those who helped you.",
          },
          {
            left: "Hope",
            right: "Habang may buhay, may pag-asa. · Do not lose hope.",
          },
          {
            left: "Preparation",
            right: "Daig ng maagap ang masipag. · Being prepared and punctual matters.",
          },
          {
            left: "Saving",
            right: "Pag may isinuksok, may madudukot. · Save for future needs.",
          },
          {
            left: "Responsibility",
            right: "Nasa Diyos ang awa, nasa tao ang gawa. · Take action instead of relying only on hope.",
          },
        ],
      },
    },
    {
      title: "F. Understanding Cultural Values in Filipino Sayings",
      body: [
        "These sayings can provide insight into cultural perspectives, but they should not be treated as rules followed by every Filipino. Their interpretations and relevance can vary among individuals and communities.",
      ],
    },
    {
      title: "G. Appropriate and Inappropriate Usage",
      body: [
        "Not every idiom is appropriate in every situation.",
        "Some expressions are humorous, informal, critical, or potentially insulting.",
        "For example:",
        "• Balat-sibuyas can sound teasing or critical.",
        "• Makapal ang mukha can be insulting when directed at someone.",
        "• Mahaba ang kamay makes a serious accusation about someone's honesty.",
        "• Bukas-palad is generally positive and complimentary.",
        "Guidelines for appropriate usage:",
        "• Consider your relationship with the listener.",
        "• Avoid using insulting idioms to embarrass others.",
        "• Understand the expression before using it.",
        "• Use formal language in academic and professional situations when appropriate.",
        "• Consider regional and generational differences in expression.",
        "• Ask for clarification when an expression is unfamiliar.",
      ],
    },
    {
      title: "H. Common Mistakes When Learning Idioms",
      table: {
        leftHeading: "",
        rightHeading: "",
        rows: [
          {
            left: "Common Mistake",
            right: "Better Approach",
          },
          {
            left: "Translating every word literally",
            right: "Identify the expression's intended meaning.",
          },
          {
            left: "Using an idiom without understanding its context",
            right: "Study examples before using it.",
          },
          {
            left: "Assuming all idioms are appropriate in formal situations",
            right: "Consider the audience and setting.",
          },
          {
            left: "Treating an idiom and a proverb as exactly the same",
            right: "Recognize that idioms are expressions, while proverbs generally communicate complete lessons or wisdom.",
          },
          {
            left: "Assuming every Filipino speaker uses the same expressions",
            right: "Recognize regional and individual differences.",
          },
        ],
      },
    },
    {
      title: "Review and Preparation for the Next Lesson",
      body: [
        "Before proceeding, learners should remember:",
        "• Sawikain refers to idiomatic expressions.",
        "• Salawikain refers to traditional sayings or proverbs.",
        "• Idioms often communicate meanings beyond their literal words.",
        "• Proverbs commonly express advice, wisdom, and moral lessons.",
        "• Context helps determine the intended meaning of an expression.",
        "• Some expressions are informal, humorous, or potentially offensive.",
        "• Cultural and regional differences can influence how expressions are understood and used.",
      ],
    },
  ],
  situationsTitle: "Useful Phrases and Sentences",
  situationGroups: [
    {
      title: "Useful Phrases and Sentences",
      intro: [
        "Practice reading and understanding the following expressions.",
      ],
      items: [
        {
          term: "Butas ang bulsa ko ngayon.",
          meaning: "I am almost out of money.",
        },
        {
          term: "Napakabukas-palad niya sa mga nangangailangan.",
          meaning: "He/She is very generous toward those in need.",
        },
        {
          term: "Huwag kang magtaingang-kawali.",
          meaning: "Do not pretend that you cannot hear.",
        },
        {
          term: "Balat-sibuyas talaga siya.",
          meaning: "He/She is really sensitive.",
        },
        {
          term: "Mahaba ang kamay ng taong iyon.",
          meaning: "That person has a tendency to steal.",
        },
        {
          term: "Kung may tiyaga, may nilaga.",
          meaning: "Patience and perseverance bring results.",
        },
        {
          term: "Habang may buhay, may pag-asa.",
          meaning: "There is hope as long as there is life.",
        },
        {
          term: "Pag may isinuksok, may madudukot.",
          meaning: "Saving now provides something to use later.",
        },
        {
          term: "Nasa Diyos ang awa, nasa tao ang gawa.",
          meaning: "Hope must be accompanied by action.",
        },
        {
          term: "Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan.",
          meaning: "Remember your roots and the people who helped you.",
        },
        {
          term: "Itaga mo sa bato ang sinabi mo.",
          meaning: "Treat what you said as a firm promise.",
        },
        {
          term: "Nagdilang-anghel ka nga!",
          meaning: "Your prediction really came true!",
        },
        {
          term: "Huwag kang basta-basta susuko.",
          meaning: "Do not give up easily.",
        },
        {
          term: "Sa kabila ng mga pagsubok, nagpatuloy siya.",
          meaning: "Despite the challenges, he/she continued.",
        },
        {
          term: "Isang kahig, isang tuka ang kanilang pamumuhay.",
          meaning: "They live from day to day with barely enough to get by.",
        },
      ],
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Talking About Financial Difficulties",
      instructions: "Context: Two classmates are discussing their plans to buy school supplies.",
      lines: [
        {
          speaker: "Mika",
          text: "Nakabili ka na ba ng lahat ng kailangan natin para sa proyekto?",
        },
        {
          speaker: "Rina",
          text: "Hindi pa. Medyo butas ang bulsa ko ngayon dahil marami akong binayarang gastusin.",
        },
        {
          speaker: "Mika",
          text: "Naiintindihan ko. Ako rin ay nagtitipid para sa mga susunod na pangangailangan.",
        },
        {
          speaker: "Rina",
          text: "Mabuti na rin iyon. Sabi nga nila, pag may isinuksok, may madudukot.",
        },
        {
          speaker: "Mika",
          text: "Tama. Mas mabuting mag-ipon habang may pagkakataon.",
        },
      ],
    },
    {
      title: "Conversation 2: Encouraging a Friend",
      instructions: "Context: A student is having difficulty learning a new programming language.",
      lines: [
        {
          speaker: "Carlo",
          text: "Parang hindi ko talaga maintindihan ang bagong programming language na pinag-aaralan natin.",
        },
        {
          speaker: "Lea",
          text: "Huwag kang panghinaan ng loob. Lahat naman ay nagsisimula sa pag-aaral.",
        },
        {
          speaker: "Carlo",
          text: "Pakiramdam ko ay napag-iiwanan na ako ng iba.",
        },
        {
          speaker: "Lea",
          text: "Tandaan mo, kung may tiyaga, may nilaga. Patuloy ka lang sa pagsasanay.",
        },
        {
          speaker: "Carlo",
          text: "Salamat. Kailangan ko lang talagang pagbutihin ang pag-aaral ko.",
        },
        {
          speaker: "Lea",
          text: "Oo. Habang may buhay, may pag-asa.",
        },
      ],
    },
    {
      title: "Conversation 3: Understanding Someone's Behavior",
      instructions: "Context: Two friends are discussing a classmate who ignores reminders.",
      lines: [
        {
          speaker: "Ella",
          text: "Napagsabihan na ba ninyo si Daniel tungkol sa kaniyang gawain?",
        },
        {
          speaker: "Nico",
          text: "Oo, ilang beses na. Pero nagtaingang-kawali lamang siya.",
        },
        {
          speaker: "Ella",
          text: "Sana ay maintindihan niya na mahalaga ang kaniyang bahagi sa proyekto.",
        },
        {
          speaker: "Nico",
          text: "Tama. Kailangan niyang maging responsable dahil umaasa sa kaniya ang buong pangkat.",
        },
        {
          speaker: "Ella",
          text: "Sana ay makausap ninyo siya nang maayos.",
        },
        {
          speaker: "Nico",
          text: "Iyon nga ang plano namin.",
        },
      ],
    },
  ],
  // Advanced mode: 1 matching activity (5 pairs), 4 multiple choice, 3 fill
  // in the blanks, 4 Arrange the Words, 4 speaking sentences, 4 assessment
  // questions.
  // Added for Advanced mode, from the extra "Match the Proverb with Its
  // Lesson"; to be confirmed by the lesson author.
  matchActivity: {
    title: "Match the Proverb with Its Lesson",
    instructions: "Match each proverb with its corresponding lesson.",
    pairs: [
      {
        id: "1",
        term: "Kung may tiyaga, may nilaga.",
        answer: "Perseverance brings results.",
      },
      {
        id: "2",
        term: "Habang may buhay, may pag-asa.",
        answer: "Do not lose hope.",
      },
      {
        id: "3",
        term: "Pag may isinuksok, may madudukot.",
        answer: "Save for future needs.",
      },
      {
        id: "4",
        term: "Ang hindi marunong lumingon sa pinanggalingan...",
        answer: "Remember your origins.",
      },
      {
        id: "5",
        term: "Nasa Diyos ang awa, nasa tao ang gawa.",
        answer: "Take action and responsibility.",
      },
    ],
    // Added for Advanced mode, from the lesson's own tables; to be confirmed
    // by the lesson author. Wrong answers for the matching step.
    distractors: [
      "Being early can be better than simply being hardworking.",
      "A good example is more effective than words.",
      "Leave it to fate.",
    ],
  },
  choiceActivity: {
    title: "Choose the Best Answer",
    instructions: "Read each situation or question, then choose the best answer.",
    questions: [
      // Added for Advanced mode, from the extra "Interpret the Situation"
      // (item 2; options from table B, answer inferred); to be confirmed by
      // the lesson author.
      {
        id: 1,
        prompt: "A person spends almost all their money on unnecessary purchases. Which idiom describes them?",
        options: [
          {
            key: "A",
            text: "Nagbibilang ng poste",
          },
          {
            key: "B",
            text: "Butas ang bulsa",
          },
          {
            key: "C",
            text: "Walang kibo",
          },
          {
            key: "D",
            text: "Namamangka sa dalawang ilog",
          },
        ],
        answerKey: "B",
      },
      // Added for Advanced mode, from the extra "Interpret the Situation"
      // (item 4; options from table B, answer inferred); to be confirmed by
      // the lesson author.
      {
        id: 2,
        prompt: "Someone ignores repeated reminders from a teacher. Which idiom describes them?",
        options: [
          {
            key: "A",
            text: "Taingang-kawali",
          },
          {
            key: "B",
            text: "Makapal ang mukha",
          },
          {
            key: "C",
            text: "Nagbukas ng dibdib",
          },
          {
            key: "D",
            text: "Nagbukas ng isipan",
          },
        ],
        answerKey: "A",
      },
      // Added for Advanced mode, from the extra "Interpret the Situation"
      // (item 5; options from table B, answer inferred); to be confirmed by
      // the lesson author.
      {
        id: 3,
        prompt: "A person generously shares their resources with people in need. Which idiom describes them?",
        options: [
          {
            key: "A",
            text: "Maitim ang budhi",
          },
          {
            key: "B",
            text: "Bukas-palad",
          },
          {
            key: "C",
            text: "Nagpanting ang tainga",
          },
          {
            key: "D",
            text: "Itaga sa bato",
          },
        ],
        answerKey: "B",
      },
      // Advanced mode: moved here from the lesson assessment (question 15).
      {
        id: 4,
        prompt: "Which statement best describes the difference between an idiom and a proverb?",
        options: [
          {
            key: "A",
            text: "Idioms and proverbs always have identical meanings.",
          },
          {
            key: "B",
            text: "Idioms are expressions with figurative meanings, while proverbs generally communicate wisdom or lessons.",
          },
          {
            key: "C",
            text: "Proverbs are only used by children.",
          },
          {
            key: "D",
            text: "Idioms cannot be used in everyday conversations.",
          },
        ],
        answerKey: "B",
      },
    ],
  },
  fillInBlanks: {
    title: "Fill in the Blanks",
    instructions: "Read the situation, then choose the word or expression that completes the sentence.",
    items: [
      // Added for Advanced mode, from the Useful Phrases and Sentences; to be
      // confirmed by the lesson author.
      {
        id: "1",
        situation: "Your neighbors warn you to watch your things around a certain person who often takes what isn't theirs.",
        sentence: "________ ng taong iyon.",
        answer: "Mahaba ang kamay",
        wordBank: [
          "Mahaba ang kamay",
          "Makapal ang mukha",
          "Nagpanting ang tainga",
          "Nagbibilang ng poste",
        ],
        meaning: "That person has a tendency to steal.",
      },
      // Added for Advanced mode, from the Useful Phrases and Sentences; to be
      // confirmed by the lesson author.
      {
        id: "2",
        situation: "Your classmate's family earns just enough each day to buy that day's food.",
        sentence: "________ ang kanilang pamumuhay.",
        answer: "Isang kahig, isang tuka",
        wordBank: [
          "Isang kahig, isang tuka",
          "Makapal ang mukha",
          "Namamangka sa dalawang ilog",
          "Nagbukas ng dibdib",
        ],
        meaning: "They live from day to day with barely enough to get by.",
      },
      // Added for Advanced mode, from the Useful Phrases and Sentences; to be
      // confirmed by the lesson author.
      {
        id: "3",
        situation: "Your friend failed a practice test and wants to stop studying. Encourage them not to give up.",
        sentence: "________ kang basta-basta susuko.",
        answer: "Huwag",
        wordBank: ["Huwag", "Hindi", "Wala"],
        meaning: "Do not give up easily.",
      },
    ],
  },
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // Added for Advanced mode, from the Useful Phrases and Sentences; to be
      // confirmed by the lesson author.
      {
        id: "1",
        words: ["mo", "bato", "sinabi", "Itaga", "sa", "ang", "mo"],
        answer: ["Itaga", "mo", "sa", "bato", "ang", "sinabi", "mo"],
        display: "Itaga mo sa bato ang sinabi mo.",
        meaning: "Treat what you said as a firm promise.",
        situation: "Your friend promises to help you move on Saturday. Tell them to hold firmly to that promise.",
        distractors: ["ko", "isipan"],
      },
      // Added for Advanced mode, from Conversation 1; to be confirmed by the
      // lesson author. The English is added for Advanced mode (the lesson
      // line has none).
      {
        id: "2",
        words: ["mabuting", "habang", "pagkakataon", "Mas", "mag-ipon", "may"],
        answer: ["Mas", "mabuting", "mag-ipon", "habang", "may", "pagkakataon"],
        display: "Mas mabuting mag-ipon habang may pagkakataon.",
        meaning: "It is better to save while there is a chance.",
        situation: "Your friend got some birthday money and asks what to do with it. Advise saving it now.",
        distractors: ["gumastos", "wala"],
      },
      // Added for Advanced mode, from Conversation 2; to be confirmed by the
      // lesson author. The English is added for Advanced mode (the lesson
      // line has none).
      {
        id: "3",
        words: ["naman", "nagsisimula", "pag-aaral", "Lahat", "ay", "sa"],
        answer: ["Lahat", "naman", "ay", "nagsisimula", "sa", "pag-aaral"],
        display: "Lahat naman ay nagsisimula sa pag-aaral.",
        meaning: "Everyone starts out by learning.",
        situation: "Your friend feels behind in a new class. Remind them that everyone begins as a learner.",
        distractors: ["nagtatapos", "wala"],
      },
      // Added for Advanced mode, from Conversation 3; to be confirmed by the
      // lesson author. The English is added for Advanced mode (the lesson
      // line has none).
      {
        id: "4",
        words: ["ay", "ninyo", "nang", "Sana", "makausap", "siya", "maayos"],
        answer: ["Sana", "ay", "makausap", "ninyo", "siya", "nang", "maayos"],
        display: "Sana ay makausap ninyo siya nang maayos.",
        meaning: "I hope you can talk to him properly.",
        situation: "Your groupmates plan to talk to a member who keeps ignoring his task. Say you hope it goes well.",
        distractors: ["namin", "nila"],
      },
    ],
  },
  assessment: {
    instructions: "Choose the correct answer for each question.",
    // Advanced mode: 70% of 4 questions = 3 correct.
    passPercent: 70,
    questions: [
      {
        id: 1,
        prompt: "What is the figurative meaning of balat-sibuyas?",
        options: [
          {
            key: "A",
            text: "Easily offended",
          },
          {
            key: "B",
            text: "Very hardworking",
          },
          {
            key: "C",
            text: "Extremely wealthy",
          },
          {
            key: "D",
            text: "Physically weak",
          },
        ],
        answerKey: "A",
      },
      {
        id: 2,
        prompt: "Which expression means that a prediction or statement came true?",
        options: [
          {
            key: "A",
            text: "Nagtaingang-kawali",
          },
          {
            key: "B",
            text: "Nagdilang-anghel",
          },
          {
            key: "C",
            text: "Nagbukas ng dibdib",
          },
          {
            key: "D",
            text: "Nagkibit-balikat",
          },
        ],
        answerKey: "B",
      },
      {
        id: 3,
        prompt: "Why should idioms not always be translated literally?",
        options: [
          {
            key: "A",
            text: "They have no meaning.",
          },
          {
            key: "B",
            text: "Their intended meanings may differ from the literal meanings of their words.",
          },
          {
            key: "C",
            text: "They are only used in literature.",
          },
          {
            key: "D",
            text: "They cannot be used in conversations.",
          },
        ],
        answerKey: "B",
      },
      {
        id: 4,
        prompt: "What should a learner consider before using an idiomatic expression?",
        options: [
          {
            key: "A",
            text: "Only the number of words",
          },
          {
            key: "B",
            text: "The context, audience, and intended meaning",
          },
          {
            key: "C",
            text: "Whether the expression is difficult to pronounce",
          },
          {
            key: "D",
            text: "Whether the expression has an English equivalent",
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
      title: "Identify the Meaning of the Idiom",
      kind: "choice",
      instructions: "Choose the correct figurative meaning of each expression.",
      items: [
        "Butas ang bulsa\nA. Has a damaged pocket\nB. Has little or no money\nC. Has many clothes\nD. Is very generous",
        "Balat-sibuyas\nA. Easily offended\nB. Very hardworking\nC. Physically strong\nD. Always hungry",
        "Bukas-palad\nA. Careless\nB. Generous\nC. Impatient\nD. Forgetful",
        "Taingang-kawali\nA. Listening carefully\nB. Speaking loudly\nC. Pretending not to hear\nD. Asking questions",
        "Mahaba ang kamay\nA. Good at writing\nB. Tends to steal\nC. Enjoys helping others\nD. Has long fingers",
        "Nagdilang-anghel\nA. A prediction came true\nB. Someone became angry\nC. Someone told a lie\nD. Someone forgot a promise",
      ],
    },
    {
      title: "Match the Proverb with Its Lesson",
      kind: "match",
      instructions: "Match each proverb with its corresponding lesson.",
      items: [
        "Proverb",
        "Kung may tiyaga, may nilaga.",
        "Habang may buhay, may pag-asa.",
        "Pag may isinuksok, may madudukot.",
        "Ang hindi marunong lumingon sa pinanggalingan...",
        "Nasa Diyos ang awa, nasa tao ang gawa.",
      ],
      choices: [
        "Lesson",
        "Do not lose hope.",
        "Remember your origins.",
        "Perseverance brings results.",
        "Save for future needs.",
        "Take action and responsibility.",
      ],
    },
    {
      title: "Literal or Figurative?",
      kind: "choice",
      instructions: "Identify whether the highlighted expression is being used literally or figuratively.",
      items: [
        "Butas ang bulsa ko kaya kailangan kong bumili ng bagong pantalon.",
        "Butas ang bulsa ko dahil marami akong ginastos ngayong linggo.",
        "Mahaba ang kamay ng bata kaya naabot niya ang mataas na istante.",
        "Mahaba ang kamay ng taong iyon dahil palagi siyang kumukuha ng hindi kaniya.",
        "Bukas ang palad niya habang hinihingi niya ang bayad.",
        "Bukas-palad ang kanilang pamilya sa pagtulong sa mga nangangailangan.",
      ],
    },
    {
      title: "Complete the Conversation",
      kind: "roleplay",
      instructions: "Choose an appropriate idiom or proverb from the word bank to complete each conversation.\nWord Bank:",
      items: [
        "Butas ang bulsa",
        "Kung may tiyaga, may nilaga",
        "Bukas-palad",
        "Taingang-kawali",
        "Habang may buhay, may pag-asa",
        "Ana: Bakit hindi ka bumili ng bagong sapatos? Ben: Hindi muna. __________ ako pagkatapos ng maraming gastusin.",
        "Mika: Nahihirapan akong matutuhan ang bagong aralin. Rina: Huwag kang susuko. __________.",
        "Carlo: Kilala ba ninyo ang pamilya ni Marco? Lea: Oo. Napakabait nila at __________ sila sa mga nangangailangan.",
        "Ella: Ilang beses ko nang pinaalalahanan si Ben. Nico: Baka naman __________ lamang siya.",
        "Mika: Mababa ang nakuha kong marka sa pagsusulit. Rina: Huwag mawalan ng pag-asa. __________.",
      ],
    },
    {
      title: "Interpret the Situation",
      kind: "other",
      instructions: "Read each situation and identify the most appropriate idiom or proverb.",
      items: [
        "A student continues practicing programming despite repeatedly making mistakes.",
        "A person spends almost all their money on unnecessary purchases.",
        "A family regularly saves money for unexpected expenses.",
        "Someone ignores repeated reminders from a teacher.",
        "A person generously shares their resources with people in need.",
      ],
    },
    {
      title: "Explain the Meaning",
      kind: "open",
      instructions: "Explain each expression in your own words. Write 1–2 sentences for each.",
      items: [
        "Kung may tiyaga, may nilaga.",
        "Habang may buhay, may pag-asa.",
        "Nasa Diyos ang awa, nasa tao ang gawa.",
        "Butas ang bulsa.",
        "Bukas-palad.",
      ],
    },
    {
      title: "Use Idioms in Your Own Sentences",
      kind: "open",
      instructions: "Choose five idiomatic expressions or proverbs from this lesson. Use each one in an original Filipino sentence.\nYour sentences should:",
      items: [
        "Demonstrate the correct figurative meaning.",
        "Have enough context to make the expression understandable.",
        "Use appropriate grammar and punctuation.",
        "Reflect a realistic situation.",
      ],
    },
    {
      title: "Short Dialogue Construction",
      kind: "roleplay",
      instructions: "Write a short conversation consisting of 6–8 lines between two people.\nChoose one of the following situations:",
      items: [
        "Two friends discussing financial difficulties.",
        "A student encouraging a classmate who is struggling with schoolwork.",
        "Two classmates discussing an irresponsible group member.",
        "A person giving advice to someone facing a difficult situation.",
      ],
      note: "Use at least three idioms or proverbs from this lesson.",
    },
  ],
  rewards: {
    items: [
      {
        section: "vocabulary",
        label: "Vocabulary and expression review",
        xp: 10,
      },
      // Adjusted for Advanced mode
      {
        section: "conversation",
        label: "Idiom identification + Proverb matching + Context interpretation + Sentence construction + Dialogue construction",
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
      // Adjusted for Advanced mode
      {
        section: "assessment",
        label: "Lesson assessment",
        xp: 20,
      },
    ],
    total: 80,
    badge: {
      name: "Master of Expressions Badge",
    },
    completionRequirement: "Review the vocabulary and idiomatic expressions. Complete the idiom identification activity. Match the proverbs with their corresponding lessons. Interpret idioms using contextual clues. Construct original sentences using selected expressions. Complete the dialogue construction activity. Obtain at least 70% on the lesson assessment.",
  },
};
