// Recordings for story words that have no audioUrl of their own, by dialect
// and lowercase word. Only the story word popup imports this file, so the
// story data (loaded by Node tests) stays free of require() calls.
import type { StoryDialect } from "../storyData";
import type { LessonAudioSource } from "../../types/structuredLesson";

export const STORY_WORD_AUDIO: Partial<
  Record<StoryDialect, Record<string, LessonAudioSource>>
> = {
  waray: {
    bugto: require("../../assets/audio/waray/L05 Bugto.aac"),
    bukad: require("../../assets/audio/waray/L08 Bukad.aac"),
    buotan: require("../../assets/audio/waray/L10 Buotan.aac"),
    busag: require("../../assets/audio/waray/L07 Busag.aac"),
    dako: require("../../assets/audio/waray/L07 Dako.aac"),
    eskwelahan: require("../../assets/audio/waray/L12 Eskwelahan.aac"),
    kwarta: require("../../assets/audio/waray/kwarta.aac"),
    naglalakat: require("../../assets/audio/waray/L11 Naglalakat.aac"),
    nagpapahuway: require("../../assets/audio/waray/L11 Nagpapahuway.aac"),
    pagkaon: require("../../assets/audio/waray/L06 Pagkaon.aac"),
    pamilya: require("../../assets/audio/waray/L05 Pamilya.aac"),
  },
};

export function storyWordAudio(
  dialect: StoryDialect,
  word: string,
): LessonAudioSource | undefined {
  return STORY_WORD_AUDIO[dialect]?.[word.trim().toLowerCase()];
}
