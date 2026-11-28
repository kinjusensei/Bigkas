// Checks data/assessments/waray_assessment.json against the vocabulary
// Markdown it is built from (scripts/build-waray-assessment.mjs).
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  buildAssessment,
  buildPools,
  DEFAULT_SEED,
  ITEM_COUNTS,
  LAYOUT,
  modeForLesson,
  normalize,
  parseVocabulary,
  warayRoots,
  warayRootsOf,
  warayTokens,
} from "../scripts/build-waray-assessment.mjs";

type Mode = "Easy" | "Intermediate" | "Advanced";
type Pair = { waray: string; english: string };
type Item = {
  mode: Mode;
  no: number;
  type: "card" | "speak" | "fill" | "matching" | "fer";
  waray: string | null;
  english: string | null;
  choices: string[] | null;
  pairs: Pair[] | null;
  prompt: string;
  answer: string | null;
};
type Row = {
  lesson: number;
  waray: string;
  tagalog: string;
  kapampangan: string;
  english: string;
};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const markdown = fs.readFileSync(
  path.join(ROOT, "docs/vocabulary/waray_vocabulary_tagalog_kapampangan.md"),
  "utf8",
);
const items: Item[] = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/assessments/waray_assessment.json"), "utf8"),
);
const { rows } = parseVocabulary(markdown) as { rows: Row[] };
const { pools } = buildPools(rows) as { pools: Record<Mode, Row[]> };

// The mode of a Waray entry: the level of the first lesson it appears in.
const firstMode = new Map<string, Mode>();
rows.forEach((row) => {
  const key = normalize(row.waray);
  if (!firstMode.has(key)) firstMode.set(key, modeForLesson(row.lesson) as Mode);
});

// A card's wrong choices are English; find the Waray entry each came from.
const warayForEnglish = (mode: Mode, english: string): string => {
  const row = pools[mode].find((r) => normalize(r.english) === normalize(english));
  assert.ok(row, `${mode}: choice "${english}" is not a ${mode} word`);
  return row.waray;
};

// Every Waray entry an item uses, distractors included.
const warayEntriesOf = (item: Item): string[] => {
  const entries: string[] = [];
  if (item.type === "card") {
    (item.choices ?? []).forEach((choice) =>
      entries.push(warayForEnglish(item.mode, choice)),
    );
  } else if (item.waray) {
    entries.push(item.waray);
  }
  (item.pairs ?? []).forEach((pair) => entries.push(pair.waray));
  return entries;
};

const textsOf = (item: Item): string[] =>
  [
    item.waray,
    item.english,
    item.answer,
    ...(item.choices ?? []),
    ...(item.pairs ?? []).flatMap((pair) => [pair.waray, pair.english]),
  ].filter((text): text is string => typeof text === "string");

const findRepeat = (values: string[]) => {
  const seen = new Set<string>();
  return values.find((value) => {
    const key = normalize(value);
    if (seen.has(key)) return true;
    seen.add(key);
    return false;
  });
};

