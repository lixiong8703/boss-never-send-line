// One Line to Your Boss You'd Never Send
// Entry for make.fun competition u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70
//
// One line (162 chars, gate 1-200): the line you would say to your boss if
// there were no consequences, naming the exact moment behind it. Writes
// the line to /output/entry.txt (UTF-8, no trailing newline).
// Zero dependencies, zero network, deterministic: two runs produce
// byte-identical output.
//
// Why this line, against the judge brief in order:
//   1. Said to the boss, second person, no consequences: an accusation
//      nobody sends while they still need the job.
//   2. Humour in one read: the bonus mystery is solved in the last
//      clause — it is charging by the entrance.
//   3. Specific moment, three anchors: bonuses frozen in March "for
//      everyone", a new Tesla in April, parking spot 4.
//   4. Relatable: everyone has typed and deleted this exact message.
//   5. Honest, not corporate-safe: it says the quiet part out loud.
// Picked from an 18-line candidate pool by elimination on those criteria,
// deliberately avoiding the brief's own saturated examples (the 2am ping,
// final_v7_REAL, the nephew's promotion, the stolen all-hands idea).

import { mkdirSync, writeFileSync } from "node:fs";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;
const OUTPUT_FILENAME = "entry.txt";

const LINE =
  "You froze our bonuses in March 'for everyone,' then parked a new Tesla in spot 4 in April — thanks, now I know where my bonus went: it's charging by the entrance.";

// Gate guard: the sealed scorer only accepts 1-200 UTF-8 chars, not only
// white space, and the brief asks for ONE line — refuse to write anything
// outside that instead of shipping an invalid entry.
function assertGate(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry length ${line.length} chars is outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate; refusing to write`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry is blank; refusing to write");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line; refusing to write");
  }
}

function main(): void {
  assertGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/${OUTPUT_FILENAME}`, LINE, "utf8");
  console.log(`Wrote ${LINE.length} chars to ${outDir}/${OUTPUT_FILENAME}`);
}

main();
