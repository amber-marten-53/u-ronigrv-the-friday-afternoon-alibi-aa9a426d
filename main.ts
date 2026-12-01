import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A fixed line: no model calls, clock, randomness, or external data.
const entry =
  "I broke production at 4:59 Friday. I opened a ticket for Monday; your out-of-office sounded like approval.";

const characters = [...entry].length;
if (characters < 1 || characters > 160 || !entry.trim() || /[\r\n]/u.test(entry)) {
  throw new Error("The entry must be one nonblank line of 1 to 160 characters.");
}

// With no arguments the competition's exact output path is used.
const outputDirectory = process.argv[2] ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
