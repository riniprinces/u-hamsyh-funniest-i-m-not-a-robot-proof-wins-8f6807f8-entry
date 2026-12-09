import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, at most 25 words, proving a human wrote it.
// Concrete human details an AI cannot claim: flinching at its own hiccups,
// apologizing to furniture, crying over toast landing butter-side down.
const CONFIG = {
  line: "I still flinch at my own hiccups, apologize to furniture I bump into, and once cried because my toast landed butter-side down.",
  outputPath: "/output/entry.txt",
  maxWords: 25,
  maxChars: 250,
};

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function sentenceCount(text: string): number {
  return (text.match(/[.!?]/g) ?? []).length;
}

function validate(text: string): void {
  const words = wordCount(text);
  const chars = text.length;
  const sentences = sentenceCount(text);
  if (words > CONFIG.maxWords) {
    throw new Error(`Line has ${words} words, over the ${CONFIG.maxWords} limit.`);
  }
  if (chars < 1 || chars > CONFIG.maxChars) {
    throw new Error(`Line has ${chars} characters, outside the 1-${CONFIG.maxChars} range.`);
  }
  if (sentences !== 1) {
    throw new Error(`Line must be exactly one sentence, found ${sentences}.`);
  }
  if (text.trim() !== text) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
}

function main(): void {
  const line = CONFIG.line;
  validate(line);
  mkdirSync(dirname(CONFIG.outputPath), { recursive: true });
  writeFileSync(CONFIG.outputPath, line + "\n", "utf8");
  console.log(
    `Wrote ${CONFIG.outputPath} (${wordCount(line)} words, ${line.length} chars, 1 sentence).`,
  );
}

main();
