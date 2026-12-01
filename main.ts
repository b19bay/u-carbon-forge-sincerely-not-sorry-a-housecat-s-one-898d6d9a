// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes one single sentence: the apology a housecat gives after knocking
// a full cup of coffee onto a keyboard, with no genuine regret anywhere in it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am sorry the coffee is on your keyboard, but you left a warm drink on the only flat surface in the house that is not already mine, and I have never once apologised for gravity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate: ${LINE.length} chars`);
}
if (LINE !== LINE.trim() || !/^[A-Z].*\.$/.test(LINE) || LINE.split(".").length !== 2) {
  throw new Error("entry line must be one single sentence with no trailing newline");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
