// Run with: npm test
// Advanced mode rules for Tagalog Lessons 21–30 (20 items each). Fails if a
// lesson doesn't have 1 matching activity with 5 pairs, 4 multiple-choice
// questions, 3 fill-in-the-blank items, 4 Arrange the Words items, 4
// speaking sentences and 4 assessment questions; has a fill-in or arrange
// item without a situation; has an arrange item without an English meaning
// or shorter than 5 words; has a one-word speaking phrase; repeats a
// correct answer inside the lesson; or shares an identical question prompt
// or situation with another lesson. Lesson 30 (the review lesson) may reuse
// another lesson's prompt or situation, but no lesson repeats one inside
// itself.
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
  situation?: string;
};
type ArrangeItem = {
  display: string;
  answer: string[];
  meaning?: string;
  situation?: string;
};
type Lesson = {
  lessonId: string;
  lessonNumber: number;
  matchActivity?: { pairs: { term: string; answer: string }[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: { items: FillItem[] };
  arrangeWords?: { items: ArrangeItem[] };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[] };
};

const ADVANCED_LESSONS = Array.from({ length: 10 }, (_, i) => `tagalog-lesson${i + 21}.ts`);
const REVIEW_LESSON = 30;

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
  // A matching pair counts on both sides: its Tagalog term and its meaning.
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

/** Question prompts (choice and assessment) and fill/arrange situations. */
const prompts = (lesson: Lesson) => [
  ...(lesson.choiceActivity?.questions ?? []).map((q) => q.prompt),
  ...(lesson.assessment?.questions ?? []).map((q) => q.prompt),
  ...(lesson.fillInBlanks?.items ?? []).map((item) => item.situation ?? ""),
  ...(lesson.arrangeWords?.items ?? []).map((item) => item.situation ?? ""),
];

describe("Advanced mode: Tagalog Lessons 21–30", async () => {
  const lessons = await Promise.all(
    ADVANCED_LESSONS.map(async (file) => ({ file, lesson: await loadLesson(file) })),
  );

  for (const { file, lesson } of lessons) {
    test(`${file}: 5 pairs, 4 choice, 3 fill, 4 arrange, 4 speaking, 4 assessment`, () => {
      assert.ok(lesson.matchActivity, "matching activity");
      assert.equal(lesson.matchActivity.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 4, "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, 3, "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, 4, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 4, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 4, "assessment");
    });

    test(`${file}: fill-in items have a situation and a blank`, () => {
      for (const item of lesson.fillInBlanks?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.sentence}" has no situation`);
        assert.match(item.sentence, /_{2,}/, `"${item.sentence}" has no blank`);
      }
    });

    test(`${file}: arrange items have a situation, a meaning and 5+ words`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.display}" has no situation`);
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
        assert.ok(item.answer.length >= 5, `"${item.display}" has ${item.answer.length} words`);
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
        if (first !== undefined) repeats.push(`"${text}" (${first} and ${step})`);
        else seen.set(key, step);
      }
      assert.deepEqual(repeats, []);
    });

    test(`${file}: no prompt or situation repeats inside the lesson`, () => {
      const list = prompts(lesson).map(normalize).filter(Boolean);
      const repeats = list.filter((p, i) => list.indexOf(p) !== i);
      assert.deepEqual(repeats, []);
    });
  }

  test("no two lessons share a question prompt or situation (Lesson 30 exempt)", () => {
    const owner = new Map<string, string>();
    const shared: string[] = [];
    for (const { file, lesson } of lessons) {
      if (lesson.lessonNumber === REVIEW_LESSON) continue;
      for (const prompt of new Set(prompts(lesson).map(normalize).filter(Boolean))) {
        const first = owner.get(prompt);
        if (first !== undefined) shared.push(`"${prompt}" (${first} and ${file})`);
        else owner.set(prompt, file);
      }
    }
    assert.deepEqual(shared, []);
  });
});
