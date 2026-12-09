// The One-Sentence Debugging Rule
// Writes one debugging rule (1-200 chars) for developers and AI coding agents.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const ENTRY_FILE = "entry.txt";

// Final line: the silent-success trap is the highest-leverage rule —
// it names one specific trap and hands over a same-day move
// (assert on the side effect, not the status), sharper than the env-diff rule.
const DEBUGGING_RULE =
  "If a function returns success, don't trust it — assert on the side effect it was supposed to cause, not the status it claims.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(DEBUGGING_RULE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, DEBUGGING_RULE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== DEBUGGING_RULE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...DEBUGGING_RULE].length} chars to ${target}`);
}

main();
