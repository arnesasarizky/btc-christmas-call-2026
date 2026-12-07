// Christmas Day Bitcoin Call — deterministic entry generator.
// Writes the BTC Christmas Day 2026 forecast to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). No dependencies.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Bitcoin trades $48,300 on 7 December, up 10% in a day and 15% off the $42,000 low printed on 4 December, when a leverage flush knocked it from $53,000 in under 24 hours. The snapback, not the crash, is the signal: forced sellers are out, spot absorbed the dip, and the April 2024 halving still caps new supply at 450 BTC a day while year-end tax-loss selling fades. The risk is a second flush if funding turns deeply negative again or spot ETF flows reverse for several straight sessions. Call: $52,000 on Christmas Day, range $46,000-$56,000, confidence 55%. Wrong if BTC closes a day below $44,000 before 20 December.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry length ${text.length} outside 1-800 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
}

function main(): void {
  validate(ENTRY_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_TEXT, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY_TEXT) {
    throw new Error("written entry.txt does not match expected text");
  }
  console.log(`wrote ${outPath} (${ENTRY_TEXT.length} chars)`);
}

main();
