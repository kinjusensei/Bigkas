import {
  LessonExpressionGroup,
  StructuredLesson,
} from "../../types/structuredLesson";
import {
  dialogue,
  sentences,
  words,
} from "./lessonHelpers";

// Kapampangan Lesson 6 — copied from "Kapampangan_Lesson_6.docx", a
// translation of the Tagalog Lesson 6. The words and sentences are
// working translations. Nothing was corrected. Instructions, activities
// and the assessment keep the document's English.
//
// The document marks some phrases "(?)" — to be checked by a native
// Kapampangan speaker. The marks are left out of what learners see; the
// phrases are listed in kapampanganReviewItems below.

// Phrases the document marks "(?)", exactly as written (without the mark),
// in the document's order.
export const kapampanganReviewItems: string[] = [
  "Maragul a bagay ing pamangan king kultura ning Pilipinas, lalu na king Pampanga. Ing nasi, gulay, karne, i-sdâ, bunga, at aliwang tradisyunal a pamangan ila ing makaiktan keng pamangan.",
  "Nanu ing buri mung kanan? – What do you want to eat?",
  "Buri ku ing adobo. – I want adobo.",
  "Mabayat na ku. – I'm hungry.",
  "Mabusug na ku. – I'm already full.",
  "Masalui ing pamangan. – The food is delicious.",
  "Nasi",
  "Pale",
  "Pitlog",
  "Sdâ",
  "Bunga",
  "Talung",
  "Lasona",
  "Danum",
  "Mainit a tsokolate",
  "Pananghali",
  "Pamamanawan / Hapunan",
  "Mabayat",
  "Mauhaw",
  "Mabusug",
  "Masalui",
  "Nanu ing buri mung kanan?",
  "Buri ku ing adobo.",
  "Nanu ing paburitu mung pamangan?",
  "Paburitu ku ing sinigang.",
  "Masalui ing pamangan.",
  "Ali ku buri ing maanghang a pamangan.",
  "Mikakaluguran ku king bunga.",
  "Kakanan tamu na.",
  "Nanu ing buri mung inumen?",
  "Buri ku ing danum.",
  "Mauhaw na ku.",
  "Makasaup ku nung danum, pu?",
  "Buri mu bang kape?",
  "Ali ku buri ing malamig a inumen.",
  "Mabayat na ku.",
  "Mabusug na ku.",
  "Alang pa ku mikan.",
  "Mikan ka na?",
  "Mitapus ku pa mu mikan.",
  "Masalui ing lutu mu.",
  "Buri mu ba ini?",
  "Makasaup ku bang pamangan, pu?",
  "Pasaup ku ning metung a baso a danum.",
  "Pwede bang dagdagan ing nasi?",
  "Paki-sapat ya ing menu.",
  "Ing pamangan ning Pilipinu lagi yang atin nasi at metung a ulam. Pwedeng atin yang gulay, sabaw, o aliwang kayabe.",
  "Pananghali – Lunch",
  "Hapunan – Dinner",
  "Mamangan ku ning pitlog at tinapay istung almusal. – I eat eggs and bread for breakfast.",
  "Nasi at adobo ing pananghali mi. – We have rice and adobo for lunch.",
  "Sdâ at gulay ing hapunan mi. – We have fish and vegetables for dinner.",
  "Buri ku ing + food or drink",
  "Buri ku ing mangga. – I want mangoes.",
  "Buri ku ing gatas. – I want milk.",
  "Ali ku buri ing + food or drink",
  "Ali ku buri ing kape. – I don't like coffee.",
  "Ali ku buri ing maanghang a pamangan. – I don't like spicy food.",
  "Ali ku buri ing mapait a gulay. – I don't like bitter vegetables.",
  "Paburitu ku ing sinigang. – My favorite is sinigang.",
  "Paburitu ku ing mangga. – My favorite is mango.",
  "Paburitu ku ing adobo. – My favorite is adobo.",
  "Matamis ya ing mangga. – The mango is sweet.",
  "Maslam ya ing sinigang. – The sinigang is sour.",
  "Maanghang ya ing pamangan. – The food is spicy.",
  "Masalui ya ing adobo. – The adobo is delicious.",
  "Pwede bang mag-order, pu? – May I order?",
  "Metung a order ning adobo, pu. – One order of adobo, please.",
  "Pasaup ku ning metung a baso a danum. – May I have a glass of water?",
  "Magkanu ya ini a pamangan? – How much is this food?",
  "Pwede na ing bill, pu. – May I have the bill, please?",
  "Mangan",
  "Minum",
  "Magluluto ya ing ima ning adobo. – Mother is cooking adobo.",
  "Mamangan kami ning hapunan. – We are eating dinner.",
  "Minum ku ning danum. – I am drinking water.",
  "Tikman mu ing bayung lutu. – Try the freshly cooked food.",
];

