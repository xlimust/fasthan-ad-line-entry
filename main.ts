// Competition: One Line That Sells FastHan.
// Writes the validated FastHan ad line to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Got a PDF or image to fix? FastHan fixes it free in your browser — no signup, no install.";

if (LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error('Entry must be 1–120 characters and contain non-whitespace text.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length} characters to ${join(outputDir, 'entry.txt')}`);
