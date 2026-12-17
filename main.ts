// Grandma's Funniest One-Liner — writes one short text a grandma
// would send: a tech mishap, a worried once-over, and the classic
// order to eat, all signed off the way grandmas sign every text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Hi darling, I liked my own photo 14 times trying to zoom in on your face. You look thin, sweetie. Eat. Love, Grandma\n";

// Gate guard: entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Count Unicode code points, not bytes, and
// fail loudly rather than write an invalid entry.
const MAX_CHARS = 120;
const charCount = [...entry].length;
const isOneLine = entry.trimEnd().includes("\n") === false;
if (charCount < 1 || charCount > MAX_CHARS || entry.trim().length === 0 || !isOneLine) {
  throw new Error(`grandma one-liner breaks the gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