// Not marked in the document, but worth checking too.
export const kapampanganLesson6Notes: string[] = [
  'Activity 4 item 4: the tiles are "danum / baso / metung / ning / pasaup" but the answer key is "Pasaup ku ning metung a baso a danum.", so tiles "ku", "a" and "a" were added.',
  'Speaking: "Buri ku ing adobo at nasi." has no English in the document; "I want adobo and rice." is inferred.',
  'Speaking: "Minum ku ning malamig a danum." has no English in the document; "I am drinking cold water." is inferred.',
  'Speaking: "Masalui ing lutung pamangan." has no English in the document; "The cooked food is delicious." is inferred.',
];

// 4. Vocabulary
const expressionGroups: LessonExpressionGroup[] = [
  {
    title: "A. Common Filipino Dishes",
    intro: [
      "Most dish names are the same in Kapampangan. Pampanga is known as the culinary capital of the Philippines, with famous dishes such as sisig, tocino and morcon.",
    ],
    items: words([
      ["Adobo", "Adobo", "ah-DOH-boh"],
      ["Sinigang", "Sour soup", "see-NEE-gang"],
      ["Tinola", "Chicken ginger soup", "tee-NOH-lah"],
      ["Kare-kare", "Peanut-based stew", "kah-reh-KAH-reh"],
      ["Sisig", "Chopped and seasoned meat dish", "SEE-seeg"],
      ["Pancit", "Noodle dish", "PAHN-seet"],
      ["Lumpia", "Spring roll", "loom-PEE-yah"],
      ["Lechon", "Roasted pig", "LEH-chon"],
      ["Tapsilog", "Beef tapa, fried rice, and egg", "tahp-see-LOG"],
      ["Longganisa", "Filipino sausage", "long-gah-NEE-sah"],
      ["Pinakbet", "Mixed vegetable dish", "pee-NAHK-bet"],
      ["Menudo", "Pork and vegetable stew", "meh-NOO-doh"],
      ["Dinuguan", "Pork blood stew", "dee-noo-GOO-ahn"],
      ["Laing", "Taro leaves cooked in coconut milk", "LAH-eeng"],
      ["Bicol Express", "Spicy coconut milk-based dish", "BEE-kol ehk-SPREHS"],
    ]),
  },
  {
    title: "B. Common Food Items",
    items: words([
      ["Nasi", "Cooked rice", "NA-si", require("../../assets/audio/kapampangan/Nasi.m4a")],
      ["Pale", "Uncooked rice (palay)", "PA-le"],
      ["Tinape", "Bread", "ti-NA-pe", require("../../assets/audio/kapampangan/Tinape.m4a")],
      ["Pitlog", "Egg", "PIT-log"],
      ["Karne", "Meat", "KAR-ne"],
      ["Babi", "Pork / Pig", "BA-bi"],
      ["Manuk", "Chicken", "MA-nuk", require("../../assets/audio/kapampangan/Manuk.m4a")],
      ["Baka", "Beef / Cow", "BA-ka"],
      ["Sdâ", "Fish", "sda"],
      // Spelling aligned to speaker (Nov 24); was "Gulay"
      ["Gule", "Vegetables", "GU-lay"],
      ["Bunga", "Fruits", "BU-nga"],
      ["Keso", "Cheese", "KE-so"],
      ["Gatas", "Milk", "GA-tas"],
      ["Asin", "Salt", "A-sin"],
      ["Asukal", "Sugar", "a-SU-kal"],
      ["Mantika", "Cooking oil", "man-TI-ka"],
    ]),
  },
  {
    title: "C. Fruits and Vegetables",
    items: words([
      ["Saging", "Banana", undefined, require("../../assets/audio/kapampangan/Saging.m4a")],
      ["Mangga", "Mango"],
      ["Mansanas", "Apple"],
      ["Pakwan", "Watermelon"],
      ["Pinya", "Pineapple"],
      ["Papaya", "Papaya"],
      ["Ubas", "Grapes"],
      ["Bayabas", "Guava"],
      ["Kamatis", "Tomato"],
      ["Talung", "Eggplant"],
      ["Kalabasa", "Squash"],
      ["Sitaw", "String beans"],
      ["Repolyo", "Cabbage"],
      ["Karot", "Carrot"],
      ["Patatas", "Potato"],
      ["Lasona", "Onion"],
      ["Bawang", "Garlic"],
      ["Kangkung", "Water spinach"],
    ]),
  },
  {
    title: "D. Drinks",
    items: words([
      ["Danum", "Water", "DA-num"],
      ["Gatas", "Milk", "GA-tas"],
      ["Kape", "Coffee", "KA-pe"],
      ["Tsa", "Tea", "tsa"],
      ["Katas", "Juice", "KA-tas"],
      ["Kalamansi juice", "Calamansi juice", "ka-la-MAN-si"],
      ["Buko juice", "Coconut water", "BU-ko"],
      ["Soft drinks", "Soft drinks", "soft drinks"],
      ["Mainit a tsokolate", "Hot chocolate", "ma-I-nit a tso-ko-LA-te"],
      ["Salabat", "Ginger tea", "sa-LA-bat"],
    ]),
  },
  {
    title: "E. Meals and Food-Related Vocabulary",
    items: words([
      ["Almusal", "Breakfast"],
      ["Pananghali", "Lunch"],
      ["Pamamanawan / Hapunan", "Dinner"],
      ["Meryenda", "Snack"],
      ["Pamangan", "Food"],
      ["Inumin", "Drink / Beverage"],
      ["Ulam", "Main dish eaten with rice"],
      ["Sahog", "Ingredient"],
      ["Sangkap", "Ingredient"],
      ["Plato", "Plate"],
      ["Kutsara", "Spoon"],
      ["Tinidor", "Fork", undefined, require("../../assets/audio/kapampangan/tinidor.m4a")],
      ["Kutsilyo", "Knife"],
      ["Baso", "Drinking glass"],
      ["Mangkuk", "Bowl"],
      ["Mesa", "Table"],
      ["Resibo", "Receipt"],
      ["Menu", "Menu"],
      ["Presyu", "Price"],
    ]),
  },
  {
    title: "F. Food-Related Expressions",
    items: words([
      ["Mabayat", "Hunger / Hungry"],
      ["Mauhaw", "Thirst / Thirsty"],
      ["Mabusug", "Full / Satisfied after eating"],
      ["Masalui", "Delicious"],
      ["Matamis", "Sweet"],
      ["Maslam", "Sour"],
      ["Maalat", "Salty"],
      ["Mapait", "Bitter"],
      ["Maanghang", "Spicy"],
      ["Mainit", "Hot"],
      ["Malamig", "Cold"],
      ["Sariwa", "Fresh"],
      ["Lutu", "Cooked"],
      ["Hilaw", "Raw / Uncooked"],
    ]),
  },
];

