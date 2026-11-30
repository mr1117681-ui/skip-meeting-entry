import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the funniest excuse for skipping a meeting.
// A small true detail (a named goldfish, a year) plus a twist:
// grief that arrives years late, right on meeting day.
// Deterministic: no network, no clock, one fixed line.
const line =
  "Sorry, I can't make the meeting \u2014 my goldfish Dave died in 2019 and I've only just felt ready to grieve.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
