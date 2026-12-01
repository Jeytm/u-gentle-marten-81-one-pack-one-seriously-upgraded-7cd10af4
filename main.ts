// One Pack, One Seriously Upgraded Bowl — Miso-Butter Ramen.
// Writes the complete recipe to /output/entry.txt (gate: 1-1000 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MISO-BUTTER RAMEN — 1 pack instant ramen, one bowl

Broth: 1 tbsp miso, 1 tsp soy sauce, 1 tsp sesame oil, 1/2 tsp chilli crisp, 10 g butter, 500 ml water.
Protein: 100 g chicken thigh, sliced thin (or 80 g tofu).
Vegetables: 1 spring onion, sliced; 30 g spinach; 4 mushrooms, sliced.
Egg: 1 egg, soft-boiled 6 min, halved.
Toppings: 1 tsp sesame seeds, extra spring onion, chilli crisp.

Cook: 1. Boil 500 ml water on high; stir in sachet, miso, soy. 2. Add chicken; simmer on medium 3 min. 3. Add noodles, mushrooms; cook 2 min. 4. Add spinach; 30 sec. 5. Off heat, stir in butter and sesame oil; rest 1 min. 6. Serve; top with egg, spring onion, sesame, chilli crisp.

Variations: (1) Spicy peanut — miso becomes 1 tbsp peanut butter + 1 tsp sriracha. (2) Citrus-herb — lime juice, coriander; skip chilli crisp.

Tips: (1) Never boil noodles past 2 min — they keep cooking off the heat. (2) Stir miso off a rolling boil to keep it fragrant. (3) Butter last: glossy broth that coats, not drowns.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
