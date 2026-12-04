import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete recipe: a 10-minute, high-protein student breakfast
// cooked in a single pan from basic fridge staples.
const lines: string[] = [
  "Fridge-Raid Green Egg Smash (10 minutes, 1 pan)",
  "Serves 1. Protein: ~42g per serving.",
  "",
  "Ingredients",
  "- 3 eggs",
  "- 100g frozen peas and spinach",
  "- 100g Greek yogurt, divided",
  "- 30g grated cheddar",
  "- 1 thick slice wholemeal bread",
  "- 1 tsp oil; pinch each of salt, black pepper, chilli flakes",
  "",
];
lines.push(
  "Method",
  "1. Toast bread in a dry pan over medium heat, 1 min per side; plate it.",
  "2. Same pan: oil + frozen veg, 3 min stirring until hot and any water evaporates. Season with salt and pepper.",
  "3. Meanwhile whisk eggs with half the yogurt and a pinch of salt.",
  "4. Lower heat, pour eggs over veg. Stir slowly with a spatula, scraping the base, 2-3 min until soft, glossy curds form; remove before fully set.",
  "5. Fold in cheddar; rest 30 seconds to melt and finish cooking.",
  "6. Pile onto toast, dollop on remaining yogurt for creamy tang, scatter chilli and pepper. Eat now.",
  "",
);
lines.push(
  "Protein: eggs ~18g + yogurt ~10g + cheddar ~7g + bread/veg ~7g = ~42g.",
);

const text = lines.join("\n") + "\n";
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
