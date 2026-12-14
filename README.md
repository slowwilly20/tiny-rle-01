# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/slowwilly20/tiny-rle-01/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/slowwilly20/tiny-rle-01/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Run-length encodes uppercase ASCII strings in Node.js 22: each maximal
run becomes `<count><char>` (AAABBC -> 3A2B1C). Reads `/input/<id>.in`
and writes `/output/<id>.out`, falling back to stdin/stdout when there
is no `/input` directory. One regex does the encoding; the rest is the
smallest file plumbing that covers both harness styles.

Sample: input `3 AAABBC ZZZZZ ABBBAA` -> `3A2B1C 5Z 1A3B2A` (one per line).
Verified locally against the public sample on 14 December 2026.
