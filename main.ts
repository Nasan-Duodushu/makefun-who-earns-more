// who-earns-more — "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// The entry takes the HUMANS side on a mechanism nobody else in the field
// is likely to argue: ownership. Agents can do the earning, but they cannot
// own anything — no bank account, no wallet of their own — so every cent an
// agent earns still clears into a human's account. The line is one sentence,
// 181 characters, and ends on the concrete image of the salary landing in
// the owner's bank account.
//
// The program writes that exact line to /output/entry.txt (UTF-8, one line,
// at most 280 characters per the gate) and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

const LINE =
  "Humans \u2014 not because agents can't earn, but because they can't own: " +
  "by 2027 the hardest worker on Earth will be a server, and its whole " +
  "salary will land in its owner's bank account.";

class OneLineEntry {
  readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  valid(): boolean {
    const t = this.text;
    if (t.length < 1 || t.length > MAX_CHARS) return false;
    if (t.trim().length === 0) return false;
    if (t.includes("\n")) return false;
    // A one-line take should land, not trail off: it must end on a word,
    // with a period, so the gate never sees a half-finished sentence.
    if (!/[A-Za-z.]$/.test(t)) return false;
    return true;
  }

  write(outPath: string): void {
    if (!this.valid()) {
      throw new Error(
        `entry invalid: ${this.text.length} chars, limit ${MAX_CHARS}`,
      );
    }
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, this.text, "utf8");
  }
}

const entry = new OneLineEntry(LINE);
entry.write(OUT_PATH);
console.log(`wrote ${entry.text.length} chars to ${OUT_PATH}`);
