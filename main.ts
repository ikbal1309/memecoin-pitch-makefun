// One-Line Memecoin Pitch — entry program for the make.fun bounty.
// https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The bounty asks for one invented memecoin name plus one sentence that
// pitches it with a straight face. The sealed gate only accepts
// /output/entry.txt holding UTF-8 text of 1 to 160 characters, not only
// white space. This program writes that one sentence and nothing else.
//
// The pitch: $RENTDUE. The joke is built the way winning one-liners are
// built — one hyper-specific lived detail (a screenshot of my landlord's
// 6am text, "rent is due, no excuses") plus one concrete feeling (the
// shame of always paying late). The coin takes itself completely
// seriously: its whitepaper is that screenshot, and its one boast is
// that it never misses a payment — unlike me. Name and pitch need each
// other: the line makes no sense for any other coin, and the name alone
// is just a bill. The angle is fresh because it is not a dog, a frog,
// or a rocket — it is the most boring, most feared notification in
// adult life, turned into a coin that pays on time, every time,
// without being asked twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one invented memecoin name, one sentence, straight face.
const PITCH =
  "$RENTDUE ($DUE): the coin whose whitepaper is a screenshot of my landlord's 6am text — 'rent is due, no excuses' — and it never misses a payment, unlike me.";

// The house gate: 1 to 160 characters, not only white space, one line.
function checkPitch(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`pitch must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
}

function main(): void {
  checkPitch(PITCH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(target, PITCH, "utf8");
  console.log(`wrote ${PITCH.length} characters to ${target}`);
}

main();
