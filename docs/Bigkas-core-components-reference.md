# Bigkas core components: implementation reference

Traced on 2026-11-13 from the code that actually runs in this repository and its installed environments. Nothing here is a new wrapper or a sketch. Every claim cites the file (and line) it comes from, so you can open the real source.

- **Third-party code** (LibreFace, Hugging Face `transformers`): cited by path and line, with short excerpts only.
  - LibreFace is under the **USC Research Licence** (research use; limits on redistribution).
  - The full source is in your local install, so copy it from there under its licence. Don't paste it into a thesis or public repository.
- **Bigkas's own code** (the servers and the unlocking logic): quoted in full where it matters.

---

## 1. LibreFace (facial expression and Action Units)

**How Bigkas calls it:**
- `libreface_server.py:35-63` handles `POST /analyze`.
  - It saves the upload as JPEG and calls `libreface.get_facial_attributes_image(path, temp_dir, device="cpu", weights_download_dir=weights_libreface)`.
  - It returns `expression`, `head_pose` (pitch/yaw/roll) and `action_units` (the AU intensities).
- The app maps the expression to a learner word in `utils/fer.ts:66-86` (`libreFaceToReading`). It is used only to offer help (`readingNeedsHelp`, `utils/fer.ts:59-64`) and **never affects a score or unlocking**.

**Package and upstream:**
- Package: `libreface` 0.2.0 at `libreface_env/Lib/site-packages/libreface/`.
- Upstream: github.com/ihp-lab/LibreFace. Paper: Chang et al., *LibreFace: An Open-Source Toolkit for Deep Facial Expression Analysis*, WACV 2024.
- Weights used, in `weights_libreface/`:

| Task | Checkpoint file | Backbone actually loaded |
|---|---|---|
| Facial expression (8 classes) | `Facial_Expression_Recognition/weights/repvgg.pt` | **RepVGG-A0** (timm) |
| AU detection + AU intensity (joint) | `AU_Recognition/weights/combined_resnet.pt` | **ResNet-18** (torchvision) |
| Gaze | `gaze_estimation/weights/mlp.pt` | MLP |

> **Correction to the brief:** the expression model in this install is **RepVGG-A0**, not ResNet-18.
> - `Facial_Expression_Recognition/inference.py` sets `student_model_name: 'repvgg'`.
> - `solver_inference_image.py` picks `RepVGG(config)` for that name.
> - Only the **AU** model uses ResNet-18.

### 1.1 Pipeline order (`libreface/__init__.py:14-60`)

1. `get_aligned_image` (`detect_mediapipe_image.py:122-346`): runs MediaPipe Face Mesh, estimates head pose, and aligns the face crop.
2. `get_au_intensities_and_detect_aus` (`AU_Recognition/inference.py:51-101`): the default `model_choice="joint_au_detection_intensity_estimator"`.
3. `get_facial_expression` (`Facial_Expression_Recognition/inference.py`): reads the expression.
4. `estimate_gaze` (`gaze_estimation/inference.py:36`): reads the gaze.

All the models run on the **aligned** image, not the raw frame.

### 1.2 MediaPipe landmark preprocessing (`detect_mediapipe_image.py`)

- **Landmarks** (lines 195-216):
  - The detector is `mp.solutions.face_mesh.FaceMesh(static_image_mode=True, refine_landmarks=True, max_num_faces=2, min_detection_confidence=0.5)`.
  - It returns 478 normalized (x, y, z) landmarks (468 mesh plus 10 iris points).
  - The code raises `RuntimeError("No face landmarks")` when none are found. The server returns that as HTTP 422.
- **Head pose** (lines 218-263): solves PnP on 6 landmarks (indices 33, 263, 1, 61, 291, 199: the eye corners, nose tip, mouth corners and chin).
  - Points: 2D `(x·W, y·H)` and pseudo-3D `(x·W, y·H, z)`.
  - Camera matrix: `K = [[f, 0, H/2], [0, f, W/2], [0, 0, 1]]`, with focal length `f = W` and zero distortion.
  - The rotation comes from `cv2.solvePnP` → `cv2.Rodrigues` → `cv2.RQDecomp3x3`.
  - The angles are then scaled: `pitch = θx·360`, `yaw = θy·360`, `roll = θz·360`.
  - *Note:* the scaling multiplies by 360 even though RQDecomp3x3 already returns degrees, so the values are relative, not true degrees.
