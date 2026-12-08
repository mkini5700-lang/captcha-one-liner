// Funniest CAPTCHA One-Liner — a make.fun entry.
//
// The joke is told in the machine's own voice: a CAPTCHA that politely
// demands proof of humanity while admitting it has no idea what a
// traffic light is. The program writes that one line to entry.txt
// inside /output, or inside $MAKEFUN_OUTPUT_DIR when that is set.
//
// Run it: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_NAME = "entry.txt";

const LINE =
  "Please select all the traffic lights — and while you're at it, explain to me, a machine, what a traffic light is.";

function checkLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`line is ${length} characters, not ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line, no line breaks");
  }
}

function writeEntry(): string {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_NAME);
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt was written incompletely");
  }
  return target;
}

writeEntry();
