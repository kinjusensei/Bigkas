import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useMemo } from "react";

import { LessonArrangeWords } from "../../types/structuredLesson";
import { buildTiles } from "../../utils/distractors";
import {
  capitalizeFirst,
  displayTile,
  namesInDisplay,
} from "../../utils/tileCase";
import { ExerciseFeedback, ExerciseStatus } from "./FillBlanksSection";
import { LESSON_COLORS, lessonStyles, MIN_TOUCH } from "./lessonStyles";

export type ArrangeState = {
  index: number;
  // Indexes into `tiles`, in tapped order.
  placed: number[];
  status: ExerciseStatus;
  // This item's tiles (its words + distractors), shuffled once per attempt:
  // on a new item, on "Try again" and when the lesson restarts.
  tiles: string[];
};

// One item's tiles: its `words` (extras in them stay as distractors), the
// activity's distractors and the item's own.
export const arrangeTilesFor = (
  activity: LessonArrangeWords | undefined,
  index: number,
) => {
  const item = activity?.items[index];
  if (!activity || !item) return [];
  return buildTiles(item.words, item.answer, [
    ...(activity.distractors ?? []),
    ...(item.distractors ?? []),
  ]);
};

// State for showing item `index` (default the first) with fresh tiles.
export const initialArrangeState = (
  activity?: LessonArrangeWords,
  index = 0,
): ArrangeState => ({
  index,
  placed: [],
  status: "idle",
  tiles: arrangeTilesFor(activity, index),
});

// Tiles ending in "-" (e.g. "Taga-") attach to the next word.
export const joinTiles = (tiles: string[]) =>
  tiles.reduce(
    (sentence, tile) =>
      !sentence ? tile : sentence.endsWith("-") ? sentence + tile : `${sentence} ${tile}`,
    "",
  );

// Older saved states may lack tiles; fall back to the item's words.
const tilesOf = (activity: LessonArrangeWords, state: ArrangeState) =>
  state.tiles?.length ? state.tiles : activity.items[state.index]?.words ?? [];

// Check is allowed once any tile is placed: unused tiles (distractors) are
// expected and never block it.
export const canCheckArrange = (
  activity: LessonArrangeWords,
  state: ArrangeState,
) => !!activity.items[state.index] && state.placed.length > 0;

// Right only when the placed tiles spell the answer, in order (case
// ignored). A distractor anywhere makes it wrong.
export const isArrangeCorrect = (
  activity: LessonArrangeWords,
  state: ArrangeState,
) => {
  const item = activity.items[state.index];
  if (!item || state.placed.length !== item.answer.length) return false;
  const tiles = tilesOf(activity, state);
  return state.placed.every(
    (tileIndex, position) =>
      tiles[tileIndex]?.toLowerCase() === item.answer[position]?.toLowerCase(),
  );
};

type Props = {
  activity: LessonArrangeWords;
  state: ArrangeState;
  onChange: (state: ArrangeState) => void;
  // Easy only: a wrong order can be fixed and checked again.
  retry?: boolean;
  // The lesson's language ("Tagalog", "Waray", "Kapampangan").
  language: string;
};

