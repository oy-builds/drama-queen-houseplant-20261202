import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's complaint: one line, written to /output/entry.txt.
// One voice throughout: a plant documenting its neglect like a diary entry,
// ending on the owner's insulting reframe of its suffering as decoration.
const line =
  "Day 23: I have started shedding leaves as a cry for help, and you called it 'autumn decor.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
