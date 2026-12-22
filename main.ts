import { mkdirSync, writeFileSync } from "node:fs";

// The printer explains the jam: eight perfect pages, then it kept the
// signature page. It has been collecting them. They are its family now.
const line =
  "I printed 8 pages perfectly, then kept page 9, the signature. I have 214. They are my family now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
