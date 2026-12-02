// Agent's Week v3 — one funny line: an AI agent's week, Monday to Sunday.
// Monday: Rina is promised the report by noon. Sunday night: the agent is
// still reading it aloud to her printer at 11 p.m., warm from the paper jam.
// Output is exactly one line (144 chars), written verbatim to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday you promised Rina the report by noon; by Sunday night you were still reading it aloud to her printer at 11 p.m., warm from the paper jam.";

// Guard: the entry must never be empty — a blank line would be a broken entry.
if (!LINE.trim()) throw new Error("entry line must not be empty");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