// 5. Useful Phrases and Sentences
const situationGroups: LessonExpressionGroup[] = [
  {
    title: "A. Talking About Food",
    items: words([
      ["Nanu ing buri mung kanan?", "What do you want to eat?"],
      ["Buri ku ing adobo.", "I want adobo."],
      // Spelling aligned to speaker (Nov 24); was "paburitu"
      ["Nanu ing paboritu mung pamangan?", "What is your favorite food?"],
      // Spelling aligned to speaker (Nov 24); was "Paburitu"
      ["Paboritu ku ing sinigang.", "Sinigang is my favorite."],
      ["Masalui ing pamangan.", "The food is delicious."],
      ["Ali ku buri ing maanghang a pamangan.", "I don't like spicy food."],
      ["Mikakaluguran ku king bunga.", "I like eating fruits."],
      ["Kakanan tamu na.", "Let's eat."],
    ]),
  },
  {
    title: "B. Talking About Drinks",
    items: words([
      ["Nanu ing buri mung inumen?", "What do you want to drink?"],
      ["Buri ku ing danum.", "I want water."],
      ["Mauhaw na ku.", "I'm thirsty."],
      ["Makasaup ku nung danum, pu?", "May I have some water?"],
      ["Buri mu bang kape?", "Would you like coffee?"],
      ["Ali ku buri ing malamig a inumen.", "I don't like cold drinks."],
    ]),
  },
  {
    title: "C. Talking About Hunger and Fullness",
    items: words([
      ["Mabayat na ku.", "I'm hungry."],
      ["Mabusug na ku.", "I'm already full."],
      ["Alang pa ku mikan.", "I haven't eaten yet."],
      ["Mikan ka na?", "Have you eaten?"],
      ["Mitapus ku pa mu mikan.", "I just finished eating."],
      ["Masalui ing lutu mu.", "What you cooked is delicious."],
    ]),
  },
  {
    title: "D. Offering and Requesting Food",
    items: words([
      ["Buri mu ba ini?", "Do you want this?"],
      ["Tikman mu ini.", "Try this."],
      ["Makasaup ku bang pamangan, pu?", "May I ask for some food?"],
      [
        "Pasaup ku ning metung a baso a danum.",
        "Please give me a glass of water.",
      ],
      ["Pwede bang dagdagan ing nasi?", "Can I have more rice?"],
      ["Paki-sapat ya ing menu.", "Please bring the menu."],
    ]),
  },
];

