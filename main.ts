// The Robot Vacuum's Funniest Excuse — one line, at most 120 chars.
// The vacuum explains why it missed a spot, in its own voice.
const LINE =
  "I left one crumb as a landmark. Without it, I'd be lost in my own house.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE !== LINE.trim() || /\n/.test(LINE)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const { mkdirSync, writeFileSync } = await import("node:fs");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
