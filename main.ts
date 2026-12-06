// one-line-2027: a single bold, checkable prediction about Bitcoin and AI
// in 2027. The line, and only the line, is written to entry.txt.
// Deterministic, no network, Node 22 stdlib only.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
// Count by Unicode code point, not raw UTF-16 length: the gate counts
// characters a reader sees, and a surrogate pair is one character, so
// [...LINE].length is the honest count. Also reject control characters,
// which are invisible in the entry and would make the published line
// differ from what the judge reads.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) die(`line is ${chars} characters, must be 1-180`);
if (LINE.trim().length === 0) die("line is only white space");
if (/[\u0000-\u001f\u007f]/.test(LINE)) die("line must not contain control characters");
for (const word of ["Bitcoin", "AI", "2027"]) {
  if (!LINE.includes(word)) die(`line must name ${word}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const txtPath = join(outDir, "entry.txt");
writeFileSync(txtPath, `${LINE}\n`, "utf8");
// Read back what was written and compare byte for byte: a partial or
// corrupted write must fail loudly here instead of shipping a bad entry.
if (readFileSync(txtPath, "utf8") !== `${LINE}\n`) die("read-back mismatch after writing entry");
chmodSync(txtPath, 0o644);
console.log(LINE);
console.log(`wrote ${txtPath} (${chars} characters + newline)`);
