// Placard from 3026 — a museum wall card for a 2026 household object.
//
// The competition asks for one deadpan sentence of museum copy: a wall
// card from the year 3026 explaining an ordinary 2026 household object to
// future archaeologists. This program writes exactly one such sentence to
// /output/entry.txt and nothing else.
//
// The object chosen is the video doorbell: a small camera fixed beside the
// front door in 2026 that filmed everyone who approached the house, then
// sent the footage to its owner's telephone — which they watched from the
// sofa, ten feet from the door it was filming.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The wall card. One sentence, flat curatorial voice, no wink.
const PLACARD =
  "Video doorbell, 2026: a small camera fixed beside the front door that " +
  "recorded every visitor, courier, and neighbour, and sent the footage " +
  "to a telephone its owner watched from the sofa, ten feet away.";

// Where the program writes. The sandbox gives /output; a local run can
// point elsewhere with OUTPUT_PATH so nothing is written to the system.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The gate: UTF-8 text of 1 to 280 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed.endsWith(".")) return false;
  const body = trimmed.slice(0, -1);
  // No other sentence-ending mark anywhere in the body.
  return !/[.!?]/.test(body);
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("placard is empty or only white space");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `placard is ${text.length} characters, outside ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("placard must be a single line");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("placard contains repeated white space");
  }
  if (!isSingleSentence(text)) {
    throw new Error("placard must be exactly one sentence");
  }
}

function main(): void {
  const text = PLACARD.trim();
  validate(text);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file holds the sentence and nothing else.
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
