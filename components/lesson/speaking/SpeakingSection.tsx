import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCameraPermission } from "react-native-vision-camera";

import { describeReading, FERReading } from "../../../utils/fer";
import {
  ExpectedPracticeExpression,
  ExpectedTone,
} from "../../../types/practice";
import { LessonSpeakingPhrase } from "../../../types/structuredLesson";
import { LESSON_COLORS, lessonStyles, MIN_TOUCH } from "../lessonStyles";
import { LessonAudio } from "../useLessonAudio";
import PitchGraph from "./PitchGraph";
import { comparePitch, guideContour, TONE_BANDS } from "./pitch";
import SessionCamera from "./SessionCamera";
import { useSpeakingSession } from "./useSpeakingSession";
import { matchWords, normalizeWord, syllabify } from "./wordMatch";

export type SpeakingPhase = "setup" | "recording" | "feedback";

type Props = {
  phase: SpeakingPhase;
  phrase: LessonSpeakingPhrase;
  index: number;
  total: number;
  targetTone?: ExpectedTone;
  targetExpression?: ExpectedPracticeExpression;
  respellings: Record<string, string>;
  session: ReturnType<typeof useSpeakingSession>;
  audio: LessonAudio;
  micEnabled: boolean;
  onMicEnabledChange: (value: boolean) => void;
  cameraHints: boolean;
  onCameraHintsChange: (value: boolean) => void;
  // The trained FER model's state, or the older ML Kit expression when the
  // model can't run. Never scored.
  expression: FERReading | null;
  onExpression: (expression: FERReading) => void;
  // Changes per take so the camera starts a fresh expression reading.
  takeKey: number;
  // Names the FER training photos (components/fer).
  lessonId?: string;
};

const TONE_LABELS: Record<ExpectedTone, string> = {
  low: "Low pitch",
  medium: "Medium pitch",
  high: "High pitch",
};

// Speaking design ("Speaking option A").
const SPEAK = {
  label: "#5B4FB0",
  cardBackground: "#EEEDFB",
  cardBorder: "#5B4FB0",
  phrase: "#3F2FA0",
  english: "#1B1A3A",
};

const PRIVACY_TEXT =
  "With camera hints on, a camera frame is sent about once a second to the " +
  "Bigkas server (LibreFace) over HTTPS and deleted right after; if the " +
  "server can't be reached, your phone reads it instead. Speech recognition " +
  "uses your phone's speech service; if it misses a word, your recording is " +
  "checked by Sapin-sapin AI on the Bigkas server and then deleted. Your " +
  "recording is kept on the phone only so you can hear yourself, until you " +
  "leave this activity. Nothing here changes your score.";

// Speaking practice: setup → recording → feedback for one phrase. The
// flow owns the session and the bottom bar. Expression is a practice
// insight only; voice and pitch are feedback, never a score.
//
// Setup and recording fit one screen (LessonShell `fill`): the camera takes
// the space the phrase card and footer leave (SessionCamera, 220 px up to
// half the screen), then the phrase label and card. Feedback scrolls.
//
// Camera hints stay on for the whole activity once turned on (and are
// remembered for other lessons and stories) until the learner turns them
// off: one camera, mounted above every phase so it never restarts between
// setup, recording and feedback. Expressions come from LibreFace, or the
// phone's FER while the server is offline (SessionCamera).
export default function SpeakingSection(props: Props) {
  const { hasPermission } = useCameraPermission();
  const cameraOn = props.cameraHints && hasPermission;
  const fill = props.phase !== "feedback";
  const view =
    props.phase === "recording" ? (
      <RecordingView {...props} />
    ) : props.phase === "feedback" ? (
      <FeedbackView {...props} />
    ) : (
      <SetupView {...props} />
    );
  return (
    <View style={fill ? styles.fillColumn : styles.column}>
      {cameraOn ? (
        <SessionCamera
          size={fill ? "fill" : "fixed"}
          recording={
            props.phase === "recording" && props.session.status === "recording"
          }
          takeKey={props.takeKey}
          sessionId={`${props.lessonId ?? "lesson"}_phrase${props.phrase.id}`}
          expression={props.expression}
          onExpression={props.onExpression}
          onTurnOff={() => props.onCameraHintsChange(false)}
        />
      ) : props.phase === "setup" ? (
        <CameraOffPanel {...props} />
      ) : null}
      {view}
    </View>
  );
}

