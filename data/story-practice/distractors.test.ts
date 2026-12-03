import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { deshawnStoryPracticeChapters } from "./deshawn.ts";
import { kapampanganStoryPracticeChapters } from "./kapampangan.ts";
import { oldHouseStoryPracticeChapters } from "./oldHouse.ts";
import { tagalogStoryPracticeChapters } from "./tagalog.ts";
import type { StoryPracticeChapter } from "./types.ts";
import { warayStoryPracticeChapters } from "./waray.ts";

// Run with: npm test
//
// A wrong option must not be the correct answer to another question in the
// same chapter: a learner who has just answered that question could rule it
// out, or pick it and be marked wrong for a word they translated right.

// Whispers chapters are built from 4 words: Translate reuses the Match Cards'
// meanings as its options, so its wrong options are the cards' answers. The
// format shares card words; fix later. Listed by story, all 31 chapters in
// each language.
const WHISPERS = [
  ["Tagalog", tagalogStoryPracticeChapters],
  ["Kapampangan", kapampanganStoryPracticeChapters],
  ["Waray", warayStoryPracticeChapters],
] as const;

const same = (value: string) => value.trim().toLowerCase();

// "Q<id>: wrong option "<x>" is the answer to Q<id>" for every clash in a chapter.
function clashes(chapter: StoryPracticeChapter): string[] {
  const questions = chapter.questions ?? [];
  const answers = questions.flatMap((question) => {
    if (question.type === "card_match" || question.type === "multiple_choice") {
      return [{ id: question.id, answer: same(question.correctMeaning) }];
    }
    if (question.type === "fill_blank") {
      return [question.correctWord, ...(question.acceptedAnswers ?? [])].map(
        (answer) => ({ id: question.id, answer: same(answer) }),
      );
    }
    return [];
  });
  const found: string[] = [];
  for (const question of questions) {
    if (question.type !== "card_match" && question.type !== "multiple_choice") continue;
    for (const option of question.options) {
      if (same(option) === same(question.correctMeaning)) continue;
      const other = answers.find(
        (item) => item.id !== question.id && item.answer === same(option),
      );
      if (other) {
        found.push(`Q${question.id}: wrong option "${option}" is the answer to Q${other.id}`);
      }
    }
  }
  return found;
}

describe("Story practice wrong options", () => {
  for (const [story, chapters] of [
    ["Basic Story", deshawnStoryPracticeChapters],
    ["Old House", oldHouseStoryPracticeChapters],
  ] as const) {
    test(`${story}: no wrong option is another question's answer in the same chapter`, () => {
      assert.equal(chapters.length > 0, true);
      for (const chapter of chapters) {
        assert.deepEqual(clashes(chapter), [], chapter.lessonId);
      }
    });
  }

  for (const [language, chapters] of WHISPERS) {
    test(`${language} Whispers is still a listed exception (remove it once fixed)`, () => {
      assert.equal(chapters.length, 31);
      assert.ok(
        chapters.every((chapter) => clashes(chapter).length > 0),
        "a Whispers chapter no longer clashes: narrow the exception",
      );
    });
  }
});
