import { mkdirSync, writeFileSync } from "node:fs";

// The judged text is the self-contained Node.js 22 program below:
// stdin JSON array in, first record per id kept, survivors sorted
// by ascending numeric id, JSON array out, all fields preserved.
const entryText = `// JSON cleanup — Node.js 22, standard library only. Keep the
// first record per id, sort by ascending numeric id, stdin to stdout.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0 /* stdin */, "utf8"));

// One O(n) pass: store an id only on first sight, so later
// duplicates drop out even when their other fields differ.
const firstRecordById = new Map();
for (const record of records) {
  if (!firstRecordById.has(record.id)) {
    firstRecordById.set(record.id, record);
  }
}

// "<" / ">" (not subtraction, not string order) keeps negative
// and large safe-integer ids exact; sorting k survivors is
// O(k log k). Empty input leaves an empty Map, hence "[]".
const cleanedRecords = [...firstRecordById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Records are untouched, so every field survives; write
// exactly the JSON array, with no extra output.
process.stdout.write(JSON.stringify(cleanedRecords));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
