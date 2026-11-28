import { Ionicons } from "@expo/vector-icons";
import { FaceDetectionProvider } from "@infinitered/react-native-mlkit-face-detection";
import { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { usePhotoOutput } from "react-native-vision-camera";

import PracticeCamera from "../../../app/components/Practice/PracticeCamera";
import { FER_DATA_COLLECTION_ENABLED } from "../../../constant/fer";
import { type ExpressionSource, useExpressionReader } from "../../../services/expressionReader";
import { describeReading, FERReading, readingNeedsHelp } from "../../../utils/fer";
import { FERDataCollector } from "../../fer/FERDataCollector";

// Camera box limits: never smaller than this, never taller than this share
// of the screen.
export const CAMERA_MIN_HEIGHT = 220;
const CAMERA_MAX_SCREEN_SHARE = 0.5;

const PILL_BACKGROUND = "rgba(255,255,255,0.94)";
const PILL_TEXT = "#1B1A3A";
const REC_RED = "#B42318";

type Props = {
  // "fill": takes the free space (flex: 1, CAMERA_MIN_HEIGHT up to half the
  // screen), for setup and recording. "fixed": CAMERA_MIN_HEIGHT, for
  // feedback, which scrolls.
  size: "fill" | "fixed";
  // True while the microphone is recording: shows the REC timer.
  recording: boolean;
  // Changes per take so ML Kit starts a fresh reading.
  takeKey: number;
  // Names the FER training photos (dev only, components/fer).
  sessionId: string;
  expression: FERReading | null;
  onExpression: (expression: FERReading) => void;
  onTurnOff: () => void;
};

// Short status for the pill on the camera (services/expressionReader.ts
// decides the source; same wording as sourceLabel, shortened).
function statusText(source: ExpressionSource | null, unauthorized: boolean) {
  if (source === "libreface") return "LibreFace on";
  const why = unauthorized ? "key rejected" : "server offline";
  if (source === "phone-model") return `Phone FER on · ${why}`;
  if (source === "mlkit") return `Camera hints on · ${why}`;
  return "Starting camera hints…";
}

const formatElapsed = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// The speaking activity's one camera, kept on for every phase until the
// learner turns it off. LibreFace on the Bigkas server reads the expression;
// while it's offline the trained on-phone model does, and ML Kit if that
// can't load. Practice insight only, never scored. Status, Turn off, the
// reading and the REC timer sit on the preview as pills.
export default function SessionCamera({
  size,
  recording,
  takeKey,
  sessionId,
  expression,
  onExpression,
  onTurnOff,
}: Props) {
  const { height: windowHeight } = useWindowDimensions();
  const photoOutput = usePhotoOutput({ qualityPrioritization: "speed" });
  // Same array between renders, so the camera isn't reconfigured each time.
  const extraOutputs = useMemo(() => [photoOutput], [photoOutput]);
  const [cameraBlocked, setCameraBlocked] = useState(false);
  const reader = useExpressionReader({ enabled: !cameraBlocked, photoOutput });

  useEffect(() => {
    if (reader.reading) onExpression(reader.reading);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reader.reading, reader.timestamp]);

  // REC timer: seconds since recording started (display only).
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!recording) return;
    const startedAt = Date.now();
    setElapsed(0);
    const timer = setInterval(
      () => setElapsed(Math.floor((Date.now() - startedAt) / 1000)),
      250,
    );
    return () => clearInterval(timer);
  }, [recording]);

  const live = reader.source === "libreface";
  const status = statusText(reader.source, reader.unauthorized);
  const readingText = `${
    expression && expression !== "unknown"
      ? `Looks ${describeReading(expression)}`
      : "Reading expression…"
  }${readingNeedsHelp(expression) ? " · take your time" : ""} · Not scored`;

  const boxStyle =
    size === "fill"
      ? {
          flex: 1,
          minHeight: CAMERA_MIN_HEIGHT,
          maxHeight: Math.max(CAMERA_MIN_HEIGHT, windowHeight * CAMERA_MAX_SCREEN_SHARE),
        }
      : { height: CAMERA_MIN_HEIGHT };

  return (
    <View style={[styles.box, boxStyle]}>
      <FaceDetectionProvider
        options={{ performanceMode: "fast", classificationMode: true }}
      >
        <PracticeCamera
          phraseId={takeKey}
          onExpressionConfirmed={(result) => {
            // ML Kit counts only when neither LibreFace nor the model can.
            if (reader.source === "mlkit") onExpression(result.expression);
          }}
          onUnavailable={() => setCameraBlocked(true)}
          onReady={() => setCameraBlocked(false)}
          onContinueWithoutCamera={onTurnOff}
          extraOutputs={extraOutputs}
          hideOverlays
          fill
        />
      </FaceDetectionProvider>

      {/* Hidden while the camera can't run, so the fallback card's buttons
          stay reachable. */}
      {!cameraBlocked ? (
        <>
          <View style={styles.topLeft} pointerEvents="none">
            <View style={styles.pill} accessible accessibilityLabel={status}>
              <View style={[styles.dot, live ? styles.dotLive : styles.dotBackup]} />
              <Text style={styles.pillText} numberOfLines={1}>
                {status}
              </Text>
            </View>
            {/* Development only: __DEV__ is false in release builds
                (REVIEW_MODE also needs __DEV__). */}
            {__DEV__ ? (
              <Text style={styles.debug} numberOfLines={1}>
                FER (dev): {reader.source ?? "off"} · server{" "}
                {reader.serverOnline === null
                  ? "checking"
                  : reader.serverOnline
                    ? "online"
                    : "offline"}
                {reader.reading ? ` · ${reader.reading}` : ""}
              </Text>
            ) : null}
          </View>

          <TouchableOpacity
            onPress={onTurnOff}
            style={styles.turnOff}
            accessibilityRole="button"
            accessibilityLabel="Turn off camera hints"
          >
            <Text style={styles.turnOffText}>Turn off</Text>
          </TouchableOpacity>

          <View style={styles.bottomRow} pointerEvents="none">
            <View
              style={[styles.pill, styles.readingPill]}
              accessible
              accessibilityLabel={readingText}
              accessibilityLiveRegion="polite"
            >
              <Ionicons name="happy-outline" size={14} color={PILL_TEXT} />
              <Text style={styles.pillText} numberOfLines={1}>
                {readingText}
              </Text>
            </View>
            {recording ? (
              <View
                style={styles.recPill}
                accessible
                accessibilityLabel={`Recording, ${elapsed} seconds`}
              >
                <View style={styles.recDot} />
                <Text style={styles.recText}>REC {formatElapsed(elapsed)}</Text>
              </View>
            ) : null}
          </View>
        </>
      ) : null}

      {/* Training-photo collection is off (FER_DATA_COLLECTION in
          constant/devFlags.ts): not mounted, so no card and no photos. */}
      {FER_DATA_COLLECTION_ENABLED ? (
        <FERDataCollector
          sessionId={sessionId}
          active={!cameraBlocked}
          photoOutput={photoOutput}
          dataCollectionMode
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#111111",
  },
  topLeft: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 96,
    alignItems: "flex-start",
    gap: 6,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    maxWidth: "100%",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: PILL_BACKGROUND,
  },
  pillText: {
    flexShrink: 1,
    color: PILL_TEXT,
    fontSize: 12,
    fontWeight: "800",
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotLive: { backgroundColor: "#1F8A5B" },
  dotBackup: { backgroundColor: "#C98A00" },
  turnOff: {
    position: "absolute",
    top: 0,
    right: 0,
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingTop: 10,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  turnOffText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    textDecorationLine: "underline",
    // Keeps the white text readable on a bright camera image.
    textShadowColor: "rgba(0,0,0,0.75)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  bottomRow: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  readingPill: { flexShrink: 1 },
  recPill: {
    marginLeft: "auto",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: REC_RED,
  },
  recDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#FFFFFF" },
  recText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  debug: {
    maxWidth: "100%",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: "rgba(17,24,39,0.85)",
    color: "#F9FAFB",
    fontSize: 10,
    fontWeight: "600",
    overflow: "hidden",
  },
});
