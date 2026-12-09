// Highlights that match the lesson words (generated from lessons 1–10 for
// Basic Story, 1–20 for Old House and 1–30 for Whispers). Per language and
// chapter id: `remove` drops existing highlights by word, `add` adds lesson
// words with the lesson's own English meaning. Applied in storyData.ts.
import type { DialectTermAnnotation, StoryDialect } from "../storyData";

export type ChapterHighlightChanges = {
  remove?: string[];
  add?: DialectTermAnnotation[];
};

export const LESSON_HIGHLIGHTS: Record<
  StoryDialect,
  Record<number, ChapterHighlightChanges>
> = {
  tagalog: {
    1: {
      add: [
        { paragraphIndex: 18, match: "Behind", dialectMatch: "sa likod ng", dialectStart: 72, dialect: "sa likod ng", explanation: "" },
        { paragraphIndex: 20, match: "Outside", dialectMatch: "sa labas ng", dialectStart: 58, dialect: "sa labas ng", explanation: "" },
        { paragraphIndex: 2, match: "Inside", dialectMatch: "sa loob ng", dialectStart: 37, dialect: "sa loob ng", explanation: "" },
        { paragraphIndex: 6, match: "It means", dialectMatch: "ibig sabihin", dialectStart: 46, dialect: "ibig sabihin", explanation: "" },
        { paragraphIndex: 7, match: "Because of...", dialectMatch: "dahil sa", dialectStart: 273, dialect: "dahil sa", explanation: "" },
        { paragraphIndex: 1, match: "Such as / Like", dialectMatch: "gaya ng", dialectStart: 31, dialect: "gaya ng", explanation: "" },
        { paragraphIndex: 7, match: "2", dialectMatch: "dalawa", dialectStart: 185, dialect: "dalawa", explanation: "" },
        { paragraphIndex: 17, match: "After", dialectMatch: "pagkatapos", dialectStart: 235, dialect: "pagkatapos", explanation: "" },
        { paragraphIndex: 10, match: "Continued", dialectMatch: "Nagpatuloy", dialectStart: 0, dialect: "Nagpatuloy", explanation: "" },
        { paragraphIndex: 3, match: "After some time", dialectMatch: "pagkaraan", dialectStart: 19, dialect: "pagkaraan", explanation: "" },
        { paragraphIndex: 12, match: "Began", dialectMatch: "nagsimula", dialectStart: 105, dialect: "nagsimula", explanation: "" },
        { paragraphIndex: 1, match: "Arrive", dialectMatch: "dumating", dialectStart: 6, dialect: "dumating", explanation: "" },
        { paragraphIndex: 7, match: "Walked", dialectMatch: "naglakad", dialectStart: 26, dialect: "naglakad", explanation: "" },
        { paragraphIndex: 1, match: "October", dialectMatch: "Oktubre", dialectStart: 175, dialect: "Oktubre", explanation: "" },
      ],
    },
    2: {
      remove: ["bodega", "kinalawang", "wallpaper", "pasilyo"],
      add: [
        { paragraphIndex: 11, match: "At the end of", dialectMatch: "sa dulo ng", dialectStart: 90, dialect: "sa dulo ng", explanation: "" },
        { paragraphIndex: 10, match: "Particularly", dialectMatch: "partikular na", dialectStart: 362, dialect: "partikular na", explanation: "" },
        { paragraphIndex: 11, match: "Near", dialectMatch: "malapit sa", dialectStart: 384, dialect: "malapit sa", explanation: "" },
        { paragraphIndex: 8, match: "Such as / Like", dialectMatch: "tulad ng", dialectStart: 119, dialect: "tulad ng", explanation: "" },
        { paragraphIndex: 9, match: "Good / Fine", dialectMatch: "mabuti", dialectStart: 391, dialect: "mabuti", explanation: "" },
        { paragraphIndex: 11, match: "Brown", dialectMatch: "kayumanggi", dialectStart: 395, dialect: "kayumanggi", explanation: "" },
        { paragraphIndex: 1, match: "Dark", dialectMatch: "madilim", dialectStart: 51, dialect: "madilim", explanation: "" },
        { paragraphIndex: 3, match: "Old / Elderly", dialectMatch: "matanda", dialectStart: 233, dialect: "matanda", explanation: "" },
        { paragraphIndex: 11, match: "Now / Today", dialectMatch: "ngayon", dialectStart: 287, dialect: "ngayon", explanation: "" },
        { paragraphIndex: 11, match: "Big", dialectMatch: "malaki", dialectStart: 413, dialect: "malaki", explanation: "" },
        { paragraphIndex: 5, match: "Question", dialectMatch: "tanong", dialectStart: 70, dialect: "tanong", explanation: "" },
        { paragraphIndex: 2, match: "Method / Way", dialectMatch: "paraan", dialectStart: 188, dialect: "paraan", explanation: "" },
        { paragraphIndex: 8, match: "While", dialectMatch: "habang", dialectStart: 214, dialect: "habang", explanation: "" },
        { paragraphIndex: 1, match: "Pass through", dialectMatch: "dumaan", dialectStart: 329, dialect: "dumaan", explanation: "" },
      ],
    },
    3: {
      remove: ["pagbagsak", "mga donasyon", "bayan", "grant", "dokumentong pinansyal"],
      add: [
        { paragraphIndex: 12, match: "Despite", dialectMatch: "sa kabila ng", dialectStart: 30, dialect: "sa kabila ng", explanation: "" },
        { paragraphIndex: 5, match: "never", dialectMatch: "hindi kailanman", dialectStart: 224, dialect: "hindi kailanman", explanation: "" },
        { paragraphIndex: 2, match: "Every morning", dialectMatch: "tuwing umaga", dialectStart: 38, dialect: "tuwing umaga", explanation: "" },
        { paragraphIndex: 12, match: "Where", dialectMatch: "kung saan", dialectStart: 108, dialect: "kung saan", explanation: "" },
        { paragraphIndex: 0, match: "Instead", dialectMatch: "Sa halip", dialectStart: 195, dialect: "Sa halip", explanation: "" },
        { paragraphIndex: 1, match: "Name", dialectMatch: "pangalan", dialectStart: 217, dialect: "pangalan", explanation: "" },
        { paragraphIndex: 1, match: "1", dialectMatch: "isa", dialectStart: 382, dialect: "isa", explanation: "" },
        { paragraphIndex: 5, match: "to talk or converse", dialectMatch: "makipag-usap", dialectStart: 18, dialect: "makipag-usap", explanation: "" },
        { paragraphIndex: 9, match: "Information", dialectMatch: "impormasyon", dialectStart: 19, dialect: "impormasyon", explanation: "" },
        { paragraphIndex: 1, match: "Shopping center / Market", dialectMatch: "pamilihan", dialectStart: 338, dialect: "pamilihan", explanation: "" },
        { paragraphIndex: 2, match: "To plan", dialectMatch: "magplano", dialectStart: 57, dialect: "magplano", explanation: "" },
        { paragraphIndex: 6, match: "Thursday", dialectMatch: "Huwebes", dialectStart: 288, dialect: "Huwebes", explanation: "" },
        { paragraphIndex: 0, match: "Family", dialectMatch: "pamilya", dialectStart: 17, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 0, match: "Quiet", dialectMatch: "tahimik", dialectStart: 426, dialect: "tahimik", explanation: "" },
        { paragraphIndex: 6, match: "Work / Job", dialectMatch: "trabaho", dialectStart: 16, dialect: "trabaho", explanation: "" },
      ],
    },
    4: {
      remove: ["tinig", "stress", "presyon", "bulsa", "drower", "unan"],
      add: [
        { paragraphIndex: 12, match: "3", dialectMatch: "tatlo", dialectStart: 27, dialect: "tatlo", explanation: "" },
        { paragraphIndex: 6, match: "Useful", dialectMatch: "kapaki-pakinabang", dialectStart: 142, dialect: "kapaki-pakinabang", explanation: "" },
        { paragraphIndex: 12, match: "Satisfied", dialectMatch: "nasisiyahan", dialectStart: 194, dialect: "nasisiyahan", explanation: "" },
        { paragraphIndex: 12, match: "The following day", dialectMatch: "Kinabukasan", dialectStart: 0, dialect: "Kinabukasan", explanation: "" },
        { paragraphIndex: 3, match: "Spoke", dialectMatch: "nagsalita", dialectStart: 25, dialect: "nagsalita", explanation: "" },
        { paragraphIndex: 12, match: "Store", dialectMatch: "tindahan", dialectStart: 45, dialect: "tindahan", explanation: "" },
        { paragraphIndex: 1, match: "Phrase", dialectMatch: "parirala", dialectStart: 249, dialect: "parirala", explanation: "" },
        { paragraphIndex: 3, match: "Clear", dialectMatch: "Malinaw", dialectStart: 0, dialect: "Malinaw", explanation: "" },
        { paragraphIndex: 10, match: "Reason", dialectMatch: "dahilan", dialectStart: 156, dialect: "dahilan", explanation: "" },
        { paragraphIndex: 6, match: "Stop", dialectMatch: "huminto", dialectStart: 116, dialect: "huminto", explanation: "" },
        { paragraphIndex: 1, match: "Sunday", dialectMatch: "linggo", dialectStart: 34, dialect: "linggo", explanation: "" },
        { paragraphIndex: 1, match: "Cousin", dialectMatch: "pinsan", dialectStart: 429, dialect: "pinsan", explanation: "" },
        { paragraphIndex: 10, match: "Small", dialectMatch: "maliit", dialectStart: 201, dialect: "maliit", explanation: "" },
        { paragraphIndex: 12, match: "Buy", dialectMatch: "bumili", dialectStart: 12, dialect: "bumili", explanation: "" },
        { paragraphIndex: 1, match: "Word", dialectMatch: "salita", dialectStart: 240, dialect: "salita", explanation: "" },
        { paragraphIndex: 1, match: "sometimes", dialectMatch: "minsan", dialectStart: 205, dialect: "minsan", explanation: "" },
      ],
    },
    5: {
      remove: ["archive", "panel na kahoy", "plano", "kasaysayan", "pattern", "atensyon", "lamat"],
      add: [
        { paragraphIndex: 8, match: "In front of", dialectMatch: "sa harap ng", dialectStart: 269, dialect: "sa harap ng", explanation: "" },
        { paragraphIndex: 3, match: "Instead of", dialectMatch: "sa halip na", dialectStart: 152, dialect: "sa halip na", explanation: "" },
        { paragraphIndex: 6, match: "I believe", dialectMatch: "Naniniwala ako", dialectStart: 229, dialect: "Naniniwala ako", explanation: "" },
        { paragraphIndex: 4, match: "4", dialectMatch: "apat", dialectStart: 74, dialect: "apat", explanation: "" },
        { paragraphIndex: 7, match: "Sentence", dialectMatch: "pangungusap", dialectStart: 42, dialect: "pangungusap", explanation: "" },
        { paragraphIndex: 4, match: "Conclusion", dialectMatch: "konklusyon", dialectStart: 317, dialect: "konklusyon", explanation: "" },
        { paragraphIndex: 3, match: "70", dialectMatch: "pitumpu", dialectStart: 79, dialect: "pitumpu", explanation: "" },
        { paragraphIndex: 6, match: "Food", dialectMatch: "pagkain", dialectStart: 271, dialect: "pagkain", explanation: "" },
        { paragraphIndex: 8, match: "Cold", dialectMatch: "malamig", dialectStart: 306, dialect: "malamig", explanation: "" },
        { paragraphIndex: 1, match: "Picture", dialectMatch: "larawan", dialectStart: 104, dialect: "larawan", explanation: "" },
        { paragraphIndex: 3, match: "Purpose", dialectMatch: "layunin", dialectStart: 191, dialect: "layunin", explanation: "" },
        { paragraphIndex: 8, match: "Clean", dialectMatch: "malinis", dialectStart: 476, dialect: "malinis", explanation: "" },
        { paragraphIndex: 5, match: "Near", dialectMatch: "Malapit", dialectStart: 0, dialect: "Malapit", explanation: "" },
        { paragraphIndex: 8, match: "Second", dialectMatch: "ikalawa", dialectStart: 40, dialect: "ikalawa", explanation: "" },
        { paragraphIndex: 0, match: "Wing", dialectMatch: "pakpak", dialectStart: 59, dialect: "pakpak", explanation: "" },
        { paragraphIndex: 12, match: "But / However", dialectMatch: "ngunit", dialectStart: 99, dialect: "ngunit", explanation: "" },
        { paragraphIndex: 2, match: "piece", dialectMatch: "piraso", dialectStart: 110, dialect: "piraso", explanation: "" },
      ],
    },
    6: {
      remove: ["tiwala", "bote", "madilim", "hallucinogen", "kusina"],
      add: [
        { paragraphIndex: 1, match: "Between", dialectMatch: "sa pagitan ng", dialectStart: 176, dialect: "sa pagitan ng", explanation: "" },
        { paragraphIndex: 5, match: "Who", dialectMatch: "kung sino", dialectStart: 596, dialect: "kung sino", explanation: "" },
        { paragraphIndex: 11, match: "although/even if", dialectMatch: "kahit na", dialectStart: 116, dialect: "kahit na", explanation: "" },
        { paragraphIndex: 5, match: "Frightening", dialectMatch: "nakakatakot", dialectStart: 651, dialect: "nakakatakot", explanation: "" },
        { paragraphIndex: 5, match: "Experience", dialectMatch: "karanasan", dialectStart: 386, dialect: "karanasan", explanation: "" },
        { paragraphIndex: 0, match: "40", dialectMatch: "apatnapu", dialectStart: 358, dialect: "apatnapu", explanation: "" },
        { paragraphIndex: 5, match: "Objection", dialectMatch: "pagtutol", dialectStart: 374, dialect: "pagtutol", explanation: "" },
        { paragraphIndex: 1, match: "Delicious", dialectMatch: "Masarap", dialectStart: 401, dialect: "Masarap", explanation: "" },
        { paragraphIndex: 3, match: "Exit / Go out", dialectMatch: "lumabas", dialectStart: 141, dialect: "lumabas", explanation: "" },
        { paragraphIndex: 11, match: "Possibly / It is possible.", dialectMatch: "maaari", dialectStart: 71, dialect: "maaari", explanation: "" },
        { paragraphIndex: 1, match: "Really?", dialectMatch: "talaga", dialectStart: 199, dialect: "talaga", explanation: "" },
        { paragraphIndex: 6, match: "Minute", dialectMatch: "minuto", dialectStart: 237, dialect: "minuto", explanation: "" },
        { paragraphIndex: 5, match: "Earlier", dialectMatch: "kanina", dialectStart: 46, dialect: "kanina", explanation: "" },
        { paragraphIndex: 1, match: "Hot", dialectMatch: "mainit", dialectStart: 381, dialect: "mainit", explanation: "" },
        { paragraphIndex: 6, match: "Short", dialectMatch: "maikli", dialectStart: 126, dialect: "maikli", explanation: "" },
      ],
    },
    7: {
      remove: ["bodega", "paranoya", "tibagan", "sahig", "inihandog", "inskripsiyon"],
      add: [
        { paragraphIndex: 3, match: "Beside", dialectMatch: "sa tabi ng", dialectStart: 117, dialect: "sa tabi ng", explanation: "" },
        { paragraphIndex: 4, match: "In order to understand", dialectMatch: "upang maunawaan", dialectStart: 158, dialect: "upang maunawaan", explanation: "" },
        { paragraphIndex: 0, match: "Although", dialectMatch: "bagaman", dialectStart: 35, dialect: "bagaman", explanation: "" },
        { paragraphIndex: 1, match: "Go down", dialectMatch: "bumaba", dialectStart: 238, dialect: "bumaba", explanation: "" },
        { paragraphIndex: 2, match: "Color", dialectMatch: "kulay", dialectStart: 59, dialect: "kulay", explanation: "" },
        { paragraphIndex: 0, match: "Object / Thing", dialectMatch: "bagay", dialectStart: 117, dialect: "bagay", explanation: "" },
        { paragraphIndex: 1, match: "Door", dialectMatch: "pinto", dialectStart: 62, dialect: "pinto", explanation: "" },
        { paragraphIndex: 9, match: "Answer", dialectMatch: "sagot", dialectStart: 91, dialect: "sagot", explanation: "" },
        { paragraphIndex: 1, match: "Because", dialectMatch: "dahil", dialectStart: 98, dialect: "dahil", explanation: "" },
        { paragraphIndex: 1, match: "Back / Behind", dialectMatch: "likod", dialectStart: 38, dialect: "likod", explanation: "" },
        { paragraphIndex: 1, match: "Side", dialectMatch: "gilid", dialectStart: 213, dialect: "gilid", explanation: "" },
        { paragraphIndex: 1, match: "Above / Upper part", dialectMatch: "itaas", dialectStart: 357, dialect: "itaas", explanation: "" },
        { paragraphIndex: 7, match: "even if/even though", dialectMatch: "kahit", dialectStart: 294, dialect: "kahit", explanation: "" },
        { paragraphIndex: 2, match: "enough", dialectMatch: "sapat", dialectStart: 209, dialect: "sapat", explanation: "" },
        { paragraphIndex: 0, match: "Ending", dialectMatch: "wakas", dialectStart: 180, dialect: "wakas", explanation: "" },
        { paragraphIndex: 4, match: "Tree", dialectMatch: "puno", dialectStart: 49, dialect: "puno", explanation: "" },
      ],
    },
    8: {
      remove: ["aklatan", "pamana", "reputasyon", "sagot"],
      add: [
        { paragraphIndex: 5, match: "Value or appreciation", dialectMatch: "pagpapahalaga", dialectStart: 101, dialect: "pagpapahalaga", explanation: "" },
        { paragraphIndex: 6, match: "Dangerous", dialectMatch: "mapanganib", dialectStart: 19, dialect: "mapanganib", explanation: "" },
        { paragraphIndex: 7, match: "My apologies.", dialectMatch: "paumanhin", dialectStart: 108, dialect: "paumanhin", explanation: "" },
        { paragraphIndex: 2, match: "Sad", dialectMatch: "malungkot", dialectStart: 289, dialect: "malungkot", explanation: "" },
        { paragraphIndex: 6, match: "Low / Short", dialectMatch: "mababa", dialectStart: 64, dialect: "mababa", explanation: "" },
        { paragraphIndex: 3, match: "same", dialectMatch: "pareho", dialectStart: 130, dialect: "pareho", explanation: "" },
        { paragraphIndex: 2, match: "Activity", dialectMatch: "gawain", dialectStart: 275, dialect: "gawain", explanation: "" },
        { paragraphIndex: 9, match: "in order to", dialectMatch: "upang", dialectStart: 206, dialect: "upang", explanation: "" },
        { paragraphIndex: 2, match: "clothes", dialectMatch: "damit", dialectStart: 123, dialect: "damit", explanation: "" },
        { paragraphIndex: 3, match: "True", dialectMatch: "totoo", dialectStart: 76, dialect: "totoo", explanation: "" },
        { paragraphIndex: 9, match: "So / Therefore", dialectMatch: "Kaya", dialectStart: 1, dialect: "Kaya", explanation: "" },
        { paragraphIndex: 3, match: "None / There is no", dialectMatch: "Wala", dialectStart: 218, dialect: "Wala", explanation: "" },
        { paragraphIndex: 10, match: "What", dialectMatch: "ano", dialectStart: 18, dialect: "ano", explanation: "" },
        { paragraphIndex: 2, match: "There is / Has", dialectMatch: "may", dialectStart: 285, dialect: "may", explanation: "" },
      ],
    },
    9: {
      remove: ["dayami", "pinto", "panonood", "paligid"],
      add: [
        { paragraphIndex: 8, match: "finally/in the end", dialectMatch: "sa huli", dialectStart: 38, dialect: "sa huli", explanation: "" },
        { paragraphIndex: 2, match: "Meaningful", dialectMatch: "makabuluhan", dialectStart: 198, dialect: "makabuluhan", explanation: "" },
        { paragraphIndex: 1, match: "Rough", dialectMatch: "magaspang", dialectStart: 77, dialect: "magaspang", explanation: "" },
        { paragraphIndex: 3, match: "To walk", dialectMatch: "maglakad", dialectStart: 54, dialect: "maglakad", explanation: "" },
        { paragraphIndex: 2, match: "Watch", dialectMatch: "manood", dialectStart: 35, dialect: "manood", explanation: "" },
        { paragraphIndex: 2, match: "Saw", dialectMatch: "nakita", dialectStart: 53, dialect: "nakita", explanation: "" },
        { paragraphIndex: 8, match: "To go home", dialectMatch: "umuwi", dialectStart: 49, dialect: "umuwi", explanation: "" },
        { paragraphIndex: 3, match: "Do not", dialectMatch: "Huwag", dialectStart: 1, dialect: "Huwag", explanation: "" },
        { paragraphIndex: 2, match: "Angry", dialectMatch: "galit", dialectStart: 344, dialect: "galit", explanation: "" },
        { paragraphIndex: 2, match: "Time / Hour", dialectMatch: "oras", dialectStart: 45, dialect: "oras", explanation: "" },
        { paragraphIndex: 8, match: "Evening / Night", dialectMatch: "gabi", dialectStart: 165, dialect: "gabi", explanation: "" },
        { paragraphIndex: 8, match: "Sun", dialectMatch: "araw", dialectStart: 109, dialect: "araw", explanation: "" },
        { paragraphIndex: 8, match: "Before", dialectMatch: "bago", dialectStart: 114, dialect: "bago", explanation: "" },
        { paragraphIndex: 8, match: "Inside", dialectMatch: "loob", dialectStart: 93, dialect: "loob", explanation: "" },
      ],
    },
    10: {
      remove: ["mukha"],
      add: [
        { paragraphIndex: 8, match: "I don't know.", dialectMatch: "hindi ko alam", dialectStart: 188, dialect: "hindi ko alam", explanation: "" },
        { paragraphIndex: 2, match: "One morning", dialectMatch: "isang umaga", dialectStart: 178, dialect: "isang umaga", explanation: "" },
        { paragraphIndex: 8, match: "How", dialectMatch: "kung paano", dialectStart: 93, dialect: "kung paano", explanation: "" },
        { paragraphIndex: 2, match: "Wednesday", dialectMatch: "Miyerkules", dialectStart: 243, dialect: "Miyerkules", explanation: "" },
        { paragraphIndex: 9, match: "Argument", dialectMatch: "argumento", dialectStart: 130, dialect: "argumento", explanation: "" },
        { paragraphIndex: 13, match: "Next", dialectMatch: "sumunod", dialectStart: 93, dialect: "sumunod", explanation: "" },
        { paragraphIndex: 5, match: "How much / To what extent", dialectMatch: "gaano", dialectStart: 143, dialect: "gaano", explanation: "" },
        { paragraphIndex: 2, match: "Interest / Hobby", dialectMatch: "hilig", dialectStart: 52, dialect: "hilig", explanation: "" },
        { paragraphIndex: 5, match: "When / Whenever / If", dialectMatch: "kapag", dialectStart: 116, dialect: "kapag", explanation: "" },
        { paragraphIndex: 4, match: "Front", dialectMatch: "harap", dialectStart: 26, dialect: "harap", explanation: "" },
        { paragraphIndex: 9, match: "Person", dialectMatch: "tao", dialectStart: 70, dialect: "tao", explanation: "" },
        { paragraphIndex: 2, match: "first", dialectMatch: "una", dialectStart: 32, dialect: "una", explanation: "" },
      ],
    },
    11: {
      add: [
        { paragraphIndex: 2, match: "When", dialectMatch: "kung kailan", dialectStart: 112, dialect: "kung kailan", explanation: "" },
        { paragraphIndex: 5, match: "Church", dialectMatch: "simbahan", dialectStart: 202, dialect: "simbahan", explanation: "" },
        { paragraphIndex: 1, match: "Neat / Well-organized", dialectMatch: "maayos", dialectStart: 108, dialect: "maayos", explanation: "" },
        { paragraphIndex: 3, match: "Child / Son / Daughter", dialectMatch: "anak", dialectStart: 209, dialect: "anak", explanation: "" },
        { paragraphIndex: 5, match: "Where", dialectMatch: "saan", dialectStart: 351, dialect: "saan", explanation: "" },
      ],
    },
    12: {
      remove: ["archive"],
      add: [
        { paragraphIndex: 0, match: "Northeast", dialectMatch: "hilagang-silangan", dialectStart: 89, dialect: "hilagang-silangan", explanation: "" },
        { paragraphIndex: 4, match: "Help", dialectMatch: "tumulong", dialectStart: 54, dialect: "tumulong", explanation: "" },
        { paragraphIndex: 7, match: "half", dialectMatch: "Kalahati", dialectStart: 74, dialect: "Kalahati", explanation: "" },
        { paragraphIndex: 7, match: "Fast", dialectMatch: "mabilis", dialectStart: 9, dialect: "mabilis", explanation: "" },
        { paragraphIndex: 4, match: "Heard", dialectMatch: "Narinig", dialectStart: 1, dialect: "Narinig", explanation: "" },
        { paragraphIndex: 0, match: "Wind / Air", dialectMatch: "hangin", dialectStart: 68, dialect: "hangin", explanation: "" },
        { paragraphIndex: 0, match: "When", dialectMatch: "kailan", dialectStart: 57, dialect: "kailan", explanation: "" },
        { paragraphIndex: 2, match: "Always", dialectMatch: "palagi", dialectStart: 249, dialect: "palagi", explanation: "" },
        { paragraphIndex: 0, match: "South", dialectMatch: "timog", dialectStart: 12, dialect: "timog", explanation: "" },
        { paragraphIndex: 2, match: "Completely / Fully", dialectMatch: "lubos", dialectStart: 353, dialect: "lubos", explanation: "" },
        { paragraphIndex: 0, match: "If / Whether", dialectMatch: "kung", dialectStart: 52, dialect: "kung", explanation: "" },
      ],
    },
    13: {
      remove: ["simbahan"],
      add: [
        { paragraphIndex: 3, match: "Parents", dialectMatch: "mga magulang", dialectStart: 172, dialect: "mga magulang", explanation: "" },
        { paragraphIndex: 2, match: "November", dialectMatch: "Nobyembre", dialectStart: 267, dialect: "Nobyembre", explanation: "" },
        { paragraphIndex: 3, match: "To go to school / work", dialectMatch: "pumasok", dialectStart: 447, dialect: "pumasok", explanation: "" },
        { paragraphIndex: 4, match: "Horse", dialectMatch: "kabayo", dialectStart: 126, dialect: "kabayo", explanation: "" },
        { paragraphIndex: 2, match: "Sky", dialectMatch: "langit", dialectStart: 257, dialect: "langit", explanation: "" },
        { paragraphIndex: 3, match: "Afternoon", dialectMatch: "hapon", dialectStart: 95, dialect: "hapon", explanation: "" },
        { paragraphIndex: 3, match: "chair", dialectMatch: "upuan", dialectStart: 295, dialect: "upuan", explanation: "" },
        { paragraphIndex: 4, match: "Cause", dialectMatch: "sanhi", dialectStart: 347, dialect: "sanhi", explanation: "" },
        { paragraphIndex: 4, match: "Dog", dialectMatch: "aso", dialectStart: 72, dialect: "aso", explanation: "" },
      ],
    },
    14: {
      add: [
        { paragraphIndex: 10, match: "I know", dialectMatch: "Alam ko", dialectStart: 1, dialect: "Alam ko", explanation: "" },
        { paragraphIndex: 3, match: "Found", dialectMatch: "Nakahanap", dialectStart: 33, dialect: "Nakahanap", explanation: "" },
        { paragraphIndex: 3, match: "Second", dialectMatch: "segundo", dialectStart: 141, dialect: "segundo", explanation: "" },
        { paragraphIndex: 5, match: "Go", dialectMatch: "Pumunta", dialectStart: 0, dialect: "Pumunta", explanation: "" },
        { paragraphIndex: 1, match: "Spacious / Wide", dialectMatch: "malawak", dialectStart: 200, dialect: "malawak", explanation: "" },
        { paragraphIndex: 1, match: "value or amount", dialectMatch: "halaga", dialectStart: 413, dialect: "halaga", explanation: "" },
        { paragraphIndex: 4, match: "Tomorrow", dialectMatch: "bukas", dialectStart: 275, dialect: "bukas", explanation: "" },
        { paragraphIndex: 3, match: "Below / Lower part", dialectMatch: "ibaba", dialectStart: 249, dialect: "ibaba", explanation: "" },
        { paragraphIndex: 1, match: "Heart", dialectMatch: "puso", dialectStart: 225, dialect: "puso", explanation: "" },
        { paragraphIndex: 1, match: "Young", dialectMatch: "bata", dialectStart: 302, dialect: "bata", explanation: "" },
      ],
    },
    15: {
      remove: ["mapa"],
      add: [
        { paragraphIndex: 6, match: "Asked", dialectMatch: "nagtanong", dialectStart: 29, dialect: "nagtanong", explanation: "" },
        { paragraphIndex: 1, match: "Few / A little.", dialectMatch: "kaunti", dialectStart: 426, dialect: "kaunti", explanation: "" },
        { paragraphIndex: 3, match: "Shape", dialectMatch: "hugis", dialectStart: 271, dialect: "hugis", explanation: "" },
        { paragraphIndex: 1, match: "Place", dialectMatch: "lugar", dialectStart: 264, dialect: "lugar", explanation: "" },
      ],
    },
    16: {
      remove: ["pamana"],
      add: [
        { paragraphIndex: 3, match: "Context", dialectMatch: "konteksto", dialectStart: 355, dialect: "konteksto", explanation: "" },
        { paragraphIndex: 1, match: "Waited", dialectMatch: "naghintay", dialectStart: 430, dialect: "naghintay", explanation: "" },
        { paragraphIndex: 1, match: "Details", dialectMatch: "detalye", dialectStart: 32, dialect: "detalye", explanation: "" },
        { paragraphIndex: 0, match: "Leave", dialectMatch: "umalis", dialectStart: 70, dialect: "umalis", explanation: "" },
        { paragraphIndex: 1, match: "Memory", dialectMatch: "alaala", dialectStart: 282, dialect: "alaala", explanation: "" },
        { paragraphIndex: 8, match: "Country", dialectMatch: "bansa", dialectStart: 194, dialect: "bansa", explanation: "" },
        { paragraphIndex: 8, match: "Outside", dialectMatch: "labas", dialectStart: 98, dialect: "labas", explanation: "" },
        { paragraphIndex: 3, match: "Action", dialectMatch: "kilos", dialectStart: 286, dialect: "kilos", explanation: "" },
        { paragraphIndex: 1, match: "Tea", dialectMatch: "tsaa", dialectStart: 394, dialect: "tsaa", explanation: "" },
        { paragraphIndex: 1, match: "Correct / Right", dialectMatch: "tama", dialectStart: 82, dialect: "tama", explanation: "" },
      ],
    },
    17: {
      remove: ["pader", "reputasyon"],
      add: [
        { paragraphIndex: 5, match: "Taking into consideration", dialectMatch: "isinasaalang-alang", dialectStart: 155, dialect: "isinasaalang-alang", explanation: "" },
        { paragraphIndex: 3, match: "Required / Necessary", dialectMatch: "kinakailangan", dialectStart: 132, dialect: "kinakailangan", explanation: "" },
        { paragraphIndex: 2, match: "Why", dialectMatch: "bakit", dialectStart: 462, dialect: "bakit", explanation: "" },
        { paragraphIndex: 3, match: "Grandmother", dialectMatch: "lola", dialectStart: 77, dialect: "lola", explanation: "" },
        { paragraphIndex: 3, match: "whole", dialectMatch: "buo", dialectStart: 187, dialect: "buo", explanation: "" },
      ],
    },
    18: {
      remove: ["disyembre", "pinto", "lola", "pasilyo"],
      add: [
        { paragraphIndex: 5, match: "Helped", dialectMatch: "Nakatulong", dialectStart: 0, dialect: "Nakatulong", explanation: "" },
        { paragraphIndex: 2, match: "Discussion", dialectMatch: "talakayan", dialectStart: 632, dialect: "talakayan", explanation: "" },
        { paragraphIndex: 2, match: "Ongoing or incompleted aspect", dialectMatch: "nagaganap", dialectStart: 557, dialect: "nagaganap", explanation: "" },
        { paragraphIndex: 1, match: "Size / Measurement", dialectMatch: "sukat", dialectStart: 167, dialect: "sukat", explanation: "" },
        { paragraphIndex: 0, match: "Moon", dialectMatch: "buwan", dialectStart: 12, dialect: "buwan", explanation: "" },
        { paragraphIndex: 1, match: "Table", dialectMatch: "mesa", dialectStart: 294, dialect: "mesa", explanation: "" },
        { paragraphIndex: 3, match: "Which", dialectMatch: "alin", dialectStart: 85, dialect: "alin", explanation: "" },
      ],
    },
    19: {
      remove: ["mga dokumento", "tinig", "sumpa"],
      add: [
        { paragraphIndex: 3, match: "6", dialectMatch: "Anim", dialectStart: 0, dialect: "Anim", explanation: "" },
        { paragraphIndex: 1, match: "Event", dialectMatch: "pangyayari", dialectStart: 314, dialect: "pangyayari", explanation: "" },
        { paragraphIndex: 0, match: "20", dialectMatch: "Dalawampu", dialectStart: 36, dialect: "Dalawampu", explanation: "" },
        { paragraphIndex: 6, match: "Ask", dialectMatch: "magtanong", dialectStart: 20, dialect: "magtanong", explanation: "" },
        { paragraphIndex: 5, match: "Dinner", dialectMatch: "hapunan", dialectStart: 368, dialect: "hapunan", explanation: "" },
        { paragraphIndex: 3, match: "Whose / To whom", dialectMatch: "kanino", dialectStart: 53, dialect: "kanino", explanation: "" },
        { paragraphIndex: 5, match: "Third", dialectMatch: "ikatlo", dialectStart: 380, dialect: "ikatlo", explanation: "" },
        { paragraphIndex: 1, match: "Rain", dialectMatch: "ulan", dialectStart: 413, dialect: "ulan", explanation: "" },
      ],
    },
    20: {
      remove: ["tubig", "archive", "lawa"],
      add: [
        { paragraphIndex: 6, match: "Patient / Persistent", dialectMatch: "matiyaga", dialectStart: 76, dialect: "matiyaga", explanation: "" },
        { paragraphIndex: 2, match: "Group", dialectMatch: "pangkat", dialectStart: 126, dialect: "pangkat", explanation: "" },
        { paragraphIndex: 4, match: "Soil / Ground", dialectMatch: "lupa", dialectStart: 101, dialect: "lupa", explanation: "" },
        { paragraphIndex: 8, match: "How many", dialectMatch: "Ilan", dialectStart: 1, dialect: "Ilan", explanation: "" },
      ],
    },
    21: {
      remove: ["ebidensya"],
      add: [
        { paragraphIndex: 5, match: "Topic / Subject matter", dialectMatch: "paksa", dialectStart: 196, dialect: "paksa", explanation: "" },
      ],
    },
    22: {
      remove: ["talaarawan", "simbahan", "takot", "katapatan"],
      add: [
        { paragraphIndex: 0, match: "Research", dialectMatch: "pananaliksik", dialectStart: 291, dialect: "pananaliksik", explanation: "" },
        { paragraphIndex: 3, match: "Condition", dialectMatch: "kondisyon", dialectStart: 228, dialect: "kondisyon", explanation: "" },
        { paragraphIndex: 4, match: "Lesson or moral", dialectMatch: "aral", dialectStart: 258, dialect: "aral", explanation: "" },
      ],
    },
    23: {
      remove: ["mga file", "tinig"],
      add: [
        { paragraphIndex: 1, match: "Tired", dialectMatch: "pagod", dialectStart: 486, dialect: "pagod", explanation: "" },
      ],
    },
    24: {
      remove: ["kusina", "bintana"],
      add: [
        { paragraphIndex: 1, match: "Difficult", dialectMatch: "Mahirap", dialectStart: 0, dialect: "Mahirap", explanation: "" },
        { paragraphIndex: 2, match: "Car", dialectMatch: "kotse", dialectStart: 273, dialect: "kotse", explanation: "" },
      ],
    },
    25: {
      remove: ["kapilya", "bato", "henerasyon", "tagapagmana"],
      add: [
        { paragraphIndex: 10, match: "At the beginning", dialectMatch: "sa simula", dialectStart: 132, dialect: "sa simula", explanation: "" },
        { paragraphIndex: 5, match: "To grow", dialectMatch: "Lumaki", dialectStart: 35, dialect: "Lumaki", explanation: "" },
      ],
    },
    26: {
      remove: ["karahasan", "panloloko", "pamilya", "pag-ibig", "pamana", "pagkakakilanlan"],
      add: [
        { paragraphIndex: 10, match: "Sure / Certain", dialectMatch: "sigurado", dialectStart: 82, dialect: "sigurado", explanation: "" },
        { paragraphIndex: 0, match: "Slow", dialectMatch: "mabagal", dialectStart: 176, dialect: "mabagal", explanation: "" },
        { paragraphIndex: 2, match: "durable", dialectMatch: "matibay", dialectStart: 262, dialect: "matibay", explanation: "" },
      ],
    },
    27: {
      remove: ["apoy", "bahay"],
      add: [
        { paragraphIndex: 1, match: "Agreement", dialectMatch: "pagkakasundo", dialectStart: 71, dialect: "pagkakasundo", explanation: "" },
        { paragraphIndex: 1, match: "Easy", dialectMatch: "madali", dialectStart: 352, dialect: "madali", explanation: "" },
        { paragraphIndex: 3, match: "How", dialectMatch: "paano", dialectStart: 85, dialect: "paano", explanation: "" },
      ],
    },
    28: {
      remove: ["usok", "mga talaarawan", "kasunduan", "sumpa"],
      add: [
        { paragraphIndex: 5, match: "Important", dialectMatch: "mahalaga", dialectStart: 742, dialect: "mahalaga", explanation: "" },
        { paragraphIndex: 2, match: "Gray", dialectMatch: "abo", dialectStart: 222, dialect: "abo", explanation: "" },
      ],
    },
    29: {
      remove: ["umaga", "braso", "pangalan"],
      add: [
        { paragraphIndex: 3, match: "Manager/Supervisor", dialectMatch: "tagapamahala", dialectStart: 83, dialect: "tagapamahala", explanation: "" },
      ],
    },
    30: {
      remove: ["tinig", "bulong", "koro", "kasunduan"],
      add: [
        { paragraphIndex: 3, match: "This means...", dialectMatch: "ibig sabihin nito", dialectStart: 471, dialect: "ibig sabihin nito", explanation: "" },
        { paragraphIndex: 6, match: "24", dialectMatch: "dalawampu't apat", dialectStart: 518, dialect: "dalawampu't apat", explanation: "" },
        { paragraphIndex: 4, match: "Therefore / Because of this", dialectMatch: "kaya naman", dialectStart: 27, dialect: "kaya naman", explanation: "" },
        { paragraphIndex: 3, match: "every month", dialectMatch: "Buwan-buwan", dialectStart: 193, dialect: "Buwan-buwan", explanation: "" },
        { paragraphIndex: 6, match: "Peaceful", dialectMatch: "payapa", dialectStart: 117, dialect: "payapa", explanation: "" },
        { paragraphIndex: 3, match: "Foot / Leg", dialectMatch: "paa", dialectStart: 628, dialect: "paa", explanation: "" },
      ],
    },
    31: {
      remove: ["bahay", "pulis", "bansa", "tinig"],
      add: [
        { paragraphIndex: 6, match: "Sometimes", dialectMatch: "paminsan-minsan", dialectStart: 424, dialect: "paminsan-minsan", explanation: "" },
        { paragraphIndex: 1, match: "Noon", dialectMatch: "tanghali", dialectStart: 290, dialect: "tanghali", explanation: "" },
        { paragraphIndex: 2, match: "Narrative/Account", dialectMatch: "salaysay", dialectStart: 268, dialect: "salaysay", explanation: "" },
        { paragraphIndex: 6, match: "City", dialectMatch: "lungsod", dialectStart: 502, dialect: "lungsod", explanation: "" },
        { paragraphIndex: 8, match: "Finished", dialectMatch: "natapos", dialectStart: 367, dialect: "natapos", explanation: "" },
        { paragraphIndex: 10, match: "North", dialectMatch: "hilaga", dialectStart: 83, dialect: "hilaga", explanation: "" },
        { paragraphIndex: 2, match: "insufficient", dialectMatch: "kulang", dialectStart: 313, dialect: "kulang", explanation: "" },
        { paragraphIndex: 1, match: "Far", dialectMatch: "malayo", dialectStart: 253, dialect: "malayo", explanation: "" },
        { paragraphIndex: 8, match: "Effect or result", dialectMatch: "bunga", dialectStart: 480, dialect: "bunga", explanation: "" },
        { paragraphIndex: 4, match: "Report", dialectMatch: "ulat", dialectStart: 11, dialect: "ulat", explanation: "" },
      ],
    },
    101: {
      add: [
        { paragraphIndex: 2, match: "Star", dialectMatch: "bituin", dialectStart: 54, dialect: "bituin", explanation: "" },
      ],
    },
    103: {
      add: [
        { paragraphIndex: 2, match: "Why are you crying?", dialectMatch: "Bakit ka umiiyak", dialectStart: 1, dialect: "Bakit ka umiiyak", explanation: "" },
      ],
    },
    105: {
      add: [
        { paragraphIndex: 1, match: "1", dialectMatch: "isa", dialectStart: 33, dialect: "isa", explanation: "" },
      ],
    },
    106: {
      add: [
        { paragraphIndex: 0, match: "Clear", dialectMatch: "malinaw", dialectStart: 64, dialect: "malinaw", explanation: "" },
      ],
    },
    107: {
      add: [
        { paragraphIndex: 2, match: "I know", dialectMatch: "Alam ko", dialectStart: 1, dialect: "Alam ko", explanation: "" },
      ],
    },
    108: {
      add: [
        { paragraphIndex: 0, match: "Dark", dialectMatch: "Madilim", dialectStart: 59, dialect: "Madilim", explanation: "" },
      ],
    },
    109: {
      add: [
        { paragraphIndex: 2, match: "Small", dialectMatch: "maliit", dialectStart: 48, dialect: "maliit", explanation: "" },
      ],
    },
    201: {
      add: [
        { paragraphIndex: 7, match: "Across from / Facing", dialectMatch: "tapat ng", dialectStart: 95, dialect: "tapat ng", explanation: "" },
        { paragraphIndex: 4, match: "Friend", dialectMatch: "kaibigan", dialectStart: 38, dialect: "kaibigan", explanation: "" },
        { paragraphIndex: 4, match: "School", dialectMatch: "paaralan", dialectStart: 69, dialect: "paaralan", explanation: "" },
        { paragraphIndex: 0, match: "Family", dialectMatch: "pamilya", dialectStart: 30, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 5, match: "Big", dialectMatch: "Malaki", dialectStart: 0, dialect: "Malaki", explanation: "" },
        { paragraphIndex: 0, match: "Small", dialectMatch: "maliit", dialectStart: 47, dialect: "maliit", explanation: "" },
      ],
    },
    202: {
      add: [
        { paragraphIndex: 1, match: "Beside", dialectMatch: "sa tabi ng", dialectStart: 67, dialect: "sa tabi ng", explanation: "" },
        { paragraphIndex: 0, match: "Exit / Go out", dialectMatch: "lumabas", dialectStart: 14, dialect: "lumabas", explanation: "" },
        { paragraphIndex: 2, match: "Hot", dialectMatch: "mainit", dialectStart: 21, dialect: "mainit", explanation: "" },
        { paragraphIndex: 15, match: "Leave", dialectMatch: "umalis", dialectStart: 24, dialect: "umalis", explanation: "" },
        { paragraphIndex: 11, match: "Why", dialectMatch: "bakit", dialectStart: 22, dialect: "bakit", explanation: "" },
        { paragraphIndex: 7, match: "If / Whether", dialectMatch: "kung", dialectStart: 28, dialect: "kung", explanation: "" },
      ],
    },
    203: {
      add: [
        { paragraphIndex: 5, match: "Near", dialectMatch: "malapit sa", dialectStart: 46, dialect: "malapit sa", explanation: "" },
        { paragraphIndex: 15, match: "Lunch", dialectMatch: "tanghalian", dialectStart: 17, dialect: "tanghalian", explanation: "" },
        { paragraphIndex: 0, match: "Arrive", dialectMatch: "Dumating", dialectStart: 0, dialect: "Dumating", explanation: "" },
        { paragraphIndex: 5, match: "Address / Residence", dialectMatch: "tirahan", dialectStart: 66, dialect: "tirahan", explanation: "" },
        { paragraphIndex: 3, match: "Kind / Good", dialectMatch: "Mabait", dialectStart: 0, dialect: "Mabait", explanation: "" },
        { paragraphIndex: 4, match: "While", dialectMatch: "Habang", dialectStart: 0, dialect: "Habang", explanation: "" },
      ],
    },
    204: {
      add: [
        { paragraphIndex: 0, match: "after class", dialectMatch: "Pagkatapos ng klase", dialectStart: 0, dialect: "Pagkatapos ng klase", explanation: "" },
        { paragraphIndex: 15, match: "Because of...", dialectMatch: "dahil sa", dialectStart: 21, dialect: "dahil sa", explanation: "" },
        { paragraphIndex: 4, match: "Speak", dialectMatch: "magsalita", dialectStart: 14, dialect: "magsalita", explanation: "" },
        { paragraphIndex: 3, match: "Quiet", dialectMatch: "tahimik", dialectStart: 32, dialect: "tahimik", explanation: "" },
        { paragraphIndex: 1, match: "Often", dialectMatch: "madalas", dialectStart: 25, dialect: "madalas", explanation: "" },
        { paragraphIndex: 3, match: "Read", dialectMatch: "magbasa", dialectStart: 67, dialect: "magbasa", explanation: "" },
      ],
    },
    205: {
      add: [
        { paragraphIndex: 0, match: "Outside", dialectMatch: "sa labas ng", dialectStart: 48, dialect: "sa labas ng", explanation: "" },
        { paragraphIndex: 8, match: "Dark", dialectMatch: "madilim", dialectStart: 43, dialect: "madilim", explanation: "" },
        { paragraphIndex: 11, match: "Picture", dialectMatch: "larawan", dialectStart: 54, dialect: "larawan", explanation: "" },
        { paragraphIndex: 2, match: "Near", dialectMatch: "malapit", dialectStart: 12, dialect: "malapit", explanation: "" },
        { paragraphIndex: 12, match: "Clock", dialectMatch: "orasan", dialectStart: 33, dialect: "orasan", explanation: "" },
        { paragraphIndex: 3, match: "But / However", dialectMatch: "ngunit", dialectStart: 39, dialect: "ngunit", explanation: "" },
      ],
    },
    206: {
      add: [
        { paragraphIndex: 9, match: "At the end of", dialectMatch: "Sa dulo ng", dialectStart: 0, dialect: "Sa dulo ng", explanation: "" },
        { paragraphIndex: 1, match: "Good / Fine", dialectMatch: "mabuti", dialectStart: 15, dialect: "mabuti", explanation: "" },
        { paragraphIndex: 1, match: "1", dialectMatch: "isa", dialectStart: 47, dialect: "isa", explanation: "" },
        { paragraphIndex: 15, match: "Recently", dialectMatch: "kamakailan", dialectStart: 41, dialect: "kamakailan", explanation: "" },
        { paragraphIndex: 3, match: "Ask", dialectMatch: "magtanong", dialectStart: 22, dialect: "magtanong", explanation: "" },
        { paragraphIndex: 2, match: "Second", dialectMatch: "segundo", dialectStart: 19, dialect: "segundo", explanation: "" },
      ],
    },
    207: {
      add: [
        { paragraphIndex: 1, match: "In front of", dialectMatch: "sa harap ng", dialectStart: 81, dialect: "sa harap ng", explanation: "" },
        { paragraphIndex: 7, match: "Inside", dialectMatch: "sa loob ng", dialectStart: 36, dialect: "sa loob ng", explanation: "" },
        { paragraphIndex: 4, match: "Back / Behind", dialectMatch: "likod", dialectStart: 76, dialect: "likod", explanation: "" },
        { paragraphIndex: 6, match: "Who", dialectMatch: "sino", dialectStart: 20, dialect: "sino", explanation: "" },
        { paragraphIndex: 16, match: "Where", dialectMatch: "saan", dialectStart: 55, dialect: "saan", explanation: "" },
      ],
    },
    208: {
      add: [
        { paragraphIndex: 11, match: "Minute", dialectMatch: "minuto", dialectStart: 19, dialect: "minuto", explanation: "" },
        { paragraphIndex: 16, match: "Method / Way", dialectMatch: "paraan", dialectStart: 51, dialect: "paraan", explanation: "" },
        { paragraphIndex: 12, match: "Object / Thing", dialectMatch: "bagay", dialectStart: 46, dialect: "bagay", explanation: "" },
        { paragraphIndex: 4, match: "To go home", dialectMatch: "umuwi", dialectStart: 49, dialect: "umuwi", explanation: "" },
        { paragraphIndex: 3, match: "Front", dialectMatch: "harap", dialectStart: 59, dialect: "harap", explanation: "" },
      ],
    },
    209: {
      add: [
        { paragraphIndex: 7, match: "After", dialectMatch: "pagkatapos", dialectStart: 42, dialect: "pagkatapos", explanation: "" },
        { paragraphIndex: 2, match: "Afternoon", dialectMatch: "hapon", dialectStart: 23, dialect: "hapon", explanation: "" },
        { paragraphIndex: 15, match: "Because", dialectMatch: "dahil", dialectStart: 31, dialect: "dahil", explanation: "" },
        { paragraphIndex: 4, match: "Side", dialectMatch: "gilid", dialectStart: 24, dialect: "gilid", explanation: "" },
      ],
    },
    210: {
      add: [
        { paragraphIndex: 1, match: "Neat / Well-organized", dialectMatch: "maayos", dialectStart: 32, dialect: "maayos", explanation: "" },
        { paragraphIndex: 6, match: "Time / Hour", dialectMatch: "oras", dialectStart: 49, dialect: "oras", explanation: "" },
        { paragraphIndex: 5, match: "Beef / Cow", dialectMatch: "baka", dialectStart: 17, dialect: "baka", explanation: "" },
        { paragraphIndex: 12, match: "Person", dialectMatch: "tao", dialectStart: 57, dialect: "tao", explanation: "" },
        { paragraphIndex: 10, match: "There is / Has", dialectMatch: "may", dialectStart: 18, dialect: "may", explanation: "" },
        { paragraphIndex: 9, match: "first", dialectMatch: "una", dialectStart: 50, dialect: "una", explanation: "" },
      ],
    },
    211: {
      add: [
        { paragraphIndex: 3, match: "Behind", dialectMatch: "sa likod ng", dialectStart: 22, dialect: "sa likod ng", explanation: "" },
        { paragraphIndex: 11, match: "To walk", dialectMatch: "maglakad", dialectStart: 54, dialect: "maglakad", explanation: "" },
        { paragraphIndex: 1, match: "To go to school / work", dialectMatch: "Pumasok", dialectStart: 0, dialect: "Pumasok", explanation: "" },
        { paragraphIndex: 3, match: "Below / Lower part", dialectMatch: "ibaba", dialectStart: 73, dialect: "ibaba", explanation: "" },
        { paragraphIndex: 13, match: "Tree", dialectMatch: "puno", dialectStart: 52, dialect: "puno", explanation: "" },
        { paragraphIndex: 10, match: "None / There is no", dialectMatch: "wala", dialectStart: 6, dialect: "wala", explanation: "" },
      ],
    },
    212: {
      add: [
        { paragraphIndex: 14, match: "Fast", dialectMatch: "Mabilis", dialectStart: 0, dialect: "Mabilis", explanation: "" },
        { paragraphIndex: 9, match: "value or amount", dialectMatch: "halaga", dialectStart: 53, dialect: "halaga", explanation: "" },
        { paragraphIndex: 13, match: "Above / Upper part", dialectMatch: "itaas", dialectStart: 51, dialect: "itaas", explanation: "" },
        { paragraphIndex: 12, match: "in order to", dialectMatch: "upang", dialectStart: 53, dialect: "upang", explanation: "" },
      ],
    },
    213: {
      add: [
        { paragraphIndex: 4, match: "Go up", dialectMatch: "umakyat", dialectStart: 11, dialect: "umakyat", explanation: "" },
        { paragraphIndex: 6, match: "Outside", dialectMatch: "labas", dialectStart: 59, dialect: "labas", explanation: "" },
        { paragraphIndex: 9, match: "Before", dialectMatch: "Bago", dialectStart: 0, dialect: "Bago", explanation: "" },
      ],
    },
    214: {
      add: [
        { paragraphIndex: 10, match: "Important", dialectMatch: "mahalaga", dialectStart: 50, dialect: "mahalaga", explanation: "" },
        { paragraphIndex: 1, match: "Cross", dialectMatch: "tumawid", dialectStart: 18, dialect: "tumawid", explanation: "" },
        { paragraphIndex: 8, match: "Answer", dialectMatch: "sumagot", dialectStart: 23, dialect: "sumagot", explanation: "" },
        { paragraphIndex: 0, match: "Sun", dialectMatch: "araw", dialectStart: 59, dialect: "araw", explanation: "" },
      ],
    },
    215: {
      add: [
        { paragraphIndex: 7, match: "to talk or converse", dialectMatch: "makipag-usap", dialectStart: 56, dialect: "makipag-usap", explanation: "" },
        { paragraphIndex: 13, match: "Sibling / Brother / Sister", dialectMatch: "kapatid", dialectStart: 23, dialect: "kapatid", explanation: "" },
        { paragraphIndex: 8, match: "sometimes", dialectMatch: "Minsan", dialectStart: 0, dialect: "Minsan", explanation: "" },
        { paragraphIndex: 1, match: "What", dialectMatch: "ano", dialectStart: 73, dialect: "ano", explanation: "" },
      ],
    },
    216: {
      add: [
        { paragraphIndex: 6, match: "Quiet place", dialectMatch: "tahimik na lugar", dialectStart: 69, dialect: "tahimik na lugar", explanation: "" },
        { paragraphIndex: 11, match: "Go", dialectMatch: "pumunta", dialectStart: 30, dialect: "pumunta", explanation: "" },
        { paragraphIndex: 3, match: "Line / Drawing", dialectMatch: "guhit", dialectStart: 36, dialect: "guhit", explanation: "" },
      ],
    },
    217: {
      add: [
        { paragraphIndex: 2, match: "Between", dialectMatch: "sa pagitan ng", dialectStart: 23, dialect: "sa pagitan ng", explanation: "" },
      ],
    },
    218: {
      add: [
        { paragraphIndex: 11, match: "Help", dialectMatch: "tumulong", dialectStart: 49, dialect: "tumulong", explanation: "" },
      ],
    },
    219: {
      add: [
        { paragraphIndex: 11, match: "Stop", dialectMatch: "huminto", dialectStart: 42, dialect: "huminto", explanation: "" },
      ],
    },
    220: {
      add: [
        { paragraphIndex: 13, match: "Possibly / It is possible.", dialectMatch: "maaari", dialectStart: 57, dialect: "maaari", explanation: "" },
      ],
    },
    221: {
      add: [
        { paragraphIndex: 2, match: "How", dialectMatch: "paano", dialectStart: 25, dialect: "paano", explanation: "" },
        { paragraphIndex: 15, match: "Tired", dialectMatch: "pagod", dialectStart: 31, dialect: "pagod", explanation: "" },
        { paragraphIndex: 13, match: "How many", dialectMatch: "ilan", dialectStart: 29, dialect: "ilan", explanation: "" },
      ],
    },
    222: {
      add: [
        { paragraphIndex: 10, match: "Now / Today", dialectMatch: "ngayon", dialectStart: 14, dialect: "ngayon", explanation: "" },
        { paragraphIndex: 14, match: "Happy", dialectMatch: "masaya", dialectStart: 7, dialect: "masaya", explanation: "" },
        { paragraphIndex: 13, match: "Far", dialectMatch: "malayo", dialectStart: 16, dialect: "malayo", explanation: "" },
        { paragraphIndex: 10, match: "Ready", dialectMatch: "Handa", dialectStart: 0, dialect: "Handa", explanation: "" },
      ],
    },
    223: {
      add: [
        { paragraphIndex: 13, match: "Instead", dialectMatch: "sa halip", dialectStart: 54, dialect: "sa halip", explanation: "" },
        { paragraphIndex: 13, match: "To run", dialectMatch: "tumakbo", dialectStart: 66, dialect: "tumakbo", explanation: "" },
        { paragraphIndex: 3, match: "Old / Elderly", dialectMatch: "matanda", dialectStart: 12, dialect: "matanda", explanation: "" },
      ],
    },
    224: {
      add: [
        { paragraphIndex: 0, match: "Moon", dialectMatch: "buwan", dialectStart: 16, dialect: "buwan", explanation: "" },
      ],
    },
  },
  kapampangan: {
    1: {
      add: [
        { paragraphIndex: 4, match: "Circle / Round", dialectMatch: "mabilug", dialectStart: 56, dialect: "mabilug", explanation: "" },
        { paragraphIndex: 11, match: "Quiet", dialectMatch: "Tahimik", dialectStart: 0, dialect: "Tahimik", explanation: "" },
        { paragraphIndex: 10, match: "When", dialectMatch: "kapilan", dialectStart: 339, dialect: "kapilan", explanation: "" },
        { paragraphIndex: 9, match: "Cousin", dialectMatch: "pinsan", dialectStart: 89, dialect: "pinsan", explanation: "" },
        { paragraphIndex: 18, match: "after", dialectMatch: "kaybat", dialectStart: 246, dialect: "kaybat", explanation: "" },
        { paragraphIndex: 0, match: "Whereas / While", dialectMatch: "kabang", dialectStart: 310, dialect: "kabang", explanation: "" },
        { paragraphIndex: 5, match: "What", dialectMatch: "nanu", dialectStart: 53, dialect: "nanu", explanation: "" },
        { paragraphIndex: 10, match: "Who", dialectMatch: "ninu", dialectStart: 98, dialect: "ninu", explanation: "" },
        { paragraphIndex: 23, match: "Food", dialectMatch: "pamangan", dialectStart: 24, dialect: "pamangan", explanation: "" },
        { paragraphIndex: 1, match: "Family", dialectMatch: "pamilya", dialectStart: 35, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 14, match: "Hunger / Hungry", dialectMatch: "mabayat", dialectStart: 219, dialect: "mabayat", explanation: "" },
        { paragraphIndex: 9, match: "Big", dialectMatch: "maragul", dialectStart: 28, dialect: "maragul", explanation: "" },
        { paragraphIndex: 0, match: "Window", dialectMatch: "bintana", dialectStart: 433, dialect: "bintana", explanation: "" },
        { paragraphIndex: 9, match: "Fast", dialectMatch: "mabilis", dialectStart: 160, dialect: "mabilis", explanation: "" },
        { paragraphIndex: 2, match: "1", dialectMatch: "metung", dialectStart: 12, dialect: "metung", explanation: "" },
        { paragraphIndex: 22, match: "Many / A lot.", dialectMatch: "dakal", dialectStart: 79, dialect: "dakal", explanation: "" },
        { paragraphIndex: 9, match: "Paper", dialectMatch: "papel", dialectStart: 262, dialect: "papel", explanation: "" },
        { paragraphIndex: 6, match: "Root", dialectMatch: "gamat", dialectStart: 334, dialect: "gamat", explanation: "" },
        { paragraphIndex: 0, match: "Wind / Air", dialectMatch: "angin", dialectStart: 290, dialect: "angin", explanation: "" },
      ],
    },
    2: {
      add: [
        { paragraphIndex: 7, match: "Fragrant", dialectMatch: "mabanglu", dialectStart: 40, dialect: "mabanglu", explanation: "" },
        { paragraphIndex: 5, match: "Really?", dialectMatch: "talaga", dialectStart: 50, dialect: "talaga", explanation: "" },
        { paragraphIndex: 0, match: "Wing", dialectMatch: "pakpak", dialectStart: 166, dialect: "pakpak", explanation: "" },
        { paragraphIndex: 0, match: "Because of...", dialectMatch: "uling", dialectStart: 232, dialect: "uling", explanation: "" },
        { paragraphIndex: 10, match: "Color", dialectMatch: "kule", dialectStart: 79, dialect: "kule", explanation: "" },
        { paragraphIndex: 8, match: "Soil / Ground", dialectMatch: "lupa", dialectStart: 147, dialect: "lupa", explanation: "" },
      ],
    },
    3: {
      add: [
        { paragraphIndex: 0, match: "Name", dialectMatch: "lagyu", dialectStart: 20, dialect: "lagyu", explanation: "" },
        { paragraphIndex: 8, match: "Evening / Night", dialectMatch: "bengi", dialectStart: 59, dialect: "bengi", explanation: "" },
        { paragraphIndex: 7, match: "Please. / A request.", dialectMatch: "pakiusap", dialectStart: 361, dialect: "pakiusap", explanation: "" },
        { paragraphIndex: 1, match: "100", dialectMatch: "dinalan", dialectStart: 101, dialect: "dinalan", explanation: "" },
        { paragraphIndex: 0, match: "Age", dialectMatch: "banwa", dialectStart: 122, dialect: "banwa", explanation: "" },
        { paragraphIndex: 6, match: "Child / Son / Daughter", dialectMatch: "anak", dialectStart: 276, dialect: "anak", explanation: "" },
      ],
    },
    4: {
      add: [
        { paragraphIndex: 5, match: "Blue", dialectMatch: "asul", dialectStart: 150, dialect: "asul", explanation: "" },
        { paragraphIndex: 10, match: "Knife", dialectMatch: "kutsilyo", dialectStart: 112, dialect: "kutsilyo", explanation: "" },
        { paragraphIndex: 6, match: "Now / Today", dialectMatch: "ngeni", dialectStart: 96, dialect: "ngeni", explanation: "" },
        { paragraphIndex: 12, match: "3", dialectMatch: "atlu", dialectStart: 30, dialect: "atlu", explanation: "" },
        { paragraphIndex: 0, match: "O'clock", dialectMatch: "alas", dialectStart: 42, dialect: "alas", explanation: "" },
        { paragraphIndex: 5, match: "Table", dialectMatch: "mesa", dialectStart: 37, dialect: "mesa", explanation: "" },
        { paragraphIndex: 12, match: "Sun", dialectMatch: "aldo", dialectStart: 11, dialect: "aldo", explanation: "" },
        { paragraphIndex: 3, match: "Person", dialectMatch: "tau", dialectStart: 67, dialect: "tau", explanation: "" },
      ],
    },
    5: {
      add: [
        { paragraphIndex: 6, match: "instead", dialectMatch: "imbes na", dialectStart: 145, dialect: "imbes na", explanation: "" },
        { paragraphIndex: 2, match: "70", dialectMatch: "pitung pulu", dialectStart: 89, dialect: "pitung pulu", explanation: "" },
        { paragraphIndex: 6, match: "He / She", dialectMatch: "iya", dialectStart: 256, dialect: "iya", explanation: "" },
        { paragraphIndex: 2, match: "Maybe.", dialectMatch: "siguru", dialectStart: 82, dialect: "siguru", explanation: "" },
        { paragraphIndex: 8, match: "Water", dialectMatch: "danum", dialectStart: 313, dialect: "danum", explanation: "" },
      ],
    },
    6: {
      add: [
        { paragraphIndex: 1, match: "40", dialectMatch: "apat a pulu", dialectStart: 134, dialect: "apat a pulu", explanation: "" },
        { paragraphIndex: 3, match: "Payment", dialectMatch: "bayad", dialectStart: 67, dialect: "bayad", explanation: "" },
        { paragraphIndex: 1, match: "Province", dialectMatch: "probinsya", dialectStart: 88, dialect: "probinsya", explanation: "" },
        { paragraphIndex: 0, match: "Possibly / It is possible.", dialectMatch: "malyari", dialectStart: 159, dialect: "malyari", explanation: "" },
        { paragraphIndex: 9, match: "Method / Way", dialectMatch: "paraan", dialectStart: 32, dialect: "paraan", explanation: "" },
        { paragraphIndex: 7, match: "Time / Hour", dialectMatch: "oras", dialectStart: 23, dialect: "oras", explanation: "" },
        { paragraphIndex: 1, match: "Grapes", dialectMatch: "ubas", dialectStart: 46, dialect: "ubas", explanation: "" },
      ],
    },
    7: {
      add: [
        { paragraphIndex: 5, match: "Low / Short", dialectMatch: "mababa", dialectStart: 69, dialect: "mababa", explanation: "" },
        { paragraphIndex: 1, match: "Stone / Rock", dialectMatch: "batu", dialectStart: 29, dialect: "batu", explanation: "" },
      ],
    },
    9: {
      add: [
        { paragraphIndex: 6, match: "5", dialectMatch: "lima", dialectStart: 51, dialect: "lima", explanation: "" },
      ],
    },
    11: {
      add: [
        { paragraphIndex: 1, match: "Branch", dialectMatch: "sanga", dialectStart: 38, dialect: "sanga", explanation: "" },
      ],
    },
    12: {
      add: [
        { paragraphIndex: 5, match: "Beef / Cow", dialectMatch: "baka", dialectStart: 108, dialect: "baka", explanation: "" },
      ],
    },
    14: {
      add: [
        { paragraphIndex: 11, match: "Tomorrow", dialectMatch: "bukas", dialectStart: 169, dialect: "bukas", explanation: "" },
      ],
    },
    15: {
      add: [
        { paragraphIndex: 3, match: "finally/in the end", dialectMatch: "king tawli", dialectStart: 102, dialect: "king tawli", explanation: "" },
        { paragraphIndex: 2, match: "Good / Fine", dialectMatch: "mayap", dialectStart: 113, dialect: "mayap", explanation: "" },
      ],
    },
    16: {
      add: [
        { paragraphIndex: 1, match: "Where", dialectMatch: "nukarin", dialectStart: 189, dialect: "nukarin", explanation: "" },
        { paragraphIndex: 2, match: "Front", dialectMatch: "arapan", dialectStart: 19, dialect: "arapan", explanation: "" },
      ],
    },
    18: {
      add: [
        { paragraphIndex: 3, match: "Size / Measurement", dialectMatch: "sukat", dialectStart: 29, dialect: "sukat", explanation: "" },
      ],
    },
    19: {
      add: [
        { paragraphIndex: 5, match: "Rain", dialectMatch: "ulan", dialectStart: 4, dialect: "ulan", explanation: "" },
      ],
    },
    20: {
      add: [
        { paragraphIndex: 4, match: "Place", dialectMatch: "lugar", dialectStart: 20, dialect: "lugar", explanation: "" },
        { paragraphIndex: 3, match: "6", dialectMatch: "Anam", dialectStart: 0, dialect: "Anam", explanation: "" },
      ],
    },
    21: {
      add: [
        { paragraphIndex: 1, match: "4", dialectMatch: "apat", dialectStart: 26, dialect: "apat", explanation: "" },
      ],
    },
    22: {
      add: [
        { paragraphIndex: 3, match: "Trustworthy", dialectMatch: "mapagkakatiwalaan", dialectStart: 218, dialect: "mapagkakatiwalaan", explanation: "" },
      ],
    },
    23: {
      add: [
        { paragraphIndex: 8, match: "I don't know.", dialectMatch: "E ku balu", dialectStart: 336, dialect: "E ku balu", explanation: "" },
        { paragraphIndex: 4, match: "Clear", dialectMatch: "malinaw", dialectStart: 187, dialect: "malinaw", explanation: "" },
        { paragraphIndex: 0, match: "Moon", dialectMatch: "bulan", dialectStart: 237, dialect: "bulan", explanation: "" },
      ],
    },
    25: {
      add: [
        { paragraphIndex: 8, match: "At first", dialectMatch: "king mumuna", dialectStart: 256, dialect: "king mumuna", explanation: "" },
        { paragraphIndex: 3, match: "Mother / Mom", dialectMatch: "ima", dialectStart: 204, dialect: "ima", explanation: "" },
        { paragraphIndex: 3, match: "Date", dialectMatch: "petsa", dialectStart: 46, dialect: "petsa", explanation: "" },
        { paragraphIndex: 1, match: "That's right!", dialectMatch: "tutu", dialectStart: 342, dialect: "tutu", explanation: "" },
      ],
    },
    26: {
      add: [
        { paragraphIndex: 0, match: "Slow", dialectMatch: "mabagal", dialectStart: 128, dialect: "mabagal", explanation: "" },
      ],
    },
    27: {
      add: [
        { paragraphIndex: 6, match: "Father / Dad", dialectMatch: "tatang", dialectStart: 11, dialect: "tatang", explanation: "" },
      ],
    },
    31: {
      add: [
        { paragraphIndex: 5, match: "Country", dialectMatch: "bansa", dialectStart: 23, dialect: "bansa", explanation: "" },
        { paragraphIndex: 1, match: "Noon", dialectMatch: "ugtu", dialectStart: 238, dialect: "ugtu", explanation: "" },
      ],
    },
    101: {
      add: [
        { paragraphIndex: 2, match: "Friend", dialectMatch: "Kaluguran", dialectStart: 0, dialect: "Kaluguran", explanation: "" },
      ],
    },
    102: {
      add: [
        { paragraphIndex: 0, match: "1", dialectMatch: "Metung", dialectStart: 0, dialect: "Metung", explanation: "" },
      ],
    },
    104: {
      add: [
        { paragraphIndex: 1, match: "Name", dialectMatch: "lagyu", dialectStart: 10, dialect: "lagyu", explanation: "" },
      ],
    },
    105: {
      add: [
        { paragraphIndex: 4, match: "Fast", dialectMatch: "mabilis", dialectStart: 48, dialect: "mabilis", explanation: "" },
      ],
    },
    106: {
      add: [
        { paragraphIndex: 0, match: "Blue", dialectMatch: "asul", dialectStart: 67, dialect: "asul", explanation: "" },
      ],
    },
    108: {
      add: [
        { paragraphIndex: 0, match: "Mountain", dialectMatch: "Bunduk", dialectStart: 69, dialect: "Bunduk", explanation: "" },
      ],
    },
    109: {
      add: [
        { paragraphIndex: 4, match: "Who", dialectMatch: "Ninu", dialectStart: 1, dialect: "Ninu", explanation: "" },
      ],
    },
    110: {
      add: [
        { paragraphIndex: 3, match: "Because of...", dialectMatch: "uling", dialectStart: 22, dialect: "uling", explanation: "" },
      ],
    },
    111: {
      add: [
        { paragraphIndex: 3, match: "When", dialectMatch: "kapilan", dialectStart: 62, dialect: "kapilan", explanation: "" },
      ],
    },
    201: {
      add: [
        { paragraphIndex: 4, match: "Friend", dialectMatch: "kaluguran", dialectStart: 27, dialect: "kaluguran", explanation: "" },
        { paragraphIndex: 9, match: "Front", dialectMatch: "arapan", dialectStart: 58, dialect: "arapan", explanation: "" },
        { paragraphIndex: 0, match: "Family", dialectMatch: "pamilya", dialectStart: 24, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 5, match: "Big", dialectMatch: "Maragul", dialectStart: 0, dialect: "Maragul", explanation: "" },
        { paragraphIndex: 0, match: "1", dialectMatch: "metung", dialectStart: 40, dialect: "metung", explanation: "" },
        { paragraphIndex: 2, match: "Cheerful", dialectMatch: "Masaya", dialectStart: 0, dialect: "Masaya", explanation: "" },
      ],
    },
    202: {
      add: [
        { paragraphIndex: 6, match: "after", dialectMatch: "Kaybat", dialectStart: 0, dialect: "Kaybat", explanation: "" },
        { paragraphIndex: 14, match: "Good / Fine", dialectMatch: "mayap", dialectStart: 38, dialect: "mayap", explanation: "" },
        { paragraphIndex: 0, match: "Morning", dialectMatch: "abak", dialectStart: 24, dialect: "abak", explanation: "" },
        { paragraphIndex: 0, match: "Wind / Air", dialectMatch: "angin", dialectStart: 76, dialect: "angin", explanation: "" },
      ],
    },
    203: {
      add: [
        { paragraphIndex: 7, match: "Daughter", dialectMatch: "anak a babai", dialectStart: 24, dialect: "anak a babai", explanation: "" },
        { paragraphIndex: 9, match: "What", dialectMatch: "nanu", dialectStart: 20, dialect: "nanu", explanation: "" },
        { paragraphIndex: 15, match: "Food", dialectMatch: "pamangan", dialectStart: 16, dialect: "pamangan", explanation: "" },
        { paragraphIndex: 0, match: "100", dialectMatch: "dinalan", dialectStart: 52, dialect: "dinalan", explanation: "" },
        { paragraphIndex: 9, match: "Really?", dialectMatch: "talaga", dialectStart: 25, dialect: "talaga", explanation: "" },
        { paragraphIndex: 1, match: "Because of...", dialectMatch: "uling", dialectStart: 11, dialect: "uling", explanation: "" },
      ],
    },
    204: {
      add: [
        { paragraphIndex: 3, match: "Quiet", dialectMatch: "tahimik", dialectStart: 32, dialect: "tahimik", explanation: "" },
        { paragraphIndex: 0, match: "Who", dialectMatch: "ninu", dialectStart: 51, dialect: "ninu", explanation: "" },
        { paragraphIndex: 1, match: "Okay / Sure.", dialectMatch: "sige", dialectStart: 35, dialect: "sige", explanation: "" },
        { paragraphIndex: 13, match: "Noon", dialectMatch: "ugtu", dialectStart: 57, dialect: "ugtu", explanation: "" },
        { paragraphIndex: 3, match: "Child / Son / Daughter", dialectMatch: "anak", dialectStart: 42, dialect: "anak", explanation: "" },
        { paragraphIndex: 5, match: "Sun", dialectMatch: "aldo", dialectStart: 9, dialect: "aldo", explanation: "" },
      ],
    },
    205: {
      add: [
        { paragraphIndex: 14, match: "Person", dialectMatch: "tau", dialectStart: 58, dialect: "tau", explanation: "" },
      ],
    },
    208: {
      add: [
        { paragraphIndex: 11, match: "Minute", dialectMatch: "minutu", dialectStart: 21, dialect: "minutu", explanation: "" },
      ],
    },
    210: {
      add: [
        { paragraphIndex: 2, match: "Many / A lot.", dialectMatch: "dakal", dialectStart: 50, dialect: "dakal", explanation: "" },
        { paragraphIndex: 6, match: "Time / Hour", dialectMatch: "oras", dialectStart: 52, dialect: "oras", explanation: "" },
      ],
    },
    217: {
      add: [
        { paragraphIndex: 2, match: "Animal", dialectMatch: "ayup", dialectStart: 22, dialect: "ayup", explanation: "" },
      ],
    },
    219: {
      add: [
        { paragraphIndex: 12, match: "Fast", dialectMatch: "mabilis", dialectStart: 14, dialect: "mabilis", explanation: "" },
      ],
    },
    223: {
      add: [
        { paragraphIndex: 10, match: "Now / Today", dialectMatch: "Ngeni", dialectStart: 0, dialect: "Ngeni", explanation: "" },
      ],
    },
    224: {
      add: [
        { paragraphIndex: 0, match: "Moon", dialectMatch: "Bulan", dialectStart: 0, dialect: "Bulan", explanation: "" },
      ],
    },
  },
  waray: {
    1: {
      remove: ["baryo"],
      add: [
        { paragraphIndex: 2, match: "grief", dialectMatch: "kasurob-on", dialectStart: 131, dialect: "kasurob-on", explanation: "Kasurob-on means sadness or grief." },
        { paragraphIndex: 6, match: "Lucien was already taking inventory of their belongings.", dialectMatch: "Nag-iimbentaryo na hi Lucien han mga butang ha ira.", dialectStart: 75, dialect: "Nag-iimbentaryo na hi Lucien han mga butang ha ira.", explanation: "This means that Lucien was already making an inventory of their belongings." },
        { paragraphIndex: 9, match: "None of them answered", dialectMatch: "Waray bisan hino ha ira bumaton", dialectStart: 0, dialect: "Waray bisan hino ha ira bumaton", explanation: "Waray bisan hino ha ira bumaton means \"None of them answered.\"" },
        { paragraphIndex: 2, match: "custom", dialectMatch: "batasan", dialectStart: 78, dialect: "batasan", explanation: "Batasan means a custom, habit, or usual practice." },
        { paragraphIndex: 24, match: "breakfast", dialectMatch: "pamahaw", dialectStart: 27, dialect: "pamahaw", explanation: "Pamahaw means breakfast." },
        { paragraphIndex: 1, match: "Such as", dialectMatch: "sugad han", dialectStart: 38, dialect: "sugad han", explanation: "" },
        { paragraphIndex: 18, match: "The house", dialectMatch: "an balay", dialectStart: 325, dialect: "an balay", explanation: "" },
        { paragraphIndex: 13, match: "Later", dialectMatch: "ha urhi", dialectStart: 52, dialect: "ha urhi", explanation: "" },
        { paragraphIndex: 16, match: "Our family (including you)", dialectMatch: "aton pamilya", dialectStart: 31, dialect: "aton pamilya", explanation: "" },
        { paragraphIndex: 5, match: "I like", dialectMatch: "Karuyag ko", dialectStart: 24, dialect: "Karuyag ko", explanation: "" },
        { paragraphIndex: 1, match: "Consequently", dialectMatch: "sugad hito", dialectStart: 631, dialect: "sugad hito", explanation: "" },
        { paragraphIndex: 1, match: "Slowly", dialectMatch: "hinay-hinay", dialectStart: 268, dialect: "hinay-hinay", explanation: "" },
        { paragraphIndex: 1, match: "To need", dialectMatch: "kinahanglan", dialectStart: 88, dialect: "kinahanglan", explanation: "" },
        { paragraphIndex: 11, match: "All", dialectMatch: "ngatanan", dialectStart: 39, dialect: "ngatanan", explanation: "" },
        { paragraphIndex: 1, match: "October", dialectMatch: "Oktubre", dialectStart: 222, dialect: "Oktubre", explanation: "" },
        { paragraphIndex: 10, match: "After", dialectMatch: "katapos", dialectStart: 210, dialect: "katapos", explanation: "" },
        { paragraphIndex: 4, match: "Question", dialectMatch: "pakiana", dialectStart: 41, dialect: "pakiana", explanation: "" },
        { paragraphIndex: 1, match: "First", dialectMatch: "siyahan", dialectStart: 18, dialect: "siyahan", explanation: "" },
        { paragraphIndex: 11, match: "While", dialectMatch: "samtang", dialectStart: 567, dialect: "samtang", explanation: "" },
      ],
    },
    2: {
      add: [
        { paragraphIndex: 8, match: "fear", dialectMatch: "kahadlok", dialectStart: 175, dialect: "kahadlok", explanation: "Kahadlok means fear." },
        { paragraphIndex: 1, match: "Don’t open the basement door under the house when it is already nighttime.", dialectMatch: "Ayaw abrihi an purtahan han bodega ha ilarom han balay kon gab-i na.", dialectStart: 0, dialect: "Ayaw abrihi an purtahan han bodega ha ilarom han balay kon gab-i na.", explanation: "This is a warning not to open the basement door at night." },
        { paragraphIndex: 14, match: "After that", dialectMatch: "katapos hito", dialectStart: 90, dialect: "katapos hito", explanation: "" },
        { paragraphIndex: 3, match: "That is old.", dialectMatch: "daan ito", dialectStart: 223, dialect: "daan ito", explanation: "" },
        { paragraphIndex: 11, match: "Never", dialectMatch: "diri gud", dialectStart: 76, dialect: "diri gud", explanation: "" },
        { paragraphIndex: 8, match: "Another", dialectMatch: "iba pa", dialectStart: 74, dialect: "iba pa", explanation: "" },
        { paragraphIndex: 9, match: "Task", dialectMatch: "buruhaton", dialectStart: 311, dialect: "buruhaton", explanation: "" },
        { paragraphIndex: 12, match: "Happened", dialectMatch: "nahitabo", dialectStart: 426, dialect: "nahitabo", explanation: "" },
        { paragraphIndex: 3, match: "Really?", dialectMatch: "tinuod", dialectStart: 240, dialect: "tinuod", explanation: "" },
        { paragraphIndex: 8, match: "Near", dialectMatch: "hirani", dialectStart: 134, dialect: "hirani", explanation: "" },
        { paragraphIndex: 5, match: "Before", dialectMatch: "Antes", dialectStart: 1, dialect: "Antes", explanation: "" },
        { paragraphIndex: 3, match: "New", dialectMatch: "bag-o", dialectStart: 153, dialect: "bag-o", explanation: "" },
        { paragraphIndex: 8, match: "Tree", dialectMatch: "kahoy", dialectStart: 59, dialect: "kahoy", explanation: "" },
        { paragraphIndex: 0, match: "Who", dialectMatch: "hin-o", dialectStart: 42, dialect: "hin-o", explanation: "" },
        { paragraphIndex: 9, match: "Always", dialectMatch: "pirme", dialectStart: 361, dialect: "pirme", explanation: "" },
        { paragraphIndex: 0, match: "No / None", dialectMatch: "waray", dialectStart: 30, dialect: "waray", explanation: "" },
        { paragraphIndex: 12, match: "Today", dialectMatch: "yana", dialectStart: 371, dialect: "yana", explanation: "" },
        { paragraphIndex: 3, match: "Age", dialectMatch: "edad", dialectStart: 251, dialect: "edad", explanation: "" },
        { paragraphIndex: 8, match: "Three", dialectMatch: "tulo", dialectStart: 249, dialect: "tulo", explanation: "" },
        { paragraphIndex: 12, match: "Two", dialectMatch: "duha", dialectStart: 584, dialect: "duha", explanation: "" },
      ],
    },
    3: {
      add: [
        { paragraphIndex: 0, match: "Not yet", dialectMatch: "waray pa", dialectStart: 48, dialect: "waray pa", explanation: "" },
        { paragraphIndex: 2, match: "Every morning", dialectMatch: "kada aga", dialectStart: 41, dialect: "kada aga", explanation: "" },
        { paragraphIndex: 5, match: "Speak", dialectMatch: "pakiistorya", dialectStart: 215, dialect: "pakiistorya", explanation: "" },
        { paragraphIndex: 11, match: "Forty", dialectMatch: "kwarenta", dialectStart: 67, dialect: "kwarenta", explanation: "" },
        { paragraphIndex: 6, match: "Thursday", dialectMatch: "Huwebes", dialectStart: 318, dialect: "Huwebes", explanation: "" },
        { paragraphIndex: 0, match: "Family", dialectMatch: "pamilya", dialectStart: 18, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 6, match: "Food", dialectMatch: "pagkaon", dialectStart: 169, dialect: "pagkaon", explanation: "" },
        { paragraphIndex: 1, match: "Market", dialectMatch: "merkado", dialectStart: 348, dialect: "merkado", explanation: "" },
        { paragraphIndex: 1, match: "Hospital", dialectMatch: "ospital", dialectStart: 323, dialect: "ospital", explanation: "" },
        { paragraphIndex: 1, match: "Name", dialectMatch: "ngaran", dialectStart: 217, dialect: "ngaran", explanation: "" },
        { paragraphIndex: 3, match: "Maybe", dialectMatch: "bangin", dialectStart: 91, dialect: "bangin", explanation: "" },
        { paragraphIndex: 6, match: "Tuesday", dialectMatch: "Martes", dialectStart: 518, dialect: "Martes", explanation: "" },
        { paragraphIndex: 6, match: "Afternoon", dialectMatch: "kulop", dialectStart: 330, dialect: "kulop", explanation: "" },
        { paragraphIndex: 5, match: "Home", dialectMatch: "balay", dialectStart: 269, dialect: "balay", explanation: "" },
        { paragraphIndex: 0, match: "Quiet", dialectMatch: "hilom", dialectStart: 479, dialect: "hilom", explanation: "" },
        { paragraphIndex: 0, match: "No", dialectMatch: "diri", dialectStart: 491, dialect: "diri", explanation: "" },
        { paragraphIndex: 11, match: "Year", dialectMatch: "tuig", dialectStart: 79, dialect: "tuig", explanation: "" },
        { paragraphIndex: 0, match: "Time / Hour", dialectMatch: "oras", dialectStart: 192, dialect: "oras", explanation: "" },
        { paragraphIndex: 5, match: "Grandmother", dialectMatch: "lola", dialectStart: 283, dialect: "lola", explanation: "" },
        { paragraphIndex: 0, match: "One", dialectMatch: "usa", dialectStart: 130, dialect: "usa", explanation: "" },
      ],
    },
    4: {
      add: [
        { paragraphIndex: 1, match: "And after that?", dialectMatch: "ngan katapos", dialectStart: 344, dialect: "ngan katapos", explanation: "" },
        { paragraphIndex: 6, match: "Older sibling", dialectMatch: "magurang", dialectStart: 22, dialect: "magurang", explanation: "" },
        { paragraphIndex: 5, match: "Small", dialectMatch: "gutiay", dialectStart: 84, dialect: "gutiay", explanation: "" },
        { paragraphIndex: 1, match: "Sometimes", dialectMatch: "usahay", dialectStart: 215, dialect: "usahay", explanation: "" },
        { paragraphIndex: 11, match: "Evening / Night", dialectMatch: "gab-i", dialectStart: 9, dialect: "gab-i", explanation: "" },
        { paragraphIndex: 10, match: "Reason", dialectMatch: "rason", dialectStart: 139, dialect: "rason", explanation: "" },
        { paragraphIndex: 5, match: "Blue", dialectMatch: "asul", dialectStart: 139, dialect: "asul", explanation: "" },
        { paragraphIndex: 2, match: "But", dialectMatch: "Pero", dialectStart: 0, dialect: "Pero", explanation: "" },
        { paragraphIndex: 1, match: "What", dialectMatch: "ano", dialectStart: 502, dialect: "ano", explanation: "" },
        { paragraphIndex: 1, match: "Thought / Idea", dialectMatch: "hunahuna", dialectStart: 529, dialect: "hunahuna", explanation: "" },
        { paragraphIndex: 1, match: "Continue", dialectMatch: "padayon", dialectStart: 154, dialect: "padayon", explanation: "" },
        { paragraphIndex: 1, match: "Week", dialectMatch: "semana", dialectStart: 39, dialect: "semana", explanation: "" },
        { paragraphIndex: 1, match: "Object / Thing", dialectMatch: "butang", dialectStart: 299, dialect: "butang", explanation: "" },
        { paragraphIndex: 10, match: "Fruit", dialectMatch: "prutas", dialectStart: 303, dialect: "prutas", explanation: "" },
        { paragraphIndex: 7, match: "Stop", dialectMatch: "Undang", dialectStart: 1, dialect: "Undang", explanation: "" },
        { paragraphIndex: 5, match: "Exit / Go out", dialectMatch: "gawas", dialectStart: 71, dialect: "gawas", explanation: "" },
        { paragraphIndex: 3, match: "Like / Similar", dialectMatch: "sugad", dialectStart: 56, dialect: "sugad", explanation: "" },
        { paragraphIndex: 12, match: "Person", dialectMatch: "tawo", dialectStart: 211, dialect: "tawo", explanation: "" },
        { paragraphIndex: 0, match: "Different", dialectMatch: "iba", dialectStart: 90, dialect: "iba", explanation: "" },
        { paragraphIndex: 3, match: "Have / There is", dialectMatch: "may", dialectStart: 42, dialect: "may", explanation: "" },
      ],
    },
    5: {
      add: [
        { paragraphIndex: 8, match: "water", dialectMatch: "tubig", dialectStart: 292, dialect: "tubig", explanation: "Tubig means water." },
        { paragraphIndex: 6, match: "I believe", dialectMatch: "Natuod ako nga", dialectStart: 249, dialect: "Natuod ako nga", explanation: "" },
        { paragraphIndex: 2, match: "Eighty", dialectMatch: "otsenta", dialectStart: 82, dialect: "otsenta", explanation: "" },
        { paragraphIndex: 1, match: "Nice!", dialectMatch: "maupay", dialectStart: 52, dialect: "maupay", explanation: "" },
        { paragraphIndex: 7, match: "Where", dialectMatch: "diin", dialectStart: 120, dialect: "diin", explanation: "" },
        { paragraphIndex: 3, match: "Four", dialectMatch: "upat", dialectStart: 72, dialect: "upat", explanation: "" },
        { paragraphIndex: 1, match: "Each", dialectMatch: "kada", dialectStart: 247, dialect: "kada", explanation: "" },
        { paragraphIndex: 5, match: "Late", dialectMatch: "urhi", dialectStart: 3, dialect: "urhi", explanation: "" },
        { paragraphIndex: 0, match: "Behind", dialectMatch: "luyo", dialectStart: 33, dialect: "luyo", explanation: "" },
        { paragraphIndex: 7, match: "If", dialectMatch: "kun", dialectStart: 116, dialect: "kun", explanation: "" },
        { paragraphIndex: 3, match: "Peaceful", dialectMatch: "mahimyang", dialectStart: 588, dialect: "mahimyang", explanation: "" },
        { paragraphIndex: 1, match: "Evidence", dialectMatch: "ebidensya", dialectStart: 268, dialect: "ebidensya", explanation: "" },
        { paragraphIndex: 8, match: "Cold", dialectMatch: "matugnaw", dialectStart: 279, dialect: "matugnaw", explanation: "" },
        { paragraphIndex: 3, match: "Change", dialectMatch: "pagbag-o", dialectStart: 415, dialect: "pagbag-o", explanation: "" },
        { paragraphIndex: 3, match: "Decision", dialectMatch: "desisyon", dialectStart: 526, dialect: "desisyon", explanation: "" },
        { paragraphIndex: 1, match: "Available", dialectMatch: "may-ada", dialectStart: 40, dialect: "may-ada", explanation: "" },
        { paragraphIndex: 12, match: "Want", dialectMatch: "karuyag", dialectStart: 220, dialect: "karuyag", explanation: "" },
        { paragraphIndex: 1, match: "There", dialectMatch: "didto", dialectStart: 13, dialect: "didto", explanation: "" },
        { paragraphIndex: 12, match: "However", dialectMatch: "kondi", dialectStart: 101, dialect: "kondi", explanation: "" },
        { paragraphIndex: 11, match: "Come", dialectMatch: "Kadi", dialectStart: 31, dialect: "Kadi", explanation: "" },
      ],
    },
    6: {
      add: [
        { paragraphIndex: 11, match: "That's wrong.", dialectMatch: "sayop ito", dialectStart: 133, dialect: "sayop ito", explanation: "" },
        { paragraphIndex: 2, match: "In the evening", dialectMatch: "ha gab-i", dialectStart: 31, dialect: "ha gab-i", explanation: "" },
        { paragraphIndex: 5, match: "Although", dialectMatch: "bisan pa", dialectStart: 365, dialect: "bisan pa", explanation: "" },
        { paragraphIndex: 11, match: "Explanation", dialectMatch: "pagsaysay", dialectStart: 53, dialect: "pagsaysay", explanation: "" },
        { paragraphIndex: 0, match: "Thirty", dialectMatch: "traynta", dialectStart: 165, dialect: "traynta", explanation: "" },
        { paragraphIndex: 6, match: "Narrow", dialectMatch: "halipot", dialectStart: 130, dialect: "halipot", explanation: "" },
        { paragraphIndex: 6, match: "Minute", dialectMatch: "minuto", dialectStart: 240, dialect: "minuto", explanation: "" },
        { paragraphIndex: 4, match: "Far", dialectMatch: "hirayo", dialectStart: 41, dialect: "hirayo", explanation: "" },
        { paragraphIndex: 3, match: "Wife", dialectMatch: "asawa", dialectStart: 539, dialect: "asawa", explanation: "" },
        { paragraphIndex: 3, match: "Red", dialectMatch: "pula", dialectStart: 185, dialect: "pula", explanation: "" },
        { paragraphIndex: 3, match: "To wake up", dialectMatch: "mata", dialectStart: 467, dialect: "mata", explanation: "" },
        { paragraphIndex: 5, match: "Experience", dialectMatch: "eksperyensya", dialectStart: 399, dialect: "eksperyensya", explanation: "" },
        { paragraphIndex: 3, match: "Important", dialectMatch: "importante", dialectStart: 81, dialect: "importante", explanation: "" },
        { paragraphIndex: 5, match: "Expression", dialectMatch: "ekspresyon", dialectStart: 545, dialect: "ekspresyon", explanation: "" },
        { paragraphIndex: 1, match: "Certainly", dialectMatch: "sigurado", dialectStart: 347, dialect: "sigurado", explanation: "" },
        { paragraphIndex: 3, match: "Cross", dialectMatch: "tabok", dialectStart: 548, dialect: "tabok", explanation: "" },
        { paragraphIndex: 6, match: "Follow", dialectMatch: "sunod", dialectStart: 189, dialect: "sunod", explanation: "" },
        { paragraphIndex: 6, match: "Again", dialectMatch: "utro", dialectStart: 181, dialect: "utro", explanation: "" },
        { paragraphIndex: 3, match: "Old", dialectMatch: "daan", dialectStart: 323, dialect: "daan", explanation: "" },
        { paragraphIndex: 5, match: "More", dialectMatch: "mas", dialectStart: 740, dialect: "mas", explanation: "" },
      ],
    },
    7: {
      add: [
        { paragraphIndex: 3, match: "When", dialectMatch: "kon", dialectStart: 239, dialect: "kon", explanation: "" },
        { paragraphIndex: 7, match: "door", dialectMatch: "purtahan", dialectStart: 22, dialect: "purtahan", explanation: "Purtahan means door." },
      ],
    },
    8: {
      add: [
        { paragraphIndex: 6, match: "truth", dialectMatch: "kamatuoran", dialectStart: 133, dialect: "Kamatuoran", explanation: "Kamatuoran means truth." },
        { paragraphIndex: 8, match: "fire", dialectMatch: "kalayo", dialectStart: 12, dialect: "kalayo", explanation: "Kalayo means fire." },
        { paragraphIndex: 5, match: "That is all. / That's all", dialectMatch: "amo la ito", dialectStart: 38, dialect: "amo la ito", explanation: "" },
        { paragraphIndex: 7, match: "I know.", dialectMatch: "maaram ako", dialectStart: 137, dialect: "maaram ako", explanation: "" },
        { paragraphIndex: 2, match: "December", dialectMatch: "Disyembre", dialectStart: 45, dialect: "Disyembre", explanation: "" },
        { paragraphIndex: 2, match: "More", dialectMatch: "dugang", dialectStart: 125, dialect: "dugang", explanation: "" },
        { paragraphIndex: 6, match: "Less", dialectMatch: "kulang", dialectStart: 76, dialect: "kulang", explanation: "" },
        { paragraphIndex: 11, match: "Answer", dialectMatch: "baton", dialectStart: 32, dialect: "baton", explanation: "" },
        { paragraphIndex: 9, match: "Therefore / So", dialectMatch: "Salit", dialectStart: 1, dialect: "Salit", explanation: "" },
        { paragraphIndex: 0, match: "Ending", dialectMatch: "kataposan", dialectStart: 15, dialect: "kataposan", explanation: "" },
        { paragraphIndex: 7, match: "Excuse me.", dialectMatch: "pasaylo", dialectStart: 127, dialect: "pasaylo", explanation: "" },
        { paragraphIndex: 9, match: "Choose", dialectMatch: "pagpili", dialectStart: 192, dialect: "pagpili", explanation: "" },
        { paragraphIndex: 9, match: "Incorrect", dialectMatch: "sayop", dialectStart: 50, dialect: "sayop", explanation: "" },
        { paragraphIndex: 2, match: "Enough", dialectMatch: "igo", dialectStart: 61, dialect: "igo", explanation: "" },
        { paragraphIndex: 3, match: "inheritance", dialectMatch: "panurundon", dialectStart: 168, dialect: "panurundon", explanation: "Panurundon means inheritance or legacy." },
        { paragraphIndex: 3, match: "reputation", dialectMatch: "reputasyon", dialectStart: 227, dialect: "reputasyon", explanation: "Reputasyon means reputation or public standing." },
        { paragraphIndex: 6, match: "A lie can be refuted", dialectMatch: "An buwa puydi mapamatud-an", dialectStart: 84, dialect: "An buwa puydi mapamatud-an", explanation: "This means that a lie can be disproved or shown to be false." },
      ],
    },
    9: {
      add: [
        { paragraphIndex: 2, match: "window", dialectMatch: "bintana", dialectStart: 81, dialect: "bintana", explanation: "Bintana means window." },
        { paragraphIndex: 2, match: "Twenty", dialectMatch: "baynte", dialectStart: 131, dialect: "baynte", explanation: "" },
        { paragraphIndex: 5, match: "Fifteen", dialectMatch: "Kinse", dialectStart: 123, dialect: "Kinse", explanation: "" },
        { paragraphIndex: 0, match: "Monday", dialectMatch: "Lunes", dialectStart: 41, dialect: "Lunes", explanation: "" },
        { paragraphIndex: 8, match: "Day", dialectMatch: "adlaw", dialectStart: 128, dialect: "adlaw", explanation: "" },
        { paragraphIndex: 2, match: "Many", dialectMatch: "damo", dialectStart: 104, dialect: "damo", explanation: "" },
        { paragraphIndex: 7, match: "Thoughtful", dialectMatch: "mahunahunaon", dialectStart: 251, dialect: "mahunahunaon", explanation: "" },
        { paragraphIndex: 2, match: "Patient", dialectMatch: "mapailubon", dialectStart: 264, dialect: "mapailubon", explanation: "" },
        { paragraphIndex: 5, match: "Story", dialectMatch: "istorya", dialectStart: 80, dialect: "istorya", explanation: "" },
        { paragraphIndex: 6, match: "Know / Be familiar with", dialectMatch: "kilala", dialectStart: 205, dialect: "kilala", explanation: "" },
        { paragraphIndex: 8, match: "Enter", dialectMatch: "sulod", dialectStart: 110, dialect: "sulod", explanation: "" },
        { paragraphIndex: 1, match: "estate", dialectMatch: "katunaan", dialectStart: 80, dialect: "katunaan", explanation: "Katunaan means an estate or a large property." },
      ],
    },
    10: {
      add: [
        { paragraphIndex: 8, match: "I don't know.", dialectMatch: "diri ako maaram", dialectStart: 196, dialect: "diri ako maaram", explanation: "" },
        { paragraphIndex: 2, match: "Left", dialectMatch: "wala", dialectStart: 160, dialect: "wala", explanation: "" },
        { paragraphIndex: 2, match: "Beginning", dialectMatch: "tinikangan", dialectStart: 34, dialect: "tinikangan", explanation: "" },
        { paragraphIndex: 8, match: "How", dialectMatch: "paonan-o", dialectStart: 104, dialect: "paonan-o", explanation: "" },
        { paragraphIndex: 13, match: "With", dialectMatch: "kaupod", dialectStart: 322, dialect: "kaupod", explanation: "" },
      ],
    },
    11: {
      add: [
        { paragraphIndex: 3, match: "Children", dialectMatch: "mga anak", dialectStart: 197, dialect: "mga anak", explanation: "" },
        { paragraphIndex: 7, match: "Not yet.", dialectMatch: "diri pa", dialectStart: 164, dialect: "diri pa", explanation: "" },
        { paragraphIndex: 1, match: "Nine", dialectMatch: "siyam", dialectStart: 74, dialect: "siyam", explanation: "" },
        { paragraphIndex: 2, match: "When", dialectMatch: "san-o", dialectStart: 122, dialect: "san-o", explanation: "" },
        { paragraphIndex: 7, match: "Strong", dialectMatch: "makusog", dialectStart: 140, dialect: "makusog", explanation: "" },
        { paragraphIndex: 3, match: "Also", dialectMatch: "gihapon", dialectStart: 151, dialect: "gihapon", explanation: "" },
        { paragraphIndex: 7, match: "To know", dialectMatch: "maaram", dialectStart: 172, dialect: "maaram", explanation: "" },
        { paragraphIndex: 1, match: "Line", dialectMatch: "linya", dialectStart: 3, dialect: "linya", explanation: "" },
        { paragraphIndex: 7, match: "Place", dialectMatch: "lugar", dialectStart: 98, dialect: "lugar", explanation: "" },
        { paragraphIndex: 5, match: "village", dialectMatch: "baryo", dialectStart: 331, dialect: "baryo", explanation: "Baryo means village." },
      ],
    },
    12: {
      add: [
        { paragraphIndex: 1, match: "fire", dialectMatch: "kalayo", dialectStart: 145, dialect: "kalayo", explanation: "Kalayo means fire." },
        { paragraphIndex: 0, match: "Wind", dialectMatch: "hangin", dialectStart: 60, dialect: "hangin", explanation: "" },
        { paragraphIndex: 11, match: "With", dialectMatch: "upod", dialectStart: 107, dialect: "upod", explanation: "" },
      ],
    },
    13: {
      add: [
        { paragraphIndex: 2, match: "Because of that", dialectMatch: "Tungod hito", dialectStart: 181, dialect: "Tungod hito", explanation: "" },
        { paragraphIndex: 5, match: "Because", dialectMatch: "tungod kay", dialectStart: 270, dialect: "tungod kay", explanation: "" },
        { paragraphIndex: 2, match: "November", dialectMatch: "Nobyembre", dialectStart: 252, dialect: "Nobyembre", explanation: "" },
        { paragraphIndex: 3, match: "Cause or reason", dialectMatch: "hinungdan", dialectStart: 101, dialect: "hinungdan", explanation: "" },
        { paragraphIndex: 3, match: "Parents", dialectMatch: "kag-anak", dialectStart: 189, dialect: "kag-anak", explanation: "" },
        { paragraphIndex: 0, match: "Correct", dialectMatch: "husto", dialectStart: 154, dialect: "husto", explanation: "" },
        { paragraphIndex: 2, match: "Eleven", dialectMatch: "onse", dialectStart: 125, dialect: "onse", explanation: "" },
        { paragraphIndex: 4, match: "Horse", dialectMatch: "kabayo", dialectStart: 136, dialect: "kabayo", explanation: "" },
        { paragraphIndex: 4, match: "Animal", dialectMatch: "hayop", dialectStart: 34, dialect: "hayop", explanation: "" },
        { paragraphIndex: 0, match: "Idea", dialectMatch: "ideya", dialectStart: 17, dialect: "ideya", explanation: "" },
        { paragraphIndex: 4, match: "cold", dialectMatch: "mahagkot", dialectStart: 336, dialect: "mahagkot", explanation: "Mahagkot means cold or chilly." },
      ],
    },
    14: {
      add: [
        { paragraphIndex: 12, match: "whisper", dialectMatch: "huring", dialectStart: 38, dialect: "huring", explanation: "Huring means whisper." },
        { paragraphIndex: 3, match: "Few", dialectMatch: "pipira", dialectStart: 155, dialect: "pipira", explanation: "" },
        { paragraphIndex: 12, match: "Sea", dialectMatch: "dagat", dialectStart: 87, dialect: "dagat", explanation: "" },
        { paragraphIndex: 1, match: "Fast", dialectMatch: "malaksi", dialectStart: 116, dialect: "malaksi", explanation: "" },
        { paragraphIndex: 2, match: "Shape", dialectMatch: "porma", dialectStart: 43, dialect: "porma", explanation: "" },
        { paragraphIndex: 4, match: "Suddenly...", dialectMatch: "tigda", dialectStart: 159, dialect: "tigda", explanation: "" },
        { paragraphIndex: 12, match: "wall", dialectMatch: "bungbong", dialectStart: 21, dialect: "Bungbong", explanation: "Bungbong means wall." },
        { paragraphIndex: 3, match: "handwritten", dialectMatch: "agi", dialectStart: 18, dialect: "agi", explanation: "Agi refers to handwriting or a written hand." },
      ],
    },
    15: {
      add: [
        { paragraphIndex: 3, match: "Heavy", dialectMatch: "mabug-at", dialectStart: 191, dialect: "mabug-at", explanation: "" },
        { paragraphIndex: 3, match: "Stone", dialectMatch: "bato", dialectStart: 63, dialect: "bato", explanation: "" },
        { paragraphIndex: 1, match: "During", dialectMatch: "durante", dialectStart: 193, dialect: "durante", explanation: "" },
        { paragraphIndex: 1, match: "Here", dialectMatch: "dinhi", dialectStart: 347, dialect: "dinhi", explanation: "" },
      ],
    },
    16: {
      add: [
        { paragraphIndex: 4, match: "inheritance", dialectMatch: "panurundon", dialectStart: 30, dialect: "panurundon", explanation: "Panurundon means inheritance or legacy." },
        { paragraphIndex: 4, match: "whisper", dialectMatch: "huring", dialectStart: 174, dialect: "huring", explanation: "Huring means whisper." },
        { paragraphIndex: 3, match: "Context", dialectMatch: "konteksto", dialectStart: 360, dialect: "konteksto", explanation: "" },
        { paragraphIndex: 1, match: "Old / Elderly", dialectMatch: "Lagas", dialectStart: 0, dialect: "Lagas", explanation: "" },
        { paragraphIndex: 3, match: "murmurs", dialectMatch: "huring-huring", dialectStart: 463, dialect: "Huring-huring", explanation: "Huring-huring means murmurs or quiet repeated sounds." },
      ],
    },
    17: {
      add: [
        { paragraphIndex: 3, match: "fear", dialectMatch: "Kahadlok", dialectStart: 259, dialect: "kahadlok", explanation: "Kahadlok means fear." },
        { paragraphIndex: 2, match: "Why", dialectMatch: "kay ano", dialectStart: 472, dialect: "kay ano", explanation: "" },
        { paragraphIndex: 2, match: "To explain", dialectMatch: "magsaysay", dialectStart: 458, dialect: "magsaysay", explanation: "" },
        { paragraphIndex: 2, match: "To listen", dialectMatch: "mamati", dialectStart: 364, dialect: "mamati", explanation: "" },
        { paragraphIndex: 4, match: "River", dialectMatch: "salog", dialectStart: 23, dialect: "salog", explanation: "" },
      ],
    },
    18: {
      add: [
        { paragraphIndex: 1, match: "window", dialectMatch: "bintana", dialectStart: 229, dialect: "bintana", explanation: "Bintana means window." },
        { paragraphIndex: 2, match: "Finally", dialectMatch: "ha katapusan", dialectStart: 105, dialect: "ha katapusan", explanation: "" },
        { paragraphIndex: 4, match: "Same", dialectMatch: "pareho", dialectStart: 227, dialect: "pareho", explanation: "" },
        { paragraphIndex: 2, match: "How many?", dialectMatch: "pira", dialectStart: 382, dialect: "pira", explanation: "" },
      ],
    },
    19: {
      add: [
        { paragraphIndex: 0, match: "Year / Years", dialectMatch: "anyos", dialectStart: 56, dialect: "anyos", explanation: "" },
        { paragraphIndex: 3, match: "Six", dialectMatch: "unom", dialectStart: 59, dialect: "unom", explanation: "" },
        { paragraphIndex: 5, match: "Dinner", dialectMatch: "panihapon", dialectStart: 413, dialect: "panihapon", explanation: "" },
        { paragraphIndex: 0, match: "Young", dialectMatch: "bata", dialectStart: 14, dialect: "bata", explanation: "" },
      ],
    },
    21: {
      add: [
        { paragraphIndex: 1, match: "truth", dialectMatch: "kamatuoran", dialectStart: 528, dialect: "Kamatuoran", explanation: "Kamatuoran means truth." },
        { paragraphIndex: 4, match: "Month", dialectMatch: "bulan", dialectStart: 228, dialect: "bulan", explanation: "" },
        { paragraphIndex: 5, match: "To attend", dialectMatch: "tumambong", dialectStart: 139, dialect: "tumambong", explanation: "" },
        { paragraphIndex: 1, match: "Soft", dialectMatch: "malumo", dialectStart: 236, dialect: "malumo", explanation: "" },
        { paragraphIndex: 6, match: "silence", dialectMatch: "kahilom", dialectStart: 58, dialect: "kahilom", explanation: "Kahilom means silence or quietness." },
      ],
    },
    22: {
      add: [
        { paragraphIndex: 0, match: "truth", dialectMatch: "kamatuoran", dialectStart: 45, dialect: "Kamatuoran", explanation: "Kamatuoran means truth." },
        { paragraphIndex: 3, match: "Sad", dialectMatch: "nasusubo", dialectStart: 417, dialect: "nasusubo", explanation: "" },
        { paragraphIndex: 3, match: "Effect / Result", dialectMatch: "resulta", dialectStart: 605, dialect: "resulta", explanation: "" },
        { paragraphIndex: 4, match: "Child", dialectMatch: "anak", dialectStart: 81, dialect: "anak", explanation: "" },
        { paragraphIndex: 1, match: "household", dialectMatch: "panimalay", dialectStart: 369, dialect: "Panimalay", explanation: "Panimalay means \"household\" or \"home.\"" },
      ],
    },
    23: {
      add: [
        { paragraphIndex: 4, match: "At that moment...", dialectMatch: "hito nga takna", dialectStart: 186, dialect: "hito nga takna", explanation: "" },
        { paragraphIndex: 4, match: "Big", dialectMatch: "dako", dialectStart: 5, dialect: "dako", explanation: "" },
        { paragraphIndex: 1, match: "To finish", dialectMatch: "tapuson", dialectStart: 558, dialect: "tapuson", explanation: "" },
      ],
    },
    24: {
      add: [
        { paragraphIndex: 6, match: "Although / Even if", dialectMatch: "Bisan kun", dialectStart: 63, dialect: "Bisan kun", explanation: "" },
        { paragraphIndex: 9, match: "Afraid", dialectMatch: "nahahadlok", dialectStart: 207, dialect: "nahahadlok", explanation: "" },
        { paragraphIndex: 1, match: "Difficult", dialectMatch: "Makuri", dialectStart: 0, dialect: "Makuri", explanation: "" },
      ],
    },
    25: {
      add: [
        { paragraphIndex: 4, match: "inheritance", dialectMatch: "panurundon", dialectStart: 37, dialect: "panurundon", explanation: "Panurundon means inheritance or legacy." },
        { paragraphIndex: 3, match: "Ten", dialectMatch: "napulo", dialectStart: 164, dialect: "napulo", explanation: "" },
        { paragraphIndex: 3, match: "Eight", dialectMatch: "walo", dialectStart: 175, dialect: "walo", explanation: "" },
        { paragraphIndex: 3, match: "Crowded", dialectMatch: "matawo", dialectStart: 194, dialect: "matawo", explanation: "" },
        { paragraphIndex: 1, match: "Point", dialectMatch: "punto", dialectStart: 417, dialect: "punto", explanation: "" },
        { paragraphIndex: 0, match: "Land / Ground", dialectMatch: "tuna", dialectStart: 31, dialect: "tuna", explanation: "" },
        { paragraphIndex: 5, match: "wall", dialectMatch: "pader", dialectStart: 189, dialect: "pader", explanation: "Pader means wall." },
      ],
    },
    26: {
      add: [
        { paragraphIndex: 7, match: "inheritance", dialectMatch: "panurundon", dialectStart: 31, dialect: "panurundon", explanation: "Panurundon means inheritance or legacy." },
        { paragraphIndex: 6, match: "fear", dialectMatch: "Kahadlok", dialectStart: 1, dialect: "kahadlok", explanation: "Kahadlok means fear." },
      ],
    },
    27: {
      add: [
        { paragraphIndex: 2, match: "window", dialectMatch: "bintana", dialectStart: 232, dialect: "bintana", explanation: "Bintana means window." },
        { paragraphIndex: 1, match: "fire", dialectMatch: "kalayo", dialectStart: 237, dialect: "kalayo", explanation: "Kalayo means fire." },
        { paragraphIndex: 0, match: "January", dialectMatch: "Enero", dialectStart: 38, dialect: "Enero", explanation: "" },
        { paragraphIndex: 4, match: "Dog", dialectMatch: "aso", dialectStart: 261, dialect: "aso", explanation: "" },
      ],
    },
    28: {
      add: [
        { paragraphIndex: 5, match: "Listen", dialectMatch: "pamati", dialectStart: 663, dialect: "pamati", explanation: "" },
      ],
    },
    29: {
      add: [
        { paragraphIndex: 1, match: "fire", dialectMatch: "kalayo", dialectStart: 16, dialect: "kalayo", explanation: "Kalayo means fire." },
      ],
    },
    30: {
      add: [
        { paragraphIndex: 2, match: "inheritance", dialectMatch: "panurundon", dialectStart: 124, dialect: "panurundon", explanation: "Panurundon means inheritance or legacy." },
        { paragraphIndex: 3, match: "truth", dialectMatch: "kamatuoran", dialectStart: 525, dialect: "Kamatuoran", explanation: "Kamatuoran means truth." },
        { paragraphIndex: 6, match: "Love", dialectMatch: "hinigugma", dialectStart: 693, dialect: "hinigugma", explanation: "" },
        { paragraphIndex: 3, match: "Meaning", dialectMatch: "kahulugan", dialectStart: 456, dialect: "kahulugan", explanation: "" },
        { paragraphIndex: 5, match: "Lively", dialectMatch: "mabuhi", dialectStart: 22, dialect: "mabuhi", explanation: "" },
        { paragraphIndex: 3, match: "Tired", dialectMatch: "Kapoy", dialectStart: 175, dialect: "Kapoy", explanation: "" },
      ],
    },
    31: {
      add: [
        { paragraphIndex: 0, match: "fire", dialectMatch: "kalayo", dialectStart: 12, dialect: "kalayo", explanation: "Kalayo means fire." },
        { paragraphIndex: 2, match: "truth", dialectMatch: "kamatuoran", dialectStart: 310, dialect: "Kamatuoran", explanation: "Kamatuoran means truth." },
        { paragraphIndex: 10, match: "Seven", dialectMatch: "Pito", dialectStart: 0, dialect: "Pito", explanation: "" },
      ],
    },
    101: {
      add: [
        { paragraphIndex: 1, match: "Name", dialectMatch: "ngaran", dialectStart: 54, dialect: "ngaran", explanation: "" },
      ],
    },
    102: {
      add: [
        { paragraphIndex: 2, match: "Small", dialectMatch: "gutiay", dialectStart: 54, dialect: "gutiay", explanation: "" },
      ],
    },
    103: {
      add: [
        { paragraphIndex: 2, match: "Why", dialectMatch: "Kay ano", dialectStart: 1, dialect: "Kay ano", explanation: "" },
      ],
    },
    104: {
      add: [
        { paragraphIndex: 3, match: "Where", dialectMatch: "diin", dialectStart: 60, dialect: "diin", explanation: "" },
      ],
    },
    105: {
      add: [
        { paragraphIndex: 3, match: "Object / Thing", dialectMatch: "butang", dialectStart: 32, dialect: "butang", explanation: "" },
      ],
    },
    106: {
      add: [
        { paragraphIndex: 0, match: "No", dialectMatch: "Diri", dialectStart: 0, dialect: "Diri", explanation: "" },
      ],
    },
    107: {
      add: [
        { paragraphIndex: 2, match: "I know.", dialectMatch: "Maaram ako", dialectStart: 1, dialect: "Maaram ako", explanation: "" },
      ],
    },
    108: {
      add: [
        { paragraphIndex: 0, match: "Mountain", dialectMatch: "Bukid", dialectStart: 65, dialect: "Bukid", explanation: "" },
      ],
    },
    109: {
      add: [
        { paragraphIndex: 1, match: "Slowly", dialectMatch: "Hinay-hinay", dialectStart: 0, dialect: "Hinay-hinay", explanation: "" },
      ],
    },
    110: {
      add: [
        { paragraphIndex: 3, match: "Many", dialectMatch: "damo", dialectStart: 33, dialect: "damo", explanation: "" },
      ],
    },
    112: {
      add: [
        { paragraphIndex: 2, match: "One", dialectMatch: "usa", dialectStart: 52, dialect: "usa", explanation: "" },
      ],
    },
    113: {
      add: [
        { paragraphIndex: 4, match: "New", dialectMatch: "bag-o", dialectStart: 51, dialect: "bag-o", explanation: "" },
      ],
    },
    114: {
      add: [
        { paragraphIndex: 0, match: "Before", dialectMatch: "Antes", dialectStart: 0, dialect: "Antes", explanation: "" },
      ],
    },
    201: {
      add: [
        { paragraphIndex: 11, match: "Why", dialectMatch: "kay ano", dialectStart: 23, dialect: "kay ano", explanation: "" },
        { paragraphIndex: 0, match: "Family", dialectMatch: "pamilya", dialectStart: 28, dialect: "pamilya", explanation: "" },
        { paragraphIndex: 0, match: "Small", dialectMatch: "gutiay", dialectStart: 47, dialect: "gutiay", explanation: "" },
        { paragraphIndex: 14, match: "Evening / Night", dialectMatch: "gab-i", dialectStart: 9, dialect: "gab-i", explanation: "" },
        { paragraphIndex: 1, match: "Father", dialectMatch: "tatay", dialectStart: 40, dialect: "tatay", explanation: "" },
        { paragraphIndex: 1, match: "New", dialectMatch: "bag-o", dialectStart: 15, dialect: "bag-o", explanation: "" },
      ],
    },
    202: {
      add: [
        { paragraphIndex: 2, match: "Happy", dialectMatch: "malipayon", dialectStart: 23, dialect: "malipayon", explanation: "" },
        { paragraphIndex: 4, match: "Name", dialectMatch: "ngaran", dialectStart: 53, dialect: "ngaran", explanation: "" },
        { paragraphIndex: 6, match: "Few", dialectMatch: "pipira", dialectStart: 13, dialect: "pipira", explanation: "" },
        { paragraphIndex: 6, match: "Minute", dialectMatch: "minuto", dialectStart: 23, dialect: "minuto", explanation: "" },
        { paragraphIndex: 14, match: "Nice!", dialectMatch: "maupay", dialectStart: 47, dialect: "maupay", explanation: "" },
        { paragraphIndex: 13, match: "Before", dialectMatch: "Antes", dialectStart: 0, dialect: "Antes", explanation: "" },
      ],
    },
    203: {
      add: [
        { paragraphIndex: 1, match: "Not yet", dialectMatch: "waray pa", dialectStart: 17, dialect: "waray pa", explanation: "" },
        { paragraphIndex: 5, match: "Later", dialectMatch: "Ha urhi", dialectStart: 0, dialect: "Ha urhi", explanation: "" },
        { paragraphIndex: 7, match: "Twenty", dialectMatch: "baynte", dialectStart: 78, dialect: "baynte", explanation: "" },
        { paragraphIndex: 5, match: "Near", dialectMatch: "hirani", dialectStart: 48, dialect: "hirani", explanation: "" },
        { paragraphIndex: 0, match: "Day", dialectMatch: "adlaw", dialectStart: 38, dialect: "adlaw", explanation: "" },
        { paragraphIndex: 1, match: "Who", dialectMatch: "hin-o", dialectStart: 48, dialect: "hin-o", explanation: "" },
      ],
    },
    204: {
      add: [
        { paragraphIndex: 13, match: "The house", dialectMatch: "an balay", dialectStart: 31, dialect: "an balay", explanation: "" },
        { paragraphIndex: 0, match: "After", dialectMatch: "Katapos", dialectStart: 0, dialect: "Katapos", explanation: "" },
        { paragraphIndex: 13, match: "Afternoon", dialectMatch: "kulop", dialectStart: 58, dialect: "kulop", explanation: "" },
        { paragraphIndex: 8, match: "Correct", dialectMatch: "husto", dialectStart: 36, dialect: "husto", explanation: "" },
        { paragraphIndex: 5, match: "No / None", dialectMatch: "waray", dialectStart: 46, dialect: "waray", explanation: "" },
        { paragraphIndex: 8, match: "No", dialectMatch: "diri", dialectStart: 31, dialect: "diri", explanation: "" },
      ],
    },
    205: {
      add: [
        { paragraphIndex: 5, match: "Slowly", dialectMatch: "Hinay-hinay", dialectStart: 0, dialect: "Hinay-hinay", explanation: "" },
        { paragraphIndex: 10, match: "Tree", dialectMatch: "kahoy", dialectStart: 54, dialect: "kahoy", explanation: "" },
        { paragraphIndex: 3, match: "But", dialectMatch: "pero", dialectStart: 45, dialect: "pero", explanation: "" },
        { paragraphIndex: 3, match: "Strong", dialectMatch: "makusog", dialectStart: 67, dialect: "makusog", explanation: "" },
        { paragraphIndex: 14, match: "Available", dialectMatch: "may-ada", dialectStart: 65, dialect: "may-ada", explanation: "" },
        { paragraphIndex: 10, match: "River", dialectMatch: "salog", dialectStart: 44, dialect: "salog", explanation: "" },
      ],
    },
    206: {
      add: [
        { paragraphIndex: 14, match: "Maybe", dialectMatch: "bangin", dialectStart: 20, dialect: "bangin", explanation: "" },
        { paragraphIndex: 8, match: "Each", dialectMatch: "kada", dialectStart: 3, dialect: "kada", explanation: "" },
        { paragraphIndex: 10, match: "Behind", dialectMatch: "luyo", dialectStart: 60, dialect: "luyo", explanation: "" },
        { paragraphIndex: 15, match: "Also", dialectMatch: "gihapon", dialectStart: 16, dialect: "gihapon", explanation: "" },
        { paragraphIndex: 6, match: "Want", dialectMatch: "karuyag", dialectStart: 22, dialect: "karuyag", explanation: "" },
        { paragraphIndex: 3, match: "There", dialectMatch: "didto", dialectStart: 54, dialect: "didto", explanation: "" },
      ],
    },
    207: {
      add: [
        { paragraphIndex: 5, match: "When", dialectMatch: "san-o", dialectStart: 41, dialect: "san-o", explanation: "" },
        { paragraphIndex: 16, match: "Where", dialectMatch: "diin", dialectStart: 52, dialect: "diin", explanation: "" },
        { paragraphIndex: 13, match: "What", dialectMatch: "ano", dialectStart: 97, dialect: "ano", explanation: "" },
        { paragraphIndex: 1, match: "One", dialectMatch: "usa", dialectStart: 17, dialect: "usa", explanation: "" },
        { paragraphIndex: 10, match: "Old", dialectMatch: "daan", dialectStart: 52, dialect: "daan", explanation: "" },
        { paragraphIndex: 5, match: "With", dialectMatch: "upod", dialectStart: 23, dialect: "upod", explanation: "" },
      ],
    },
    208: {
      add: [
        { paragraphIndex: 12, match: "Object / Thing", dialectMatch: "butang", dialectStart: 82, dialect: "butang", explanation: "" },
        { paragraphIndex: 3, match: "Have / There is", dialectMatch: "may", dialectStart: 24, dialect: "may", explanation: "" },
      ],
    },
    209: {
      add: [
        { paragraphIndex: 1, match: "Exit / Go out", dialectMatch: "gawas", dialectStart: 80, dialect: "gawas", explanation: "" },
        { paragraphIndex: 8, match: "Again", dialectMatch: "utro", dialectStart: 15, dialect: "utro", explanation: "" },
      ],
    },
    210: {
      add: [
        { paragraphIndex: 16, match: "Morning", dialectMatch: "aga", dialectStart: 19, dialect: "aga", explanation: "" },
        { paragraphIndex: 14, match: "Old / Elderly", dialectMatch: "lagas", dialectStart: 21, dialect: "lagas", explanation: "" },
        { paragraphIndex: 3, match: "Person", dialectMatch: "tawo", dialectStart: 58, dialect: "tawo", explanation: "" },
      ],
    },
    211: {
      add: [
        { paragraphIndex: 5, match: "Slow", dialectMatch: "Hinay", dialectStart: 0, dialect: "Hinay", explanation: "" },
        { paragraphIndex: 0, match: "Early", dialectMatch: "sayo", dialectStart: 49, dialect: "sayo", explanation: "" },
        { paragraphIndex: 4, match: "Different", dialectMatch: "iba", dialectStart: 58, dialect: "iba", explanation: "" },
      ],
    },
    212: {
      add: [
        { paragraphIndex: 6, match: "Family member", dialectMatch: "kapamilya", dialectStart: 80, dialect: "kapamilya", explanation: "" },
        { paragraphIndex: 6, match: "How", dialectMatch: "paonan-o", dialectStart: 27, dialect: "paonan-o", explanation: "" },
      ],
    },
    213: {
      add: [
        { paragraphIndex: 12, match: "More", dialectMatch: "Mas", dialectStart: 0, dialect: "Mas", explanation: "" },
      ],
    },
    214: {
      add: [
        { paragraphIndex: 14, match: "Go", dialectMatch: "kadto", dialectStart: 21, dialect: "kadto", explanation: "" },
      ],
    },
    215: {
      add: [
        { paragraphIndex: 1, match: "What happened?", dialectMatch: "ano an nahitabo", dialectStart: 59, dialect: "ano an nahitabo", explanation: "" },
        { paragraphIndex: 13, match: "Older sibling", dialectMatch: "Magurang", dialectStart: 0, dialect: "Magurang", explanation: "" },
        { paragraphIndex: 13, match: "Sibling", dialectMatch: "bugto", dialectStart: 13, dialect: "bugto", explanation: "" },
        { paragraphIndex: 1, match: "Therefore / So", dialectMatch: "salit", dialectStart: 33, dialect: "salit", explanation: "" },
        { paragraphIndex: 15, match: "Two", dialectMatch: "duha", dialectStart: 24, dialect: "duha", explanation: "" },
        { paragraphIndex: 11, match: "Know / Be familiar with", dialectMatch: "kilala", dialectStart: 22, dialect: "kilala", explanation: "" },
      ],
    },
    216: {
      add: [
        { paragraphIndex: 1, match: "More", dialectMatch: "dugang", dialectStart: 30, dialect: "dugang", explanation: "" },
        { paragraphIndex: 15, match: "Follow", dialectMatch: "sunod", dialectStart: 82, dialect: "sunod", explanation: "" },
        { paragraphIndex: 9, match: "Like / Similar", dialectMatch: "sugad", dialectStart: 21, dialect: "sugad", explanation: "" },
      ],
    },
    217: {
      add: [
        { paragraphIndex: 12, match: "Not yet.", dialectMatch: "diri pa", dialectStart: 39, dialect: "diri pa", explanation: "" },
        { paragraphIndex: 3, match: "To walk", dialectMatch: "maglakat", dialectStart: 8, dialect: "maglakat", explanation: "" },
        { paragraphIndex: 4, match: "Broken", dialectMatch: "guba", dialectStart: 89, dialect: "guba", explanation: "" },
        { paragraphIndex: 14, match: "hope", dialectMatch: "paglaom", dialectStart: 14, dialect: "paglaom", explanation: "Paglaom means hope." },
      ],
    },
    218: {
      add: [
        { paragraphIndex: 11, match: "Kind", dialectMatch: "buotan", dialectStart: 26, dialect: "buotan", explanation: "" },
        { paragraphIndex: 7, match: "fear", dialectMatch: "kahadlok", dialectStart: 70, dialect: "kahadlok", explanation: "Kahadlok means fear." },
      ],
    },
    220: {
      add: [
        { paragraphIndex: 5, match: "Because", dialectMatch: "tungod kay", dialectStart: 21, dialect: "tungod kay", explanation: "" },
        { paragraphIndex: 1, match: "All", dialectMatch: "ngatanan", dialectStart: 56, dialect: "ngatanan", explanation: "" },
      ],
    },
    222: {
      add: [
        { paragraphIndex: 2, match: "Sometimes", dialectMatch: "Usahay", dialectStart: 0, dialect: "Usahay", explanation: "" },
        { paragraphIndex: 13, match: "Far", dialectMatch: "hirayo", dialectStart: 20, dialect: "hirayo", explanation: "" },
        { paragraphIndex: 10, match: "Today", dialectMatch: "Yana", dialectStart: 0, dialect: "Yana", explanation: "" },
      ],
    },
    223: {
      add: [
        { paragraphIndex: 13, match: "Continue", dialectMatch: "padayon", dialectStart: 70, dialect: "padayon", explanation: "" },
      ],
    },
    224: {
      add: [
        { paragraphIndex: 4, match: "He/She is still young.", dialectMatch: "bata pa hiya", dialectStart: 93, dialect: "bata pa hiya", explanation: "" },
        { paragraphIndex: 13, match: "Always", dialectMatch: "pirme", dialectStart: 37, dialect: "pirme", explanation: "" },
      ],
    },
  },
};

export function applyLessonHighlights(
  dialect: StoryDialect,
  chapterId: number,
  terms: DialectTermAnnotation[] | undefined,
): DialectTermAnnotation[] | undefined {
  const changes = LESSON_HIGHLIGHTS[dialect][chapterId];
  if (!changes) return terms;
  const remove = new Set(changes.remove ?? []);
  const kept = (terms ?? []).filter(
    (term) =>
      term.practiceWord ||
      !remove.has((term.dialectMatch ?? term.dialect).trim().toLocaleLowerCase()),
  );
  return [...kept, ...(changes.add ?? [])];
}