- **Alignment** (lines 312-339 and `image_align`, lines 13-99): the code collects the left-eye, right-eye and lip landmark subsets and calls an FFHQ-style aligner.
  - Eye centres: `e_L = mean(left eye)` and `e_R = mean(right eye)`. Then `ē = (e_L + e_R)/2` and `v_ee = e_R − e_L`.
  - Mouth centre: `m̄`, the midpoint of the leftmost and rightmost outer-lip points. Then `v_em = m̄ − ē`.
  - Crop axis: `x = v_ee − flip(v_em)·[−1, 1]`, normalized, then scaled by `max(2·|v_ee|, 1.8·|v_em|)`.
  - Second axis: `y = flip(x)·[−1, 1]`.
  - Centre: `c = ē + 0.1·v_em`.
  - The crop quad is `c ∓ x ∓ y`. The code shrinks, crops, pads (reflect and blur) and transforms the quad to 512, then resamples to **256×256** (Lanczos).

### 1.3 Facial expression model (RepVGG-A0, 8 classes)

**Input** (`Facial_Expression_Recognition/solver_inference_image.py`, `read_and_transform_image`):
- The aligned image is resized to 224×224 and converted with `ToTensor` (→ [0, 1]).
- Then ImageNet normalization: `(x − μ)/σ`, with μ = (0.485, 0.456, 0.406) and σ = (0.229, 0.224, 0.225).

**Model** (`Facial_Expression_Recognition/models/repvgg.py:7-33`):
- Encoder: `timm.create_model("repvgg_a0", pretrained=True)`. Its classifier is extended with `Linear(last_out → 512)`, giving a 512-d feature `h`.
- Head (verbatim layer list):
  ```
  Linear(512,128) → ReLU → BatchNorm1d(128) → Dropout(p=0.1) → Linear(128, 8) → Sigmoid
  ```
- `fm_distillation=True`: the forward pass returns `(labels, features)`. The model is a distilled "student" (the LibreFace paper distils from a larger MAE-based teacher).

**Inference:**
- `ŷ = σ(W₂·Dropout(BN(ReLU(W₁h + b₁))) + b₂)`
- `class = argmax ŷ` (`image_inference`), so the sigmoid doesn't change the argmax.

