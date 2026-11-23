// Run with: npm test
// Easy mode rules for Tagalog Lessons 1–10 (10 items each). Fails if a
// lesson doesn't have 1 matching activity with 5 pairs, 3 multiple-choice
// questions, 2 fill-in items, 1 Arrange the Words item with its English
// meaning, 1 speaking phrase and 2 assessment questions; repeats a correct
// answer inside the lesson; or shares an identical question prompt with
// another lesson. A fill-in item whose chips offer more than one question
// word (Ano, Sino, …) must have a hint, so the blank has one right answer.
//
// Lesson files are loaded the same way as in distractors.test.ts: add ".ts"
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
type Lesson = {
  lessonId: string;
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: {
    items: {
      sentence: string;
      answer: string;
      hint?: string;
      wordBank?: string[];
      distractors?: string[];
    }[];
    wordBank?: string[];
    distractors?: string[];
  };
  speaking?: { phrases: { text: string }[] };
  assessment?: { questions: Question[] };
  arrangeWords?: { items: { display: string; meaning?: string }[] };
};

const EASY_LESSONS = Array.from({ length: 10 }, (_, i) => `tagalog-lesson${i + 1}.ts`);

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
export const normalize = (text: string) =>
  text.trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ");

const correctText = (question: Question) => {
  const option = question.options.find((o) => o.key === question.answerKey);
  assert.ok(option, `"${question.prompt}": answer key ${question.answerKey} has no option`);
  return option.text;
};

/** Every correct answer in the lesson, labelled by its step (1–10). */
export function correctAnswers(lesson: Lesson): { step: string; text: string }[] {
  const out: { step: string; text: string }[] = [];
  // A matching pair counts on both sides: its Tagalog term and its meaning.
  for (const pair of lesson.matchActivity?.pairs ?? []) {
    out.push({ step: "matching", text: pair.term }, { step: "matching", text: pair.answer });
  }
  lesson.choiceActivity?.questions.forEach((q, i) =>
    out.push({ step: `choice ${i + 1}`, text: correctText(q) }),
  );
  lesson.fillInBlanks?.items.forEach((item, i) =>
    out.push({ step: `fill-in ${i + 1}`, text: item.answer }),
  );
  lesson.arrangeWords?.items.forEach((item) => out.push({ step: "arrange", text: item.display }));
  lesson.speaking?.phrases.forEach((phrase) => out.push({ step: "speaking", text: phrase.text }));
  lesson.assessment?.questions.forEach((q, i) =>
    out.push({ step: `assessment ${i + 1}`, text: correctText(q) }),
  );
  return out;
}

const QUESTION_WORDS = ["ano", "sino", "saan", "kailan", "bakit", "paano", "ilan", "magkano"];

/** The chips a fill-in item shows, as FillBlanksSection builds them. */
export function fillChips(lesson: Lesson, index: number): string[] {
  const fill = lesson.fillInBlanks!;
  const item = fill.items[index];
  const bank = item.wordBank ?? fill.wordBank ?? fill.items.map((i) => i.answer);
  return [...bank, ...(fill.distractors ?? []), ...(item.distractors ?? [])];
}

/** Question prompts: choice, fill-in sentences and assessment. */
const prompts = (lesson: Lesson) => [
  ...(lesson.choiceActivity?.questions ?? []).map((q) => q.prompt),
  ...(lesson.fillInBlanks?.items ?? []).map((item) => item.sentence),
  ...(lesson.assessment?.questions ?? []).map((q) => q.prompt),
];

describe("Easy mode: Tagalog Lessons 1–10", async () => {
  const lessons = await Promise.all(
    EASY_LESSONS.map(async (file) => ({ file, lesson: await loadLesson(file) })),
  );

  for (const { file, lesson } of lessons) {
    test(`${file}: 5 pairs, 3 choice, 2 fill-in, 1 arrange, 1 speaking, 2 assessment`, () => {
      assert.equal(lesson.matchActivity?.pairs.length, 5, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, 3, "multiple choice");
      assert.equal(lesson.fillInBlanks?.items.length, 2, "fill in the blanks");
      assert.equal(lesson.arrangeWords?.items.length, 1, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length, 1, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, 2, "assessment");
    });

    test(`${file}: the arrange item has its English meaning`, () => {
      for (const item of lesson.arrangeWords?.items ?? []) {
        assert.ok(item.meaning?.trim(), `"${item.display}" has no meaning`);
      }
    });

    test(`${file}: match and fill-in have 2–4 distractors`, () => {
      const match = lesson.matchActivity?.distractors?.length ?? 0;
      const fill = lesson.fillInBlanks?.distractors?.length ?? 0;
      assert.ok(match >= 2 && match <= 4, `${match} match distractors`);
      assert.ok(fill >= 2 && fill <= 4, `${fill} fill-in distractors`);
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

    test(`${file}: fill-in items offering several question words have a hint`, () => {
      lesson.fillInBlanks?.items.forEach((item, i) => {
        const words = new Set(
          fillChips(lesson, i)
            .map(normalize)
            .filter((chip) => QUESTION_WORDS.includes(chip)),
        );
        if (words.size > 1) {
          assert.ok(item.hint?.trim(), `"${item.sentence}" offers ${[...words].join(", ")} but has no hint`);
        }
      });
    });

    test(`${file}: no prompt is asked twice`, () => {
      const list = prompts(lesson).map(normalize);
      assert.equal(new Set(list).size, list.length);
    });
  }

  test("no two lessons share an identical question prompt", () => {
    const owner = new Map<string, string>();
    const shared: string[] = [];
    for (const { file, lesson } of lessons) {
      for (const prompt of new Set(prompts(lesson).map(normalize))) {
        const first = owner.get(prompt);
        if (first !== undefined) shared.push(`"${prompt}" (${first} and ${file})`);
        else owner.set(prompt, file);
      }
    }
    assert.deepEqual(shared, []);
  });

  test("the repeat check catches a repeated answer", () => {
    const lesson: Lesson = {
      lessonId: "check",
      matchActivity: { pairs: [{ term: "Salamat", answer: "Thank you" }] },
      choiceActivity: {
        questions: [
          {
            prompt: "What does Salamat mean?",
            options: [
              { key: "A", text: "Goodbye" },
              { key: "B", text: "thank you." },
            ],
            answerKey: "B",
          },
        ],
      },
    };
    const keys = correctAnswers(lesson).map(({ text }) => normalize(text));
    assert.notEqual(new Set(keys).size, keys.length);
  });
});
