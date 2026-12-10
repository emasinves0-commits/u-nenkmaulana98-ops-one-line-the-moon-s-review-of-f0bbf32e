import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The Moon's review of Earth: one line, at most 140 characters.
// The Moon is receding from Earth by about 3.8 centimetres a year,
// so the review frames four billion years of watching as the
// slowest breakup on record: a concrete, Moon-specific fact
// carrying the emotional sting.
const ENTRY =
  "I drift 3.8 centimetres further from you every year. Four billion years in, this is the slowest breakup on record.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry length ${line.length} outside 1..140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output"
  );
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // The sealed gate reads entry.txt as UTF-8 text of 1..140 characters;
  // write the line verbatim with no trailing newline so the file content
  // is exactly the reviewed line.
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
}

main();
