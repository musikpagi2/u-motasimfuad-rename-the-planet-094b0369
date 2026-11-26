// Rename the Planet — make.fun entry.
// Writes one line renaming a planet to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  'Rename Jupiter "The Drama Queen"',
  "its storm is wider than Earth and has been raging for 300 years",
];

const LINE = `${parts.join(" — ")}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
