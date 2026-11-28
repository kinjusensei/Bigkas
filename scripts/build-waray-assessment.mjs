// Builds data/assessments/waray_assessment.json from the Waray vocabulary
// Markdown (docs/vocabulary/waray_vocabulary_tagalog_kapampangan.md).
//
//   node scripts/build-waray-assessment.mjs [--seed 2026] [--input <md>] [--out <json>]
//
// Same seed + same Markdown = the same assessment.
//
// Rules:
// - Pools: Easy = Lessons 1–10, Intermediate = 11–20, Advanced = 21–30.
//   A Waray entry that appears in several lessons belongs to its first one.
// - Kapampangan is unverified, so it is never shown. A Waray entry spelled
//   like any Tagalog or Kapampangan cell in the file is left out, and so is
//   an entry whose English is spelled like one, so no Tagalog or Kapampangan
//   text can reach the items.
// - Card, fill-in and matching use single items only: at most 3 Waray words,
//   and none of / ( ) ? . ! , in the Waray or the English. Speak may use
//   longer entries, but not ones with / ( ) (alternatives or notes).
// - No repeats: every Waray word (answers and distractors alike, compared
//   word by word, so "Tinuod ito" and "Tinuod ini" can't both be used), every
//   Waray root (see warayRoots: "Pahuway" and "Magpahuway" share "huway") and
//   every English meaning is used at most once in the whole assessment. Within a
//   level, an English meaning given to two Waray entries is used for neither
//   of the later ones (first entry wins).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_INPUT = path.join(
  ROOT,
  "docs/vocabulary/waray_vocabulary_tagalog_kapampangan.md",
);
export const DEFAULT_OUTPUT = path.join(
  ROOT,
  "data/assessments/waray_assessment.json",
);
export const DEFAULT_SEED = 2026;

export const MODES = ["Easy", "Intermediate", "Advanced"];

// Item numbers per type, per mode.
export const LAYOUT = {
  Easy: {
    card: [1, 2, 3, 4],
    speak: [5],
    fill: [6, 8],
    matching: [7, 9],
    fer: [10],
  },
  Intermediate: {
    card: [1, 2, 3, 4, 5],
    speak: [6, 7],
    fill: [8, 9, 10, 11],
    matching: [12, 13, 14],
    fer: [15],
  },
  Advanced: {
    card: [1, 2, 3, 4],
    speak: [5, 6, 7, 8],
    fill: [9, 10, 11, 12, 13],
    matching: [14, 15, 16, 17, 18],
    fer: [19, 20],
  },
};

export const ITEM_COUNTS = { Easy: 10, Intermediate: 15, Advanced: 20 };
export const CARD_CHOICES = 4;
export const PAIRS_PER_MATCH = 3;

// One distinct expression per FER item, in item order.
const FER_EXPRESSIONS = {
  Easy: ["happy"],
  Intermediate: ["shocked"],
  Advanced: ["sad", "neutral"],
};

export function modeForLesson(lesson) {
  if (lesson >= 1 && lesson <= 10) return "Easy";
  if (lesson >= 11 && lesson <= 20) return "Intermediate";
  if (lesson >= 21 && lesson <= 30) return "Advanced";
  return null;
}

// Comparison key: case, spacing and end punctuation don't make a new word.
export function normalize(text) {
  return String(text)
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.!?,]+$/u, "")
    .replace(/\s+/gu, " ")
    .trim();
}

const SINGLE_ITEM_BANNED = /[/()?.!,]/u;
// Also no "..." entries: they are sentence starters, not something to say.
const SPEAK_BANNED = /[/()]|\.\.\.|…/u;

export function isSingleItem(row) {
  return (
    row.waray.trim().split(/\s+/u).length <= 3 &&
    !SINGLE_ITEM_BANNED.test(row.waray) &&
    !SINGLE_ITEM_BANNED.test(row.english)
  );
}

// The single words of a Waray entry, lower-cased, punctuation stripped.
export function warayTokens(text) {
  return normalize(text)
    .split(/[\s,.!?…]+/u)
    .map((token) => token.trim())
    .filter(Boolean);
}

// Common Waray affixes, longest first. Stripping is deliberately greedy:
// a false match only drops a word from the pool, a missed one lets a root
// repeat.
const PREFIXES = [
  "makapa", "nakapa", "pakapa",
  "magka", "nagka", "pagka",
  "maka", "naka", "paka", "mahi", "nahi", "mapa", "napa",
  "mag", "nag", "pag", "gin", "ika", "ig",
  "ma", "na", "pa", "ka",
];
const SUFFIXES = ["hon", "non", "on", "an"];
const MIN_ROOT = 4;

