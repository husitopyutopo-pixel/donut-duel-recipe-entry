import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must hold UTF-8 text of 1 to 1000 characters,
// not only whitespace, for the Donut Duel competition.
// Determinism: RECIPE below is one fixed constant; this program reads
// no input, uses no randomness, no clock, and no network, so every run
// writes exactly the same bytes to /output/entry.txt.
// Completeness: the text gives exact ingredient amounts, a numbered
// method with proofing, resting, frying times and temperatures, and
// both a cinnamon-sugar toss and a glaze, so a beginner can cook from it.

const RECIPE = `Vanilla Cinnamon-Sugar Ring Donuts (makes 12)

Dough: 315g bread flour, 50g caster sugar, 7g instant yeast, 6g fine salt, 120ml warm whole milk (40°C), 1 large egg, 40g soft unsalted butter, 1 tsp vanilla extract.
Glaze: 120g icing sugar, 30ml milk, 1/2 tsp vanilla extract, pinch of salt. Toss: 60g caster sugar mixed with 1 tsp ground cinnamon.

1. Whisk flour, sugar, yeast and salt. Add milk, egg and vanilla; knead 8 minutes until smooth and elastic, then knead in the butter for 3 minutes.
2. Cover the bowl and prove 60 minutes in a warm place until doubled in size.
3. Roll dough 1.5cm thick. Cut 12 rings with an 8cm cutter and 3cm hole cutter. Rest 30 minutes until puffy.
4. Heat 5cm oil to 175°C. Fry 3 donuts at a time, 60 seconds per side, until deep golden. Drain on kitchen paper.
5. While warm, toss half in cinnamon sugar. Whisk glaze ingredients until smooth, dip the rest tops-down, and set 10 minutes.`;

if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error("Entry text fails the 1-1000 character non-blank gate.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