// Shown where the camera goes while camera hints are off. Camera
// permission is asked only when the learner turns this on.
function CameraOffPanel({ onCameraHintsChange }: Props) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const [notice, setNotice] = useState<string | null>(null);

  const turnOn = async () => {
    setNotice(null);
    let granted = hasPermission;
    if (!granted) {
      try {
        granted = await requestPermission();
      } catch (error) {
        console.warn("Camera permission request failed:", error);
      }
    }
    if (granted) {
      onCameraHintsChange(true);
    } else {
      onCameraHintsChange(false);
      setNotice("Camera not allowed — that's fine, you can practise without it.");
    }
  };

  return (
    <View style={styles.cameraOff}>
      <Ionicons name="camera-outline" size={22} color={SPEAK.label} />
      <View style={styles.cameraOffText}>
        <Text style={styles.cameraOffTitle}>Camera hints are off</Text>
        <Text style={styles.cameraOffBody}>
          {notice ??
            "Optional. LibreFace reads your expression as a practice insight. Never scored."}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.cameraOffButton}
        onPress={() => void turnOn()}
        accessibilityRole="button"
        accessibilityLabel="Turn on camera hints"
      >
        <Text style={styles.cameraOffButtonText}>Turn on</Text>
      </TouchableOpacity>
    </View>
  );
}

