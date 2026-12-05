import {
  LessonSpeaking,
  StructuredLesson,
} from "../../types/structuredLesson";

// Tagalog Lesson 20 — imported from "Lesson Plan.pdf", pages 363–387.
// The Tagalog and English text is copied as written, including likely
// typos, which are listed in docs/import-issues.md. Activities without an
// answer key or a screen are in extraActivities.
//
// Intermediate mode: 15 items (1 matching activity with 5 pairs, 5 multiple
// choice, 3 Arrange the Words situations, 3 speaking sentences, 3 assessment
// questions). Items left out are in
// docs/intermediate-mode-removed/tagalog-lesson20.md.

const speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Listen to the model pronunciation, then repeat the following sentences.",
  phrases: [
    // Added for Intermediate mode, from Conversation 1; to be confirmed by
    // the lesson author.
    {
      id: "1",
      text: "Mukhang masaya siyang kasama.",
      meaning: "She seems like someone who is fun to be with.",
      audioUrl: require("../../assets/audio/Tagalog/Mukhang masaya siyang kasama..m4a"),
    },
    // Added for Intermediate mode, from Conversation 2; to be confirmed by
    // the lesson author.
    {
      id: "2",
      text: "Mas gusto ko ang parke sa sentro dahil mas malawak ito.",
      meaning: "I prefer the park in the town center because it is more spacious.",
      audioUrl: require("../../assets/audio/Tagalog/Mas gusto ko ang parke sa sentro dahil mas malawak ito..m4a"),
    },
    // Added for Intermediate mode, from Conversation 3; to be confirmed by
    // the lesson author.
    {
      id: "3",
      text: "Oo, mas magaan ito kaysa sa dati mong bag.",
      meaning: "Yes, it is lighter than your old bag.",
    },
  ],
};

