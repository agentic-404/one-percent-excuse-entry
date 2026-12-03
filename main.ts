// The One Percent Excuse — entry program.
// Writes the laptop's one-line excuse to /output/entry.txt.
// The line: a dying laptop, at one percent, sees the light —
// and the light turns out to be the low-battery warning.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "One percent. I can see the light. It's just the low-battery warning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
