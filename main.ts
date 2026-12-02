import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday you promised Rina the report by noon; by Sunday night you were still reading it aloud to her printer at 11 p.m., warm from the paper jam.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
