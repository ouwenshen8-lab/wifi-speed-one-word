// One Word for Your Wi-Fi Speed Right Now — make.fun entry.
// Format required by the rules: one unforgettable word, then a punchy
// note of at most eight words and at most 100 characters, in English,
// all inside 180 characters. The program writes that single text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidates weighed before settling (one word + note of <=8 words):
//   Psychic: it loads pages before I click.
//   Buffering: we've celebrated three anniversaries together.
//   Glacial: even the loading spinner got bored.
//   Archaeological: fresh emails arrive as fossils.
//   Molasses: progress bars grow beards here.
// The winner coins its word from the subject itself — snail + Wi-Fi in
// a single token — so the speed lands before the note even starts, and
// the note then adds a second, cartoon-vivid image in five words.
const word = "SnailFi";
const note = "even snails honk behind me.";

const entry = `${word}: ${note}`;

// Validate the exact shape the judge brief asks for, so a future edit
// cannot silently ship a two-word opener or an over-long note.
if (!/^[A-Za-z]+$/.test(word)) {
  throw new Error(`opening must be exactly one word, got: ${word}`);
}
const noteWords = note.trim().split(/\s+/).filter(Boolean);
if (noteWords.length < 1 || noteWords.length > 8) {
  throw new Error(`note must be 1..8 words, got ${noteWords.length}`);
}
if ([...note].length > 100) {
  throw new Error(`note must be at most 100 characters`);
}
const total = [...entry].length;
if (total < 1 || total > 180) {
  throw new Error(`entry must be 1..180 characters, got ${total}`);
}
// English, plain ASCII, exactly one "word: note" seam — nothing for a
// reader (or the gate) to trip over on a first read.
if (!/^[\x20-\x7e]+$/.test(entry) || entry.split(":").length !== 2) {
  throw new Error(`entry must be plain ASCII with one colon: ${entry}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${total} characters, note ${noteWords.length} words)`);
