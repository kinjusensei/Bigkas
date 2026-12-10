// How the story word popup plays a word. Kept free of React and native
// modules so it can be tested in Node (utils/storyWordPlayback.test.ts).
//
// Recordings always come first. Text-to-speech is used only for Tagalog
// words without a recording, and only with a Filipino voice; Kapampangan
// and Waray never use it (no speech engine supports them).

export type StoryWordDialect = "tagalog" | "kapampangan" | "waray";

export type StoryWordPlayback = "recording" | "tts" | "none";

// Preferred speech languages, best first.
export const FILIPINO_TTS_LANGUAGES = ["fil-PH", "tl-PH", "fil", "tl"];

const TTS_DIALECTS: ReadonlySet<StoryWordDialect> = new Set(["tagalog"]);

const LANGUAGE_NAMES = new Set(["tagalog", "kapampangan", "waray"]);

type VoiceLike = { identifier: string; language: string };

const normalizeLanguage = (language: string) =>
  language.trim().replace(/_/g, "-").toLowerCase();

/**
 * The Filipino voice to speak with, from the device's voices: the first
 * match in FILIPINO_TTS_LANGUAGES order ("fil" / "tl" also match any region).
 * Null when the device has none, so no English voice is ever used.
 */
export function pickFilipinoVoice(
  voices: readonly VoiceLike[],
): { language: string; voice: string } | null {
  for (const wanted of FILIPINO_TTS_LANGUAGES) {
    const target = normalizeLanguage(wanted);
    const match = voices.find((voice) => {
      const language = normalizeLanguage(voice.language);
      return target.includes("-")
        ? language === target
        : language === target || language.startsWith(`${target}-`);
    });
    if (match) return { language: match.language, voice: match.identifier };
  }
  return null;
}

/**
 * What the speaker button does for a word. `hasFilipinoVoice` is null while
 * the device's voices haven't been checked yet (the button stays hidden).
 */
export function storyWordPlayback(
  dialect: StoryWordDialect,
  hasRecording: boolean,
  hasFilipinoVoice: boolean | null,
): StoryWordPlayback {
  if (hasRecording) return "recording";
  if (TTS_DIALECTS.has(dialect) && hasFilipinoVoice) return "tts";
  return "none";
}

/** Whether a word with no way to play shows a disabled speaker button. */
export function showsDisabledSpeaker(dialect: StoryWordDialect): boolean {
  // Tagalog hides it (no voice on this device); the others keep the
  // "not available yet" button as before.
  return !TTS_DIALECTS.has(dialect);
}

/**
 * The text to speak: the highlighted story text, else the popup word. Some
 * terms store only the language name ("Tagalog") as their popup word.
 */
export function storyWordSpeechText(term: {
  dialect: string;
  dialectMatch?: string;
}): string {
  const shown = term.dialect.trim();
  if (term.dialectMatch?.trim() && LANGUAGE_NAMES.has(shown.toLowerCase())) {
    return term.dialectMatch.trim();
  }
  return shown || term.dialectMatch?.trim() || "";
}
