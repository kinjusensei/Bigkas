// Run with: npm test
// Easy mode rules for Waray Lessons 1–10 (10 items each). Fails if a lesson
// doesn't have 1 matching activity with 5 pairs and 2–4 distractors, 3
// multiple-choice questions, 2 fill-in-the-blank items each offering its
// answer once and 2–7 wrong chips, 1 Arrange the Words item with an English
// meaning and 0–3 distractor tiles, 1 speaking phrase and 2 assessment
// questions (pass mark 70%); repeats a correct answer or tests a word twice
// inside the lesson, beyond the listed exceptions; has a fill-in whose
// finished sentence is another item's answer, beyond the listed exceptions;
// has a distractor equal to the correct answer of its own item; has a tile
// in capitals that isn't a name or a day; has a fill-in item without a hint
// whose chips hold more than one question word; has a multiple-choice blank
// without its English; shares an identical question prompt with another
// lesson; or leaves a step without XP (each lesson's rewards total 60).
//
// The items come from the Waray speaker questionnaire, Part 1 – Easy
// (docs/waray/Waray Questionnaire.pdf). Approved differences from the
// Kapampangan Easy test (kapampanganEasyMode.test.ts):
// - HELD: Lesson 4 has 1 fill-in (#5 is held: it reads "Yana yana").
// - REPEAT_EXCEPTIONS and FINISHED_SENTENCE_EXCEPTIONS: questionnaire
//   design, Easy review; speaker may replace (docs/waray/speaker-checklist.md,
//   "Could use a different item"). Each exception must still occur, so a
//   stale one fails too.
// - A distractor may be a correct answer elsewhere in the lesson (rule-level
//   exception: topic-vocabulary lessons; hints remove ambiguity). It still
//   fails if a distractor equals the correct answer of its own item.
// - A word may appear inside another item's sentence; only whole answers and
//   asked-about words count as "tested".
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
  options: { key: string; text: string }[];
  answerKey: string;
};
type FillItem = {
  id: string;
  sentence: string;
  answer: string;
  hint?: string;
  wordBank?: string[];
  distractors?: string[];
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
  answerKeysInferred?: boolean;
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: { items: FillItem[]; wordBank?: string[]; distractors?: string[] };
  arrangeWords?: { items: ArrangeItem[] };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const EASY_LESSONS = Array.from({ length: 10 }, (_, i) => i + 1);
const fileOf = (n: number) => `waray-lesson${n}.ts`;

type Counts = { pairs: number; choice: number; fill: number; arrange: number; speaking: number; assessment: number };
const COUNTS: Counts = { pairs: 5, choice: 3, fill: 2, arrange: 1, speaking: 1, assessment: 2 };
/** Items held for the speaker, by lesson: subtracted from COUNTS. */
const HELD: Record<number, Partial<Counts>> = {
  // L4 #5 "__________ yana. (Today)": the finished sentence reads "Yana yana".
  4: { fill: 1 },
};

// Questionnaire design, Easy review; speaker may replace. Words (normalized)
// that may be a correct answer or tested word in more than one item.
// An English meaning is listed with its Waray word when both repeat.
const REPEAT_EXCEPTIONS: Record<number, string[]> = {
  2: ["diri ako maaram", "hulat anay", "wait a moment"],
  5: ["akon"],
  7: ["itom"],
  8: ["ayam", "kanding", "goat", "dahon"],
  9: ["hin-o", "san-o", "when", "ano"],
  10: ["bugto", "brother or sister", "sangkay", "sangkay ko ini"],
};
// Questionnaire design, Easy review; speaker may replace. Fill-in items (by
// id in the lesson) whose finished sentence is another item's answer.
const FINISHED_SENTENCE_EXCEPTIONS: Record<number, string[]> = {
  1: ["1"], // #5 "An akon ngaran hi Maria." = arrange #7
  2: ["1", "2"], // #5 "Damo nga Salamat!" = #10; #6 "Diri ako maaram." = #1, #7
  3: ["2"], // #6 "Disiotso anyos ako." = arrange #7
  7: ["2"], // #6 "Gutiay an libro." = #10 (found in Step 2, not in the Step 1 list)
  9: ["1"], // #5 "Ano an imo ngaran?" = arrange #7
  10: ["1"], // #5 "Sangkay ko ini." = #2, speaking #8
};
// Hints the questionnaire doesn't have (developer-added, to confirm).
const DEV_HINTS: Record<number, Record<string, string>> = {
  2: { "2": "I don't know." },
  5: { "1": "This is my father.", "2": "I have two siblings." },
  9: { "1": "What is your name?", "2": "When will you go?" },
};
// Tiles that keep a capital letter: names, places and days.
const PROPER_TILES = new Set(["Maria", "Pedro", "Samar", "Domingo"]);
// Waray question words (Lesson 9's choices, plus Tikain).
const QUESTION_WORDS = ["ano", "hin-o", "diin", "san-o", "pira", "kay ano", "hain", "tikain"];

/** The chips a fill-in item offers, as FillBlanksSection builds them. */
const fillChips = (fill: NonNullable<Lesson["fillInBlanks"]>, item: FillItem) => [
  ...(item.wordBank ?? fill.wordBank ?? fill.items.map((x) => x.answer)),
  ...(fill.distractors ?? []),
  ...(item.distractors ?? []),
];

async function loadLesson(file: string): Promise<Lesson> {
  const mod = await import(pathToFileURL(path.join(lessonsDir, file)).href);
  const lesson = Object.values(mod).find(
    (value): value is Lesson =>
      !!value && typeof value === "object" && "lessonId" in value,
  );
  assert.ok(lesson, `${file} exports a lesson`);
  return lesson;
}

/** Trimmed, case-insensitive, without end punctuation. */
const normalize = (text: string) =>
  text.trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ");

const correctText = (question: Question) => {
  const option = question.options.find((o) => o.key === question.answerKey);
  assert.ok(option, `"${question.prompt}": answer key ${question.answerKey} has no option`);
  return option.text;
};

/** Every correct answer in the lesson, labelled by its step. */
function correctAnswers(lesson: Lesson): { step: string; text: string }[] {
  const out: { step: string; text: string }[] = [];
  // A matching pair counts on both sides: its term and its meaning.
  for (const pair of lesson.matchActivity?.pairs ?? []) {
    out.push({ step: "matching", text: pair.term }, { step: "matching", text: pair.answer });
  }
  lesson.choiceActivity?.questions.forEach((q, i) =>
    out.push({ step: `choice ${i + 1}`, text: correctText(q) }),
  );
  lesson.fillInBlanks?.items.forEach((item, i) =>
    out.push({ step: `fill ${i + 1}`, text: item.answer }),
  );
  lesson.arrangeWords?.items.forEach((item, i) =>
    out.push({ step: `arrange ${i + 1}`, text: item.display }),
  );
  lesson.speaking?.phrases.forEach((phrase, i) =>
    out.push({ step: `speaking ${i + 1}`, text: phrase.text }),
  );
  lesson.assessment?.questions.forEach((q, i) =>
    out.push({ step: `assessment ${i + 1}`, text: correctText(q) }),
  );
  return out;
}

/**
 * The words each item tests: the matching term and its meaning; the
 * correct answer of every step; and for a question, also the words its
 * prompt asks about — quoted text ('What does "Diri" mean?') or the word in
 * "What does X mean?".
 */
function testedWords(lesson: Lesson): { step: string; words: string[] }[] {
  const asked = (prompt: string) => {
    const quoted = [...prompt.matchAll(/["“]([^"”]+)["”]/g)].map((m) => m[1]);
    const unquoted = prompt.match(/^What does ([^"“].*?) mean\??$/)?.[1];
    return [...quoted, ...(unquoted ? [unquoted] : [])];
  };
  const out: { step: string; words: string[] }[] = [];
  lesson.matchActivity?.pairs.forEach((pair, i) =>
    out.push({ step: `matching pair ${i + 1}`, words: [pair.term, pair.answer] }),
  );
  lesson.choiceActivity?.questions.forEach((q, i) =>
    out.push({ step: `choice ${i + 1}`, words: [correctText(q), ...asked(q.prompt)] }),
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
    out.push({ step: `assessment ${i + 1}`, words: [correctText(q), ...asked(q.prompt)] }),
  );
  return out.map(({ step, words }) => ({ step, words: [...new Set(words.map(normalize))] }));
}

const questions = (lesson: Lesson) => [
  ...(lesson.choiceActivity?.questions ?? []),
  ...(lesson.assessment?.questions ?? []),
];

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

describe("Easy mode: Waray Lessons 1–10", async () => {
  const lessons = await Promise.all(
    EASY_LESSONS.map(async (n) => ({ n, file: fileOf(n), lesson: await loadLesson(fileOf(n)) })),
  );

  for (const { n, file, lesson } of lessons) {
    const held = HELD[n] ?? {};
    const want = (k: keyof Counts) => COUNTS[k] - (held[k] ?? 0);

    test(`${file}: 5 pairs, 3 choice, 2 fill, 1 arrange, 1 speaking, 2 assessment (less held items)`, () => {
      assert.equal(lesson.matchActivity?.pairs.length, want("pairs"), "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, want("choice"), "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, want("fill"), "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, want("arrange"), "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, want("speaking"), "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, want("assessment"), "assessment");
      assert.equal(lesson.assessment?.passPercent, 70, "pass mark");
      assert.equal(lesson.answerKeysInferred, undefined, "answers come from the speaker, not inferred");
    });

    test(`${file}: distractor counts`, () => {
      const match = lesson.matchActivity?.distractors?.length ?? 0;
      assert.ok(match >= 2 && match <= 4, `matching has ${match} distractors`);
      const fill = lesson.fillInBlanks;
      for (const item of fill?.items ?? []) {
        const chips = fillChips(fill!, item).map(normalize);
        const own = chips.filter((c) => c === normalize(item.answer)).length;
        assert.equal(own, 1, `"${item.sentence}" offers its answer ${own} times`);
        const wrong = new Set(chips.filter((c) => c !== normalize(item.answer))).size;
        assert.ok(wrong >= 2 && wrong <= 7, `"${item.sentence}" has ${wrong} wrong chips`);
      }
      for (const item of lesson.arrangeWords?.items ?? []) {
        const tiles = item.distractors?.length ?? 0;
        assert.ok(tiles <= 3, `"${item.display}" has ${tiles} distractor tiles`);
      }
    });

    test(`${file}: arrange items have an English meaning and no situation`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
        assert.equal(item.situation, undefined, `"${item.display}" has a situation`);
        assert.deepEqual(
          [...item.answer].map((w) => w.toLowerCase()).sort(),
          [...item.words].map((w) => w.toLowerCase()).sort(),
          `"${item.display}": the answer uses exactly its tiles`,
        );
      }
    });

    test(`${file}: tiles are lower-case except names and days`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        const tiles = [...item.words, ...(item.distractors ?? [])];
        const capitals = tiles.filter((t) => t !== t.toLowerCase() && !PROPER_TILES.has(t));
        assert.deepEqual(capitals, [], `"${item.display}"`);
      }
    });

    test(`${file}: no correct answer repeats inside the lesson, beyond the listed exceptions`, () => {
      const repeats = repeatedWords(
        correctAnswers(lesson).map(({ step, text }) => ({ step, word: normalize(text) })),
      );
      const allowed = new Set(REPEAT_EXCEPTIONS[n] ?? []);
      assert.deepEqual([...repeats].filter((w) => !allowed.has(w)), []);
    });

    test(`${file}: no word is tested in two items, beyond the listed exceptions`, () => {
      const repeats = repeatedWords(
        testedWords(lesson).flatMap(({ step, words }) => words.map((word) => ({ step, word }))),
      );
      const allowed = REPEAT_EXCEPTIONS[n] ?? [];
      assert.deepEqual([...repeats].filter((w) => !allowed.includes(w)), []);
      // Every listed exception still happens (otherwise remove it).
      assert.deepEqual(allowed.filter((w) => !repeats.has(w)), [], "stale exceptions");
    });

    test(`${file}: no fill-in's finished sentence is another item's answer, beyond the listed exceptions`, () => {
      const others = new Set(
        testedWords(lesson)
          .filter(({ step }) => !step.startsWith("fill"))
          .flatMap(({ words }) => words),
      );
      const hits = (lesson.fillInBlanks?.items ?? [])
        .filter((item) => others.has(normalize(item.sentence.replace(/_{2,}/, item.answer))))
        .map((item) => item.id);
      assert.deepEqual(hits, FINISHED_SENTENCE_EXCEPTIONS[n] ?? []);
    });

    // Rule-level exception: a distractor may be a correct answer elsewhere in
    // the lesson (topic-vocabulary lessons; hints remove ambiguity), but not
    // the correct answer of its own item.
    test(`${file}: no distractor is the correct answer of its own item`, () => {
      const pairs = lesson.matchActivity?.pairs ?? [];
      const pairTexts = new Set(pairs.flatMap((p) => [normalize(p.term), normalize(p.answer)]));
      const matchHits = (lesson.matchActivity?.distractors ?? []).filter((d) => pairTexts.has(normalize(d)));
      assert.deepEqual(matchHits, [], "matching distractors");
      for (const item of lesson.arrangeWords?.items ?? []) {
        const own = new Set(item.answer.map((w) => w.toLowerCase()));
        const hits = (item.distractors ?? []).filter((d) => own.has(d.toLowerCase()));
        assert.deepEqual(hits, [], `"${item.display}" distractor tiles`);
      }
      for (const q of questions(lesson)) {
        const texts = q.options.map((o) => normalize(o.text));
        assert.equal(new Set(texts).size, texts.length, `"${q.prompt}" repeats an option`);
      }
    });

    test(`${file}: no question prompt repeats inside the lesson`, () => {
      const list = questions(lesson).map((q) => normalize(q.prompt));
      assert.deepEqual(list.filter((p, i) => list.indexOf(p) !== i), []);
    });

    test(`${file}: fill-ins with several question-word chips have a hint`, () => {
      const fill = lesson.fillInBlanks;
      for (const item of fill?.items ?? []) {
        const chips = fillChips(fill!, item);
        const words = new Set(chips.map(normalize).filter((c) => QUESTION_WORDS.includes(c)));
        if (words.size > 1) assert.ok(item.hint?.trim(), `"${item.sentence}" needs a hint`);
      }
    });

    test(`${file}: developer-added hints are in place`, () => {
      for (const [id, hint] of Object.entries(DEV_HINTS[n] ?? {})) {
        const item = lesson.fillInBlanks?.items.find((x) => x.id === id);
        assert.equal(item?.hint, hint, `fill ${id}`);
      }
    });

    test(`${file}: multiple-choice blanks include their English`, () => {
      for (const q of questions(lesson)) {
        if (/_{2,}/.test(q.prompt)) {
          assert.match(q.prompt, /\([^)]*[A-Za-z]{2,}[^)]*\)/, `"${q.prompt}" has no English`);
        }
      }
    });

    test(`${file}: every step earns XP and the total is 60`, () => {
      const sections = new Set(lesson.rewards.items.filter((r) => r.xp > 0).map((r) => r.section));
      for (const step of ["vocabulary", "match", "sentences", "speaking", "assessment"]) {
        assert.ok(sections.has(step), `no XP for ${step}`);
      }
      const sum = lesson.rewards.items.reduce((total, r) => total + r.xp, 0);
      assert.equal(sum, 60, "rewards rows");
      assert.equal(lesson.rewards.total, 60, "rewards total");
    });
  }

  test("held items: only Lesson 4 #5", () => {
    assert.deepEqual(HELD, { 4: { fill: 1 } });
  });

  // Option C was left out at first (Mauyatom might mean "friendly"); Part 2
  // (L20 #2) gives Mauyatom = hardworking, so it is back as a wrong option.
  test("Lesson 10 #10 has all four options, with Mauyatom as a wrong one", () => {
    const lesson = lessons.find((l) => l.n === 10)!.lesson;
    const q = lesson.assessment!.questions[1];
    assert.deepEqual(q.options.map((o) => o.key), ["A", "B", "C", "D"]);
    assert.equal(q.options.find((o) => o.key === "C")?.text, "Mauyatom hiya.");
    assert.equal(correctText(q), "Makisangkayon hiya.");
  });

  test("no two lessons share a question prompt", () => {
    const owner = new Map<string, string>();
    const shared: string[] = [];
    for (const { file, lesson } of lessons) {
      for (const prompt of new Set(questions(lesson).map((q) => normalize(q.prompt)))) {
        const first = owner.get(prompt);
        if (first !== undefined) shared.push(`"${prompt}" (${first} and ${file})`);
        else owner.set(prompt, file);
      }
    }
    assert.deepEqual(shared, []);
  });
});
