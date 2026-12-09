// Run with: npm test
// Intermediate mode rules for Waray Lessons 11–20 (15 items each). Fails if a
// lesson doesn't have 1 matching activity with 5 pairs and 2–4 distractors,
// 5 multiple-choice questions, 3 Arrange the Words items, 3 speaking phrases
// and 3 assessment questions (pass mark 66%); has Fill in the Blanks or
// inferred answer keys; has vocabulary other than the 5 matching pairs; has
// an arrange item without a situation or an English meaning, whose tiles
// don't build its answer exactly, with no spare tile or more than 4, with a
// spare tile that is one of its answer words, with a tile in capitals, or
// whose situation quotes its English or uses its Waray; repeats a correct
// answer or a tested word inside the lesson or across lessons, beyond the
// listed exceptions; has a distractor equal to the correct answer of its own
// item; has a question whose answer is inside its own prompt; shares a
// question prompt or arrange situation with another lesson (or a prompt with
// Easy mode), beyond the listed exception; or leaves a step without XP (each
// lesson's rewards total 60).
//
// The items come from the Waray speaker questionnaire, Part 2 · Intermediate
// (docs/waray/waray-intermediate-questionnaire.txt). Approved differences
// from kapampanganIntermediateMode.test.ts:
// - The arrange situations are developer-written, to confirm
//   (docs/waray/speaker-checklist.md).
// - REPEAT_EXCEPTIONS, CROSS_LESSON_EXCEPTIONS and EASY_PROMPT_EXCEPTIONS:
//   questionnaire design, review; speaker may replace. Each exception must
//   still occur, so a stale one fails too.
// - A distractor may be a correct answer elsewhere in the lesson (rule-level
//   exception, as in Waray Easy: topic-vocabulary lessons). It still fails if
//   a distractor equals the correct answer of its own item.
// - Lessons 14 and 17 match English to Waray, so their vocabulary is the
//   pairs turned round (Waray term, English meaning).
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
  options: { key: string; text: string }[];
  answerKey: string;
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
  fillInBlanks?: unknown;
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const FULL = { pairs: 5, choice: 5, arrange: 3, speaking: 3, assessment: 3 };
const LESSON_NUMBERS = Array.from({ length: 10 }, (_, i) => i + 11);
// Matching with English on the left and Waray answers.
const ENGLISH_LEFT = new Set([14, 17]);

