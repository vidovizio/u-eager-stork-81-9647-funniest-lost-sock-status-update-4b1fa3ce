import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE = 'Update: Inside a taxidermied owl. It hoots at 3am. I wanted wisdom, not this version.';

function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeEntryAtomic(outputDir: string, content: string): string {
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, content, 'utf8');
  return outputPath;
}

function readBackAndVerify(outputPath: string, expected: string): number {
  const actual = readFileSync(outputPath, 'utf8');
  if (actual !== expected) {
    throw new Error('Self-check failed: written content does not match constant');
  }
  return expected.length;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureOutputDir(outputDir);
const entryPath = writeEntryAtomic(outputDir, ENTRY_LINE);
const charCount = readBackAndVerify(entryPath, ENTRY_LINE);
console.error(`Character count: ${charCount}`);