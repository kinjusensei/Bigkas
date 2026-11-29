import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { getStoriesForDialect, type StoryDialect } from "./storyData.ts";
import { deshawnStoryPracticeChapters } from "./story-practice/deshawn.ts";
import { kapampanganStoryPracticeChapters } from "./story-practice/kapampangan.ts";
import { oldHouseStoryPracticeChapters } from "./story-practice/oldHouse.ts";
import { tagalogStoryPracticeChapters } from "./story-practice/tagalog.ts";
import { warayStoryPracticeChapters } from "./story-practice/waray.ts";

// Run with: npm test

const DIALECTS: StoryDialect[] = ["tagalog", "kapampangan", "waray"];

// Chapters known NOT to have exactly one translated line per English
// paragraph/sentence. The reader pairs lines by position, so these show the
// wrong English next to the text. Remove a chapter from this list once its
// translation is fixed; the second test fails as a reminder when it lines up.
const KNOWN_MISALIGNED: Record<string, number[]> = {
  // Paragraph 11 of 12 is blank.
  "tagalog/whispers": [25],
  "kapampangan/whispers": [
    1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23,
    24, 25, 26, 27, 28, 30, 31,
  ],
  "waray/whispers": [1, 2, 3, 7, 14, 26],
};

function misalignment(body: string[], translations: string[] | undefined) {
  const lines = translations ?? [];
  const blank = lines.filter((line) => !line || !line.trim()).length;
  if (lines.length === body.length && blank === 0) return null;
  return `${lines.length} lines for ${body.length} English, ${blank} blank`;
}

describe("Story translations line up with the English", () => {
  test("every chapter has exactly one line per English paragraph/sentence", () => {
    let checked = 0;
    for (const dialect of DIALECTS) {
      const stories = getStoriesForDialect(dialect);
      assert.deepEqual(
        stories.map((story) => story.id).sort(),
        ["deshawn", "old-house", "whispers"],
        dialect,
      );
      for (const story of stories) {
        const known = KNOWN_MISALIGNED[`${dialect}/${story.id}`] ?? [];
        for (const chapter of story.chapters) {
          checked += 1;
          if (known.includes(chapter.id)) continue;
          const problem = misalignment(chapter.body, chapter.translations);
          assert.equal(
            problem,
            null,
            `${dialect} ${story.id} chapter ${chapter.id}: ${problem}`,
          );
        }
      }
    }
    // 31 Whispers + 15 Basic Story + 24 Old House chapters, in 3 languages.
    assert.equal(checked, 210);
  });

  test("every chapter on the known list is still misaligned", () => {
    for (const [key, chapterIds] of Object.entries(KNOWN_MISALIGNED)) {
      const [dialect, storyId] = key.split("/") as [StoryDialect, string];
      const story = getStoriesForDialect(dialect).find((item) => item.id === storyId);
      assert.ok(story, key);
      for (const id of chapterIds) {
        const chapter = story.chapters.find((item) => item.id === id);
        assert.ok(chapter, `${key} chapter ${id} exists`);
        assert.notEqual(
          misalignment(chapter.body, chapter.translations),
          null,
          `${key} chapter ${id} lines up now: remove it from KNOWN_MISALIGNED`,
        );
      }
    }
  });
});

describe("Story practice: Show It", () => {
  test("every expression question can score", () => {
    const chapters = [
      ...tagalogStoryPracticeChapters,
      ...kapampanganStoryPracticeChapters,
      ...warayStoryPracticeChapters,
      ...deshawnStoryPracticeChapters,
      ...oldHouseStoryPracticeChapters,
    ];
    let checked = 0;
    for (const chapter of chapters) {
      for (const question of chapter.questions ?? []) {
        if (question.type !== "expression") continue;
        checked += 1;
        // countsAsCompleted: counts once tried or skipped. expectedExpression
        // alone: counts when the camera sees it. Neither: it can never score.
        assert.ok(
          question.countsAsCompleted === true || !!question.expectedExpression,
          `${chapter.lessonId} question ${question.id} can never score`,
        );
      }
    }
    // One per chapter: 70 chapters in 3 languages.
    assert.equal(checked, 210);
  });
});
