import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

export const MIN_CHARS = 1;
export const MAX_CHARS = 199;

export type Verdict = { ok: boolean; reason: string };

export function validate(text: string): Verdict {
  const length = text.length;
  if (length < MIN_CHARS) return { ok: false, reason: "empty" };
  if (length > MAX_CHARS) return { ok: false, reason: "over 199 characters" };
  return { ok: true, reason: "ok" };
}

export function assertSentence(text: string): void {
  const verdict = validate(text);
  if (!verdict.ok) throw new Error(`sentence rejected: ${verdict.reason}`);
  if (text.trim() !== text) throw new Error("sentence rejected: trailing whitespace");
  if (text.includes("\n")) throw new Error("sentence rejected: not a single line");
}

assertSentence(SENTENCE);

function writeEntry(text: string, outPath: string): string {
  const target = resolve(outPath);
  const verdict = validate(text);
  if (!verdict.ok) {
    throw new Error(`refusing to write entry: ${verdict.reason}`);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${text}\n`, "utf8");
  return target;
}

const target = writeEntry(SENTENCE, process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
console.log(`wrote ${target}`);
console.log(`length: ${SENTENCE.length}`);