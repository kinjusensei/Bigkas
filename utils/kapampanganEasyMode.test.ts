// Run with: npm test
// Easy mode rules for Kapampangan Lessons 1–10 (10 items each). Fails if a
// lesson doesn't have 1 matching activity with 5 pairs and 2–4 distractors,
// 3 multiple-choice questions, 2 fill-in-the-blank items each offering its
// answer and 2–7 wrong chips, 1 Arrange the Words item with an English
// meaning and 0–3 distractor tiles, 1 speaking phrase and 2 assessment
// questions (pass mark 70%); repeats a correct answer inside the lesson; has
// a distractor or wrong chip equal to a correct answer (a fill-in may offer
// the other fill-in's answer, as the default word bank does); has a fill-in
// item without a hint whose chips hold more than one question word; has a
// multiple-choice blank without its English; shares an identical question
// prompt with another lesson; or leaves a step without XP (each lesson's
// rewards total 60).
//
// The items come from the speaker questionnaire (Nov 24), whose fill-ins
// have their own chips and whose arrange items have 0–3 spare tiles.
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
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: { items: FillItem[]; wordBank?: string[]; distractors?: string[] };
  arrangeWords?: { items: ArrangeItem[] };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const EASY_LESSONS = Array.from({ length: 10 }, (_, i) => `kapampangan-lesson${i + 1}.ts`);
// Kapampangan question words (Lesson 9's table, plus "Nokanyan" = whose),
// with the speaker questionnaire's spellings (Ninu, Nokarin, Makananu,
// Kaninu).
const QUESTION_WORDS = [
  "nanu", "sinu", "ninu", "nukarin", "nokarin", "kapilan", "obat", "kananu",
  "makananu", "pilan", "magkanu", "nokanyan", "kaninu",
];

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
 * The words each item tests: the matching term and its meaning; the
 * correct answer of every step; and for a question, also the words its
 * prompt asks about — quoted text ('What does "Maliit" mean?') or the
 * word in "What does X mean?". So "What does Maliit mean?" → Small and a
 * fill-in whose answer is "Maliit" both test "maliit".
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

describe("Easy mode: Kapampangan Lessons 1–10", async () => {
  const lessons = await Promise.all(
    EASY_LESSONS.map(async (file) => ({ file, lesson: await loadLesson(file) })),
  );

  for (const { file, lesson } of lessons) {
    test(`${file}: 5 pairs, 3 choice, 2 fill, 1 arrange, 1 speaking, 2 assessment`, () => {
      assert.equal(lesson.matchActivity?.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 3, "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, 2, "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, 1, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 1, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 2, "assessment");
      assert.equal(lesson.assessment?.passPercent, 70, "pass mark");
    });

    test(`${file}: distractor counts`, () => {
      const match = lesson.matchActivity?.distractors?.length ?? 0;
      assert.ok(match >= 2 && match <= 4, `matching has ${match} distractors`);
      const fill = lesson.fillInBlanks;
      for (const item of fill?.items ?? []) {
        const chips = fillChips(fill!, item).map(normalize);
        assert.ok(chips.includes(normalize(item.answer)), `"${item.sentence}" doesn't offer its answer`);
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

    test(`${file}: no correct answer repeats inside the lesson`, () => {
      const seen = new Map<string, string>();
      const repeats: string[] = [];
      for (const { step, text } of correctAnswers(lesson)) {
        const key = normalize(text);
        const first = seen.get(key);
        if (first !== undefined) repeats.push(`"${text}" (${first} and ${step})`);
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
          if (first !== undefined && first !== step) repeats.push(`"${word}" (${first} and ${step})`);
          else seen.set(word, step);
        }
      }
      assert.deepEqual(repeats, []);
    });

    test(`${file}: no distractor is a correct answer`, () => {
      const all = correctAnswers(lesson);
      const answers = new Set(all.map(({ text }) => normalize(text)));
      // Wrong fill-in chips may be the other fill-in's answer, not another step's.
      const outsideFill = new Set(
        all.filter(({ step }) => !step.startsWith("fill")).map(({ text }) => normalize(text)),
      );
      const distractors = [
        ...(lesson.matchActivity?.distractors ?? []),
        ...(lesson.arrangeWords?.items ?? []).flatMap((item) => item.distractors ?? []),
      ];
      assert.deepEqual(distractors.filter((d) => answers.has(normalize(d))), []);
      const fill = lesson.fillInBlanks;
      const chips = (fill?.items ?? []).flatMap((item) =>
        fillChips(fill!, item).filter((c) => normalize(c) !== normalize(item.answer)),
      );
      assert.deepEqual(chips.filter((c) => outsideFill.has(normalize(c))), []);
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
