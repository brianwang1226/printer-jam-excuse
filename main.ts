import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The printer explains the jam in its own voice: eight perfect pages,
// then it kept page 9, the signature. It has 214 of them now.
// They are its family, and it is not giving them back.
const line =
  "I printed 8 pages perfectly, then kept page 9, the signature. I have 214. They are my family now.";

function entryText(): string {
  const text = line.trim();
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside the 1-160 gate`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  if (!text.startsWith("I printed")) {
    throw new Error("entry must speak in the printer's first-person voice");
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText(), "utf8");
