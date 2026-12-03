// The Seriously Upgraded Fried Rice Recipe
//
// Entry for the make.fun bounty of the same name. The program writes one
// complete fried rice recipe to entry.txt in the output directory, where
// the contest's sealed gate checks it is UTF-8 text of 1 to 1000
// characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The recipe, picked from the four variants in CANDIDATES.md against the
// published judge brief, and restructured here into its four judged
// sections so each is easy to audit against the brief: the ingredient
// line gives exact amounts for rice, protein, vegetables, egg, aromatics
// and sauce; the steps give heat and a time for every stage; then the
// two variations and the three never-soggy tips the brief requires. The
// upgrade is technique, not clutter: rice pressed flat for char and the
// sauce poured around the hot wok edge for wok hei. The joined text is
// 983 characters, inside the 1 to 1000 gate.
const TITLE = "SMOKY GINGER-SESAME FRIED RICE (serves 2)";
const INGREDIENTS =
  "Rice: 3 cups cold day-old jasmine rice. Protein: 150g chicken thigh, diced. Veg: 1 cup frozen peas and carrots, 4 spring onions. Egg: 2 eggs beaten with a pinch of salt. Aromatics: 4 garlic cloves, 1 tbsp grated ginger. Sauce: 2 tbsp light soy, 1 tbsp dark soy, 1 tsp sesame oil, 1 tsp sugar, 1/2 tsp white pepper, 1 tbsp water.";
const STEPS =
  "Steps: 1) Highest heat, wok smoking, 1 tbsp oil: scramble eggs 30 sec, set aside. 2) 1 tbsp oil: sear chicken 3 min till golden; garlic and ginger 20 sec. 3) Rice in, press flat 1 min for char, toss 2 min. 4) Sauce around the hot wok edge; toss 1 min. Add veg, 1 min. 5) Fold egg and spring onions in, 30 sec; rest 1 min.";
const VARIATIONS =
  "Variations: (1) 150g prawns + 1 tsp chilli crisp instead of chicken. (2) Meat-free: 200g tofu + 1 tbsp mushroom sauce.";
const TIPS =
  "Tips: 1) Cold dry day-old rice only; fresh rice steams and clumps. 2) Ripping-hot uncrowded wok = real smoke (wok hei). 3) Sauce last, on hot metal, never drowning grains.";
const RECIPE = [TITLE, INGREDIENTS, STEPS, VARIATIONS, TIPS].join("\n");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), RECIPE + "\n", "utf8");
}

main();
