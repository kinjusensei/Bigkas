import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

// Run with: npm test
//
// Every recording the app connects with a require() of a file under assets/audio must
// exist, spelled exactly as on disk (Windows ignores case; Android and EAS
// builds don't).

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_DIRS = ["app", "components", "constant", "data", "hooks", "services", "utils"];
const AUDIO_REQUIRE = /require\(\s*["']([^"']*assets\/audio\/[^"']+)["']\s*\)/g;

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" ? [] : sourceFiles(full);
    return /\.(ts|tsx|js|jsx)$/.test(entry.name) ? [full] : [];
  });
}

// True only if every part of the path exists with exactly this spelling.
function existsExactly(file: string): boolean {
  const relative = path.relative(ROOT, file);
  let current = ROOT;
  for (const part of relative.split(path.sep)) {
    if (!fs.existsSync(current) || !fs.readdirSync(current).includes(part)) return false;
    current = path.join(current, part);
  }
  return fs.statSync(current).isFile();
}

describe("Connected audio", () => {
  test("every required recording exists with the exact file name", () => {
    const missing: string[] = [];
    let checked = 0;
    for (const dir of SOURCE_DIRS) {
      for (const file of sourceFiles(path.join(ROOT, dir))) {
        const source = fs.readFileSync(file, "utf8");
        for (const match of source.matchAll(AUDIO_REQUIRE)) {
          checked += 1;
          const target = path.resolve(path.dirname(file), match[1]);
          if (!existsExactly(target)) {
            missing.push(`${path.relative(ROOT, file)} -> ${match[1]}`);
          }
        }
      }
    }
    assert.ok(checked > 400, `found only ${checked} audio requires`);
    assert.deepEqual(missing, []);
  });
});
