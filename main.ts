// How to Make Madam Moiselle Perfume — make.fun micro-bounty entry.
// Writes one short DIY "inspired by" recipe (<=280 chars) to entry.txt.
// Node stdlib only; no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Madam Moiselle DIY 9-8-8: 12ml perfumer alcohol, 3ml jojoba. Top 9: orange, mandarin, bergamot, orange blossom. Heart 8: Turkish rose, jasmine, ylang ylang, mimosa. Base 8: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 weeks dark. Patch-test; avoid eyes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
