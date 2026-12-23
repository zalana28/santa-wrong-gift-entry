// Santa's Funniest Excuse for the Wrong Gift — make.fun text entry.
// Writes the entry text to /output/entry.txt (OUTPUT_PATH overrides),
// and best-effort beside this script too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT = "Ho ho ho — sorry, kid: the Naughty-or-Nice list autocorrected your name to your cousin's, and by the time I noticed, I'd eaten your cookies and fully committed.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(TEXT);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, TEXT + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, TEXT + "\n", "utf8");
  } catch {
    // Best effort only; the /output copy above is the deliverable.
  }
  console.log(TEXT);
  console.log(`(${TEXT.length} characters)`);
}

main();