// Drops a repeated first syllable: "lilipay" → "lipay".
const dropReduplication = (word) => {
  const match = /^([^aeiou]?[aeiou])\1(.+)$/u.exec(word);
  return match && (match[1] + match[2]).length >= MIN_ROOT
    ? match[1] + match[2]
    : word;
};

function stripAffixes(word) {
  let root = word;
  let changed = true;
  while (changed) {
    changed = false;
    for (const prefix of PREFIXES) {
      if (root.startsWith(prefix) && root.length - prefix.length >= MIN_ROOT) {
        root = root.slice(prefix.length).replace(/^-/u, "");
        changed = true;
        break;
      }
    }
  }
  root = dropReduplication(root);
  for (const suffix of SUFFIXES) {
    if (root.endsWith(suffix) && root.length - suffix.length >= MIN_ROOT) {
      root = root.slice(0, -suffix.length);
      break;
    }
  }
  return root;
}

// The forms a Waray word is compared by: the word itself, its root with
// prefixes, reduplication and a suffix taken off, and the same with an
// -in-/-um- infix removed ("kinukulbaan" → "kukulbaan" → "kulba").
export function warayRoots(token) {
  const roots = new Set([token, stripAffixes(token)]);
  const infix = /^([^aeiou])(?:in|um)(.+)$/u.exec(token);
  if (infix && (infix[1] + infix[2]).length >= MIN_ROOT) {
    roots.add(stripAffixes(infix[1] + infix[2]));
  }
  return [...roots];
}

// Every comparison form of every word of an entry.
export function warayRootsOf(text) {
  return [...new Set(warayTokens(text).flatMap(warayRoots))];
}

export function isSpeakable(row) {
  return !SPEAK_BANNED.test(row.waray) && !SPEAK_BANNED.test(row.english);
}

const isSeparator = (line) =>
  /^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|\s*$/u.test(line);

// Every 4-column table row under a "## Lesson N" heading.
export function parseVocabulary(markdown) {
  const lines = markdown.replace(/^﻿/u, "").split(/\r?\n/u);
  const rows = [];
  const failed = [];
  let lesson = null;
  lines.forEach((raw, index) => {
    const line = raw.trim();
    const heading = /^## Lesson (\d+)\b/u.exec(line);
    if (heading) {
      lesson = Number(heading[1]);
      return;
    }
    if (/^## /u.test(line)) {
      lesson = null;
      return;
    }
    if (!line.startsWith("|") || isSeparator(line)) return;
    if (isSeparator((lines[index + 1] ?? "").trim())) return; // header row
    const cells = line
      .replace(/^\|/u, "")
      .replace(/\|$/u, "")
      .split("|")
      .map((cell) => cell.trim());
    if (lesson === null || cells.length !== 4 || cells.some((c) => c === "")) {
      failed.push({ line: index + 1, text: line });
      return;
    }
    const [waray, tagalog, kapampangan, english] = cells;
    rows.push({ lesson, line: index + 1, waray, tagalog, kapampangan, english });
  });
  return { rows, failed };
}

// Each Waray entry once, at its first lesson, with its mode. Entries spelled
// like Tagalog or Kapampangan text (anywhere in the file) are dropped.
export function buildPools(rows) {
  const otherLanguage = new Set();
  rows.forEach((row) => {
    otherLanguage.add(normalize(row.tagalog));
    otherLanguage.add(normalize(row.kapampangan));
  });

  const firstByWaray = new Map();
  rows.forEach((row) => {
    const key = normalize(row.waray);
    if (!firstByWaray.has(key)) firstByWaray.set(key, row);
  });

  const pools = { Easy: [], Intermediate: [], Advanced: [] };
  const englishSeen = { Easy: new Set(), Intermediate: new Set(), Advanced: new Set() };
  for (const row of firstByWaray.values()) {
    const mode = modeForLesson(row.lesson);
    if (!mode) continue;
    if (otherLanguage.has(normalize(row.waray))) continue;
    if (otherLanguage.has(normalize(row.english))) continue;
    const englishKey = normalize(row.english);
    if (englishSeen[mode].has(englishKey)) continue; // repeated English answer
    englishSeen[mode].add(englishKey);
    pools[mode].push(row);
  }
  return { pools, otherLanguage };
}

// mulberry32: small, seedable, good enough for shuffling.
export function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(values, random) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const pairsKey = (pairs) =>
  pairs
    .map((pair) => `${normalize(pair.waray)}=${normalize(pair.english)}`)
    .sort()
    .join("|");

