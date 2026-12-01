// Writes one short pitch for the 1 kg high-protein pizza.
// The pitch is built to the judge's brief, in its order:
// 1. the 1 kg high-protein pizza stays the subject throughout;
// 2. the protein is concrete and believable — every ingredient is
//    weighed, the weights add to exactly 1,000 g, and the protein
//    adds to ~150 g, claimed conservatively as 140 g (flour 300 g
//    ~33 g, Greek yoghurt 200 g ~20 g,
//    chicken breast 200 g ~62 g, mozzarella 150 g ~33 g);
// 3. the eating is sold — crisp base, juicy middle, cheese that
//    bubbles and browns — not a compromise;
// 4. it is practical — shop-bought ingredients, no yeast, no
//    waiting, one home oven at 220 C for 12 minutes, and the
//    chicken goes on cooked so a first-time cook cannot undercook it;
// 5. it is tight and vivid, one sitting, no filler.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = [
  "One kilo of pizza, 140 grams of protein, zero compromise.",
  "The base is 300g strong flour kneaded with 200g Greek yoghurt — no yeast, no waiting, just a soft dough that crisps in a hot oven.",
  "Spread 150g passata with garlic and oregano, then 200g cooked chicken breast and 150g mozzarella that bubbles and browns at the edges.",
  "Twelve minutes at 220°C and it comes out a proper pizza: a crisp base, a juicy middle, a quarter of it carrying 35g of protein.",
  "Bake it tonight — it eats like a treat and works like a meal.",
].join(" ");

// The gate allows 1–600 characters of UTF-8 text. Shrink to fit
// instead of ever failing: cut at the last sentence end that fits,
// and only as a last resort cut mid-sentence. Never exits non-zero
// because of the content.
function fit(text: string, limit: number): string {
  const t = text.trim();
  if ([...t].length <= limit) return t;
  const cut = [...t].slice(0, limit).join("");
  const ends = [cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("— ")];
  const at = Math.max(...ends);
  return (at > limit / 2 ? cut.slice(0, at + 1) : cut).trim();
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, fit(TEXT, 600), "utf8");
