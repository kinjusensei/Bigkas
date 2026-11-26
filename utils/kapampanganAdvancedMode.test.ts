// Run with: npm test
// Advanced mode rules for Kapampangan Lessons 21–30 (20 items each). Fails
// if a lesson doesn't have 1 matching activity with 5 pairs and 2–4
// distractors, 4 multiple-choice questions, 3 fill-in-the-blank items, 4
// Arrange the Words items, 4 speaking phrases and 4 assessment questions;
// has a pass mark other than 70% (Lesson 30: 75%) or rewards other than 80
// XP (Lesson 30: 100) with XP for every step; has a fill item without a
// situation, a blank or a meaning, whose answer isn't one of its choices
// or is inside its own sentence; has an arrange item without a situation
// or a meaning, whose tiles don't build its answer exactly, with 5–9 words
// (one listed exception), or with a distractor tile that is one of its
// answer words or not lower case; repeats a correct answer or a tested word
// inside the lesson (one listed exception); has a distractor equal to a
// correct answer of the lesson; has a question whose answer is inside its
// own prompt; repeats a prompt or situation, inside the lesson or across
// lessons; shares a correct answer with another lesson that isn't in
// LISTED_CROSS_LESSON; or holds anything but Lesson 30's reading passage.
//
// The items come from the speaker questionnaire, Part 3 · Advanced
// (docs/kapampangan/kapampangan-questionnaire-with-answers.docx). Easy-mode
// spellings are not enforced here: the speaker's "Aintindyan" and "Komusta"
// are kept as written and listed in docs/kapampangan/speaker-checklist.md.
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
  instructions?: string;
  passage?: string;
  options: { key: string; text: string }[];
  answerKey: string;
};
type FillItem = {
  sentence: string;
  answer: string;
  wordBank?: string[];
  situation?: string;
  meaning?: string;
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
  vocabulary?: { term: string; meaning: string }[];
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: { items: FillItem[] };
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
  speaking?: { phrases: { text: string; meaning?: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const LESSON_NUMBERS = Array.from({ length: 10 }, (_, i) => i + 21);
const REVIEW_LESSON = 30;

// Arrange answers have 5–9 words. The one listed exception:
// L29 #9 "Metung a sigang a babi at metung a basung danum." (10 words).
const MAX_ARRANGE_WORDS = 9;
const LONG_ARRANGE: Record<string, number> = {
  "Metung a sigang a babi at metung a basung danum.": 10,
};

// Correct answers (or tested words) allowed twice inside one lesson.
// L24: Kapampangan uses agyang for both Tagalog bagama't and kahit, so it
// is the matching term "Agyang" (Even though) and the answer to #2.
const REPEAT_EXCEPTIONS: Record<number, string[]> = {
  24: ["agyang"],
};

// Correct answers shared by two or more lessons: listed, not failed. A new
// shared answer fails until it is added here.
const LISTED_CROSS_LESSON = [
  "bunga niti",
  "inya",
  "inya pin",
  "kabang",
  "nung",
  "pero",
  "potang",
  "uling",
];

// The one held item: Lesson 30's reading passage ("Metung a Makabuluhang
// Karanasan") for assessment #17–20 isn't in the questionnaire. The
// questions are in; the passage stays empty until the speaker translates it
// (docs/kapampangan/l30-passage-for-speaker.md). Lesson 30 can't be released
// until then.
const HELD_PASSAGE_LESSON = 30;

// Tiles stay lower case except day names (utils/tileCase.ts keeps those).
const PROPER_TILES = new Set(["Lunes"]);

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
  text.trim().toLowerCase().replace(/[.!?…]+$/, "").replace(/\s+/g, " ");

/** Whole words, padded with spaces, for "is X inside Y" checks. */
const asWords = (text: string) =>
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

/** Every correct answer in the lesson, labelled by its step. */
function correctAnswers(lesson: Lesson): { step: string; text: string }[] {
  const out: { step: string; text: string }[] = [];
  // A matching pair counts on both sides: its Kapampangan term and its meaning.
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
 * The words a question asks about: quoted text ('What does "Kaybat"
 * mean?'), the X in "What does X mean?" / "What is the meaning of X?", and
 * a prompt that is only the word itself.
 */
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

/** Question prompts and fill/arrange situations. */
const prompts = (lesson: Lesson) => [
  ...questions(lesson).map((q) => `${q.title ?? ""} ${q.prompt}`),
  ...(lesson.fillInBlanks?.items ?? []).map((item) => item.situation ?? ""),
  ...(lesson.arrangeWords?.items ?? []).map((item) => item.situation ?? ""),
];

describe("Advanced mode: Kapampangan Lessons 21–30", async () => {
  const lessons = await Promise.all(
    LESSON_NUMBERS.map(async (n) => {
      const file = `kapampangan-lesson${n}.ts`;
      return { n, file, lesson: await loadLesson(file) };
    }),
  );

  for (const { n, file, lesson } of lessons) {
    const allowed = new Set(REPEAT_EXCEPTIONS[n] ?? []);

    test(`${file}: 5 pairs, 4 choice, 3 fill, 4 arrange, 4 speaking, 4 assessment`, () => {
      assert.equal(lesson.level, "Advanced");
      assert.equal(lesson.lessonNumber, n);
      assert.equal(lesson.matchActivity?.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 4, "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, 3, "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, 4, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 4, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 4, "assessment");
    });

    test(`${file}: vocabulary is the matching pairs; matching has 2–4 distractors`, () => {
      assert.deepEqual(
        (lesson.vocabulary ?? []).map((v) => [v.term, v.meaning]),
        (lesson.matchActivity?.pairs ?? []).map((p) => [p.term, p.answer]),
      );
      const count = lesson.matchActivity?.distractors?.length ?? 0;
      assert.ok(count >= 2 && count <= 4, `${count} matching distractors`);
    });

    test(`${file}: pass mark ${n === REVIEW_LESSON ? 75 : 70}% and every step earns XP (total ${n === REVIEW_LESSON ? 100 : 80})`, () => {
      const total = n === REVIEW_LESSON ? 100 : 80;
      assert.equal(lesson.assessment?.passPercent, n === REVIEW_LESSON ? 75 : 70);
      const sections = new Set(lesson.rewards.items.filter((r) => r.xp > 0).map((r) => r.section));
      for (const step of ["vocabulary", "match", "sentences", "speaking", "assessment"]) {
        assert.ok(sections.has(step), `no XP for ${step}`);
      }
      assert.equal(lesson.rewards.items.reduce((sum, r) => sum + r.xp, 0), total, "rewards rows");
      assert.equal(lesson.rewards.total, total, "rewards total");
    });

    test(`${file}: fill items have a situation, a blank, a meaning, and an answer among their choices but not in their sentence`, () => {
      for (const item of lesson.fillInBlanks?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.sentence}" has no situation`);
        assert.ok(item.meaning?.trim(), `"${item.sentence}" has no meaning`);
        assert.match(item.sentence, /_{2,}/, `"${item.sentence}" has no blank`);
        const bank = (item.wordBank ?? []).map(normalize);
        assert.ok(bank.length >= 3, `"${item.sentence}" has ${bank.length} choices`);
        assert.ok(bank.includes(normalize(item.answer)), `"${item.answer}" isn't a choice of "${item.sentence}"`);
        assert.equal(new Set(bank).size, bank.length, `"${item.sentence}" repeats a choice`);
        assert.ok(
          !asWords(item.sentence.replace(/_{2,}/g, " ")).includes(asWords(item.answer)),
          `"${item.answer}" is inside "${item.sentence}"`,
        );
      }
    });

    test(`${file}: arrange items have a situation, a meaning, exact tiles and 5–${MAX_ARRANGE_WORDS} words`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.display}" has no situation`);
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
        assert.deepEqual(
          [...item.answer].map((w) => w.toLowerCase()).sort(),
          [...item.words].map((w) => w.toLowerCase()).sort(),
          `"${item.display}": the answer uses exactly its tiles`,
        );
        assert.equal(
          normalize(item.answer.join(" ")),
          normalize(item.display.replace(/,/g, "")),
          `"${item.display}": the answer tiles spell the sentence`,
        );
        const max = LONG_ARRANGE[item.display] ?? MAX_ARRANGE_WORDS;
        assert.ok(
          item.answer.length >= 5 && item.answer.length <= max,
          `"${item.display}" has ${item.answer.length} words`,
        );
        const words = item.answer.map((w) => w.toLowerCase());
        for (const d of item.distractors ?? []) {
          assert.ok(!words.includes(d.toLowerCase()), `"${d}" is a word of "${item.display}"`);
          assert.ok(d === d.toLowerCase() || PROPER_TILES.has(d), `distractor "${d}" isn't lower case`);
        }
      }
    });

    test(`${file}: speaking phrases are more than one word`, () => {
      for (const phrase of lesson.speaking?.phrases ?? []) {
        assert.ok(phrase.text.trim().split(/\s+/).length > 1, `"${phrase.text}" is a single word`);
      }
    });

    test(`${file}: no correct answer repeats inside the lesson`, () => {
      const seen = new Map<string, string>();
      const repeats: string[] = [];
      for (const { step, text } of correctAnswers(lesson)) {
        const key = normalize(text);
        const first = seen.get(key);
        if (first !== undefined && !allowed.has(key)) repeats.push(`"${text}" (${first} and ${step})`);
        else seen.set(key, step);
      }
      assert.deepEqual(repeats, []);
    });

    test(`${file}: no word is tested in two items`, () => {
      const seen = new Map<string, string>();
      const repeats: string[] = [];
      for (const { step, words } of testedWords(lesson)) {
        for (const word of words) {
          const first = seen.get(word);
          if (first !== undefined && first !== step && !allowed.has(word)) {
            repeats.push(`"${word}" (${first} and ${step})`);
          } else seen.set(word, step);
        }
      }
      assert.deepEqual(repeats, []);
    });

    test(`${file}: no distractor is a correct answer of the lesson`, () => {
      const answers = new Set(correctAnswers(lesson).map(({ text }) => normalize(text)));
      const distractors = [
        ...(lesson.matchActivity?.distractors ?? []),
        ...(lesson.arrangeWords?.distractors ?? []),
        ...(lesson.arrangeWords?.items ?? []).flatMap((item) => item.distractors ?? []),
      ];
      assert.deepEqual(distractors.filter((d) => answers.has(normalize(d))), []);
    });

    test(`${file}: no answer appears inside its own prompt`, () => {
      const inside = questions(lesson)
        .filter((q) => asWords(q.prompt).includes(asWords(correctText(q))))
        .map((q) => `"${correctText(q)}" in "${q.prompt}"`);
      assert.deepEqual(inside, []);
    });

    test(`${file}: no prompt or situation repeats inside the lesson`, () => {
      const list = prompts(lesson).map(normalize).filter(Boolean);
      assert.deepEqual(list.filter((p, i) => list.indexOf(p) !== i), []);
    });

    test(`${file}: ${n === HELD_PASSAGE_LESSON ? "the reading passage is held (the one held item)" : "nothing is held"}`, () => {
      const assessment = lesson.assessment?.questions ?? [];
      for (const q of questions(lesson)) {
        assert.ok(!/read the passage/i.test(q.prompt), `"${q.prompt}" refers to a passage`);
      }
      if (n === HELD_PASSAGE_LESSON) {
        for (const q of assessment) {
          assert.equal(q.title, "Reading Comprehension");
          assert.ok(q.instructions?.trim(), `"${q.prompt}" has no instructions`);
          assert.equal(q.passage, undefined, "the Kapampangan passage is held: no passage text");
        }
      } else {
        assert.ok(questions(lesson).every((q) => q.passage === undefined), "unexpected passage");
      }
    });
  }

  test("no two lessons share a question prompt or situation", () => {
    const owner = new Map<string, string>();
    const shared: string[] = [];
    for (const { file, lesson } of lessons) {
      for (const prompt of new Set(prompts(lesson).map(normalize).filter(Boolean))) {
        const first = owner.get(prompt);
        if (first !== undefined) shared.push(`"${prompt}" (${first} and ${file})`);
        else owner.set(prompt, file);
      }
    }
    assert.deepEqual(shared, []);
  });

  test("correct answers shared across lessons are the listed ones", () => {
    const where = new Map<string, Set<number>>();
    for (const { n, lesson } of lessons) {
      for (const { text } of correctAnswers(lesson)) {
        const key = normalize(text);
        if (!where.has(key)) where.set(key, new Set());
        where.get(key)!.add(n);
      }
    }
    const shared = [...where].filter(([, set]) => set.size > 1).map(([key]) => key).sort();
    assert.deepEqual(shared, LISTED_CROSS_LESSON);
  });
});