export function buildAssessment(markdown, { seed = DEFAULT_SEED } = {}) {
  const { rows, failed } = parseVocabulary(markdown);
  if (failed.length > 0) {
    throw new Error(
      `Could not parse ${failed.length} table row(s): ` +
        failed.map((f) => `line ${f.line}`).join(", "),
    );
  }
  const { pools } = buildPools(rows);
  const random = createRandom(seed);

  // A draw can paint itself into a corner (the words left all share a root
  // with one already used). Draw again from the same random stream, so the
  // seed still fixes the result; give up only after MAX_DRAWS.
  let lastError = null;
  for (let draw = 0; draw < MAX_DRAWS; draw += 1) {
    try {
      return drawAssessment(pools, random);
    } catch (error) {
      if (!(error instanceof PoolTooSmallError)) throw error;
      lastError = error;
    }
  }
  throw new PoolTooSmallError(
    `${lastError.message} Tried ${MAX_DRAWS} draws with seed ${seed}.`,
  );
}

const MAX_DRAWS = 200;

export class PoolTooSmallError extends Error {}

function drawAssessment(pools, random) {
  const usedRoots = new Set();
  const usedEnglish = new Set();
  const isFree = (row) =>
    warayRootsOf(row.waray).every((root) => !usedRoots.has(root)) &&
    !usedEnglish.has(normalize(row.english));
  const take = (row) => {
    if (!row || !isFree(row)) {
      throw new PoolTooSmallError(
        `${currentMode} pool is too small: ran out of unused words while ` +
          `filling item ${currentNo} under the no-repeat rule.`,
      );
    }
    warayRootsOf(row.waray).forEach((root) => usedRoots.add(root));
    usedEnglish.add(normalize(row.english));
    return row;
  };
  let currentMode = "";
  let currentNo = 0;
  // FER answers are expression names ("sad"); keep words with those
  // meanings out so no two items share an answer.
  Object.values(FER_EXPRESSIONS)
    .flat()
    .forEach((expression) => usedEnglish.add(normalize(expression)));

  const items = [];
  for (const mode of MODES) {
    currentMode = mode;
    const layout = LAYOUT[mode];
    const order = shuffle(pools[mode], random);
    const single = () => order.filter((row) => isSingleItem(row) && isFree(row));
    const speakable = () => order.filter((row) => isSpeakable(row) && isFree(row));

    const need = {
      single:
        layout.card.length * CARD_CHOICES +
        layout.fill.length +
        layout.matching.length * PAIRS_PER_MATCH,
      speak: layout.speak.length,
    };
    const singleCount = single().length;
    const speakOnlyCount = speakable().filter((row) => !isSingleItem(row)).length;
    if (
      singleCount < need.single ||
      singleCount + speakOnlyCount < need.single + need.speak
    ) {
      throw new Error(
        `${mode} pool is too small: needs ${need.single} single-item words and ` +
          `${need.speak} speak word(s) (${need.single + need.speak} in all); has ` +
          `${singleCount} single-item and ${speakOnlyCount} speak-only words.`,
      );
    }

    // Takes words one at a time, so two words picked together can't share a
    // Waray word either.
    const pickSingles = (count) =>
      Array.from({ length: count }, () => take(single()[0]));

    const byNo = new Map();

    // Speak first prefers the longer entries, leaving single items for the
    // types that need them, and the shortest of those, so it uses up as few
    // Waray words (and roots) as it can.
    for (const no of layout.speak) {
      currentNo = no;
      const candidates = speakable();
      const longer = candidates.filter((r) => !isSingleItem(r));
      const fewestWords = Math.min(
        ...longer.map((r) => warayTokens(r.waray).length),
      );
      const row = take(
        longer.find((r) => warayTokens(r.waray).length === fewestWords) ??
          candidates[0],
      );
      byNo.set(no, {
        mode,
        no,
        type: "speak",
        waray: row.waray,
        english: row.english,
        choices: null,
        pairs: null,
        prompt: `Say "${row.english}" in Waray.`,
        answer: row.waray,
      });
    }

    for (const no of layout.card) {
      currentNo = no;
      const [answer, ...distractors] = pickSingles(CARD_CHOICES);
      byNo.set(no, {
        mode,
        no,
        type: "card",
        waray: answer.waray,
        english: answer.english,
        choices: shuffle(
          [answer, ...distractors].map((row) => row.english),
          random,
        ),
        pairs: null,
        prompt: `What does "${answer.waray}" mean?`,
        answer: answer.english,
      });
    }

    for (const no of layout.fill) {
      currentNo = no;
      const [row] = pickSingles(1);
      byNo.set(no, {
        mode,
        no,
        type: "fill",
        waray: row.waray,
        english: row.english,
        choices: null,
        pairs: null,
        prompt: `Type the Waray word for "${row.english}".`,
        answer: row.waray,
      });
    }

    for (const no of layout.matching) {
      currentNo = no;
      const picked = pickSingles(PAIRS_PER_MATCH);
      const pairs = picked.map((row) => ({ waray: row.waray, english: row.english }));
      byNo.set(no, {
        mode,
        no,
        type: "matching",
        waray: null,
        english: null,
        choices: null,
        pairs,
        prompt: `Match ${pairs.map((p) => p.waray).join(", ")} to their English meanings.`,
        answer: null,
      });
    }

    layout.fer.forEach((no, index) => {
      const expression = FER_EXPRESSIONS[mode][index];
      byNo.set(no, {
        mode,
        no,
        type: "fer",
        waray: null,
        english: null,
        choices: null,
        pairs: null,
        prompt: `Show a ${expression} face to the camera.`,
        answer: expression,
      });
    });

    const total = ITEM_COUNTS[mode];
    for (let no = 1; no <= total; no += 1) {
      if (!byNo.has(no)) throw new Error(`${mode} has no item ${no}.`);
      items.push(byNo.get(no));
    }
    if (byNo.size !== total) {
      throw new Error(`${mode} has ${byNo.size} items, expected ${total}.`);
    }
  }

  assertNoRepeats(items);
  return items;
}