// Activity 3 — tap tiles in order to build the sentence; tap a placed
// tile to send it back. Check is in the bottom bar.
export default function ArrangeWordsSection({
  activity,
  state,
  onChange,
  retry = true,
  language,
}: Props) {
  const item = activity.items[state.index];
  // Fallback for a state without tiles, built once per item.
  const fallbackTiles = useMemo(
    () => arrangeTilesFor(activity, state.index),
    [activity, state.index],
  );
  if (!item) return null;

  const tiles = state.tiles?.length ? state.tiles : fallbackTiles;
  const locked =
    state.status === "correct" || (!retry && state.status === "wrong");
  // Tiles are shown lower-case (names, days, months, places and whole
  // sentences keep their capitals) so a capital never hints at the first
  // word or a distractor. Grading still uses the tiles as written.
  const names = namesInDisplay(item.display);
  const shown = (tile: string) => displayTile(tile, names);
  const placedWords = state.placed.map((tileIndex) => shown(tiles[tileIndex]));
  const meaning = item.meaning?.trim();
  // Situation items (Intermediate mode) ask "What would you say?" and keep
  // the English for after the check, next to the correct sentence.
  const situation = item.situation?.trim();

  const place = (tileIndex: number) => {
    if (locked || state.placed.includes(tileIndex)) return;
    onChange({
      ...state,
      tiles,
      placed: [...state.placed, tileIndex],
      status: "idle",
    });
  };

  const remove = (position: number) => {
    if (locked) return;
    onChange({
      ...state,
      tiles,
      placed: state.placed.filter((_, index) => index !== position),
      status: "idle",
    });
  };

  return (
    <>
      <View>
        <Text style={lessonStyles.sectionTitle}>{activity.title}</Text>
        {activity.instructions ? (
          <Text style={lessonStyles.sectionIntro}>{activity.instructions}</Text>
        ) : null}
      </View>

      <Text style={lessonStyles.label}>
        SENTENCE {state.index + 1} OF {activity.items.length}
      </Text>

      {situation ? (
        <View
          style={lessonStyles.card}
          accessible
          accessibilityLabel={`What would you say? ${situation}`}
        >
          <Text style={styles.questionLabel}>What would you say?</Text>
          <Text style={styles.questionText}>{situation}</Text>
        </View>
      ) : meaning ? (
        <View
          style={lessonStyles.card}
          accessible
          accessibilityLabel={`Make this sentence in ${language}: ${meaning}`}
        >
          <Text style={styles.questionLabel}>
            Make this sentence in {language}:
          </Text>
          <Text style={styles.questionText}>“{meaning}”</Text>
        </View>
      ) : null}

      <View
        style={[
          lessonStyles.card,
          lessonStyles.cardHighlighted,
          styles.answerArea,
          state.status === "correct" && styles.cardCorrect,
          state.status === "wrong" && styles.cardWrong,
        ]}
      >
        {locked ? (
          <>
            <Text style={styles.finished}>{item.display}</Text>
            {situation && meaning ? (
              <Text style={styles.meaningAfter}>“{meaning}”</Text>
            ) : null}
          </>
        ) : placedWords.length > 0 ? (
          <View style={styles.tileRow}>
            {placedWords.map((word, position) => (
              <TouchableOpacity
                key={`${word}-${position}`}
                style={[styles.tile, styles.tilePlaced]}
                onPress={() => remove(position)}
                accessibilityRole="button"
                accessibilityLabel={`${word}, placed. Tap to remove.`}
              >
                <Text style={[styles.tileText, styles.tileTextPlaced]}>
                  {word}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Text style={styles.placeholder}>Tap the words below in order</Text>
        )}
        {!locked && placedWords.length > 0 ? (
          <Text style={styles.preview}>
            {capitalizeFirst(joinTiles(placedWords))}
          </Text>
        ) : null}
      </View>

      <View>
        <Text style={lessonStyles.label}>WORDS</Text>
        <View style={styles.tileRow}>
          {tiles.map((word, tileIndex) => {
            const used = state.placed.includes(tileIndex);
            return (
              <TouchableOpacity
                key={`${word}-${tileIndex}`}
                style={[styles.tile, (used || locked) && styles.tileUsed]}
                disabled={used || locked}
                onPress={() => place(tileIndex)}
                accessibilityRole="button"
                accessibilityState={{ disabled: used || locked }}
                accessibilityLabel={shown(word)}
              >
                <Text style={styles.tileText}>{shown(word)}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ExerciseFeedback
        status={state.status}
        wrongText={
          retry
            ? "Not quite. Tap a placed word to remove it and try again."
            : `Not quite. The correct order is “${item.answer.join(" ")}”.`
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  // On the white card: #6B6A85 is about 5.2:1 and #3F2FA0 about 9.9:1.
  questionLabel: {
    color: "#6B6A85",
    fontSize: 13,
    fontWeight: "600",
  },
  questionText: {
    marginTop: 6,
    color: "#3F2FA0",
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 28,
  },
  answerArea: { minHeight: 96, justifyContent: "center" },
  cardCorrect: {
    borderColor: LESSON_COLORS.green,
    backgroundColor: LESSON_COLORS.greenSoft,
  },
  cardWrong: {
    borderColor: LESSON_COLORS.red,
    backgroundColor: LESSON_COLORS.redSoft,
  },
  finished: {
    color: LESSON_COLORS.darkPurple,
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  // On the green or red card: #4A4960 stays above 7:1.
  meaningAfter: {
    marginTop: 6,
    color: "#4A4960",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  placeholder: {
    color: LESSON_COLORS.textSecondary,
    fontSize: 14,
    textAlign: "center",
  },
  preview: {
    marginTop: 10,
    color: LESSON_COLORS.textSecondary,
    fontSize: 14,
    fontStyle: "italic",
  },
  tileRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 },
  tile: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: LESSON_COLORS.purple,
    backgroundColor: LESSON_COLORS.surface,
  },
  tilePlaced: { backgroundColor: LESSON_COLORS.purple },
  tileUsed: { opacity: 0.3 },
  tileText: {
    color: LESSON_COLORS.purple,
    fontSize: 15,
    fontWeight: "800",
  },
  tileTextPlaced: { color: "#FFFFFF" },
});
