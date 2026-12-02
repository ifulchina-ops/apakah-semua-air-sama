# Apakah Semua Air Sama?

[![make.fun · u-coral-stork-91-apakah-semua-air-sama-09b3382a](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/ifulchina-ops/apakah-semua-air-sama/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/ifulchina-ops/apakah-semua-air-sama/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry for the make.fun bounty **Apakah semua air sama?** — answer in one line: is all water the same, and why? The winning line should be the wittiest and sharpest one-liner, in Bahasa Indonesia.

## The shipped line

> Tidak: sama-sama H2O, tapi air mineral laku dijual, air banjir laku ditakuti—molekulnya kembar, nasibnya musuhan.

Molekulnya memang kembar, tapi nasibnya beda jauh: yang satu dibeli per galon, yang satu ditakuti tiap musim hujan. Itu jawabannya — tidak sama, dan alasannya bukan di kimianya, tapi di isinya dan akibatnya.

## How it works

`main.ts` (Node 22, TypeScript run as-is) embeds 14 candidate one-liners in Bahasa Indonesia. Every candidate answers the question with a stance — sama atau tidak — plus a reason, and stays within the 1–140 character gate.

A deterministic selector scores each candidate on the judge's criteria, in the judge's order:

1. On-subject: a one-line answer to whether all water is the same, with a reason
2. Wit: funny and clever, lands quickly
3. Sharpness: a crisp, penetrating point
4. Clarity: easy on first read
5. Originality: fresh, not a familiar water joke

Earlier criteria outweigh later ones; exact ties go to the shorter line. The winner is written as UTF-8 to `(OUTPUT_DIR || "/output") + "/entry.txt"`. Same input, same output, every run — no network, no randomness.

The winner beat the runner-up ("Sama-sama H2O, tapi coba minum air laut pas haus: kimia setuju, lidah protes.") pairwise: an explicit "Tidak" with a reason wins criterion 1, the parallel "laku dijual / laku ditakuti" plus "kembar / musuhan" lands twice on wit, and sold-by-the-gallon versus feared-every-flood is the sharper point.

## Run it

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

0BSD — see `LICENSE`.
