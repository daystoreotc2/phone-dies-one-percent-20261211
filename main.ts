// Phone Dies at 1%: One-Line Joke Contest — make.fun round 8 entry.
// Prints the one-liner and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion after scoring 15 candidates in SUMMARY.md (46/50): the goodbye
// text as a will, quoted last words, kitchen-drawer specificity.
const entry =
  "At 1%, my last text becomes a will: 'Phone dying — charger in the kitchen drawer, tell the group chat I loved the memes.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
