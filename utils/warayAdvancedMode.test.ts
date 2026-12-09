// Run with: npm test
// Advanced mode rules for Waray Lessons 21–30 (20 items each). Fails if a
// lesson doesn't have 1 matching activity with 5 pairs and 2–4 distractors,
// 4 multiple-choice questions, 3 fill-in-the-blank items, 4 Arrange the
// Words items, 4 speaking phrases and 4 assessment questions; has a pass
// mark other than 70% (Lesson 30: 75%) or rewards other than 80 XP (Lesson
// 30: 100) with XP for every step; has inferred answer keys or vocabulary
// other than the 5 matching pairs; has a fill item without a situation or a
// blank, whose answer isn't one of its choices or is inside its own
// sentence, or that offers a choice listed as left out; has an arrange item
// without a situation or a meaning, whose tiles don't build its answer
// exactly, with no spare tile or more than 4, with a spare tile that is one
// of its answer words, with a tile in capitals (names excepted) or holding
// two words, outside 5–9 words beyond the listed exceptions, or whose
// situation quotes its English or uses its Waray; has a single-word speaking
// phrase; repeats a correct answer or a tested word inside the lesson or
// across lessons, beyond the listed exceptions; has a distractor equal to
// the correct answer of its own item; has a question whose answer is inside
// its own prompt; or repeats a prompt or situation inside the lesson, across
// lessons, or with Waray Easy and Intermediate, beyond the listed exceptions.
//
// The items come from the Waray speaker questionnaire, Part 3 · Advanced
// (docs/waray/waray-advanced-questionnaire.txt). Approved differences from
// kapampanganAdvancedMode.test.ts:
// - The fill and arrange situations are developer-written, to confirm
//   (docs/waray/speaker-checklist.md). Lessons 26, 27 and 29 keep their
//   dialogue; the situation is its English in brackets.
// - Fill items have no `meaning`: the questionnaire gives no English for the
//   fill sentences, so the situation carries it.
// - REPEAT_EXCEPTIONS, CROSS_LESSON_EXCEPTIONS, SHARED_PROMPTS,
//   EARLIER_PROMPTS and LONG_OR_SHORT_ARRANGE: questionnaire or speaker's
//   design, review; speaker may replace. Each exception must still occur, so
//   a stale one fails too.
// - A distractor may be a correct answer elsewhere in the lesson (rule-level
//   exception, as in Waray Easy and Intermediate). It still fails if a
//   distractor equals the correct answer of its own item.
// - No held item and no reading passage.
//
// Lesson files are loaded the same way as in easyMode.test.ts: add ".ts"
// to relative imports, transpile with TypeScript, and stub require() for
// audio files.
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const lessonsDir = path.join(root, "data", "lessons");
const transpiledDirs = [path.join(root, "data"), path.join(root, "types")];

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      if (specifier.startsWith(".")) return nextResolve(`${specifier}.ts`, context);
      throw error;
    }
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && url.endsWith(".ts")) {
      const file = fileURLToPath(url);
      if (transpiledDirs.some((dir) => file.startsWith(dir))) {
        const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ES2022,
          },
        });
        return { format: "module", source: outputText, shortCircuit: true };
      }
    }
    return nextLoad(url, context);
  },
});
// Audio require() calls in lesson files: any value will do here.
(globalThis as { require?: unknown }).require = (asset: string) => ({ asset });

