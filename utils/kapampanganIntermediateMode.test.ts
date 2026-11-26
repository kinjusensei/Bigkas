// Run with: npm test
// Intermediate mode rules for Kapampangan Lessons 11–20 (15 items each; only
// Lesson 12 has 14, with #2 still waiting for the speaker). Fails if a lesson doesn't have
// 1 matching activity with 5 pairs and 2–4 distractors, 5 multiple-choice
// questions, 3 Arrange the Words items, 3 speaking phrases and 3 assessment
// questions (pass mark 66%), counting the held slots in HELD below as
// empty; has Fill in the Blanks; has an arrange item without a situation
// or an English meaning, whose tiles don't build its answer exactly, or
// with a distractor tile that is one of its answer words; repeats a correct
// answer or a tested word inside the lesson; has a distractor equal to a
// correct answer of the lesson; has a question whose answer is inside its
// own prompt; shares a question prompt or arrange
// situation with another lesson; uses a spelling Easy mode replaced; or
// leaves a step without XP (each lesson's rewards total 60).
//
// The items come from the speaker questionnaire, Part 2 · Intermediate
// (docs/kapampangan/kapampangan-questionnaire-with-answers.docx), and the
// speaker's answers to the check sheet
// (kapampangan-intermediate-11-items-for-speaker.docx). The held item is in
// docs/kapampangan/intermediate-held-for-speaker.md; the speaker's text kept
// against a rule is in SPELLING_EXCEPTIONS.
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
  level?: string;
  vocabulary?: { term: string; meaning: string }[];
  matchActivity?: { pairs: { term: string; answer: string }[]; distractors?: string[] };
  choiceActivity?: { questions: Question[] };
  fillInBlanks?: unknown;
  arrangeWords?: { items: ArrangeItem[]; distractors?: string[] };
  speaking?: { phrases: { text: string; meaning?: string }[] };
  assessment?: { questions: Question[]; passPercent: number };
  rewards: { items: { section: string; xp: number }[]; total: number };
};

const FULL = { pairs: 5, choice: 5, arrange: 3, speaking: 3, assessment: 3 };
type Counts = typeof FULL;

// Slots waiting for the speaker (not imported), per lesson. The only one:
// L12 #2 (the speaker says "arap/harapan" = front, so "King arap ning
// parke" doesn't mean "across from"). Every other lesson has 15 items.
const HELD: Record<number, Partial<Counts>> = {
  12: { choice: 1 },
};

const LESSON_NUMBERS = Array.from({ length: 10 }, (_, i) => i + 11);

// Easy-mode spelling choices that must hold in the new lessons too.
const REPLACED_SPELLINGS = [/\bkomusta\b/i, /\baintindyan\b/i, /\bnokarin\b/i];