// Every Waray string an item shows or expects, distractors' meanings aside.
export function warayWordsOf(item) {
  const words = [];
  if (item.waray) words.push(item.waray);
  if (item.pairs) item.pairs.forEach((pair) => words.push(pair.waray));
  return words;
}

export function englishWordsOf(item) {
  const words = [];
  if (item.choices) words.push(...item.choices);
  else if (item.english) words.push(item.english);
  if (item.pairs) item.pairs.forEach((pair) => words.push(pair.english));
  return words;
}

export function assertNoRepeats(items) {
  const seen = (label) => {
    const set = new Map();
    return (value, where) => {
      const key = normalize(value);
      if (set.has(key)) {
        throw new Error(
          `Repeated ${label} "${value}" in ${where} (also in ${set.get(key)}).`,
        );
      }
      set.set(key, where);
    };
  };
  const waray = seen("Waray word or root");
  const english = seen("English meaning");
  const prompt = seen("prompt");
  const answer = seen("answer");
  const pairs = seen("matching pairs");
  for (const item of items) {
    const where = `${item.mode} #${item.no}`;
    new Set(warayWordsOf(item).flatMap(warayRootsOf)).forEach((root) =>
      waray(root, where),
    );
    englishWordsOf(item).forEach((e) => english(e, where));
    prompt(item.prompt, where);
    if (item.answer !== null) answer(item.answer, where);
    if (item.pairs) pairs(pairsKey(item.pairs), where);
  }
}

function parseArgs(argv) {
  const options = { seed: DEFAULT_SEED, input: DEFAULT_INPUT, out: DEFAULT_OUTPUT };
  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    const value = argv[i + 1];
    if (flag === "--seed") {
      options.seed = Number(value);
      if (!Number.isInteger(options.seed)) throw new Error(`Bad --seed: ${value}`);
      i += 1;
    } else if (flag === "--input") {
      options.input = path.resolve(value);
      i += 1;
    } else if (flag === "--out") {
      options.out = path.resolve(value);
      i += 1;
    } else {
      throw new Error(`Unknown option: ${flag}`);
    }
  }
  return options;
}

function main(argv) {
  try {
    const options = parseArgs(argv);
    const markdown = fs.readFileSync(options.input, "utf8");
    const items = buildAssessment(markdown, { seed: options.seed });
    fs.mkdirSync(path.dirname(options.out), { recursive: true });
    fs.writeFileSync(options.out, `${JSON.stringify(items, null, 2)}\n`);
    const counts = MODES.map(
      (mode) => `${mode} ${items.filter((item) => item.mode === mode).length}`,
    ).join(", ");
    console.log(`Wrote ${items.length} items (${counts}) to ${options.out} (seed ${options.seed}).`);
    return 0;
  } catch (error) {
    console.error(`build-waray-assessment: ${error.message}`);
    return 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
