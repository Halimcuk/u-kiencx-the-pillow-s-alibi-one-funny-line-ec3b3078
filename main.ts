// The Pillow's Alibi: One Funny Line
// Writes one funny line, spoken by a pillow defending itself for making
// its owner late, to entry.txt in the output directory. The gate accepts
// 1-160 UTF-8 characters; the line below is 143. The output directory is
// only written into, never removed or recreated.

import { accessSync, constants, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Wrong pillow: I was demoted under your knees in March. The one under your head heard you say 'five more minutes' eleven times and said nothing.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160 || LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error(`entry line must be 1-160 characters, got ${chars}`);
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
