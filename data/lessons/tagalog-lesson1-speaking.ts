import { LessonSpeaking } from "../../types/structuredLesson";

// Tagalog Lesson 1 — Activity 4: Speaking Practice, from
// docs/Lesson content.pdf. Easy mode keeps one phrase, the one with a
// recording; the document's other six phrases are in
// docs/easy-mode-removed/tagalog-lesson1.md.
//
// The English meaning "Good morning" is from the document. Respelling only
// where the document's pronunciation guide covers the whole phrase.
export const tagalogLesson1Speaking: LessonSpeaking = {
  title: "Speaking Practice",
  instructions: "Read the following sentences aloud.",
  note: "Learners should listen to the model pronunciation before recording their own voices.",
  practiceLessonId: "tagalog_1",
  phrases: [
    {
      id: "1",
      text: "Magandang umaga!",
      respelling: "ma-gan-dang u-ma-ga",
      meaning: "Good morning",
      audioUrl: require("../../assets/audio/Tagalog/magandang umaga.aac"),
    },
  ],
};
