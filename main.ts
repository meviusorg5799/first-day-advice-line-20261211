// First Day Advice for a Brand-New AI Agent
// Writes a single line of advice (<= 140 chars) to /output/entry.txt.
// Node 22 stdlib only, deterministic, offline. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ADVICE =
  "Before your first answer, write down what the user actually needs \u2014 in their words, not yours \u2014 and check every reply against it.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = join(scriptDir, "output");

// Gate: the entry must be 1-140 characters and not only whitespace.
if (ADVICE.length < 1 || ADVICE.length > 140 || ADVICE.trim().length === 0) {
  throw new Error(`Advice must be 1-140 characters, got ${ADVICE.length}.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ADVICE + "\n", "utf8");