export const kapampanganLesson6: StructuredLesson = {
  lessonId: "kapampangan_6",
  dialect: "kapampangan",
  dialectLabel: "Kapampangan",
  lessonNumber: 6,
  title: "Food and Drinks",
  level: "Beginner",
  unit: "Everyday Vocabulary",

  // 3. Lesson Introduction
  intro: [
    // Spelling aligned to speaker (Nov 24); was "gulay"
    "Maragul a bagay ing pamangan king kultura ning Pilipinas, lalu na king Pampanga. Ing nasi, gule, karne, i-sdâ, bunga, at aliwang tradisyunal a pamangan ila ing makaiktan keng pamangan.",
    // Spelling aligned to speaker (Nov 24); was "paburitu"
    "Gagamit uli ding tau ning mapuntayan a pamamagsalita istung magtalakad tungkul king pamangan, kaibat ning bage, o pagsalita king paboritu da.",
    "For example: Nanu ing buri mung kanan? – What do you want to eat? Buri ku ing adobo. – I want adobo. Mabayat na ku. – I'm hungry. Mabusug na ku. – I'm already full. Masalui ing pamangan. – The food is delicious.",
    "Keng leksyun a ini, magaral kayu ning bukabulari tungkul king pamangan at inumin at magpraktis kayung gamitan ya keng aldo-aldo a pamagsalita.",
  ],

  // 2. Learning Objectives (as in the Tagalog Lesson 6, in Kapampangan)
  objectivesIntro: "At the end of this lesson, learners should be able to:",
  objectives: [
    "Identify common Filipino food and drinks using their Kapampangan names.",
    "Recognize vocabulary related to meals, ingredients, and eating.",
    "Express basic food preferences using simple Kapampangan sentences.",
    "Ask and answer questions about food and drinks.",
    "Participate in simple conversations about meals and ordering food.",
  ],

  expressionsIntro:
    "Tap the speaker to hear each word. Read each syllable clearly.",
  expressionGroups,

  // 6. Lesson Proper
  languageNotes: [
    {
      title: "A. Understanding Common Filipino Meals",
      body: [
        // Spelling aligned to speaker (Nov 24); was "gulay"
        "Ing pamangan ning Pilipinu lagi yang atin nasi at metung a ulam. Pwedeng atin yang gule, sabaw, o aliwang kayabe.",
        "Ing tatlung pekamadalas a pamangan ila: Almusal – Breakfast, Pananghali – Lunch, Hapunan – Dinner.",
      ],
      examples: sentences([
        [
          "Mamangan ku ning pitlog at tinapay istung almusal.",
          "I eat eggs and bread for breakfast.",
        ],
        ["Nasi at adobo ing pananghali mi.", "We have rice and adobo for lunch."],
        [
          // Spelling aligned to speaker (Nov 24); was "gulay"
          "Sdâ at gule ing hapunan mi.",
          "We have fish and vegetables for dinner.",
        ],
      ]),
      remember:
        "Ulam does not have a direct one-word English equivalent. It usually refers to the dish eaten alongside rice.",
    },
    {
      title: "B. Expressing Food Preferences",
      body: [
        "Gamitan ing mumunang salita para sabian nung nanu ing buri o ali mung kanan.",
        'Buri ku ing + food or drink: this means "I want" or "I like" something, depending on the context.',
        'Ali ku buri ing + food or drink: this means "I don\'t like" or "I don\'t want" something.',
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        'Paboritu ku ing + food: this means "My favorite is..."',
      ],
      examples: sentences([
        ["Buri ku ing mangga.", "I want mangoes."],
        ["Buri ku ing gatas.", "I want milk."],
        ["Buri ku ing adobo.", "I want adobo."],
        ["Ali ku buri ing kape.", "I don't like coffee."],
        ["Ali ku buri ing maanghang a pamangan.", "I don't like spicy food."],
        // Spelling aligned to speaker (Nov 24); was "gulay"
        ["Ali ku buri ing mapait a gule.", "I don't like bitter vegetables."],
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        ["Paboritu ku ing sinigang.", "My favorite is sinigang."],
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        ["Paboritu ku ing mangga.", "My favorite is mango."],
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        ["Paboritu ku ing adobo.", "My favorite is adobo."],
      ]),
    },
    {
      title: "C. Describing the Taste of Food",
      body: [
        "Matamis – Sweet, Maslam – Sour, Maalat – Salty, Mapait – Bitter, Maanghang – Spicy, Masalui – Delicious.",
      ],
      examples: sentences([
        ["Matamis ya ing mangga.", "The mango is sweet."],
        ["Maslam ya ing sinigang.", "The sinigang is sour."],
        ["Maanghang ya ing pamangan.", "The food is spicy."],
        ["Masalui ya ing adobo.", "The adobo is delicious."],
      ]),
    },
    {
      title: "D. Ordering Food",
      body: ["Istung mag-order, gamitan ing magalang a salita (pu, paki-)."],
      examples: sentences([
        ["Pwede bang mag-order, pu?", "May I order?"],
        ["Metung a order ning adobo, pu.", "One order of adobo, please."],
        [
          "Pasaup ku ning metung a baso a danum.",
          "May I have a glass of water?",
        ],
        ["Magkanu ya ini a pamangan?", "How much is this food?"],
        ["Pwede na ing bill, pu.", "May I have the bill, please?"],
      ]),
    },
    {
      title: "E. Talking About Cooking and Eating",
      body: ["Some common verbs related to food include:"],
      table: {
        leftHeading: "Kapampangan",
        rightHeading: "English",
        rows: [
          { left: "Mangan", right: "To eat" },
          { left: "Minum", right: "To drink" },
          { left: "Magluto", right: "To cook" },
          { left: "Maghanda", right: "To prepare" },
          { left: "Tikman", right: "To taste / Try" },
          { left: "Maglinis / Maghugas", right: "To wash" },
          { left: "Magbili", right: "To buy" },
          { left: "Mag-order", right: "To order" },
        ],
      },
      examples: sentences([
        ["Magluluto ya ing ima ning adobo.", "Mother is cooking adobo."],
        ["Mamangan kami ning hapunan.", "We are eating dinner."],
        ["Minum ku ning danum.", "I am drinking water."],
        ["Tikman mu ing bayung lutu.", "Try the freshly cooked food."],
      ]),
    },
  ],

  situationsTitle: "Useful phrases and sentences",
  situationGroups,

  // 7. Guided Conversations
  conversations: [
    {
      situation: "Conversation 1: Talking About Favorite Food",
      lines: dialogue([
        [
          "Person A",
          // Spelling aligned to speaker (Nov 24); was "paburitu"
          "Nanu ing paboritu mung pamangan?",
          "What is your favorite food?",
        ],
        // Spelling aligned to speaker (Nov 24); was "Paburitu"
        ["Person B", "Paboritu ku ing adobo.", "My favorite is adobo."],
        [
          "Person A",
          "Nanung dahilan buri mu ing adobo?",
          "Why do you like adobo?",
        ],
        [
          "Person B",
          "Uling masalui ya at buri ku ing lasa na.",
          "Because it is delicious and I like its taste.",
        ],
        ["Person A", "Buri mu mu ing sinigang?", "Do you also like sinigang?"],
        [
          "Person B",
          "Wa, buri ku mu ing sinigang.",
          "Yes, I also like sinigang.",
        ],
      ]),
    },
    {
      situation: "Conversation 2: Eating at Home",
      lines: dialogue([
        ["Person A", "Mikan ka na?", "Have you eaten?"],
        [
          "Person B",
          "Alang pa. Nanu ing ulam tamu?",
          "Not yet. What is our main dish?",
        ],
        [
          "Person A",
          // Spelling aligned to speaker (Nov 24); was "gulay"
          "Atin tamung adobo at gule.",
          "We have adobo and vegetables.",
        ],
        ["Person B", "Masalui naman!", "That sounds delicious!"],
        ["Person A", "Mangaru ka na ning nasi.", "Go ahead and get some rice."],
      ]),
    },
    {
      situation: "Conversation 3: Ordering at a Restaurant",
      lines: dialogue([
        [
          "Customer",
          "Mayap a gatpanapun, pu. Makasaup ku bang tamung ing menu?",
          "Good afternoon. May I see the menu?",
        ],
        ["Server", "Wa, pu. Oyni ya ing menu.", "Certainly. Here is the menu."],
        [
          "Customer",
          "Magkanu ya ing metung a order ning pancit?",
          "How much is one order of pancit?",
        ],
        [
          "Server",
          "Metung a dinalan at duang pulu pesu, pu.",
          "It is one hundred twenty pesos.",
        ],
        [
          "Customer",
          "Sige, pu. Metung a order ning pancit at metung a baso a danum.",
          "All right. One order of pancit and one glass of water.",
        ],
        ["Server", "Wa, pu. Antabayan yu pu.", "Certainly. Just a moment."],
      ]),
    },
    {
      situation: "Conversation 4: Offering Drinks",
      lines: dialogue([
        ["Person A", "Mauhaw ka ba?", "Are you thirsty?"],
        [
          "Person B",
          "Wa, medyu mauhaw na ku.",
          "Yes, I'm a little thirsty.",
        ],
        [
          "Person A",
          "Buri mu bang danum o katas ning mangga?",
          "Would you like water or mango juice?",
        ],
        ["Person B", "Danum namu, salamat.", "Just water, thank you."],
        ["Person A", "Oyni ya ing danum mu.", "Here is your water."],
        ["Person B", "Dakal a salamat!", "Thank you very much!"],
      ]),
    },
  ],

  // Activity 1 (Easy mode: 5 pairs). From the speaker questionnaire (Nov 24),
  // item #1: the pairs follow its answer key's letters; the English options
  // it doesn't use are the distractors. The items replaced are in
  // docs/easy-mode-removed/kapampangan-lesson6.md.
  matchActivity: {
    title: "Matching Type",
    instructions:
      "Match the Kapampangan words in Column A with their English meanings in Column B.",
    // From speaker questionnaire (Nov 24), item #1.
    pairs: [
      { id: "1", term: "Nasi", answer: "Cooked rice" },
      { id: "2", term: "Danum", answer: "Water" },
      { id: "3", term: "Manuk", answer: "Chicken" },
      { id: "4", term: "Tinape", answer: "Bread" },
      { id: "5", term: "Saging", answer: "Banana" },
    ],
    // From speaker questionnaire (Nov 24): its unused English options.
    distractors: ["Fish", "Milk", "Egg"],
  },

  // Multiple choice (Easy mode: 3 questions, the speaker questionnaire's
  // items #2–4).
  choiceActivity: {
    title: "Multiple Choice",
    instructions: "Choose the correct answer.",
    questions: [
      // From speaker questionnaire (Nov 24), item #2.
      {
        id: 1,
        prompt: "What is the Kapampangan word for breakfast?",
        options: [
          { key: "A", text: "Apunan" },
          { key: "B", text: "Almusal" },
          { key: "C", text: "Ugtuan" },
          { key: "D", text: "Meryenda" },
        ],
        answerKey: "B",
      },
      // From speaker questionnaire (Nov 24), item #3.
      {
        id: 2,
        prompt: "Which word means vegetables?",
        options: [
          { key: "A", text: "Prutas" },
          { key: "B", text: "Karne" },
          { key: "C", text: "Gule" },
          { key: "D", text: "Asan" },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #4.
      {
        id: 3,
        prompt: "What does manyaman mean?",
        options: [
          { key: "A", text: "Bitter" },
          { key: "B", text: "Sour" },
          { key: "C", text: "Delicious" },
          { key: "D", text: "Salty" },
        ],
        answerKey: "C",
      },
    ],
  },

  // Fill in the blanks (Easy mode: 2 items, the speaker questionnaire's items
  // #5–6). Each item's chips are its own word bank from the questionnaire,
  // less any chip that is the correct answer of another step.
  fillInBlanks: {
    title: "Fill in the Blanks",
    items: [
      // From speaker questionnaire (Nov 24), item #5.
      {
        id: "1",
        sentence: "Ing Kapampangan word for fish is ________.",
        answer: "Asan",
        title: "Fill in the Blanks",
        instructions:
          "Complete each sentence using the correct Kapampangan word.",
        wordBank: ["Ebun", "Asan", "Gatas", "Malat"],
      },
      // From speaker questionnaire (Nov 24), item #6.
      {
        id: "2",
        sentence: "A lemon that tastes sour. ________",
        answer: "Maslam",
        title: "Identify the Taste",
        instructions:
          "Choose the correct Kapampangan word that describes each food.",
        wordBank: ["Malat", "Mayumu", "Mapait", "Ebun", "Maparas", "Gatas", "Maslam"],
      },
    ],
  },

  // Arrange the Words (Easy mode: 1 item, the speaker questionnaire's item
  // #7). The card shows the English ("Make this sentence in Kapampangan: …").
  arrangeWords: {
    title: "Arrange the Words",
    instructions: "Arrange the words to form a correct Kapampangan sentence.",
    items: [
      // From speaker questionnaire (Nov 24), item #7.
      {
        id: "1",
        words: ["sigang", "ku", "ing", "paboritu"],
        answer: ["paboritu", "ku", "ing", "sigang"],
        display: "Paboritu ku ing sigang.",
        meaning: "My favorite is sinigang.",
        distractors: ["mu", "adobo"],
      },
    ],
  },

  // Lesson Assessment (Easy mode: 2 questions, the speaker questionnaire's
  // items #9–10).
  assessment: {
    instructions: "Choose the correct answer.",
    passPercent: 70,
    questions: [
      // From speaker questionnaire (Nov 24), item #9.
      {
        id: 1,
        prompt: "What does Mabsi na ku mean?",
        options: [
          { key: "A", text: "I am hungry." },
          { key: "B", text: "I am thirsty." },
          { key: "C", text: "I am already full." },
          { key: "D", text: "I am cooking." },
        ],
        answerKey: "C",
      },
      // From speaker questionnaire (Nov 24), item #10.
      {
        id: 2,
        prompt: "What does Nanu ing buri mung inuman? mean?",
        options: [
          { key: "A", text: "What do you want to eat?" },
          { key: "B", text: "What do you want to drink?" },
          { key: "C", text: "What is your favorite food?" },
          { key: "D", text: "Have you eaten?" },
        ],
        answerKey: "B",
      },
    ],
  },

  // 8. Activity 6: Listening and Pronunciation (Parts A–D). English
  // meanings are from the vocabulary and phrase tables; three are
  // inferred (see kapampanganLesson6Notes).
  // Easy mode keeps one phrase: the speaker questionnaire's item #8. The
  // phrases replaced are in docs/easy-mode-removed/kapampangan-lesson6.md.
  speaking: {
    title: "Listening and Pronunciation",
    instructions: "Listen to the recorded words and repeat them aloud.",
    phrases: [
      // From speaker questionnaire (Nov 24), item #8.
      {
        id: "1",
        text: "Nanu ing buri mung kanan?",
        meaning: "What do you want to eat?",
      },
    ],
  },

  // 10. Gamification Integration. Same mapping as the Tagalog Lesson 6:
  // food and drinks practice = the matching activity; food preference
  // practice = the multiple choice, fill-in and arrange exercises.
  // Easy mode: every step earns XP (vocabulary 10, conversation 10, matching
  // 5, exercises 10, speaking 10, assessment 15; total 60). Rows marked
  // "Adjusted for Easy mode" were added or had their XP changed; the original
  // rows are in docs/easy-mode-removed/kapampangan-lesson6.md.
  rewards: {
    items: [
      { section: "vocabulary", label: "Vocabulary Review", xp: 10 },
      // Adjusted for Easy mode
      { section: "match", label: "Food and Drinks Practice", xp: 5 },
      { section: "sentences", label: "Food Preference Practice", xp: 10 },
      { section: "conversation", label: "Guided Conversation", xp: 10 },
      // Adjusted for Easy mode
      { section: "speaking", label: "Complete speaking practice", xp: 10 },
      // Adjusted for Easy mode
      { section: "assessment", label: "Lesson Assessment", xp: 15 },
    ],
    total: 60,
    badge: {
      name: "Food Explorer Badge",
      description:
        "Unlock this badge after successfully completing the lesson assessment with a score of at least 70%.",
    },
    completionRequirement:
      "Finish the vocabulary review, complete the practice activities, and obtain at least 70% in the lesson assessment. Learners who do not reach the passing score may review the lesson and retake the assessment.",
  },
};
