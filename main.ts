import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two Hours Late, One Perfect Excuse — make.fun one-liner entry.
// A realistic chat message to the boss after oversleeping by two hours:
// honest about what happened, takes responsibility, and offers a concrete
// make-up plan (staying late, deadlines still safe) instead of a big lie.
// Word count: 24 of the allowed 25 — one spare word keeps it safely under the cap.
const entry =
  "Morning — my alarm failed and I overslept two hours. I'm online now, all deadlines are safe, and I'll stay late to make it up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
}
console.log(entry);