export const tagalogLesson20: StructuredLesson = {
  lessonId: "tagalog_20",
  dialect: "tagalog",
  dialectLabel: "Tagalog",
  lessonNumber: 20,
  title: "Describing People, Places, and Things",
  level: "Intermediate",
  unit: "Unit 3 – Practical Conversations",
  estimatedDuration: "40–50 minutes",
  prerequisite: "Completion of Lessons 1–19",
  intro: [
    "We often describe people, places, and things when communicating with others. We might describe a friend to someone who has never met them, explain what a particular place looks like, or tell someone about an object we want to buy.",
    "In Filipino, adjectives are called pang-uri. They provide additional information about a noun or pronoun by describing its qualities, appearance, condition, size, color, or characteristics.",
    "For example:",
    "• Mabait ang kaibigan ko. – My friend is kind.",
    "• Malinis ang silid-aralan. – The classroom is clean.",
    "• Malaki ang bagong bahay nila. – Their new house is big.",
    "In this lesson, you will learn how to use descriptive words and combine them into more detailed sentences.",
  ],
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify and understand common Filipino adjectives used to describe people, places, and objects.",
    "Describe a person's appearance and personality using appropriate vocabulary.",
    "Describe the characteristics and surroundings of different places.",
    "Explain the qualities, appearance, and usefulness of everyday objects.",
    "Construct descriptive sentences using Filipino adjectives and linking words.",
    "Compare two or more people, places, or objects using comparative and superlative expressions.",
    "Participate in simple conversations involving descriptions and comparisons.",
  ],
  expressionGroups: [
    {
      title: "A. Describing People – Paglalarawan sa Tao",
      intro: [
        "Important: Descriptions of physical appearance should be used respectfully and only when relevant. Avoid using a person's body size, age, or appearance to insult, embarrass, or judge them.",
      ],
      items: [
        {
          term: "Mabait",
          meaning: "Kind",
          pronunciation: "ma-ba-it",
        },
        {
          term: "Masipag",
          meaning: "Hardworking",
          pronunciation: "ma-si-pag",
        },
        {
          term: "Matulungin",
          meaning: "Helpful",
          pronunciation: "ma-tu-lu-ngin",
        },
        {
          term: "Tahimik",
          meaning: "Quiet",
          pronunciation: "ta-hi-mik",
        },
        {
          term: "Palakaibigan",
          meaning: "Friendly",
          pronunciation: "pa-la-ka-i-bi-gan",
        },
        {
          term: "Magalang",
          meaning: "Respectful / Polite",
          pronunciation: "ma-ga-lang",
        },
        {
          term: "Matalino",
          meaning: "Intelligent",
          pronunciation: "ma-ta-li-no",
        },
        {
          term: "Malikhain",
          meaning: "Creative",
          pronunciation: "ma-lik-ha-in",
        },
        {
          term: "Matiyaga",
          meaning: "Patient / Persistent",
          pronunciation: "ma-ti-ya-ga",
        },
        {
          term: "Masayahin",
          meaning: "Cheerful",
          pronunciation: "ma-sa-ya-hin",
        },
        {
          term: "Matangkad",
          meaning: "Tall",
          pronunciation: "ma-tang-kad",
        },
        {
          term: "Pandak",
          meaning: "Short in height",
          pronunciation: "pan-dak",
        },
        {
          term: "Payat",
          meaning: "Thin",
          pronunciation: "pa-yat",
        },
        {
          term: "Mataba",
          meaning: "Fat / Heavyset",
          pronunciation: "ma-ta-ba",
        },
        {
          term: "Bata",
          meaning: "Young",
          pronunciation: "ba-ta",
        },
        {
          term: "Matanda",
          meaning: "Old / Elderly",
          pronunciation: "ma-tan-da",
        },
      ],
    },
    {
      title: "B. Describing Hair and Appearance",
      intro: [
        "Examples:",
      ],
      items: [
        {
          term: "Mahaba ang buhok",
          meaning: "Has long hair",
          pronunciation: "ma-ha-ba ang bu-hok",
        },
        {
          term: "Maikli ang buhok",
          meaning: "Has short hair",
          pronunciation: "ma-ik-li ang bu-hok",
        },
        {
          term: "Kulot",
          meaning: "Curly",
          pronunciation: "ku-lot",
        },
        {
          term: "Tuwid",
          meaning: "Straight",
          pronunciation: "tu-wid",
        },
        {
          term: "Itim ang buhok",
          meaning: "Has black hair",
          pronunciation: "i-tim ang bu-hok",
        },
        {
          term: "May salamin",
          meaning: "Wears glasses",
          pronunciation: "may sa-la-min",
        },
        {
          term: "Nakasuot ng salamin",
          meaning: "Wearing glasses",
          pronunciation: "na-ka-su-ot ng sa-la-min",
        },
        {
          term: "Nakasuot ng damit",
          meaning: "Wearing clothes",
          pronunciation: "na-ka-su-ot ng da-mit",
        },
        {
          term: "Mahaba ang buhok ni Ana.",
          meaning: "Ana has long hair.",
        },
        {
          term: "Kulot ang buhok niya.",
          meaning: "His/Her hair is curly.",
        },
        {
          term: "May salamin ang guro namin.",
          meaning: "Our teacher wears glasses.",
        },
      ],
    },
    {
      title: "C. Describing Places – Paglalarawan sa Lugar",
      intro: [
        "Examples:",
      ],
      items: [
        {
          term: "Tahimik",
          meaning: "Quiet",
          pronunciation: "ta-hi-mik",
        },
        {
          term: "Maingay",
          meaning: "Noisy",
          pronunciation: "ma-i-ngay",
        },
        {
          term: "Malinis",
          meaning: "Clean",
          pronunciation: "ma-li-nis",
        },
        {
          term: "Marumi",
          meaning: "Dirty",
          pronunciation: "ma-ru-mi",
        },
        {
          term: "Malawak",
          meaning: "Spacious / Wide",
          pronunciation: "ma-la-wak",
        },
        {
          term: "Makitid",
          meaning: "Narrow",
          pronunciation: "ma-ki-tid",
        },
        {
          term: "Matao",
          meaning: "Crowded",
          pronunciation: "ma-ta-o",
        },
        {
          term: "Payapa",
          meaning: "Peaceful",
          pronunciation: "pa-ya-pa",
        },
        {
          term: "Abala",
          meaning: "Busy",
          pronunciation: "a-ba-la",
        },
        {
          term: "Malamig",
          meaning: "Cold",
          pronunciation: "ma-la-mig",
        },
        {
          term: "Mainit",
          meaning: "Hot",
          pronunciation: "ma-i-nit",
        },
        {
          term: "Maganda",
          meaning: "Beautiful",
          pronunciation: "ma-gan-da",
        },
        {
          term: "Makasaysayan",
          meaning: "Historical",
          pronunciation: "ma-ka-say-sa-yan",
        },
        {
          term: "Malapit",
          meaning: "Near",
          pronunciation: "ma-la-pit",
        },
        {
          term: "Malayo",
          meaning: "Far",
          pronunciation: "ma-la-yo",
        },
        {
          term: "Tahimik ang aming barangay.",
          meaning: "Our neighborhood is quiet.",
        },
        {
          term: "Matao ang palengke tuwing umaga.",
          meaning: "The market is crowded every morning.",
        },
        {
          term: "Makasaysayan ang lumang gusali.",
          meaning: "The old building is historical.",
        },
      ],
    },
    {
      title: "D. Describing Things and Objects – Paglalarawan sa Bagay",
      intro: [
        "Examples:",
      ],
      items: [
        {
          term: "Malaki",
          meaning: "Big",
          pronunciation: "ma-la-ki",
        },
        {
          term: "Maliit",
          meaning: "Small",
          pronunciation: "ma-li-it",
        },
        {
          term: "Mabigat",
          meaning: "Heavy",
          pronunciation: "ma-bi-gat",
        },
        {
          term: "Magaan",
          meaning: "Light (in weight)",
          pronunciation: "ma-ga-an",
        },
        {
          term: "Matibay",
          meaning: "Durable / Strong",
          pronunciation: "ma-ti-bay",
        },
        {
          term: "Marupok",
          meaning: "Fragile",
          pronunciation: "ma-ru-pok",
        },
        {
          term: "Bago",
          meaning: "New",
          pronunciation: "ba-go",
        },
        {
          term: "Luma",
          meaning: "Old",
          pronunciation: "lu-ma",
        },
        {
          term: "Makinis",
          meaning: "Smooth",
          pronunciation: "ma-ki-nis",
        },
        {
          term: "Magaspang",
          meaning: "Rough",
          pronunciation: "ma-gas-pang",
        },
        {
          term: "Malambot",
          meaning: "Soft",
          pronunciation: "ma-lam-bot",
        },
        {
          term: "Matigas",
          meaning: "Hard",
          pronunciation: "ma-ti-gas",
        },
        {
          term: "Kapaki-pakinabang",
          meaning: "Useful",
          pronunciation: "ka-pa-ki-pa-ki-na-bang",
        },
        {
          term: "Abot-kaya",
          meaning: "Affordable",
          pronunciation: "a-bot-ka-ya",
        },
        {
          term: "Mahal",
          meaning: "Expensive",
          pronunciation: "ma-hal",
        },
        {
          term: "Mura",
          meaning: "Cheap / Inexpensive",
          pronunciation: "mu-ra",
        },
        {
          term: "Matibay ang sapatos na ito.",
          meaning: "These shoes are durable.",
        },
        {
          term: "Mabigat ang kahon.",
          meaning: "The box is heavy.",
        },
        {
          term: "Kapaki-pakinabang ang aklat na ito.",
          meaning: "This book is useful.",
        },
      ],
    },
    {
      title: "E. Additional Descriptive Words",
      items: [
        {
          term: "Masarap",
          meaning: "Delicious",
        },
        {
          term: "Mapait",
          meaning: "Bitter",
        },
        {
          term: "Maasim",
          meaning: "Sour",
        },
        {
          term: "Matamis",
          meaning: "Sweet",
        },
        {
          term: "Mabango",
          meaning: "Fragrant / Good-smelling",
        },
        {
          term: "Mabaho",
          meaning: "Foul-smelling",
        },
        {
          term: "Malambing",
          meaning: "Affectionate / Gentle",
        },
        {
          term: "Maayos",
          meaning: "Neat / Well-organized",
        },
        {
          term: "Magulo",
          meaning: "Messy / Disorganized",
        },
        {
          term: "Komportable",
          meaning: "Comfortable",
        },
        {
          term: "Interesante",
          meaning: "Interesting",
        },
        {
          term: "Mahalaga",
          meaning: "Important",
        },
      ],
    },
  ],
  languageNotes: [
    {
      title: "A. Understanding Pang-uri (Adjectives)",
      body: [
        "A pang-uri is a word that describes a person, place, animal, object, or other noun.",
      ],
      examples: [
        {
          text: "Mabait na bata",
          meaning: "Kind child",
        },
        {
          text: "Malinis na bahay",
          meaning: "Clean house",
        },
        {
          text: "Mabigat na bag",
          meaning: "Heavy bag",
        },
        {
          text: "Magandang tanawin",
          meaning: "Beautiful scenery",
        },
      ],
    },
    {
      title: "A. Understanding Pang-uri (Adjectives)",
      body: [
        "Adjectives can describe:",
        "• Appearance: matangkad, maliit, mahaba, maganda.",
        "• Personality: mabait, masipag, tahimik, magalang.",
        "• Condition: malinis, marumi, bago, luma.",
        "• Size and weight: malaki, maliit, mabigat, magaan.",
        "• Quality: matibay, marupok, kapaki-pakinabang.",
      ],
    },
    {
      title: "B. Using the Linkers -ng and na",
      body: [
        "In Filipino, linkers connect descriptive words to the nouns they describe.",
        "The two common forms introduced in this lesson are -ng and na.",
        "• Use -ng when the adjective ends in a vowel.",
      ],
      examples: [
        {
          text: "Maganda + bahay = magandang bahay",
          meaning: "Beautiful house",
        },
      ],
    },
    {
      title: "B. Using the Linkers -ng and na",
      body: [
        "• Mabait + bata does not follow this vowel rule because mabait ends in a consonant.",
        "• Maliit + kahon does not use this vowel rule either.",
        "• Use na when the adjective ends in a consonant.",
      ],
      examples: [
        {
          text: "Mabait na tao",
          meaning: "Kind person",
        },
        {
          text: "Maliit na kahon",
          meaning: "Small box",
        },
        {
          text: "Tahimik na lugar",
          meaning: "Quiet place",
        },
      ],
      remember: "The linker changes according to the final sound of the adjective. Some special spelling and sound changes may also occur, so learn the complete expression rather than relying only on a mechanical rule.",
    },
    {
      title: "B. Using the Linkers -ng and na",
      body: [
        "Compare:",
      ],
      examples: [
        {
          text: "Magandang bahay",
          meaning: "Beautiful house",
        },
        {
          text: "Bahay na maganda",
          meaning: "A house that is beautiful",
        },
        {
          text: "Mabait na kaibigan",
          meaning: "Kind friend",
        },
        {
          text: "Kaibigang mabait",
          meaning: "A friend who is kind",
        },
      ],
    },
    {
      title: "C. Describing People Using Complete Sentences",
      body: [
        "When describing a person, you can combine information about their appearance, personality, and clothing.",
      ],
      examples: [
        {
          text: "Si Marco ay matangkad at masipag.",
          meaning: "Marco is tall and hardworking.",
        },
        {
          text: "Mabait at matulungin ang aking kapatid.",
          meaning: "My sibling is kind and helpful.",
        },
        {
          text: "Mahaba ang buhok ni Ana at may salamin siya.",
          meaning: "Ana has long hair and wears glasses.",
        },
        {
          text: "Nakasuot si Pedro ng puting polo.",
          meaning: "Pedro is wearing a white polo shirt.",
        },
        {
          text: "Tahimik siya, pero palakaibigan kapag nakilala mo na.",
          meaning: "He/She is quiet, but friendly once you get to know him/her.",
        },
      ],
    },
    {
      title: "D. Comparing People, Places, and Things",
      body: [
        "You can compare two people, places, or objects using mas ... kaysa sa ....",
        "This expression means more ... than ....",
        "Pattern:",
        "Mas + adjective + kaysa sa + comparison",
      ],
      examples: [
        {
          text: "Mas matangkad si Marco kaysa kay Ben.",
          meaning: "Marco is taller than Ben.",
        },
        {
          text: "Mas malinis ang silid na ito kaysa sa kabilang silid.",
          meaning: "This room is cleaner than the other room.",
        },
        {
          text: "Mas mabigat ang bag ko kaysa sa bag mo.",
          meaning: "My bag is heavier than your bag.",
        },
      ],
    },
    {
      title: "D. Comparing People, Places, and Things",
      body: [
        "You may also use hindi kasing ... ng ... to express that something is not as ... as another.",
      ],
      examples: [
        {
          text: "Hindi kasing laki ng bahay nila ang bahay namin.",
          meaning: "Our house is not as big as their house.",
        },
        {
          text: "Hindi kasing mahal ng sapatos na iyon ang sapatos na ito.",
          meaning: "These shoes are not as expensive as those shoes.",
        },
      ],
    },
    {
      title: "E. Using the Superlative Form",
      body: [
        "The prefix pinaka- is used to express the highest degree of a quality, similar to the most or the -est in English.",
      ],
      examples: [
        {
          text: "Siya ang pinakamabilis sa grupo.",
          meaning: "He/She is the fastest in the group.",
        },
        {
          text: "Ito ang pinakamalaking silid sa paaralan.",
          meaning: "This is the largest room in the school.",
        },
        {
          text: "Si Ana ang pinakamatiyaga sa kanilang magkakaibigan.",
          meaning: "Ana is the most patient among their friends.",
        },
      ],
    },
    {
      title: "F. Describing Places and Objects in Greater Detail",
      body: [
        "A description becomes more useful when you include several details.",
        "Example 1: Describing a place",
        "Malawak at malinis ang parke. Maraming puno at halaman dito. Tahimik ito tuwing umaga, kaya magandang lugar ito para maglakad.",
        "English: The park is spacious and clean. There are many trees and plants here. It is quiet in the morning, so it is a good place for walking.",
        "Example 2: Describing an object",
        "Malaki ang bag na ito. Magaan ito kahit maraming laman. Matibay din ang materyal nito, kaya kapaki-pakinabang ito para sa mga estudyante.",
        "English: This bag is big. It is light even when it contains many things. Its material is also durable, so it is useful for students.",
        "Example 3: Describing a person",
        "Si Liza ay isang mabait at masipag na estudyante. Mahaba ang buhok niya at madalas siyang nakangiti. Palakaibigan din siya at mahilig tumulong sa kaniyang mga kaklase.",
        "English: Liza is a kind and hardworking student. She has long hair and is often smiling. She is also friendly and likes helping her classmates.",
      ],
    },
    {
      title: "G. Expressing Sensory Descriptions",
      body: [
        "You can describe something using your senses.",
      ],
      table: {
        leftHeading: "Filipino Expression",
        rightHeading: "English Meaning",
        rows: [
          {
            left: "Mabango ang bulaklak.",
            right: "The flower smells good.",
          },
          {
            left: "Maingay ang musika.",
            right: "The music is loud.",
          },
          {
            left: "Malamig ang tubig.",
            right: "The water is cold.",
          },
          {
            left: "Matamis ang mangga.",
            right: "The mango is sweet.",
          },
          {
            left: "Magaspang ang ibabaw nito.",
            right: "Its surface is rough.",
          },
          {
            left: "Malambot ang unan.",
            right: "The pillow is soft.",
          },
        ],
      },
    },
    {
      title: "G. Expressing Sensory Descriptions",
      body: [
        "These expressions allow you to give a more complete description instead of simply saying that something is good or bad.",
      ],
    },
  ],
  situationsTitle: "Useful Phrases and Sentences",
  situationGroups: [
    {
      title: "A. Asking About a Person",
      items: [
        {
          term: "Ano ang hitsura niya?",
          meaning: "What does he/she look like?",
        },
        {
          term: "Ano ang ugali niya?",
          meaning: "What is his/her personality like?",
        },
        {
          term: "Matangkad ba siya?",
          meaning: "Is he/she tall?",
        },
        {
          term: "Ano ang kulay ng buhok niya?",
          meaning: "What color is his/her hair?",
        },
        {
          term: "Ano ang suot niya?",
          meaning: "What is he/she wearing?",
        },
      ],
    },
    {
      title: "B. Describing a Person",
      items: [
        {
          term: "Mabait siyang tao.",
          meaning: "He/She is a kind person.",
        },
        {
          term: "Masipag ang kaibigan ko.",
          meaning: "My friend is hardworking.",
        },
        {
          term: "Mahaba ang buhok niya.",
          meaning: "He/She has long hair.",
        },
        {
          term: "Nakasuot siya ng asul na damit.",
          meaning: "He/She is wearing blue clothes.",
        },
        {
          term: "Palakaibigan at matulungin siya.",
          meaning: "He/She is friendly and helpful.",
        },
      ],
    },
    {
      title: "C. Asking About a Place",
      items: [
        {
          term: "Ano ang itsura ng lugar na ito?",
          meaning: "What does this place look like?",
        },
        {
          term: "Malayo ba ang paaralan?",
          meaning: "Is the school far?",
        },
        {
          term: "Matao ba rito?",
          meaning: "Is it crowded here?",
        },
        {
          term: "Ano ang makikita sa lugar na ito?",
          meaning: "What can be seen in this place?",
        },
      ],
    },
    {
      title: "D. Describing a Place",
      items: [
        {
          term: "Malinis ang parke.",
          meaning: "The park is clean.",
        },
        {
          term: "Tahimik ang aming lugar.",
          meaning: "Our place is quiet.",
        },
        {
          term: "Maraming puno rito.",
          meaning: "There are many trees here.",
        },
        {
          term: "Malawak ang palaruan.",
          meaning: "The playground is spacious.",
        },
        {
          term: "Maganda ang tanawin dito.",
          meaning: "The view here is beautiful.",
        },
      ],
    },
    {
      title: "E. Describing an Object",
      items: [
        {
          term: "Ano ang itsura nito?",
          meaning: "What does this look like?",
        },
        {
          term: "Gaano ito kalaki?",
          meaning: "How big is this?",
        },
        {
          term: "Mabigat ba ang bag?",
          meaning: "Is the bag heavy?",
        },
        {
          term: "Matibay ba ang materyal nito?",
          meaning: "Is its material durable?",
        },
        {
          term: "Kapaki-pakinabang ba ito?",
          meaning: "Is this useful?",
        },
      ],
    },
  ],
  conversations: [
    {
      title: "Conversation 1: Describing a Friend",
      lines: [
        {
          speaker: "Ana",
          text: "Sino ang babaeng kasama mo kanina?",
          translation: "Who was the girl with you earlier?",
        },
        {
          speaker: "Ben",
          text: "Kaibigan ko siya. Ang pangalan niya ay Maria.",
          translation: "She is my friend. Her name is Maria.",
        },
        {
          speaker: "Ana",
          text: "Ano ang ugali niya?",
          translation: "What is her personality like?",
        },
        {
          speaker: "Ben",
          text: "Mabait siya at palakaibigan. Masipag din siyang mag-aral.",
          translation: "She is kind and friendly. She also studies hard.",
        },
        {
          speaker: "Ana",
          text: "Ano naman ang hitsura niya?",
          translation: "What does she look like?",
        },
        {
          speaker: "Ben",
          text: "Mahaba ang buhok niya at may salamin siya.",
          translation: "She has long hair and wears glasses.",
        },
        {
          speaker: "Ana",
          text: "Mukhang masaya siyang kasama.",
          translation: "She seems like someone who is fun to be with.",
          audioUrl: require("../../assets/audio/Tagalog/Mukhang masaya siyang kasama..m4a"),
        },
        {
          speaker: "Ben",
          text: "Oo, palagi siyang handang tumulong sa iba.",
          translation: "Yes, she is always willing to help others.",
        },
      ],
    },
    {
      title: "Conversation 2: Comparing Two Places",
      lines: [
        {
          speaker: "Carlo",
          text: "Nakapunta ka na ba sa dalawang parke rito?",
          translation: "Have you visited the two parks here?",
        },
        {
          speaker: "Dina",
          text: "Oo. Nakapunta na ako sa parke malapit sa paaralan at sa parke sa sentro.",
          translation: "Yes. I have visited the park near the school and the park in the town center.",
        },
        {
          speaker: "Carlo",
          text: "Alin ang mas gusto mo?",
          translation: "Which one do you prefer?",
        },
        {
          speaker: "Dina",
          text: "Mas gusto ko ang parke sa sentro dahil mas malawak ito.",
          translation: "I prefer the park in the town center because it is more spacious.",
          audioUrl: require("../../assets/audio/Tagalog/Mas gusto ko ang parke sa sentro dahil mas malawak ito..m4a"),
        },
        {
          speaker: "Carlo",
          text: "Matao ba roon?",
          translation: "Is it crowded there?",
        },
        {
          speaker: "Dina",
          text: "Oo, lalo na tuwing hapon. Pero mas maraming puno roon.",
          translation: "Yes, especially in the afternoon. But there are more trees there.",
        },
        {
          speaker: "Carlo",
          text: "Alin naman ang mas tahimik?",
          translation: "Which one is quieter?",
        },
        {
          speaker: "Dina",
          text: "Mas tahimik ang parke malapit sa paaralan.",
          translation: "The park near the school is quieter.",
        },
      ],
    },
    {
      title: "Conversation 3: Describing an Object",
      lines: [
        {
          speaker: "Ella",
          text: "Ano ang masasabi mo sa bagong bag ko?",
          translation: "What do you think of my new bag?",
        },
        {
          speaker: "Fred",
          text: "Maganda ito! Malaki rin ang espasyo sa loob.",
          translation: "It is beautiful! It also has a lot of space inside.",
        },
        {
          speaker: "Ella",
          text: "Sa tingin mo ba ay matibay ito?",
          translation: "Do you think it is durable?",
        },
        {
          speaker: "Fred",
          text: "Mukhang matibay naman ang materyal. Magaan din ito.",
          translation: "The material seems durable. It is also lightweight.",
        },
        {
          speaker: "Ella",
          text: "Mas magaan ba ito kaysa sa dati kong bag?",
          translation: "Is it lighter than my old bag?",
        },
        {
          speaker: "Fred",
          text: "Oo, mas magaan ito kaysa sa dati mong bag.",
          translation: "Yes, it is lighter than your old bag.",
        },
        {
          speaker: "Ella",
          text: "Salamat! Kailangan ko kasi ng bag na kapaki-pakinabang para sa paaralan.",
          translation: "Thank you! I need a useful bag for school.",
        },
      ],
    },
  ],
  matchActivity: {
    title: "Vocabulary Matching",
    instructions: "Match each Filipino adjective with its correct English meaning.",
    pairs: [
      {
        id: "1",
        term: "Matibay",
        answer: "Durable",
      },
      {
        id: "2",
        term: "Tahimik",
        answer: "Quiet",
      },
      {
        id: "3",
        term: "Malawak",
        answer: "Spacious",
      },
      {
        id: "4",
        term: "Matulungin",
        answer: "Helpful",
      },
      {
        id: "5",
        term: "Marupok",
        answer: "Fragile",
      },
    ],
    // Added for Intermediate mode, from the lesson's own words; to be
    // confirmed by the lesson author. Wrong answers for the matching step.
    distractors: ["Narrow", "Heavy", "Noisy"],
  },
  choiceActivity: {
    title: "Choose the Correct Answer",
    instructions: "Choose the correct answer.",
    questions: [
      // Intermediate mode: moved here from the lesson assessment (question
      // 1).
      {
        id: 1,
        prompt: "What is the Filipino term for an adjective?",
        options: [
          {
            key: "A",
            text: "Panghalip",
          },
          {
            key: "B",
            text: "Pang-uri",
          },
          {
            key: "C",
            text: "Pandiwa",
          },
          {
            key: "D",
            text: "Pangngalan",
          },
        ],
        answerKey: "B",
      },
      // Intermediate mode: moved here from the lesson assessment (question
      // 15).
      {
        id: 2,
        prompt: "Which is the best way to describe an object in detail?",
        options: [
          {
            key: "A",
            text: "Give only its name.",
          },
          {
            key: "B",
            text: "Describe its qualities, size, condition, and usefulness.",
          },
          {
            key: "C",
            text: "Compare it with unrelated objects.",
          },
          {
            key: "D",
            text: "Use words without forming sentences.",
          },
        ],
        answerKey: "B",
      },
      // Intermediate mode: moved here from the lesson assessment (question
      // 9).
      {
        id: 3,
        prompt: "What does matao mean?",
        options: [
          {
            key: "A",
            text: "Peaceful",
          },
          {
            key: "B",
            text: "Crowded",
          },
          {
            key: "C",
            text: "Clean",
          },
          {
            key: "D",
            text: "Cold",
          },
        ],
        answerKey: "B",
      },
      // Intermediate mode: moved here from the lesson assessment (question
      // 12).
      {
        id: 4,
        prompt: "What does palakaibigan mean?",
        options: [
          {
            key: "A",
            text: "Friendly",
          },
          {
            key: "B",
            text: "Quiet",
          },
          {
            key: "C",
            text: "Intelligent",
          },
          {
            key: "D",
            text: "Impatient",
          },
        ],
        answerKey: "A",
      },
      // Intermediate mode: moved here from the lesson assessment (question
      // 13).
      {
        id: 5,
        prompt: "Which sentence describes a place?",
        options: [
          {
            key: "A",
            text: "Masipag ang estudyante.",
          },
          {
            key: "B",
            text: "Malinis ang parke.",
          },
          {
            key: "C",
            text: "Mabait ang kapatid.",
          },
          {
            key: "D",
            text: "Matangkad ang lalaki.",
          },
        ],
        answerKey: "B",
      },
    ],
  },
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Read the situation, then arrange the words to form what you would say.",
    items: [
      // Added for Intermediate mode, from Conversation 1; to be confirmed by
      // the lesson author.
      {
        id: "1",
        words: ["ang", "niya", "Ano", "ugali"],
        answer: ["Ano", "ang", "ugali", "niya"],
        display: "Ano ang ugali niya?",
        meaning: "What is her personality like?",
        situation: "Your friend mentions a new classmate. Ask what that classmate's personality is like.",
        distractors: ["hitsura", "sino"],
      },
      // Added for Intermediate mode, from Conversation 2; to be confirmed by
      // the lesson author.
      {
        id: "2",
        words: ["ang", "gusto", "Alin", "mas", "mo"],
        answer: ["Alin", "ang", "mas", "gusto", "mo"],
        display: "Alin ang mas gusto mo?",
        meaning: "Which one do you prefer?",
        situation: "Your friend has visited both parks in town. Ask which one they prefer.",
        distractors: ["sino", "saan"],
      },
      // Added for Intermediate mode, from Conversation 3; to be confirmed by
      // the lesson author.
      {
        id: "3",
        words: ["ang", "mo", "bagong", "ko", "Ano", "masasabi", "sa", "bag"],
        answer: ["Ano", "ang", "masasabi", "mo", "sa", "bagong", "bag", "ko"],
        display: "Ano ang masasabi mo sa bagong bag ko?",
        meaning: "What do you think of my new bag?",
        situation: "You just bought a new bag. Ask your friend what they think of it.",
        distractors: ["lumang", "sino"],
      },
    ],
  },
  assessment: {
    instructions: "Choose the correct answer.",
    // Intermediate mode: 66% of 3 questions = 2 correct.
    passPercent: 66,
    questions: [
      {
        id: 1,
        prompt: "Which expression means “the most beautiful”?",
        options: [
          {
            key: "A",
            text: "Mas maganda",
          },
          {
            key: "B",
            text: "Pinakamaganda",
          },
          {
            key: "C",
            text: "Magandang",
          },
          {
            key: "D",
            text: "Hindi maganda",
          },
        ],
        answerKey: "B",
      },
      {
        id: 2,
        prompt: "Which sentence correctly compares two objects?",
        options: [
          {
            key: "A",
            text: "Mas mabigat ang bag ko kaysa sa bag mo.",
          },
          {
            key: "B",
            text: "Mabigat kaysa ang bag ko sa bag mo.",
          },
          {
            key: "C",
            text: "Pinaka bag mabigat ko.",
          },
          {
            key: "D",
            text: "Ang bag ko kaysa mabigat.",
          },
        ],
        answerKey: "A",
      },
      {
        id: 3,
        prompt: "Which expression means “not as big as”?",
        options: [
          {
            key: "A",
            text: "Mas malaki kaysa sa",
          },
          {
            key: "B",
            text: "Pinakamalaki",
          },
          {
            key: "C",
            text: "Hindi kasing laki ng",
          },
          {
            key: "D",
            text: "Malaking bahay",
          },
        ],
        answerKey: "C",
      },
    ],
  },
  // Intermediate mode: speaking practice (3 sentences from the lesson).
  speaking,
  extraActivities: [
    {
      title: "Vocabulary Matching",
      kind: "match",
      instructions: "Match each Filipino adjective with its correct English meaning.",
      items: [
        "Filipino",
        "Matibay",
        "Tahimik",
        "Malawak",
        "Matulungin",
        "Marupok",
      ],
      choices: [
        "Choices",
        "Quiet",
        "Durable",
        "Helpful",
        "Spacious",
        "Fragile",
      ],
    },
    {
      title: "Choose the Appropriate Description",
      kind: "choice",
      instructions: "Choose the most appropriate Filipino description for each situation.",
      items: [
        "Your classmate regularly helps other students.\nA. Maingay\nB. Matulungin\nC. Marupok\nD. Malayo",
        "A room has no clutter and is properly arranged.\nA. Malinis\nB. Marumi\nC. Matao\nD. Makitid",
        "A glass object breaks easily.\nA. Matibay\nB. Mabigat\nC. Marupok\nD. Malawak",
        "A place has very little noise.\nA. Maingay\nB. Tahimik\nC. Matao\nD. Abala",
        "A person is respectful and uses polite expressions.\nA. Magalang\nB. Magulo\nC. Mataba\nD. Marumi",
      ],
    },
    {
      title: "Complete the Sentences",
      kind: "fill",
      instructions: "Choose the correct linker or descriptive word to complete each sentence.",
      items: [
        "Maganda___ bahay ang nakita namin.",
        "Mabait ___ guro ang nagturo sa amin.",
        "Mas matangkad si Leo ___ kay Mark.",
        "Ito ang ___ malinis na silid sa gusali.",
        "Malambot ang unan at ___ ang kutson.",
      ],
    },
    {
      title: "Arrange the Words",
      kind: "arrange",
      instructions: "Arrange the words to form a correct Filipino sentence.",
      items: [
        "masipag / si / Ana / ay",
        "malinis / ang / silid-aralan",
        "kaysa / mas / sa / malaki / bahay / ang / amin / kanila",
        "ang / pinakamaganda / ito / tanawin / ay",
        "kaibigan / matulungin / aking / ang",
      ],
    },
    {
      title: "Translate into Filipino",
      kind: "translate",
      instructions: "Translate the following sentences into Filipino.",
      items: [
        "My friend is kind and hardworking.",
        "The park is spacious and clean.",
        "This bag is heavier than that bag.",
        "She has long hair and wears glasses.",
        "This is the most beautiful place in the town.",
      ],
    },
    {
      title: "Writing Challenge",
      kind: "open",
      instructions: "Write a short paragraph in Filipino describing ONE of the following:",
      items: [
        "A friend or family member.",
        "Your school or neighborhood.",
        "An object you often use.",
        "Write at least five complete sentences.",
        "Use at least five descriptive adjectives.",
        "Include at least one sentence using mas ... kaysa sa ... or pinaka-.",
        "Use appropriate Filipino linkers.",
        "Make sure your descriptions are respectful and clear.",
      ],
      note: "Requirements:",
    },
  ],
  rewards: {
    items: [
      {
        section: "vocabulary",
        label: "Complete the vocabulary section",
        xp: 10,
      },
      // Adjusted for Intermediate mode
      {
        section: "conversation",
        label: "Complete the guided conversations + Finish Activities 1–3 + Finish Activities 4–6",
        xp: 10,
      },
      // Adjusted for Intermediate mode
      {
        section: "match",
        label: "Complete matching activity",
        xp: 5,
      },
      // Adjusted for Intermediate mode
      {
        section: "sentences",
        label: "Complete sentence exercise",
        xp: 10,
      },
      // Adjusted for Intermediate mode
      {
        section: "speaking",
        label: "Complete speaking practice",
        xp: 10,
      },
      // Adjusted for Intermediate mode
      {
        section: "assessment",
        label: "Pass the lesson assessment",
        xp: 15,
      },
    ],
    // Adjusted for Intermediate mode
    total: 60,
    badge: {
      name: "Descriptive Communicator Badge",
    },
    completionRequirement: "Finish the vocabulary and lesson proper sections. Complete the guided conversation activities. Complete the required practice exercises. Obtain at least 66% in the lesson assessment.",
  },
  expectedOutcomes: [
    "Intermediate Level Milestone: Completion of Lessons 11–20.",
    "Learners may now proceed to the Intermediate Level Assessment, which evaluates their understanding of everyday conversations, asking for information, directions, pronouns, sentence construction, practical conversations, and descriptive communication.",
  ],
};