// Questionnaire design, review; speaker may replace. Words (normalized) that
// are a correct answer or tested word in more than one item of the lesson.
// An English meaning is listed with its Waray word when both repeat.
const REPEAT_EXCEPTIONS: Record<number, string[]> = {
  11: ["usahay", "sometimes", "waray pa", "not yet", "mangaon na kita", "nag-aaram ako", "ano an imo ginbubuhat"],
  12: ["hirani", "near", "liko ha tuo", "diretso la"],
  13: ["baton", "answer", "may pakiana ako", "diri ko nasasabtan"],
  // "we," is the quoted word in #2 and #13 (Kita / Kami).
  14: ["kita", "kami", "we,"],
  16: [
    "ngan", "and", "pero", "but", "kun", "if", "bisan kun",
    "nag-aaram ako kay may eksam kami buwas",
    "karuyag ko kumadto, pero waray ako panahon",
  ],
  17: ["mahimo ba ako mangaro han bayranan"],
  18: ["sukli", "change", "duha an akon paliton"],
  19: ["pahuway", "to rest"],
  20: ["mabug-at", "heavy"],
};
// Questionnaire design, review; speaker may replace. Words tested in more
// than one Intermediate lesson.
const CROSS_LESSON_EXCEPTIONS = [
  "usahay", "sometimes", // L11, L19
  "nag-aaram ako", // L11, L14
  "ano an imo ginbubuhat", // L11, L15
  "hirani", "near", // L12, L20
  "presyo", "price", // L13, L18
  "kay", "because", // L13, L16
  "diri ako nagbabasa", // L14, L15
  "nagbabasa ako", // L15, L19
  "ngan", "and", // L15, L16
  "pira ini", "how much is this", // L17, L18
  "mahal", "expensive", // L18, L20
];
// Questionnaire design, review; speaker may replace. Prompts also asked in
// Waray Easy: L18 #2 = Easy L9 #9.
const EASY_PROMPT_EXCEPTIONS = ['what does "pira ini?" mean'];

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
  for (const pair of lesson.matchActivity?.pairs ?? []) {
    out.push({ step: "matching", text: pair.term }, { step: "matching", text: pair.answer });
  }
  lesson.choiceActivity?.questions.forEach((q, i) =>
    out.push({ step: `choice ${i + 1}`, text: correctText(q) }),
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

/** The words a question asks about (as in kapampanganIntermediateMode.test.ts). */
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

/** Whole words of a text, for "inside" checks. */
const wordsOf = (text: string) =>
  ` ${normalize(text).replace(/[^\p{L}\p{N}'-]+/gu, " ").trim()} `;

describe("Intermediate mode: Waray Lessons 11–20", async () => {
  const lessons = await Promise.all(
    LESSON_NUMBERS.map(async (n) => {
      const file = `waray-lesson${n}.ts`;
      return { n, file, lesson: await loadLesson(file) };
    }),
  );

  for (const { n, file, lesson } of lessons) {
    test(`${file}: 5 pairs, 5 choice, 3 arrange, 3 speaking, 3 assessment`, () => {
      assert.equal(lesson.level, "Intermediate");
      assert.equal(lesson.matchActivity?.pairs.length, FULL.pairs, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, FULL.choice, "multiple choice");
      assert.equal(lesson.arrangeWords?.items.length ?? 0, FULL.arrange, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length ?? 0, FULL.speaking, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, FULL.assessment, "assessment");
      assert.equal(lesson.assessment?.passPercent, 66, "pass mark");
      assert.equal(lesson.fillInBlanks, undefined, "no Fill in the Blanks");
      assert.equal(lesson.answerKeysInferred, undefined, "answers come from the speaker, not inferred");
    });

    test(`${file}: vocabulary is the matching pairs`, () => {
      const pairs = (lesson.matchActivity?.pairs ?? []).map((p) =>
        ENGLISH_LEFT.has(n) ? [p.answer, p.term] : [p.term, p.answer],
      );
      assert.deepEqual((lesson.vocabulary ?? []).map((v) => [v.term, v.meaning]), pairs);
    });

    test(`${file}: matching has 2–4 distractors, none equal to a pair`, () => {
      const distractors = lesson.matchActivity?.distractors ?? [];
      assert.ok(distractors.length >= 2 && distractors.length <= 4, `matching has ${distractors.length} distractors`);
      const pairTexts = new Set(
        (lesson.matchActivity?.pairs ?? []).flatMap((p) => [normalize(p.term), normalize(p.answer)]),
      );
      assert.deepEqual(distractors.filter((d) => pairTexts.has(normalize(d))), []);
      assert.equal(new Set(distractors.map(normalize)).size, distractors.length, "repeated distractor");
    });

    test(`${file}: arrange items have a situation, a meaning and exact tiles`, () => {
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
        const spare = [...(lesson.arrangeWords?.distractors ?? []), ...(item.distractors ?? [])];
        assert.ok(spare.length >= 1 && spare.length <= 4, `"${item.display}" has ${spare.length} spare tiles`);
        const words = item.answer.map((w) => w.toLowerCase());
        for (const d of spare) {
          assert.ok(!words.includes(d.toLowerCase()), `"${d}" is a word of "${item.display}"`);
        }
        const tiles = [...item.words, ...spare];
        assert.deepEqual(tiles.filter((t) => t !== t.toLowerCase()), [], `"${item.display}": capitals`);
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
      assert.deepEqual(allowed.filter((w) => !repeats.has(w)), [], "stale exceptions");
    });

    // Rule-level exception: a distractor may be a correct answer elsewhere in
    // the lesson, but not the correct answer of its own item.
    test(`${file}: no distractor is the correct answer of its own item`, () => {
      for (const q of questions(lesson)) {
        const texts = q.options.map((o) => normalize(o.text));
        assert.equal(new Set(texts).size, texts.length, `"${q.prompt}" repeats an option`);
      }
    });

    test(`${file}: no answer appears inside its own prompt`, () => {
      const inside = questions(lesson)
        .filter((q) => wordsOf(q.prompt).includes(wordsOf(correctText(q))))
        .map((q) => `"${correctText(q)}" in "${q.prompt}"`);
      assert.deepEqual(inside, []);
    });

    test(`${file}: no question prompt repeats inside the lesson`, () => {
      const list = questions(lesson).map((q) => normalize(`${q.title ?? ""} ${q.prompt}`));
      assert.deepEqual(list.filter((p, i) => list.indexOf(p) !== i), []);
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

  test("no two lessons share a question prompt or arrange situation", () => {
    const owner = new Map<string, string>();
    const shared: string[] = [];
    for (const { file, lesson } of lessons) {
      const texts = [
        ...questions(lesson).map((q) => normalize(q.prompt)),
        ...(lesson.arrangeWords?.items ?? []).map((a) => normalize(a.situation ?? "")),
      ];
      for (const text of new Set(texts)) {
        const first = owner.get(text);
        if (first !== undefined) shared.push(`"${text}" (${first} and ${file})`);
        else owner.set(text, file);
      }
    }
    assert.deepEqual(shared, []);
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

  test("prompts shared with Waray Easy are the listed exceptions", async () => {
    const easy = await Promise.all(
      Array.from({ length: 10 }, (_, i) => loadLesson(`waray-lesson${i + 1}.ts`)),
    );
    const easyPrompts = new Set(easy.flatMap((l) => questions(l).map((q) => normalize(q.prompt))));
    const shared = lessons
      .flatMap(({ lesson }) => questions(lesson).map((q) => normalize(q.prompt)))
      .filter((p) => easyPrompts.has(p));
    assert.deepEqual(shared, EASY_PROMPT_EXCEPTIONS);
  });
});
