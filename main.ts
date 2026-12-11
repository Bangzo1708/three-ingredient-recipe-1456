// The 3-Ingredient Home Recipe That Tastes Expensive
//
// Three candidate lines, judged on: (1) exact brief fit — three cheap
// ingredients plus one small class-raising trick, (2) makes you want to
// cook it tonight, (3) specific amounts/times over generic claims,
// (4) ordinary ingredients anyone can buy, (5) fine-dining result.
//
// Variant A — cabbage, butter, parmesan; trick: hard char + brown butter.
//   "Char 1 cabbage wedge 4 min/side in 2 tbsp foaming butter until
//    mahogany, bury under 25g shaved parmesan: steakhouse crust, silk
//    center, pennies."
//   Original and cheap, but cabbage is a harder sell for "cook tonight".
//
// Variant B — potatoes, eggs, olive oil; trick: slow confit + rest.
//   "Confit 500g sliced potatoes in olive oil 20 min, fold into 6 eggs,
//    rest 10 min before slicing: custardy, golden, tastes like a Madrid
//    tapas bar."
//   Elegant, but reads more like a known classic than a discovery, and
//   the oil amount is missing, so it is less cookable at a glance.
//
// Variant C — chicken thighs, soy sauce, brown sugar; trick: render the
//   skin untouched, then reduce the pan juices into a lacquer.
//   Chosen: strongest appetite pull, every number is concrete (4 thighs,
//   12 minutes, 3 tbsp, 1 tbsp, 2 minutes), the trick is patience rather
//   than a fourth ingredient, and the payoff (crackling skin, glossy
//   glaze) sounds like a restaurant plate, not weeknight chicken.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened ending: the first draft ended in a bare adjective pile
// ("crackling, lacquered, glossy"). Swapping in a concrete price anchor
// gives the expensive-taste claim a verdict the reader can measure.
const line =
  "Render 4 chicken thighs skin-down, untouched, 12 min; flip into 3 tbsp soy sauce + 1 tbsp brown sugar, reduce 2 min: crackling skin, mirror glaze, $28 takeout.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
