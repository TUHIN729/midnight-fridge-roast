import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Fridge Roast — one line roasting a smart fridge that
// refuses to open after midnight. The joke targets the fridge's
// petty rule: it treats leftover pasta like classified material.
const ROAST =
  "My fridge locks itself at midnight like it's guarding state secrets \u2014 it's leftover pasta, not the nuclear codes.";

// The grader mounts /output root-owned: never remove the directory
// itself, only create it if missing and write the file inside it.
// Guard the gate up front: the sealed scorer only accepts 1-200 chars.
if ([...ROAST].length < 1 || [...ROAST].length > 200) {
  throw new Error(`roast is ${[...ROAST].length} chars, must be 1-200`);
}
if (ROAST.includes("\n") || ROAST.trim().length === 0) {
  throw new Error("roast must be a single non-blank line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
