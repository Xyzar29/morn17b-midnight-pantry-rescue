// Midnight Pantry Rescue: one recipe card, written to MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output). Deterministic: same bytes every run, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = [
  "CRISPY TUNA AGLIO E OLIO — stale bread + tuna, rescued",
  "For 1 · 12 min · 1 pan, 1 pot",
  "",
  "YOU NEED: 90g spaghetti · 145g tuna in oil (keep oil) · 40g stale bread crumbs · 2 garlic cloves, sliced · 1/2 tsp chilli flakes · 1 tsp lemon/vinegar · salt, pepper",
  "",
  "COOK",
  "1. Boil pasta in 1L water + 10g salt (1 tbsp), 2 min short of packet time.",
  "2. Medium heat: fry crumbs in tuna oil 3-4 min, stir often, till deep gold. Plate; salt.",
  "3. Same pan, low heat + 1 tbsp oil: garlic + chilli 60-90 sec, pale gold only — brown = bitter.",
  "4. Drain pasta, save 200ml water. Into pan + 100ml; toss hard 60 sec till glossy, not soupy.",
  "5. Off heat: fold in tuna (half mashed, half chunky), lemon, pepper. Taste: salty, bright, hot.",
  "6. Bowl, shower crumbs over, eat now.",
  "",
  "PRO TIP: Crumbs are the dish, not garnish. Fry in tuna oil, add last at the table: in the pan they sog in 30 sec; on top, shatter-crisp on silky pasta. No tuna? Fried egg, yolk broken over, works too.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card, "utf8");
console.log(`wrote ${card.length} chars to ${join(outDir, "entry.txt")}`);
