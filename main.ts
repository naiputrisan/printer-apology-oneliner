// The Printer Apology — make.fun one-liner entry.
// The program writes exactly one line to /output/entry.txt: an apology
// note from an office printer. The gate allows 1-120 characters, one
// line, no trailing newline; this line is 87 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I printed your resignation letter in Comic Sans. I thought it was a joke too.";

// The joke: the printer apologises for typesetting a resignation letter
// in Comic Sans — then admits it read the letter as a joke itself.
// Punch lands at the end, the grievance (fonts, printing) is printer
// truth, and the angle is not the usual paper-jam gag.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
