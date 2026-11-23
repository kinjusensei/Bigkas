// Run with: npm test
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { capitalizeFirst, displayTile, namesInDisplay } from "./tileCase.ts";

describe("arrange tile casing", () => {
  test("sentence-start words and distractors are lower-cased", () => {
    assert.equal(displayTile("Ako"), "ako");
    assert.equal(displayTile("Ka"), "ka");
    assert.equal(displayTile("Saan"), "saan");
    assert.equal(displayTile("Mag-aaral"), "mag-aaral");
  });

  test("days, months and places keep their capital", () => {
    assert.equal(displayTile("Lunes"), "Lunes");
    assert.equal(displayTile("Mayo"), "Mayo");
    assert.equal(displayTile("Sabadu"), "Sabadu");
    assert.equal(displayTile("Samar"), "Samar");
  });

  test("names keep their capital, the marker before them doesn't", () => {
    const names = namesInDisplay("Nag-aaral si Ana.");
    assert.deepEqual([...names], ["Ana"]);
    assert.equal(displayTile("Si Ana", names), "si Ana");
    assert.equal(displayTile("Ni Ana", names), "ni Ana");
    assert.equal(displayTile("Pedro", namesInDisplay("Ako si Pedro.")), "Pedro");
  });

  test("a word starting a later sentence isn't taken for a name", () => {
    assert.deepEqual([...namesInDisplay("Nag-andam kami. Nagkatirok kami.")], []);
  });

  test("whole-sentence tiles are left as written", () => {
    assert.equal(
      displayTile("Inuli kami katapos han programa."),
      "Inuli kami katapos han programa.",
    );
  });

  test("the preview starts with a capital", () => {
    assert.equal(capitalizeFirst("ano ang pangalan mo"), "Ano ang pangalan mo");
    assert.equal(capitalizeFirst("“oo"), "“Oo");
    assert.equal(capitalizeFirst(""), "");
  });
});
