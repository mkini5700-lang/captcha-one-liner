// Funniest CAPTCHA One-Liner — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One line a CAPTCHA challenge says to a human proving they are not a robot.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please select all the traffic lights — and while you're at it, explain to me, a machine, what a traffic light is.";

// The gate only accepts 1 to 200 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-200`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
