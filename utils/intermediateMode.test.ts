// Run with: npm test
// Intermediate mode rules for Tagalog Lessons 11–20 (15 items each). Fails
// if a lesson doesn't have 1 matching activity with 5 pairs, 5
// multiple-choice questions, 3 Arrange the Words items, 3 speaking phrases
// and 3 assessment questions; still has Fill in the Blanks; has an arrange
// item without a situation or an English meaning, or with a distractor tile
// that is one of its answer words; repeats a correct answer inside the
// lesson; or shares an identical question prompt or arrange situation with
// another lesson.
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
type ArrangeItem = {
  display: string;
  answer: string[];
  meaning?: string;
  situation?: string;
  distractors?: string[];
};
type Lesson = {
  lessonId: string;
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: unknown;
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[] };
};

const INTERMEDIATE_LESSONS = Array.from({ length: 10 }, (_, i) => `tagalog-lesson${i + 11}.ts`);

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

/** Question prompts (choice and assessment) and arrange situations. */
const prompts = (lesson: Lesson) => [
  ...(lesson.choiceActivity?.questions ?? []).map((q) => q.prompt),
  ...(lesson.assessment?.questions ?? []).map((q) => q.prompt),
  ...(lesson.arrangeWords?.items ?? []).map((item) => item.situation ?? ""),
];

describe("Intermediate mode: Tagalog Lessons 11–20", async () => {
  const lessons = await Promise.all(
    INTERMEDIATE_LESSONS.map(async (file) => ({ file, lesson: await loadLesson(file) })),
  );

  for (const { file, lesson } of lessons) {
    test(`${file}: 5 pairs, 5 choice, 3 arrange, 3 speaking, 3 assessment`, () => {
      assert.ok(lesson.matchActivity, "matching activity");
      assert.equal(lesson.matchActivity.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 5, "multiple choice");
      assert.equal(lesson.arrangeWords?.items.length, 3, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 3, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 3, "assessment");
    });

    test(`${file}: no Fill in the Blanks`, () => {
      assert.equal(lesson.fillInBlanks, undefined);
    });

    test(`${file}: arrange items have a situation and an English meaning`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.situation?.trim(), `"${item.display}" has no situation`);
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
      }
    });

    test(`${file}: arrange distractors are not answer words`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        const words = item.answer.map((w) => w.trim().toLowerCase());
        const extra = [...(lesson.arrangeWords?.distractors ?? []), ...(item.distractors ?? [])];
        for (const d of extra) {
          assert.ok(!words.includes(d.trim().toLowerCase()), `"${d}" is a word of "${item.display}"`);
        }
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
  }

  test("no two lessons share a question prompt or arrange situation", () => {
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
});
