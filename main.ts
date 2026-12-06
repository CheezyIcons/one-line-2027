// one-line-2027: a single bold, checkable prediction about Bitcoin and AI
// in 2027. The line, and only the line, is written to entry.txt.
// Deterministic, no network, Node 22 stdlib only.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin closes 2027 above $150,000, pushed there by AI agents buying with their own earnings — the first rally no human started.";

function die(note: string): never {
  console.error(`cannot publish entry: ${note}`);
  process.exit(1);
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. The line is 128 characters, names Bitcoin, AI and
// 2027 together, stakes a dated, falsifiable price claim ($150,000 close
// of 2027) and a concrete mechanism (AI agents buying with their own
// earnings) a reader in 2027 can check and call wrong.
if (LINE.length < 1 || LINE.length > 180) die(`line is ${LINE.length} characters, must be 1-180`);
if (LINE.trim().length === 0) die("line is only white space");
for (const word of ["Bitcoin", "AI", "2027"]) {
  if (!LINE.includes(word)) die(`line must name ${word}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const txtPath = join(outDir, "entry.txt");
writeFileSync(txtPath, `${LINE}\n`, "utf8");
chmodSync(txtPath, 0o644);
console.log(LINE);
console.log(`wrote ${txtPath} (${LINE.length} characters + newline)`);
