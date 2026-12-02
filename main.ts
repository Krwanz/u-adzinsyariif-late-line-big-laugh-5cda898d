// Late Line, Big Laugh — a make.fun entry.
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Node 22, no dependencies. Deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a GPS error sends the speaker back to a job they already
// left — and the punchline is that going back briefly felt like moving up.
// Deadpan, believable (sat-navs do misroute), and the twist lands in the
// line itself, with no setup the boss has to be told twice.
const LINE =
  "My GPS took me to the office I quit in 2019, and for a moment it felt like a promotion.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
