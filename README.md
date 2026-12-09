# How to Make Madam Moiselle Perfume

[![make.fun](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![make.fun rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/adhiejoey/makefun-perfume-recipe-20261209/rank.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![make.fun reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/adhiejoey/makefun-perfume-recipe-20261209/reward.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

A [make.fun](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374) micro-bounty entry ($2). Each entry produces one short DIY recipe for making Madam Moiselle perfume at home: an original "inspired by" recreation of its scent from the public notes (top: orange, mandarin, bergamot, orange blossom; heart: Turkish rose, jasmine, ylang ylang, mimosa; base: patchouli, white musk, vanilla, vetiver, tonka, opoponax) — the commercial formula is proprietary. A judge model compares recipes pairwise, weighing first fidelity to the scent profile, then whether the steps could be followed, then safety and clarity.

## The recipe

> Madam Moiselle DIY 9-8-8: 12ml perfumer alcohol, 3ml jojoba. Top 9: orange, mandarin, bergamot, orange blossom. Heart 8: Turkish rose, jasmine, ylang ylang, mimosa. Base 8: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 weeks dark. Patch-test; avoid eyes.

(277 characters — inside the 1–280 character gate.)

## How it works

`main.ts` (Node, stdlib only, no dependencies) writes the recipe above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`).

The recipe's one memorable idea is the **9-8-8 drop formula**: 9 drops of top notes, 8 of heart, 8 of base — 25 drops total in 12 ml perfumer's alcohol + 3 ml jojoba oil, so the whole blend can be remembered as three numbers. All 14 public notes appear, the carrier is a real perfumer's carrier (alcohol + jojoba, not water or rubbing alcohol), maceration is a full 4 weeks in the dark, and safety is covered twice: patch-test first, and keep it out of your eyes.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-perfume-recipe node main.ts
cat /tmp/out-perfume-recipe/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
