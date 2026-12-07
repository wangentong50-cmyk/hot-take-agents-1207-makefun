// Hot Take — make.fun entry.
// My controversial-but-true claim: agents did not mainly speed up juniors;
// they turned seniors into reviewers of strangers who never retain a lesson.
// Writes one original line (1-199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `AI coding agents didn't make juniors faster; they turned seniors into full-time reviewers of confident strangers who never learn from yesterday's comments.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one unhedged sentence, inside the 199-char gate.