type Question = {
  prompt: string;
  title?: string;
  passage?: string;
  options: { key: string; text: string }[];
  answerKey: string;
};
type FillItem = {
  sentence: string;
  answer: string;
  wordBank?: string[];
  situation?: string;
};
type ArrangeItem = {
  display: string;
  words: string[];
  answer: string[];
  meaning?: string;
  situation?: string;
  distractors?: string[];
};
type Lesson = {
  lessonId: string;
  lessonNumber: number;
  level?: string;
  answerKeysInferred?: boolean;
  vocabulary?: { term: string; meaning: string }[];
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: { items: FillItem[]; wordBank?: string[]; distractors?: string[] };
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
  speaking?: { phrases: { text: string; meaning?: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const LESSON_NUMBERS = Array.from({ length: 10 }, (_, i) => i + 21);
const REVIEW_LESSON = 30;
// Lessons whose fill items keep the questionnaire's dialogue: the situation
// is the dialogue's English, in brackets.
const BRACKET_LESSONS = new Set([26, 27, 29]);

// Fill choices left out because they also fit the blank, by lesson and
// sentence. Each must still be in the lesson's word bank (or the item's
// options), and not offered for that item.
const FILL_LEFT_OUT: Record<number, { sentence: string; left: string[] }[]> = {
  22: [{ sentence: "Nagpahuway ako ______ kapoy ako.", left: ["Tungod kay"] }],
  24: [
    { sentence: "Nag-aaram ako ______ nagbabasa hin mga libro kada adlaw.", left: ["Samtang", "O"] },
    { sentence: "______ may panahon ako, magbabasa ako hin libro.", left: ["Bisan kun"] },
    { sentence: "______ makuri an leksyon, magpapadayon ako pag-aram.", left: ["Kun"] },
  ],
  28: [{ sentence: "______, kinadto kami ha eskwelahan.", left: ["Sunod"] }],
  30: [{ sentence: "Nagbabasa ako hin libro ______.", left: ["Kakulop"] }],
};

// Arrange answers have 5–9 words. Speaker's design, review: these are kept
// shorter or longer.
const LONG_OR_SHORT_ARRANGE: Record<string, number> = {
  "Nasasabtan ko an imo punto, pero iba an akon panhunahuna.": 10, // L23 #11
  "Nagluluto hiya.": 2, // L25 #10
  "Mag-aaram kami buwas.": 3, // L25 #11
  "Maupay an iya buot.": 4, // L26 #9
  "Marig-on an iya batasan.": 4, // L26 #10
  "Ayaw kawad-i hin paglaom.": 4, // L26 #11
  "Ipasa ko ito buwas.": 4, // L27 #11
  "Salamat ha imo bulig.": 4, // L27 #12
  "Usa ka adlaw, kinadto kami han akon pamilya ha baybayon.": 10, // L28 #9
  "Hain an terminal?": 3, // L29 #9
  "Alayon, buligi ako!": 3, // L29 #10
  "Nag-aaram ako.": 2, // L30 #9
  "Dako an balay.": 3, // L30 #10
};

// Tiles stay lower case except names (utils/tileCase.ts keeps those):
// "Nanay" from the questionnaire's tile "hi Nanay" (L25 #10).
const PROPER_TILES = new Set(["Nanay"]);

// Questionnaire design, review; speaker may replace. Words (normalized) that
// are a correct answer or tested word in more than one item of the lesson.
// An English meaning is listed with its Waray word when both repeat.
const REPEAT_EXCEPTIONS: Record<number, string[]> = {
  21: ["nauyon ako", "tungod kay", "para ha akon"],
  22: ["hinungdan", "cause or reason", "salit", "pananglitan", "for example", "nag-uran, salit nabasa an dalan"],
  23: [
    "nauyon ako ha imo", "i agree with you", "diri ako nauyon", "iba an akon panhunahuna",
    "husto ka", "you are right", "nauyon ako ha imo opinyon",
    "nauyon ako kay nakakabulig ito ha mga estudyante",
  ],
  24: ["ngan", "pero", "kun", "samtang", "while", "bisan kun", "even if"],
  25: ["mag-aaram", "mag-aaram kami buwas"],
  26: ["maupay an batasan niya", "he/she is kind-hearted", "marig-on an iya batasan", "mapailubon hiya", "ayaw kawad-i hin paglaom"],
  27: ["eskwelahan", "school", "pakiana", "question", "natapos ko na an akon trabaho", "puydi ba ako magpakiana", "mahimo mo ba ini igsaysay"],
  28: ["siyahan", "usa ka adlaw", "ha katapusan"],
  29: [
    "pira an pamasahi", "kinahanglan ko hin bulig", "nalilipay ako nga makilala ka",
    "sige, maupod ako", "alayon, buligi ako", "hain an pinakahirani nga ospital",
  ],
};
// Questionnaire design, review; speaker may replace. Words tested in more
// than one Advanced lesson.
const CROSS_LESSON_EXCEPTIONS = [
  "nauyon ako", "i agree", // L21, L23, L30
  "diri ako nauyon", "i disagree", // L21, L23
  "diri ako nauyon hito nga ideya", // L21, L23, L30
  "nauyon ako ha imo opinyon", // L21, L23
  "pagsaysay", // L22, L28
  "siyahan", "first", // L22, L28
  "kay", // L22, L23, L30
  "pero", "but", // L24, L30
  "samtang", "while", // L24, L28
  "kakulop", "yesterday", // L25, L30
  "nagbasa ako hin libro kakulop", // L25, L30
  "mag-aaram ako buwas", // L25, L30
  "dako an balay", // L26, L30
  "eskwelahan", "school", // L27, L30
  "puydi mo ba ako buligan", "can you help me", // L27, L30
];
// Questionnaire design, review; speaker may replace. Prompts asked in two
// Advanced lessons.
// L27 #2 = L30 #5.
const SHARED_PROMPTS = ['which expression means "can you help me?"'];
// Questionnaire design, review; speaker may replace. Prompts also asked in
// Waray Easy or Intermediate.
// L30 #19 = Intermediate L20.
const EARLIER_PROMPTS = ['what does "matahom an lugar" mean'];

async function loadLesson(file: string): Promise<Lesson> {
  const mod = await import(pathToFileURL(path.join(lessonsDir, file)).href);
  const lesson = Object.values(mod).find(
    (value): value is Lesson =>
      !!value && typeof value === "object" && "lessonId" in value,
  );
  assert.ok(lesson, `${file} exports a lesson`);
  return lesson;
}

/** Trimmed, case-insensitive, straight quotes, without end punctuation. */
const normalize = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[“”]/g, '"')
    .replace(/[.!?…]+$/, "")
    .replace(/\s+/g, " ");

/** Whole words, padded with spaces, for "is X inside Y" checks. */
const wordsOf = (text: string) =>
  ` ${normalize(text).replace(/[^\p{L}\p{N}'-]+/gu, " ").trim()} `;

const correctText = (question: Question) => {
  const option = question.options.find((o) => o.key === question.answerKey);
  assert.ok(option, `"${question.prompt}": answer key ${question.answerKey} has no option`);
  return option.text;
};

const questions = (lesson: Lesson) => [
  ...(lesson.choiceActivity?.questions ?? []),
  ...(lesson.assessment?.questions ?? []),
];

/** The words a question asks about (as in kapampanganAdvancedMode.test.ts). */
function askedWords(prompt: string): string[] {
  const quoted = [...prompt.matchAll(/["“]([^"”]+)["”]/g)].map((m) => m[1]);
  const unquoted =
    prompt.match(/^What does ([^"“].*?) mean\??$/)?.[1] ??
    prompt.match(/^What is the meaning of ([^"“].*?)\?$/)?.[1];
  const bare = !/[?_]/.test(prompt) && prompt.trim().split(/\s+/).length <= 2 ? [prompt] : [];
  return [...quoted, ...(unquoted ? [unquoted] : []), ...bare];
}

/** The words each item tests: its correct answers and what it asks about. */
function testedWords(lesson: Lesson): { step: string; words: string[] }[] {
  const out: { step: string; words: string[] }[] = [];
  lesson.matchActivity?.pairs.forEach((pair, i) =>
    out.push({ step: `matching pair ${i + 1}`, words: [pair.term, pair.answer] }),
  );
  lesson.choiceActivity?.questions.forEach((q, i) =>
    out.push({ step: `choice ${i + 1}`, words: [correctText(q), ...askedWords(q.prompt)] }),
  );
  lesson.fillInBlanks?.items.forEach((item, i) =>
    out.push({ step: `fill ${i + 1}`, words: [item.answer] }),
  );
  lesson.arrangeWords?.items.forEach((item, i) =>
    out.push({ step: `arrange ${i + 1}`, words: [item.display] }),
  );
  lesson.speaking?.phrases.forEach((phrase, i) =>
    out.push({ step: `speaking ${i + 1}`, words: [phrase.text] }),
  );
  lesson.assessment?.questions.forEach((q, i) =>
    out.push({ step: `assessment ${i + 1}`, words: [correctText(q), ...askedWords(q.prompt)] }),
  );
  return out.map(({ step, words }) => ({ step, words: [...new Set(words.map(normalize))] }));
}

/** Words seen in more than one step, given (step, word) entries in order. */
function repeatedWords(entries: { step: string; word: string }[]): Set<string> {
  const seen = new Map<string, string>();
  const repeats = new Set<string>();
  for (const { step, word } of entries) {
    const first = seen.get(word);
    if (first !== undefined && first !== step) repeats.add(word);
    else seen.set(word, step);
  }
  return repeats;
}

/** Question prompts and fill/arrange situations. */
const prompts = (lesson: Lesson) => [
  ...questions(lesson).map((q) => `${q.title ?? ""} ${q.prompt}`),
  ...(lesson.fillInBlanks?.items ?? []).map((item) => item.situation ?? ""),
  ...(lesson.arrangeWords?.items ?? []).map((item) => item.situation ?? ""),
];

/** A sentence's words without punctuation, for tile checks. */
const sentenceWords = (text: string) =>
  text.toLowerCase().replace(/[.,!?…]+/g, " ").trim().split(/\s+/).join(" ");

describe("Advanced mode: Waray Lessons 21–30", async () => {
  const lessons = await Promise.all(
    LESSON_NUMBERS.map(async (n) => {
      const file = `waray-lesson${n}.ts`;
      return { n, file, lesson: await loadLesson(file) };
    }),
  );

  for (const { n, file, lesson } of lessons) {
    const review = n === REVIEW_LESSON;

    test(`${file}: 5 pairs, 4 choice, 3 fill, 4 arrange, 4 speaking, 4 assessment`, () => {
      assert.equal(lesson.level, "Advanced");
      assert.equal(lesson.lessonNumber, n);
      assert.equal(lesson.matchActivity?.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 4, "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, 3, "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, 4, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 4, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 4, "assessment");
      assert.equal(lesson.answerKeysInferred, undefined, "answers come from the speaker, not inferred");
      assert.ok(questions(lesson).every((q) => q.passage === undefined), "no reading passage");
    });

    test(`${file}: vocabulary is the matching pairs; matching has 2–4 distractors, none equal to a pair`, () => {
      assert.deepEqual(
        (lesson.vocabulary ?? []).map((v) => [v.term, v.meaning]),
        (lesson.matchActivity?.pairs ?? []).map((p) => [p.term, p.answer]),
      );
      const distractors = lesson.matchActivity?.distractors ?? [];
      assert.ok(distractors.length >= 2 && distractors.length <= 4, `${distractors.length} matching distractors`);
      const pairTexts = new Set(
        (lesson.matchActivity?.pairs ?? []).flatMap((p) => [normalize(p.term), normalize(p.answer)]),
      );
      assert.deepEqual(distractors.filter((d) => pairTexts.has(normalize(d))), []);
      assert.equal(new Set(distractors.map(normalize)).size, distractors.length, "repeated distractor");
    });

    test(`${file}: pass mark ${review ? 75 : 70}% and every step earns XP (total ${review ? 100 : 80})`, () => {
      const total = review ? 100 : 80;
      assert.equal(lesson.assessment?.passPercent, review ? 75 : 70);
      const sections = new Set(lesson.rewards.items.filter((r) => r.xp > 0).map((r) => r.section));
      for (const step of ["vocabulary", "match", "sentences", "speaking", "assessment"]) {
        assert.ok(sections.has(step), `no XP for ${step}`);
      }
      assert.equal(lesson.rewards.items.reduce((sum, r) => sum + r.xp, 0), total, "rewards rows");
      assert.equal(lesson.rewards.total, total, "rewards total");
    });

    test(`${file}: fill items have a situation and a blank, and their answer among their choices but not in their sentence`, () => {
      assert.equal(lesson.fillInBlanks?.wordBank, undefined, "each item has its own choices");
      assert.equal(lesson.fillInBlanks?.distractors, undefined, "no activity-wide distractors");
      for (const item of lesson.fillInBlanks?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.sentence}" has no situation`);
        assert.equal(
          /^\[.*\]$/.test(item.situation ?? ""),
          BRACKET_LESSONS.has(n),
          `"${item.sentence}": ${BRACKET_LESSONS.has(n) ? "the dialogue's English in brackets" : "a situation, not brackets"}`,
        );
        assert.match(item.sentence, /_{2,}/, `"${item.sentence}" has no blank`);
        const bank = (item.wordBank ?? []).map(normalize);
        assert.ok(bank.length >= 3, `"${item.sentence}" has ${bank.length} choices`);
        assert.equal(bank.filter((b) => b === normalize(item.answer)).length, 1, `"${item.answer}" is a choice of "${item.sentence}" once`);
        assert.equal(new Set(bank).size, bank.length, `"${item.sentence}" repeats a choice`);
        assert.ok(
          !wordsOf(item.sentence.replace(/_{2,}/g, " ")).includes(wordsOf(item.answer)),
          `"${item.answer}" is inside "${item.sentence}"`,
        );
      }
    });

    test(`${file}: fill choices listed as left out are not offered (and still exist)`, () => {
      const items = lesson.fillInBlanks?.items ?? [];
      const lessonChoices = new Set(items.flatMap((item) => item.wordBank ?? []));
      for (const { sentence, left } of FILL_LEFT_OUT[n] ?? []) {
        const item = items.find((i) => i.sentence === sentence);
        assert.ok(item, `no fill item "${sentence}"`);
        for (const word of left) {
          assert.ok(!(item.wordBank ?? []).includes(word), `"${word}" is offered for "${sentence}"`);
          assert.ok(lessonChoices.has(word), `"${word}" is no longer a choice in this lesson: stale entry`);
        }
      }
    });

    test(`${file}: arrange items have a situation, a meaning, exact tiles and 1–4 spare tiles`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.display}" has no situation`);
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
        assert.deepEqual(
          [...item.answer].map((w) => w.toLowerCase()).sort(),
          [...item.words].map((w) => w.toLowerCase()).sort(),
          `"${item.display}": the answer uses exactly its tiles`,
        );
        assert.equal(
          item.answer.join(" ").toLowerCase(),
          sentenceWords(item.display),
          `"${item.display}": the answer tiles spell the sentence`,
        );
        const spare = [...(lesson.arrangeWords?.distractors ?? []), ...(item.distractors ?? [])];
        assert.ok(spare.length >= 1 && spare.length <= 4, `"${item.display}" has ${spare.length} spare tiles`);
        const words = item.answer.map((w) => w.toLowerCase());
        for (const d of spare) {
          assert.ok(!words.includes(d.toLowerCase()), `"${d}" is a word of "${item.display}"`);
        }
        const tiles = [...item.words, ...spare];
        assert.deepEqual(tiles.filter((t) => t !== t.toLowerCase() && !PROPER_TILES.has(t)), [], `"${item.display}": capitals`);
        assert.ok(tiles.every((t) => !t.includes(" ")), `"${item.display}": a tile holds two words`);
      }
    });

    test(`${file}: situations don't quote the English or use the Waray`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        const situation = wordsOf(item.situation ?? "");
        assert.ok(!situation.includes(wordsOf(item.meaning ?? "")), `"${item.display}": situation quotes its English`);
        const waray = item.answer.filter((w) => w.length >= 4).filter((w) => situation.includes(` ${w.toLowerCase()} `));
        assert.deepEqual(waray, [], `"${item.display}": Waray in the situation`);
      }
    });

    test(`${file}: speaking phrases are more than one word and have a meaning`, () => {
      for (const phrase of lesson.speaking?.phrases ?? []) {
        assert.ok(phrase.text.trim().split(/\s+/).length > 1, `"${phrase.text}" is a single word`);
        assert.ok(phrase.meaning?.trim(), `"${phrase.text}" has no meaning`);
      }
    });

    test(`${file}: no word is tested in two items, beyond the listed exceptions`, () => {
      const repeats = repeatedWords(
        testedWords(lesson).flatMap(({ step, words }) => words.map((word) => ({ step, word }))),
      );
      const allowed = REPEAT_EXCEPTIONS[n] ?? [];
      assert.deepEqual([...repeats].filter((w) => !allowed.includes(w)), []);
      assert.deepEqual(allowed.filter((w) => !repeats.has(w)), [], "stale exceptions");
    });

    // Rule-level exception: a distractor may be a correct answer elsewhere in
    // the lesson, but not the correct answer of its own item.
    test(`${file}: no distractor is the correct answer of its own item`, () => {
      for (const q of questions(lesson)) {
        const texts = q.options.map((o) => normalize(o.text));
        assert.equal(new Set(texts).size, texts.length, `"${q.prompt}" repeats an option`);
      }
      const pairAnswers = new Set((lesson.matchActivity?.pairs ?? []).map((p) => normalize(p.answer)));
      for (const d of lesson.matchActivity?.distractors ?? []) {
        assert.ok(!pairAnswers.has(normalize(d)), `matching distractor "${d}" is a pair's answer`);
      }
    });

    test(`${file}: no answer appears inside its own prompt`, () => {
      const inside = questions(lesson)
        .filter((q) => wordsOf(q.prompt).includes(wordsOf(correctText(q))))
        .map((q) => `"${correctText(q)}" in "${q.prompt}"`);
      assert.deepEqual(inside, []);
    });

    test(`${file}: no prompt or situation repeats inside the lesson`, () => {
      const list = prompts(lesson).map(normalize).filter(Boolean);
      assert.deepEqual(list.filter((p, i) => list.indexOf(p) !== i), []);
    });
  }

  test("arrange answers outside 5–9 words are the listed exceptions", () => {
    const outside: Record<string, number> = {};
    for (const { lesson } of lessons) {
      for (const item of lesson.arrangeWords?.items ?? []) {
        if (item.answer.length < 5 || item.answer.length > 9) outside[item.display] = item.answer.length;
      }
    }
    assert.deepEqual(outside, LONG_OR_SHORT_ARRANGE);
  });

  test("prompts and situations shared by two lessons are the listed exceptions", () => {
    const owner = new Map<string, number>();
    const shared: string[] = [];
    for (const { n, lesson } of lessons) {
      for (const prompt of new Set(prompts(lesson).map(normalize).filter(Boolean))) {
        if (owner.has(prompt)) shared.push(prompt);
        else owner.set(prompt, n);
      }
    }
    assert.deepEqual(shared.sort(), [...SHARED_PROMPTS].sort());
  });

  test("words tested in more than one lesson are the listed exceptions", () => {
    const where = new Map<string, Set<number>>();
    for (const { n, lesson } of lessons) {
      for (const { words } of testedWords(lesson)) {
        for (const w of words) where.set(w, (where.get(w) ?? new Set()).add(n));
      }
    }
    const cross = [...where].filter(([, ls]) => ls.size > 1).map(([w]) => w).sort();
    assert.deepEqual(cross, [...CROSS_LESSON_EXCEPTIONS].sort());
  });

  test("prompts shared with Waray Easy and Intermediate are the listed exceptions", async () => {
    const earlier = await Promise.all(
      Array.from({ length: 20 }, (_, i) => loadLesson(`waray-lesson${i + 1}.ts`)),
    );
    const earlierPrompts = new Set(earlier.flatMap((l) => questions(l).map((q) => normalize(q.prompt))));
    const shared = lessons
      .flatMap(({ lesson }) => questions(lesson).map((q) => normalize(q.prompt)))
      .filter((p) => earlierPrompts.has(p));
    assert.deepEqual([...new Set(shared)].sort(), [...EARLIER_PROMPTS].sort());
  });
});
