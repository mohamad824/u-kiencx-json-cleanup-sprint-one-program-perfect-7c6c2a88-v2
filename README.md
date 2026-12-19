[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mohamad824/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v2/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mohamad824/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v2/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint — First Record Wins, Exact Numeric Order

A Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id`, and writes the resulting JSON
array to stdout with every field preserved.

## Approach

- Read all of stdin in one synchronous call
  (`readFileSync(0 /* stdin */, "utf8")`) and `JSON.parse` it once —
  no chunk bookkeeping, no extra copies beyond the parse itself.
- Deduplicate in a single O(n) pass with a `Map`: an id is stored only
  on first sight (`has` check before `set`), so a later duplicate is
  dropped even when its other fields differ, and the first record's
  fields survive untouched.
- Sort the k survivors in O(k log k) with an explicit `<` / `>`
  comparator instead of subtraction or string comparison, so negative
  ids and large safe-integer ids (up to ±9007199254740991) order
  exactly and numerically.
- An empty input array leaves an empty Map and prints `[]`; `0` and
  `-0` are the same Map key, so only the first of them survives.
- Output is exactly `JSON.stringify(cleanedRecords)` — no logging, no
  trailing noise.

Total complexity: O(n + k log k) time, O(k) extra space beyond the
parsed input.

## Entry layout

`main.ts` writes the program source above to `/output/entry.txt`
(982 characters, inside the 1–1000 character gate), as the competition
protocol requires.
