// Run with: npm test
// Fails if any lesson's distractors (match or fill in the blanks) repeat one
// of that activity's answers (case-insensitive, trimmed) or are listed twice.
//
// Lesson files import without .ts extensions, use type-only imports and
// require() audio files, so they're loaded through a small hook: add ".ts",
// transpile with TypeScript, and stub require() for assets.
import assert from "node:assert/strict";
import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

import {
  buildChips,
  buildTiles,
  findDistractorProblems,
  shuffle,
} from "./distractors.ts";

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
// Audio/image require() calls in lesson files: any value will do here.
(globalThis as { require?: unknown }).require = (asset: string) => ({ asset });

type Pair = { answer: string };
type FillItem = { answer: string; distractors?: string[] };
type ArrangeItem = {
  id: string;
  words: string[];
  answer: string[];
  meaning?: string;
  distractors?: string[];
};
type Lesson = {
  lessonId: string;
  matchActivity?: { pairs: Pair[]; distractors?: string[] };
  fillInBlanks?: { items: FillItem[]; distractors?: string[] };
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
};

const files = fs
  .readdirSync(lessonsDir)
  .filter((name) => /-lesson\d+\.ts$/.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

async function loadLesson(file: string): Promise<Lesson> {
  const mod = await import(pathToFileURL(path.join(lessonsDir, file)).href);
  const lesson = Object.values(mod).find(
    (value): value is Lesson =>
      !!value && typeof value === "object" && "lessonId" in value,
  );
  assert.ok(lesson, `${file} exports a lesson`);
  return lesson;
}

describe("activity distractors", async () => {
  const lessons = await Promise.all(
    files.map(async (file) => ({ file, lesson: await loadLesson(file) })),
  );

  test("lesson files were found and loaded", () => {
    assert.ok(lessons.length > 0);
  });

  for (const { file, lesson } of lessons) {
    const match = lesson.matchActivity;
    if (match) {
      test(`${file}: match distractors are unique and never an answer`, () => {
        const answers = match.pairs.map((pair) => pair.answer);
        assert.deepEqual(findDistractorProblems(answers, match.distractors), []);
      });
    }

    const fill = lesson.fillInBlanks;
    if (fill) {
      test(`${file}: fill-in distractors are unique and never an answer`, () => {
        // Any item's answer in the lesson, so a distractor never makes a
        // right sentence in another blank either.
        const answers = fill.items.map((item) => item.answer);
        assert.deepEqual(findDistractorProblems(answers, fill.distractors), []);
        for (const item of fill.items) {
          assert.deepEqual(
            findDistractorProblems(answers, [
              ...(fill.distractors ?? []),
              ...(item.distractors ?? []),
            ]),
            [],
          );
        }
      });
    }

    const arrange = lesson.arrangeWords;
    if (arrange) {
      test(`${file}: arrange distractors never repeat an answer word; meanings not empty`, () => {
        for (const item of arrange.items) {
          // Activity and item distractors together, against this item's
          // answer words (trimmed, case-insensitive).
          assert.deepEqual(
            findDistractorProblems(item.answer, [
              ...(arrange.distractors ?? []),
              ...(item.distractors ?? []),
            ]),
            [],
            `item ${item.id}`,
          );
          if (item.meaning !== undefined) {
            assert.notEqual(item.meaning.trim(), "", `item ${item.id}: empty meaning`);
          }
        }
      });
    }
  }

  // The Easy mode counts for Tagalog Lessons 1–10 are in easyMode.test.ts.

  test("arrange tiles: words + distractors, repeats only when the answer repeats", () => {
    const tiles = buildTiles(
      ["a", "baso", "a", "danum", "Ka", "Ka"],
      ["baso", "a", "a", "danum"],
      ["ni", "baso", "ni"],
    );
    assert.deepEqual([...tiles].sort(), ["Ka", "a", "a", "baso", "danum", "ni"]);
  });

  test("tagalog-lesson1 has its match and fill-in distractors", () => {
    const lesson = lessons.find(({ file }) => file === "tagalog-lesson1.ts")!.lesson;
    assert.deepEqual(lesson.matchActivity?.distractors, [
      "Good morning",
      "Good day",
      "You're welcome",
      "See you later",
    ]);
    assert.deepEqual(lesson.fillInBlanks?.distractors, [
      "Magandang gabi",
      "kaibigan",
      "Siya si",
      "Masaya",
    ]);
  });

  test("the check catches repeats of answers and duplicates", () => {
    assert.equal(
      findDistractorProblems(["Good morning"], [" good MORNING "]).length,
      1,
    );
    assert.equal(findDistractorProblems(["A"], ["B", "b "]).length, 1);
    assert.deepEqual(findDistractorProblems(["A"], ["B", "C"]), []);
  });

  test("chips hold every answer and distractor once, shuffled", () => {
    const chips = buildChips(["A", "B", "C"], ["D", "E", "A"]);
    assert.deepEqual([...chips].sort(), ["A", "B", "C", "D", "E"]);
    // Fisher–Yates with random() = 0 moves each item to the front in turn.
    assert.deepEqual(shuffle([1, 2, 3, 4], () => 0), [2, 3, 4, 1]);
    // Not alphabetical in general.
    const orders = new Set(
      Array.from({ length: 30 }, () => buildChips(["A", "B", "C", "D"]).join("")),
    );
    assert.ok(orders.size > 1);
  });
});