**Classes** (`inference.py`, `facial_expr_idx_to_class`): 0 Neutral, 1 Happiness, 2 Sadness, 3 Surprise, 4 Fear, 5 Disgust, 6 Anger, 7 Contempt (AffectNet's 8).

**Training config** (from the `opts` in `inference.py`; the loss code isn't shipped in the pip package, see the upstream repo):
- Data: AffectNet, `image_size` 224.
- Optimizer settings: lr 3e-5, weight decay 1e-4, 50 epochs, batch 256, gradient clip 1.0.
- Distillation: `alpha=1.0`, `T=1.0`, `loss='unweighted'`.

### 1.4 Action Unit model (ResNet-18, joint detection and intensity)

**Input** (`AU_Recognition/solver_inference_combine.py:14-25`): `Resize(256)` → `CenterCrop(224)` → `ToTensor` → ImageNet normalization.

**Model** (`AU_Recognition/models/resnet18_combine.py:6-56`):
- Encoder: `torchvision.models.resnet18(weights=IMAGENET1K_V1)` without its final FC layer, so global average pooling gives a 512-d `h`.
- Two heads on the same `h`:
  - `classifier` (AU **intensity**, DISFA): `Linear(512,128) → ReLU → BatchNorm1d(128) → Dropout(0.1) → Linear(128,12) → Sigmoid`
  - `classifier_2` (AU **detection**, BP4D): the same layers, with 12 outputs.
  - `forward(images, task_name)` picks the head.

**Inference formulas** (`solver_inference_combine.py:100-113`):
- Detection: `p = σ(·)`, then `AU present = 1[p ≥ 0.5]`.
- Intensity: `I = 5 · σ(·)`, which maps to the 0–5 FACS intensity scale. Rounded to 3 decimals in `format_output`.

**AU sets** (`solver_inference_combine.py:87-88`):
- Intensity: AU 1, 2, 4, 5, 6, 9, 12, 15, 17, 20, 25, 26.
- Detection: AU 1, 2, 4, 6, 7, 10, 12, 14, 15, 17, 23, 24.

**Config** (`AU_Recognition/inference.py:53-89`): 12 labels per task, dropout 0.1, hidden 128, lr 3e-5, weight decay 1e-4, 30 epochs.

**What the Bigkas server returns:** only `au_intensities` (as `action_units`) plus the expression and head pose. The binary detections and gaze are computed but not sent.

---

## 2. Sapin-sapin speech recognition (Whisper-small, fine-tuned)

**How Bigkas calls it:**
- `utils/speech_server.py` (port 8001) maps each language to its model:

  ```python
  MODELS = {
      "tagalog": "sapinsapin/whisper-small-fsc",
      "kapampangan": "sapinsapin/whisper-small-pld-pam",
      "waray": "sapinsapin/whisper-small-pld-war",
  }
  pipeline("automatic-speech-recognition", model=MODELS[language], device=-1)  # CPU
  ```
- Audio is loaded with `librosa.load(path, sr=16000, mono=True)`, falling back to ffmpeg → 16 kHz mono WAV. Clips shorter than 1,600 samples (0.1 s) are rejected.
- `text = pipe(audio)["text"].strip()`.

### 2.1 Checkpoints (local HF cache, `~/.cache/huggingface/hub/`)

| Language | Hub id | Snapshot | Base | Training data | Held-out WER / CER |
|---|---|---|---|---|---|
| Tagalog | `sapinsapin/whisper-small-fsc` | `e883041d…` | `openai/whisper-small` | `sapinsapin/filipinospeechcorpus`, 2000 steps, 10k clips, batch 8×2, lr 1e-5, fp16 | 0.1591 / 0.0706 |
| Kapampangan | `sapinsapin/whisper-small-pld-pam` | `eb523ded…` | `openai/whisper-small` | `sapinsapin/pld` (pam), trained to convergence, selected on CER | 0.2283 / 0.0794 |
| Waray | `sapinsapin/whisper-small-pld-war` | `f95e5c16…` | `openai/whisper-small` | `sapinsapin/pld` (war), same | 0.1026 / 0.0555 |

- Licence: Apache-2.0.
- Training pipeline: github.com/sapinsapin/halohalo.
- **The architecture is unchanged Whisper-small.** Only the weights were fine-tuned.

### 2.2 Acoustic feature extraction

Source: `speech_env/Lib/site-packages/transformers/models/whisper/feature_extraction_whisper.py:105-165`. Parameters come from each checkpoint's `processor_config.json`: `feature_size` 80, `sampling_rate` 16000, `n_fft` 400, `hop_length` 160, `chunk_length` 30.

1. Pad or trim to 30 s: N = 480,000 samples.
2. Compute the STFT with a 400-point Hann window (25 ms) and hop 160 (10 ms), giving 3,000 frames: `|STFT|²`.
3. Apply 80 mel filters (Slaney scale): `M = F_mel · |STFT|²`.
4. Log-compress and normalize:
   ```
   L = log10(max(M, 1e-10))
   L = max(L, max(L) − 8.0)        # 80 dB dynamic range
   X = (L + 4.0) / 4.0             # ≈ [-1, 1]
   ```
   The last STFT frame is dropped, so X is 80 × 3000.

### 2.3 Model architecture

Source: `transformers/models/whisper/modeling_whisper.py`. Values come from `config.json`.

**Encoder** (`WhisperEncoder`, line 542):
- Conv1d(80→768, k=3, pad 1) → GELU → Conv1d(768→768, k=3, **stride 2**, pad 1) → GELU, giving 1500 positions.
- Fixed sinusoidal positions are added (`sinusoids`, line 56).
- 12 × `WhisperEncoderLayer` (line 362), each pre-LayerNorm:
  ```
  h = h + MHSA(LN(h))                  # 12 heads, d_model 768, d_head 64
  h = h + W₂·GELU(W₁·LN(h))            # FFN 768 → 3072 → 768
  ```
- A final LayerNorm.
- Attention (`WhisperAttention`, line 242): `softmax(QKᵀ/√64)·V`.

**Decoder** (`WhisperDecoder`, line 646):
- Token embedding (vocab 51,865) plus learned positions (max 448).
- 12 × `WhisperDecoderLayer` (line 418), each pre-LN with three sublayers:
  1. causal self-attention
  2. cross-attention to the encoder output
  3. GELU FFN (768→3072→768)
- A final LayerNorm.
- Output logits: `z = h·Eᵀ`, with the projection **tied** to the token embedding E.

**Fine-tuning loss** (`WhisperForConditionalGeneration`, lines 990 and 1126-1129): token-level cross-entropy:
```
𝓛 = −(1/T) Σₜ log softmax(zₜ)[yₜ]
```

### 2.4 Decoding

From `generation_config.json` (the same for all three checkpoints):
- `num_beams: 1`, `max_length: 448`, `task: "transcribe"`, `language: "tagalog"`, no timestamps.
- So decoding is **greedy**: `yₜ = argmax softmax(zₜ)`, starting from the prompt `<|startoftranscript|><|tl|><|transcribe|><|notimestamps|>`, until `<|endoftext|>`.

> **Finding:** all three checkpoints, including Kapampangan and Waray, decode with the **Tagalog** language token. Whisper has no `pam` or `war` token, so the fine-tunes reuse `tl`. This is expected and doesn't need changing.

### 2.5 How a transcript becomes "correct" in Bigkas

There are two similarity measures.

**Server** (`utils/speech_server.py`, `/transcribe`):
- Returns `similarity = difflib.SequenceMatcher(None, norm(heard), norm(target)).ratio()`, which is `2·M / (|a| + |b|)`.
- The app **does not use** this value.

**App** (`utils/speech.ts:56-104`) re-scores the transcript itself. `looseNormalize` lowercases and strips punctuation, then folds spelling variants: `c→k` (except in "ch"), `o→u`, `e→i`. Then:

```ts
similarity(heard, target) = 1 − levenshtein(a, b) / max(|a|, |b|)
MATCH_THRESHOLD = 0.8
matched = transcript non-empty && (matchPhrase(...).matched || similarity ≥ 0.8)
```

`secondOpinion` (`utils/speech.ts:163-174`) calls the server only when the phone's recognizer missed the word. It returns null and never blocks the lesson when the server is unreachable.

---

## 3. Unlocking algorithm (lessons, levels, stories)

> The brief left the placeholder `[INSERT BRIEF CONTEXT OF YOUR EXISTING UNLOCKING LOGIC, ...]` unfilled. Below is the unlocking logic as it is in this codebase.
> - It is **content unlocking** (which lessons, levels and stories a learner may open), not biometric unlocking.
> - Neither LibreFace nor the trained FER model takes part in it.
> - Speech affects it only through speaking answers counted as correct.

### 3.1 Definitions

A lesson in language ℓ with number n has the id `ℓ_n`. Levels (tiers) are:

```
tier(n) = ⌊(n − 1) / 10⌋        # 0 Easy (1–10), 1 Intermediate (11–20), 2 Hard (21–30)
```

Source: `utils/lessonTiers.ts:41-43`.

### 3.2 When is a lesson complete?

**Structured lessons** (`utils/lessonCompletion.ts:57-63`, `hooks/useStoryProgress.ts:213-222`):

```
complete(L) ⇔ passed(L) ∧ required(L) ⊆ activitiesDone(L)
```

- `required(L)` comes from `requiredActivitiesFor` (`data/lessons/structuredLessons.ts:171-190`). It contains only the sections the lesson actually has: vocabulary, notes, conversation, match, sentences (choice, fill-in or arrange) and speaking.
- `passed` is set in `mergeCompletion` (`utils/lessonCompletion.ts:65-117`):

  ```ts
  const passedThisAttempt = attempt.scorePercent >= attempt.passPercent;
  const passed = before.passed || passedThisAttempt;   // never goes back to false
  ```
- Assessment score: `percent = round(100 · correct / total)`. The learner passes when `percent ≥ passPercent` (`components/lesson/AssessmentSection.tsx:38-40`).
  - The minimum correct answers is `⌈passPercent/100 · total⌉`.
  - In `data/lessons`, 76 lessons use passPercent 70 and 2 use 80 (one is Kapampangan lesson 30).
  - A lesson with no assessment scores 100 against a passPercent of 0.
- A lesson's record is **monotone**: `passed`, the activities done and `completedAt` only grow, so a lesson is never re-locked.

**Story chapters and older practice lessons** (`hooks/useStoryProgress.ts:173-222`):

```
complete(L) ⇔ pretestPassed(L) ∧ correctAnswers(L) ≥ requiredCorrect(L)
requiredCorrect = chapter.requiredCorrect ?? ⌈0.7 · |questions|⌉     # 7 of 10
```

- The `requiredCorrect` formula is at `data/story-practice/index.ts:74-83`.
- `pretestPassed` is true when no pretest content exists, so missing content never blocks.

### 3.3 State transitions: levels and lessons (`utils/lessonTiers.ts:65-106`)

```ts
isTierUnlocked(ℓ, t)       = t ≤ 0 ? true
                           : t ≥ 3 ? false
                           : |{ n ∈ tier t−1 : complete(ℓ_n) }| === 10

isTieredLessonUnlocked(ℓ_n) = isTierUnlocked(ℓ, tier(n)) ∧
                              ( n === 10·tier(n) + 1  ∨  complete(ℓ_{n−1}) )

currentTierIndex(ℓ)         = the largest t such that isTierUnlocked(ℓ, t)
```

As a state machine per language (each step fires on the completion event of the lesson before it):

```
Easy: L1 open ─complete L1→ L2 open ─…→ L10 open ─complete all 1–10→
Intermediate: L11 open ─…→ L20 ─complete all 11–20→
Hard: L21 open ─…→ L30
```

- The same rule is **enforced on the server**: `sql/lesson_tiers.sql` defines `lesson_passed_by`, `lesson_tier_open`, and the `enforce_lesson_tier` trigger. The trigger raises `Lesson % is in a locked level`.
- Retry rules by level (`utils/lessonTiers.ts:120-125`):
  - In-lesson "Try again" is Easy only.
  - After a failed assessment, Easy and Intermediate replay it; Hard restarts the lesson.

### 3.4 Stories (`utils/storyLevels.ts`, `hooks/useStoryProgress.ts:237-273`)

```
storyLevelOpen(ℓ, t) = ¬locked(ℓ, t) ∧ ( t ≤ 0 ∨ ℓ ∈ LANGUAGES_WITHOUT_LESSON_PATH ∨ isTierUnlocked(ℓ, t) )
canOpenStory         = ¬locked(ℓ, t) ∧ ( storyLevelOpen ∨ learner already has a practice attempt in it )
chapterUnlocked(i)   = ∀ j < i : complete(chapter_j)
```

- `STORY_TIER_INDEX` maps the stories to levels: Deshawn → Easy, Old House → Intermediate, Whispers → Hard.
- `LOCKED_STORY_LEVELS` currently contains Waray Hard. It overrides every other rule, for everyone.

### 3.5 Overrides

`REVIEW_MODE = __DEV__ && UNLOCK_ALL_CONTENT` (`constant/devFlags.ts:18`, currently `false`):
- It opens everything in development builds and saves nothing.
- It can never be on in a release build.
- `LOCKED_STORY_LEVELS` still applies while it is on.

### 3.6 Not part of unlocking (by design)

These only show a help hint (`readingNeedsHelp`) and never change scores, completion or unlocking:
- The FER reading (LibreFace, or the on-phone model with its threshold `0.6` and 3-in-a-row confirmation, `utils/fer.ts:88-127`).
- Head pose and AUs.

Graded face questions in the pretest can be skipped when the camera isn't available.
