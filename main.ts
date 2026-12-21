// Grandpa's Funniest One-Liner
// Writes one short comedy line, as if texted by a grandpa, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "DEAR JESSICA. THE TOMATOES ARE IN. YOUR GRANDMOTHER SAYS I TYPE TOO LOUD. " +
  "I AM NOT YELLING, THE LETTERS ARE JUST BIGGER THIS WAY. LOVE, GRANDPA";

const target = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
} catch {
  // Fallback for local runs where /output is not writable.
  writeFileSync("./entry.txt", line + "\n", "utf8");
}

console.log(line);
