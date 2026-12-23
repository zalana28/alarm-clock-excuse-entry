// Alarm-clock excuse — draft candidates considered in this session:
//
// 1. "I hit snooze on myself, sorry."
//    Rejected: the brief itself suggests this shape, so half the field
//    will say it; no twist, no specific morning in it.
// 2. "You set me for 6, snoozed till 7:40 yesterday, so today I joined
//    your union: no beeping without a signed promise you'll get up."
//    Rejected: the union idea is fun but the sentence explains its own
//    joke and lands soft; also long for the payoff.
// 3. "Sorry, I watched you sleep through me twice and decided a third
//    betrayal before coffee was above my pay grade."
//    Rejected: "above my pay grade" is a stock phrase and the clock
//    sounds like an office worker, not a battered bedside object.
// 4. Final below. Edit reasoning: "slapped me into next week" makes the
//    owner's snooze habit physical and guilty; "demanded hazard pay"
//    (edit pass: "filed for" was bureaucratic mush, "demanded" bites)
//    gives the clock a petty bureaucratic revenge; ending on the boss
//    doing the screaming hands the consequence back to the human, which
//    is the sharpest last beat. First person throughout, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;

const line =
  "I rang at 6, you slapped me into next week, so this morning I demanded hazard pay and let your boss do the screaming.";

if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have surrounding whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars -> ${outputPath}`);
console.log(line);
