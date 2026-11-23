// Arrange the Words: a tile's capital letter shouldn't give away which word
// starts the sentence (or mark a tile as a distractor). Tiles are shown in
// lower case except proper nouns and whole-sentence tiles; the finished
// sentence still shows the item's `display`.

// Days, months and places that stay capitalized wherever they sit
// (Tagalog, Waray, Kapampangan spellings).
const PROPER_WORDS = new Set(
  [
    // days
    "lunes martes miyerkules miyerkoles huwebes huebes biyernes biernes",
    "sabado sabadu linggo dominggu domingo",
    // months
    "enero eneru pebrero pebreru marso marsu abril mayo mayu hunyo huniu",
    "hulyo huliu agosto agostu setyembre septiembri oktubre uktubri",
    "nobyembre nobiembri disyembre disiembri",
    // places
    "samar pampanga tacloban leyte maynila manila",
  ]
    .join(" ")
    .split(" "),
);

const bare = (word: string) => word.replace(/[.,?!;:"“”]/g, "");
const isCapitalized = (word: string) => /^\p{Lu}/u.test(word);

// Words capitalized in the middle of a sentence of `display` are names
// ("Ako si Pedro." → Pedro). A word right after ".", "?" or "!" starts a
// new sentence, so it doesn't count.
export function namesInDisplay(display: string): Set<string> {
  const names = new Set<string>();
  const words = display.split(/\s+/).filter(Boolean);
  words.forEach((word, index) => {
    if (index === 0 || /[.?!]$/.test(words[index - 1])) return;
    if (isCapitalized(word)) names.add(bare(word));
  });
  return names;
}

// A tile that is a whole sentence ("Inuli kami katapos han programa.").
const isSentenceTile = (tile: string) => /\s/.test(tile.trim()) && /[.?!]$/.test(tile.trim());

// How a tile is shown: each word lower-cased unless it's a proper noun
// (a known day/month/place, or a name in this item's sentence).
// "Ako" → "ako", "Lunes" stays, "Si Ana" → "si Ana".
export function displayTile(tile: string, names: ReadonlySet<string> = new Set()) {
  if (isSentenceTile(tile)) return tile;
  return tile
    .split(" ")
    .map((word) => {
      const key = bare(word);
      if (names.has(key) || PROPER_WORDS.has(key.toLowerCase())) return word;
      return word.toLowerCase();
    })
    .join(" ");
}

// The live preview starts with a capital, like a sentence.
export const capitalizeFirst = (text: string) =>
  text.replace(/^(\P{L}*)(\p{L})/u, (_, lead, letter) => lead + letter.toUpperCase());
