import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  pickFilipinoVoice,
  showsDisabledSpeaker,
  storyWordPlayback,
  storyWordSpeechText,
} from "./storyWordPlayback.ts";

// Run with: npm test

describe("Story word playback", () => {
  test("Tagalog words without a recording use text-to-speech", () => {
    assert.equal(storyWordPlayback("tagalog", false, true), "tts");
  });

  test("Tagalog words with a recording play the file", () => {
    assert.equal(storyWordPlayback("tagalog", true, true), "recording");
    assert.equal(storyWordPlayback("tagalog", true, false), "recording");
    assert.equal(storyWordPlayback("tagalog", true, null), "recording");
  });

  test("Kapampangan and Waray never use text-to-speech", () => {
    for (const dialect of ["kapampangan", "waray"] as const) {
      for (const voice of [true, false, null]) {
        assert.equal(storyWordPlayback(dialect, false, voice), "none", dialect);
      }
      assert.equal(storyWordPlayback(dialect, true, true), "recording", dialect);
      // They keep the disabled "not available yet" button, as before.
      assert.equal(showsDisabledSpeaker(dialect), true, dialect);
    }
  });

  test("Tagalog without a Filipino voice (or before the check) plays nothing", () => {
    assert.equal(storyWordPlayback("tagalog", false, false), "none");
    assert.equal(storyWordPlayback("tagalog", false, null), "none");
    assert.equal(showsDisabledSpeaker("tagalog"), false);
  });
});

describe("Filipino voice", () => {
  const voice = (identifier: string, language: string) => ({ identifier, language });

  test("prefers fil-PH, then tl-PH, fil, tl", () => {
    assert.deepEqual(
      pickFilipinoVoice([voice("tl", "tl"), voice("tlph", "tl_PH"), voice("filph", "fil-PH")]),
      { language: "fil-PH", voice: "filph" },
    );
    assert.deepEqual(pickFilipinoVoice([voice("tl", "tl"), voice("tlph", "tl_PH")]), {
      language: "tl_PH",
      voice: "tlph",
    });
    assert.deepEqual(pickFilipinoVoice([voice("f", "fil")]), { language: "fil", voice: "f" });
    assert.deepEqual(pickFilipinoVoice([voice("t", "tl")]), { language: "tl", voice: "t" });
  });

  test("never picks an English (or other) voice", () => {
    assert.equal(pickFilipinoVoice([voice("en", "en-US"), voice("enph", "en-PH")]), null);
    assert.equal(pickFilipinoVoice([voice("fi", "fi-FI"), voice("th", "th-TH")]), null);
    assert.equal(pickFilipinoVoice([]), null);
  });
});

describe("Spoken text", () => {
  test("speaks the word, not the language name", () => {
    assert.equal(storyWordSpeechText({ dialect: "Tagalog", dialectMatch: "bodega" }), "bodega");
    assert.equal(storyWordSpeechText({ dialect: "pangalan", dialectMatch: "pangalang" }), "pangalan");
    assert.equal(storyWordSpeechText({ dialect: "kaibigan" }), "kaibigan");
  });
});