// "PHRASE 1 OF 2", with the microphone switch and privacy note on the
// right in setup.
function PhraseHeader({
  index,
  total,
  micEnabled,
  onMicEnabledChange,
}: {
  index: number;
  total: number;
  micEnabled?: boolean;
  onMicEnabledChange?: (value: boolean) => void;
}) {
  return (
    <View style={styles.labelRow}>
      <Text style={styles.label}>
        PHRASE {index + 1} OF {total}
      </Text>
      {onMicEnabledChange ? (
        <View style={styles.labelLinks}>
          <TouchableOpacity
            onPress={() => onMicEnabledChange(!micEnabled)}
            style={styles.labelLink}
            hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
            accessibilityRole="switch"
            accessibilityLabel="Microphone"
            accessibilityHint="Needed to hear your words and pitch."
            accessibilityState={{ checked: !!micEnabled }}
          >
            <Ionicons
              name={micEnabled ? "mic" : "mic-off-outline"}
              size={14}
              color={SPEAK.label}
            />
            <Text style={styles.labelLinkText}>
              {micEnabled ? "Mic on" : "Mic off"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Alert.alert("Privacy", PRIVACY_TEXT)}
            style={styles.labelLink}
            hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
            accessibilityRole="button"
            accessibilityLabel="Privacy"
          >
            <Ionicons name="lock-closed-outline" size={14} color={SPEAK.label} />
            <Text style={styles.labelLinkText}>Privacy</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
}

// The phrase card for setup and recording: phrase, English and Listen,
// the target chips, and the pitch guide.
function PhraseCard({
  phrase,
  targetTone,
  targetExpression,
  audio,
  session,
  recording,
}: Props & { recording: boolean }) {
  const modelKey = `speak-model-${phrase.id}`;
  const words = recording ? matchWords(phrase.text, session.transcript) : null;
  // The phone missed words and Sapin-sapin AI is checking the recording.
  const sapinChecking =
    recording && session.status === "processing" && !!session.sapinChecking;

  return (
    <View style={styles.phraseCard}>
      <View style={styles.phraseRow}>
        <View style={styles.phraseTexts}>
          {words ? (
            <Text style={styles.phraseText} accessibilityLiveRegion="polite">
              {words.map((word, wordIndex) => (
                <Text
                  key={`${word.word}-${wordIndex}`}
                  style={[
                    word.status !== "missed" && styles.liveWordHeard,
                    sapinChecking &&
                      word.status === "missed" &&
                      styles.liveWordMissed,
                  ]}
                >
                  {wordIndex > 0 ? " " : ""}
                  {word.word}
                </Text>
              ))}
            </Text>
          ) : (
            <Text style={styles.phraseText}>{phrase.text}</Text>
          )}
          {phrase.respelling ? (
            <Text style={styles.respelling}>{phrase.respelling}</Text>
          ) : null}
          {phrase.meaning ? (
            <Text style={styles.meaning}>{phrase.meaning}</Text>
          ) : null}
        </View>
        <TouchableOpacity
          style={styles.listenButton}
          onPress={() =>
            audio.play(modelKey, {
              text: phrase.text,
              audioUrl: phrase.audioUrl,
            })
          }
          accessibilityRole="button"
          accessibilityLabel="Listen to the model"
        >
          <Ionicons
            name={audio.playingKey === modelKey ? "stop" : "volume-high"}
            size={18}
            color="#FFFFFF"
          />
          <Text style={styles.listenText}>
            {audio.playingKey === modelKey ? "Stop" : "Listen"}
          </Text>
        </TouchableOpacity>
      </View>

      {recording && session.transcript ? (
        <Text style={styles.heard} numberOfLines={2}>
          {sapinChecking ? "The phone heard" : "Heard:"} “{session.transcript}”
        </Text>
      ) : null}

      {targetTone || targetExpression ? (
        <View style={styles.chipRow}>
          {targetTone ? (
            <View style={styles.chip}>
              <Ionicons name="pulse-outline" size={14} color={SPEAK.label} />
              <Text style={styles.chipText}>{TONE_LABELS[targetTone]}</Text>
            </View>
          ) : null}
          {targetExpression ? (
            <View style={styles.chip}>
              <Ionicons name="happy-outline" size={14} color={SPEAK.label} />
              <Text style={styles.chipText}>Mood: {targetExpression}</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      <View style={styles.pitchGuide}>
        <PitchGraph
          guide={guideContour(phrase.text, targetTone)}
          band={targetTone ? TONE_BANDS[targetTone] : undefined}
          height={44}
          // Pitch is worked out from the recording after Stop
          // (useSpeakingSession), so the purple line appears in feedback.
          legendText="Dashed: model pitch · Purple: your voice (after Stop)"
        />
      </View>

      {recording && session.status === "recording" ? (
        <View
          style={styles.levelTrack}
          accessible
          accessibilityLabel={`Voice level ${Math.round(session.volume * 100)} percent`}
        >
          <View
            style={[
              styles.levelFill,
              { width: `${Math.round(session.volume * 100)}%` },
            ]}
          />
        </View>
      ) : null}
    </View>
  );
}

function SetupView(props: Props) {
  const { index, total, micEnabled, onMicEnabledChange, audio, session } = props;
  return (
    <>
      <PhraseHeader
        index={index}
        total={total}
        micEnabled={micEnabled}
        onMicEnabledChange={onMicEnabledChange}
      />
      <PhraseCard {...props} recording={false} />
      {audio.notice ? <Text style={lessonStyles.notice}>{audio.notice}</Text> : null}
      {session.notice ? <Text style={styles.notice}>{session.notice}</Text> : null}
    </>
  );
}

function RecordingView(props: Props) {
  const { index, total, session } = props;
  // The phone missed words and Sapin-sapin AI is checking the recording.
  const sapinChecking =
    session.status === "processing" && !!session.sapinChecking;
  const words = matchWords(props.phrase.text, session.transcript);
  const heardCount = words.filter((word) => word.status === "matched").length;
  const languageName = session.sapinChecking
    ? session.sapinChecking[0].toUpperCase() + session.sapinChecking.slice(1)
    : "";

  return (
    <>
      <PhraseHeader index={index} total={total} />
      <PhraseCard {...props} recording />

      {sapinChecking ? (
        <>
          <View style={styles.steps}>
            <View style={[styles.stepRow, styles.stepDivider]}>
              <View style={[styles.stepIcon, styles.stepIconMissed]}>
                <Ionicons name="alert" size={18} color="#7A4A00" />
              </View>
              <View style={styles.stepText}>
                <Text style={styles.stepTitle}>1 · Phone (Google, fil-PH)</Text>
                <Text style={styles.stepBody}>
                  Heard {heardCount} of {words.length} words. Asking for a
                  second opinion.
                </Text>
              </View>
            </View>
            <View style={styles.stepRow}>
              <View style={[styles.stepIcon, styles.stepIconChecking]}>
                <ActivityIndicator size="small" color={LESSON_COLORS.purple} />
              </View>
              <View style={styles.stepText}>
                <Text style={styles.stepTitle}>2 · Sapin-sapin AI</Text>
                <Text style={styles.stepBody}>
                  Listening to the same recording with the {languageName} model…
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.offlineNote}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={LESSON_COLORS.purple}
            />
            <Text style={styles.offlineNoteText}>
              No connection? The phone&apos;s result is used and the lesson
              carries on.
            </Text>
          </View>
        </>
      ) : null}
    </>
  );
}

function FeedbackView({
  phrase,
  index,
  total,
  targetTone,
  respellings,
  session,
  audio,
  expression,
}: Props) {
  const words = matchWords(phrase.text, session.transcript);
  const heardAnything = !!session.transcript.trim();
  const comparison = session.pitch
    ? comparePitch(session.pitch, phrase.text, targetTone)
    : null;
  const modelKey = `speak-model-${phrase.id}`;
  const selfKey = `speak-self-${phrase.id}`;

  return (
    <>
      <PhraseHeader index={index} total={total} />

      <View style={lessonStyles.card}>
        <Text style={lessonStyles.cardTitle}>Your words</Text>
        {heardAnything && session.heardBy === "sapin-sapin" ? (
          <Text style={styles.syllableTip}>Checked with Sapin-sapin AI</Text>
        ) : null}
        {heardAnything ? (
          <View style={styles.wordList}>
            {words.map((word, wordIndex) => {
              const good = word.status === "matched";
              const syllables =
                respellings[normalizeWord(word.word)] ?? syllabify(word.word);
              return (
                <View
                  key={`${word.word}-${wordIndex}`}
                  style={styles.wordFeedback}
                >
                  <View
                    style={[
                      styles.wordPill,
                      good ? styles.pillGood : styles.pillWork,
                    ]}
                  >
                    <Ionicons
                      name={good ? "checkmark" : "refresh"}
                      size={14}
                      color={good ? LESSON_COLORS.green : "#B45309"}
                    />
                    <Text
                      style={[
                        styles.wordPillText,
                        !good && styles.wordPillWorkText,
                      ]}
                    >
                      {word.word}
                    </Text>
                  </View>
                  <Text style={styles.syllableTip}>
                    {good ? syllables : `Try it slowly: ${syllables}`}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : (
          <Text style={[lessonStyles.body, styles.gapTop]}>
            {session.notice ?? "We didn't catch any words this time."}
          </Text>
        )}
      </View>

      <View style={lessonStyles.card}>
        <Text style={lessonStyles.cardTitle}>Your pitch</Text>
        <View style={styles.gapTop}>
          <PitchGraph
            guide={guideContour(phrase.text, targetTone)}
            learner={session.pitch?.points}
            band={targetTone ? TONE_BANDS[targetTone] : undefined}
            placeholder={
              session.audioUri
                ? "Not enough voice to draw a pitch line."
                : "Pitch needs Android 13 or newer to save the recording."
            }
          />
        </View>
        <Text style={[lessonStyles.body, styles.gapTop]}>
          {comparison?.comment ??
            "No pitch line this time — that's okay. The guide is only there to help."}
        </Text>
      </View>

      {expression && expression !== "unknown" ? (
        <View style={lessonStyles.card}>
          <View style={styles.rowBetween}>
            <Text style={lessonStyles.cardTitle}>Expression</Text>
            <View style={styles.notScored}>
              <Text style={styles.notScoredText}>Not scored</Text>
            </View>
          </View>
          <Text style={[lessonStyles.body, styles.gapTop]}>
            You looked {describeReading(expression)} while speaking. This is
            just a practice insight — it doesn&apos;t show how well you
            understand.
          </Text>
        </View>
      ) : null}

      <View style={styles.playRow}>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() =>
            audio.play(modelKey, {
              text: phrase.text,
              audioUrl: phrase.audioUrl,
            })
          }
          accessibilityRole="button"
        >
          <Ionicons
            name={
              audio.playingKey === modelKey ? "stop" : "volume-high-outline"
            }
            size={18}
            color={LESSON_COLORS.purple}
          />
          <Text style={styles.playText}>Hear the model</Text>
        </TouchableOpacity>
        {session.audioUri ? (
          <TouchableOpacity
            style={styles.playButton}
            onPress={() =>
              audio.play(selfKey, {
                text: phrase.text,
                audioUrl: session.audioUri ?? undefined,
              })
            }
            accessibilityRole="button"
          >
            <Ionicons
              name={audio.playingKey === selfKey ? "stop" : "person-outline"}
              size={18}
              color={LESSON_COLORS.purple}
            />
            <Text style={styles.playText}>Hear yourself</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      {audio.notice ? (
        <Text style={lessonStyles.notice}>{audio.notice}</Text>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  // Setup and recording: fills the visible height so the camera (flex: 1)
  // gets what the label, card and footer leave.
  fillColumn: { flex: 1, gap: 10 },
  column: { gap: 14 },
  gapTop: { marginTop: 10 },

  cameraOff: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: LESSON_COLORS.border,
    backgroundColor: LESSON_COLORS.surface,
  },
  cameraOffText: { flex: 1 },
  cameraOffTitle: { color: SPEAK.english, fontSize: 15, fontWeight: "800" },
  cameraOffBody: {
    marginTop: 2,
    color: LESSON_COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  cameraOffButton: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: SPEAK.label,
  },
  cameraOffButtonText: { color: SPEAK.label, fontSize: 14, fontWeight: "800" },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  label: {
    color: SPEAK.label,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  labelLinks: { flexDirection: "row", alignItems: "center", gap: 16 },
  labelLink: { flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 2 },
  labelLinkText: {
    color: SPEAK.label,
    fontSize: 13,
    fontWeight: "800",
    textDecorationLine: "underline",
  },

  phraseCard: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: SPEAK.cardBorder,
    backgroundColor: SPEAK.cardBackground,
  },
  phraseRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  phraseTexts: { flex: 1, minWidth: 0 },
  phraseText: {
    color: SPEAK.phrase,
    fontSize: 28,
    fontWeight: "800",
  },
  respelling: {
    marginTop: 2,
    color: LESSON_COLORS.textSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
  meaning: {
    marginTop: 4,
    color: SPEAK.english,
    fontSize: 15,
    fontWeight: "700",
  },
  listenButton: {
    minHeight: MIN_TOUCH,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: SPEAK.label,
  },
  listenText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  heard: {
    marginTop: 6,
    color: LESSON_COLORS.textSecondary,
    fontSize: 13,
    fontStyle: "italic",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 12,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: LESSON_COLORS.surface,
  },
  chipText: {
    color: SPEAK.label,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "capitalize",
  },
  pitchGuide: { marginTop: 10 },
  levelTrack: {
    height: 6,
    marginTop: 8,
    borderRadius: 3,
    overflow: "hidden",
    backgroundColor: LESSON_COLORS.surface,
  },
  levelFill: {
    height: "100%",
    borderRadius: 3,
    backgroundColor: SPEAK.label,
  },
  // Darker green: 4.5:1 on the card background.
  liveWordHeard: { color: "#15803D" },
  liveWordMissed: {
    color: "#7A4A00",
    backgroundColor: "#FFF1D0",
  },

  notice: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: LESSON_COLORS.tipBackground,
    color: LESSON_COLORS.tipBody,
    fontSize: 14,
    lineHeight: 20,
  },
  steps: {
    paddingVertical: 4,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E4E2F3",
    backgroundColor: "#FFFFFF",
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  stepDivider: { borderBottomWidth: 1, borderBottomColor: "#ECEAF7" },
  stepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  stepIconMissed: { backgroundColor: "#FFF1D0" },
  stepIconChecking: { backgroundColor: LESSON_COLORS.lavender },
  stepText: { flex: 1, minWidth: 0 },
  stepTitle: { fontSize: 14, fontWeight: "800", color: LESSON_COLORS.text },
  stepBody: {
    fontSize: 13,
    lineHeight: 18,
    color: LESSON_COLORS.textSecondary,
  },
  offlineNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: LESSON_COLORS.lavender,
  },
  offlineNoteText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
    color: LESSON_COLORS.purple,
  },

  // Feedback (unchanged).
  notScored: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: LESSON_COLORS.page,
  },
  notScoredText: {
    color: LESSON_COLORS.textSecondary,
    fontSize: 10,
    fontWeight: "800",
  },
  wordList: { marginTop: 10, gap: 10 },
  wordFeedback: { flexDirection: "row", alignItems: "center", gap: 10 },
  wordPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillGood: { backgroundColor: LESSON_COLORS.greenSoft },
  pillWork: { backgroundColor: "#FEF3C7" },
  wordPillText: {
    color: LESSON_COLORS.green,
    fontSize: 15,
    fontWeight: "800",
  },
  wordPillWorkText: { color: "#B45309" },
  syllableTip: {
    flex: 1,
    color: LESSON_COLORS.textSecondary,
    fontSize: 13,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  playRow: { flexDirection: "row", gap: 10 },
  playButton: {
    flex: 1,
    minHeight: MIN_TOUCH,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: LESSON_COLORS.purple,
    backgroundColor: LESSON_COLORS.surface,
  },
  playText: {
    color: LESSON_COLORS.purple,
    fontSize: 14,
    fontWeight: "800",
  },
});