describe("Waray assessment", () => {
  test("is what the generator builds from the vocabulary file", () => {
    assert.deepEqual(items, buildAssessment(markdown, { seed: DEFAULT_SEED }));
  });

  test("has 10, 15 and 20 items in the planned order", () => {
    (Object.keys(ITEM_COUNTS) as Mode[]).forEach((mode) => {
      const modeItems = items.filter((item) => item.mode === mode);
      assert.equal(modeItems.length, ITEM_COUNTS[mode], mode);
      assert.deepEqual(
        modeItems.map((item) => item.no),
        Array.from({ length: ITEM_COUNTS[mode] }, (_, i) => i + 1),
      );
      Object.entries(LAYOUT[mode]).forEach(([type, numbers]) => {
        (numbers as number[]).forEach((no) =>
          assert.equal(modeItems[no - 1].type, type, `${mode} #${no}`),
        );
      });
    });
    assert.equal(items.length, 45);
  });

  test("cards have 4 choices with the answer among them; matching has 3 pairs", () => {
    items.forEach((item) => {
      if (item.type === "card") {
        assert.equal(item.choices?.length, 4);
        assert.ok(item.choices?.includes(item.answer as string));
      }
      if (item.type === "matching") assert.equal(item.pairs?.length, 3);
    });
  });

  test("no Waray word is used twice, distractors included", () => {
    const tokens = items.flatMap((item) => [
      ...new Set(warayEntriesOf(item).flatMap(warayTokens)),
    ]);
    assert.equal(findRepeat(tokens), undefined);
  });

  test("no Waray root is used twice, distractors included", () => {
    const roots = items.flatMap((item) => [
      ...new Set(warayEntriesOf(item).flatMap(warayRootsOf)),
    ]);
    assert.equal(findRepeat(roots), undefined);
  });

  test("words built on one root share a root", () => {
    const shares = (a: string, b: string) =>
      warayRoots(a).some((root: string) => warayRoots(b).includes(root));
    [
      ["pahuway", "magpahuway"],
      ["pagsaysay", "magsaysay"],
      ["igsaysay", "pagsaysay"],
      ["nalipay", "makalilipay"],
      ["pag-upod", "upod"],
    ].forEach(([a, b]) => assert.ok(shares(a, b), `${a} / ${b}`));
    // Short words are left whole, so function words don't block each other.
    assert.deepEqual(warayRoots("nga"), ["nga"]);
    assert.ok(!shares("tawo", "tubig"));
  });

  test("no English meaning is used twice", () => {
    const english = items.flatMap((item) =>
      item.type === "card"
        ? (item.choices ?? [])
        : [item.english, ...(item.pairs ?? []).map((p) => p.english)].filter(
            (text): text is string => !!text,
          ),
    );
    assert.equal(findRepeat(english), undefined);
  });

  test("no two items share a prompt, an answer or a set of pairs", () => {
    assert.equal(findRepeat(items.map((item) => item.prompt)), undefined);
    assert.equal(
      findRepeat(items.flatMap((item) => (item.answer ? [item.answer] : []))),
      undefined,
    );
    const pairSets = items
      .filter((item) => item.pairs)
      .map((item) =>
        (item.pairs ?? [])
          .map((p) => `${normalize(p.waray)}=${normalize(p.english)}`)
          .sort()
          .join("|"),
      );
    assert.equal(new Set(pairSets).size, pairSets.length);
  });

  test("every word belongs to its mode's level", () => {
    items.forEach((item) => {
      warayEntriesOf(item).forEach((waray) =>
        assert.equal(
          firstMode.get(normalize(waray)),
          item.mode,
          `${item.mode} #${item.no}: "${waray}"`,
        ),
      );
    });
  });

  test("answers and pairs match the vocabulary file", () => {
    // A Waray entry's meaning is the one at its first lesson.
    const meaning = new Map<string, string>();
    rows.forEach((row) => {
      const key = normalize(row.waray);
      if (!meaning.has(key)) meaning.set(key, normalize(row.english));
    });
    items.forEach((item) => {
      if (item.waray) {
        assert.equal(meaning.get(normalize(item.waray)), normalize(item.english ?? ""));
      }
      (item.pairs ?? []).forEach((pair) =>
        assert.equal(meaning.get(normalize(pair.waray)), normalize(pair.english)),
      );
    });
  });

  test("no Tagalog or Kapampangan text appears in the items", () => {
    const other = new Set(
      rows.flatMap((row) => [normalize(row.tagalog), normalize(row.kapampangan)]),
    );
    items.forEach((item) =>
      textsOf(item).forEach((text) =>
        assert.ok(!other.has(normalize(text)), `${item.mode} #${item.no}: "${text}"`),
      ),
    );
  });

  test("the same seed gives the same assessment; another seed a different one", () => {
    assert.deepEqual(buildAssessment(markdown, { seed: 7 }), buildAssessment(markdown, { seed: 7 }));
    assert.notDeepEqual(buildAssessment(markdown, { seed: 7 }), items);
  });

  test("fails clearly when a pool is too small", () => {
    const tiny = [
      "## Lesson 1: Tiny",
      "",
      "| Waray | Tagalog | Kapampangan | English |",
      "|---|---|---|---|",
      "| Zzaa | Qqaa | Jjaa | Alpha |",
      "| Zzbb | Qqbb | Jjbb | Beta |",
    ].join("\n");
    assert.throws(() => buildAssessment(tiny), /Easy pool is too small/);
  });
});
