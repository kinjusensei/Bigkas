// Answer chips for lesson activities (match, fill in the blanks): the real
// answers plus optional distractors (extra wrong answers), shuffled.

export const normalizeChip = (text: string) => text.trim().toLowerCase();

// Fisher–Yates shuffle. Returns a new array; `random` is injectable for tests.
export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Every answer plus every distractor, without exact repeats, shuffled.
export function buildChips(
  answers: readonly string[],
  distractors: readonly string[] = [],
  random = Math.random,
): string[] {
  return shuffle([...new Set([...answers, ...distractors])], random);
}

// Arrange the Words tiles: the item's words, then the distractors, without
// exact repeats — except a word the answer itself uses more than once
// keeps that many tiles. Shuffled.
export function buildTiles(
  words: readonly string[],
  answer: readonly string[],
  distractors: readonly string[] = [],
  random = Math.random,
): string[] {
  const needed = (tile: string) =>
    Math.max(
      1,
      answer.filter((word) => normalizeChip(word) === normalizeChip(tile)).length,
    );
  const counts = new Map<string, number>();
  const tiles: string[] = [];
  for (const tile of [...words, ...distractors]) {
    const count = counts.get(tile) ?? 0;
    if (count >= needed(tile)) continue;
    counts.set(tile, count + 1);
    tiles.push(tile);
  }
  return shuffle(tiles, random);
}

// Problems with an activity's distractors: one that equals an answer
// (case-insensitive, trimmed), or one listed twice. Empty when fine.
export function findDistractorProblems(
  answers: readonly string[],
  distractors: readonly string[] = [],
): string[] {
  const problems: string[] = [];
  const answerSet = new Set(answers.map(normalizeChip));
  const seen = new Set<string>();
  for (const distractor of distractors) {
    const key = normalizeChip(distractor);
    if (!key) problems.push("empty distractor");
    if (answerSet.has(key)) {
      problems.push(`distractor "${distractor}" equals an answer`);
    }
    if (seen.has(key)) problems.push(`distractor "${distractor}" is listed twice`);
    seen.add(key);
  }
  return problems;
}
