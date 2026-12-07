// Hot Take — make.fun entry.
// My controversial-but-true claim: agents did not mainly speed up juniors;
// they turned seniors into reviewers of strangers who never retain a lesson.
// Writes one original line (1-199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `AI coding agents didn't make juniors faster; they turned seniors into full-time reviewers of confident strangers who never learn from yesterday's comments.`;

// Local gate check before writing: the rules want a single line of
// 1-199 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one unhedged sentence, inside the 199-char gate.
