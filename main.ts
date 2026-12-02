import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — v2 entry.
// One sales line, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is assembled from labeled beats so each beat can be
// checked on its own; the joined text is the entry, unchanged.
const BEATS = [
  "Your iceberg is melting, sir — ",
  "so I'm not selling you ice, ",
  "I'm selling you the last freezer on the continent, ",
  "and the ice comes free.",
];
const LINE = BEATS.join("");

function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