// Speaker-provided text kept exactly as written although it breaks a rule
// above; each is listed in docs/intermediate-mode-kapampangan-questions.md.
// Lesson 13 #9 "Nokarin ya maganap ini?" (Easy spells it "Nukarin").
const SPELLING_EXCEPTIONS: Record<number, string[]> = {
  13: ["Nokarin ya maganap ini?", "nokarin", "Nokarin"],
};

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
 * a prompt that is only the word itself ("Parati" under "Identify the
 * Frequency Expression").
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

/** All Kapampangan text a learner sees in the lesson. */
const kapampanganText = (lesson: Lesson) => [
  ...(lesson.vocabulary ?? []).map((v) => v.term),
  ...(lesson.matchActivity?.pairs ?? []).map((p) => p.term),
  ...questions(lesson).flatMap((q) => [q.prompt, ...q.options.map((o) => o.text)]),
  ...(lesson.arrangeWords?.items ?? []).flatMap((a) => [a.display, ...a.words, ...(a.distractors ?? [])]),
  ...(lesson.speaking?.phrases ?? []).map((p) => p.text),
];

describe("Intermediate mode: Kapampangan Lessons 11–20", async () => {
  const lessons = await Promise.all(
    LESSON_NUMBERS.map(async (n) => {
      const file = `kapampangan-lesson${n}.ts`;
      return { n, file, lesson: await loadLesson(file) };
    }),
  );

  for (const { n, file, lesson } of lessons) {
    const expected = Object.fromEntries(
      Object.entries(FULL).map(([k, v]) => [k, v - (HELD[n]?.[k as keyof Counts] ?? 0)]),
    ) as Counts;

    test(`${file}: ${expected.pairs} pairs, ${expected.choice} choice, ${expected.arrange} arrange, ${expected.speaking} speaking, ${expected.assessment} assessment`, () => {
      assert.equal(lesson.level, "Intermediate");
      assert.equal(lesson.matchActivity?.pairs.length, expected.pairs, "matching pairs");
      assert.equal(lesson.choiceActivity?.questions.length, expected.choice, "multiple choice");
      assert.equal(lesson.arrangeWords?.items.length ?? 0, expected.arrange, "Arrange the Words");
      assert.equal(lesson.speaking?.phrases.length ?? 0, expected.speaking, "speaking phrases");
      assert.equal(lesson.assessment?.questions.length, expected.assessment, "assessment");
      assert.equal(lesson.assessment?.passPercent, 66, "pass mark");
      assert.equal(lesson.fillInBlanks, undefined, "no Fill in the Blanks");
    });

    test(`${file}: vocabulary is the matching pairs`, () => {
      assert.deepEqual(
        (lesson.vocabulary ?? []).map((v) => [v.term, v.meaning]),
        (lesson.matchActivity?.pairs ?? []).map((p) => [p.term, p.answer]),
      );
    });

    test(`${file}: matching has 2–4 distractors`, () => {
      const count = lesson.matchActivity?.distractors?.length ?? 0;
      assert.ok(count >= 2 && count <= 4, `matching has ${count} distractors`);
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
        const words = item.answer.map((w) => w.toLowerCase());
        for (const d of [...(lesson.arrangeWords?.distractors ?? []), ...(item.distractors ?? [])]) {
          assert.ok(!words.includes(d.toLowerCase()), `"${d}" is a word of "${item.display}"`);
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
      const answers = new Set(correctAnswers(lesson).map(({ text }) => normalize(text)));
      const distractors = [
        ...(lesson.matchActivity?.distractors ?? []),
        ...(lesson.arrangeWords?.distractors ?? []),
        ...(lesson.arrangeWords?.items ?? []).flatMap((item) => item.distractors ?? []),
      ];
      assert.deepEqual(distractors.filter((d) => answers.has(normalize(d))), []);
    });

    test(`${file}: no answer appears inside its own prompt`, () => {
      const inside: string[] = [];
      for (const q of questions(lesson)) {
        // Compare as whole words: "kata" in "… kata king …", not "makatuki".
        const words = (text: string) =>
          ` ${normalize(text).replace(/[^\p{L}\p{N}'-]+/gu, " ").trim()} `;
        if (words(q.prompt).includes(words(correctText(q)))) {
          inside.push(`"${correctText(q)}" in "${q.prompt}"`);
        }
      }
      assert.deepEqual(inside, []);
    });

    test(`${file}: no question prompt repeats inside the lesson`, () => {
      const list = questions(lesson).map((q) => normalize(`${q.title ?? ""} ${q.prompt}`));
      assert.deepEqual(list.filter((p, i) => list.indexOf(p) !== i), []);
    });

    test(`${file}: Easy-mode spellings (Comusta, aintindian, Nukarin)`, () => {
      const allowed = new Set(SPELLING_EXCEPTIONS[n] ?? []);
      const found = kapampanganText(lesson).filter(
        (t) => !allowed.has(t) && REPLACED_SPELLINGS.some((re) => re.test(t)),
      );
      assert.deepEqual(found, []);
    });

    test(`${file}: every step earns XP and the total is 60`, () => {
      const sections = new Set(lesson.rewards.items.filter((r) => r.xp > 0).map((r) => r.section));
      const steps = ["vocabulary", "match", "sentences", "assessment"];
      if (lesson.speaking?.phrases.length) steps.push("speaking");
      for (const step of steps) assert.ok(sections.has(step), `no XP for ${step}`);
      if (!lesson.speaking?.phrases.length) {
        assert.ok(!sections.has("speaking"), "XP for a speaking step the lesson doesn't have");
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
      const prompts = [
        ...questions(lesson).map((q) => `${q.title ?? ""} ${q.prompt}`),
        ...(lesson.arrangeWords?.items ?? []).map((item) => item.situation ?? ""),
      ];
      for (const prompt of new Set(prompts.map(normalize).filter(Boolean))) {
        const first = owner.get(prompt);
        if (first !== undefined) shared.push(`"${prompt}" (${first} and ${file})`);
        else owner.set(prompt, file);
      }
    }
    assert.deepEqual(shared, []);
  });
});
