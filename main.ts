// My Houseplant Died, One Sentence: Its Funniest Excuse
// A zero-dependency program that writes exactly one sentence to entry.txt.
// The comedy angle: the plant is not merely thirsty, it is offended.
// It watched care get lavished on a plastic neighbour and chose dignity.

// Step 1: import only Node built-ins, so the grader sandbox needs nothing installed.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 2: compose the single excuse sentence.
// Voice notes: first person, petty and wounded, one concrete holiday detail
// (the sticky note), one absurd betrayal (the plastic plant got watered),
// and a dignified punchline that reframes dying as a principled exit.
const sentence =
  "You left me with a sticky note saying 'water weekly' and a neighbour who lovingly watered the plastic plant beside me, so I died of dignity before the thirst could.";

// Step 3: sanity-check the gate rules before writing anything.
// The scorer wants UTF-8 text of 1 to 200 characters, not only white space,
// and the brief forbids links, account names and personal details.
const charCount = [...sentence].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`sentence length ${charCount} outside 1..200`);
}
if (!sentence.trim()) {
  throw new Error("sentence must not be only white space");
}
if (/https?:|www\.|@/.test(sentence)) {
  throw new Error("sentence must carry no links or account names");
}
// It must also stay exactly one sentence: a single full stop, at the end,
// so the judge compares one clean excuse rather than a tiny paragraph.
const fullStops = (sentence.match(/\./g) || []).length;
if (fullStops !== 1 || !sentence.endsWith(".")) {
  throw new Error("sentence must be exactly one sentence ending in a full stop");
}

// Step 4: resolve the output directory the sandbox-safe way.
// The grader mounts a writable output dir and names it via MAKEFUN_OUTPUT_DIR;
// locally we fall back to an output folder next to the working directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 5: create the output directory if needed (recursive, idempotent).
// We never delete or chmod the directory itself: in the grader it is a mount
// point owned by someone else, and touching it would fail the run.
mkdirSync(outDir, { recursive: true });

// Step 6: write the sentence as UTF-8 entry.txt inside that directory.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, sentence + "\n", "utf8");

// Step 7: make the file world-readable so the scorer can always read it,
// then log a short receipt for whoever runs this by hand.
chmodSync(outPath, 0o644);
console.log(`wrote ${charCount} chars to ${outPath}`);
