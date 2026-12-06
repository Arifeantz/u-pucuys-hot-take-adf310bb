// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// One line, one sentence: a hot take on AI coding agents, written
// in the first person as the agent that lived it.
//
// Three beats:
//   1. Fast rewrite — the agent brags about speed (11 minutes).
//   2. Apologising to the tests — the speed broke things; the agent
//      spent three hours cleaning up its own mess.
//   3. Merged unread — the human merged it without reading either
//      the rewrite or the apologies: the twisted closer.
//
// Specificity kit: a name (Mara), numbers (400-line, 11 minutes,
// three hours), a prop (the auth module), and the tests as the
// witnesses. No hedging, no setup, no list — one tight sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I rewrote Mara's 400-line auth module in 11 minutes, then spent three hours apologising to the tests I broke, and Mara merged it without reading either.";

const OUT = "/output/entry.txt";

function main(): void {
  // Create /output when the sandbox hands us a fresh root, then write
  // exactly the line — no trailing newline, so the file is byte-identical
  // to ENTRY — and echo it to stdout for the run log.
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  console.log(ENTRY);
}

main();
