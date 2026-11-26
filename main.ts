import { chmodSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Apology — u-eager-stork-81-9647-the-printer-apology-60229153
// One line, 106 characters: the office printer kept count of the after-hours novel.
const line =
  "I counted every page you printed after 6 p.m. since January. Your novel is 412 pages long. HR has the log.";

// The grader mounts its output at MAKEFUN_OUTPUT_DIR (/output in the sandbox);
// run locally, the entry lands next to this file, so `node main.ts` writes ./entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const target = join(outDir, "entry.txt");

writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);

// The punch lands last: the log went to HR, not to the novelist.
