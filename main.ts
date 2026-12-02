import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — v2 entry.
// One sales line, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Four labeled parts (hook, pivot, offer, kicker) joined in order;
// the joined text is the entry, unchanged.
// The line is assembled from labeled parts so each part can be
// checked on its own; the joined text is the entry, unchanged.
const HOOK = "Your iceberg is melting, sir — ";
const PIVOT = "so I'm not selling you ice, ";
const OFFER = "I'm selling you the last freezer on the continent, ";
const KICKER = "and the ice comes free.";
const LINE = HOOK + PIVOT + OFFER + KICKER;

const OUTPUT_FILE = "entry.txt";

function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, OUTPUT_FILE), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
