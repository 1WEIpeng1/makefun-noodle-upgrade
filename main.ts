import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One complete instant-noodle upgrade recipe (993 chars, limit 1000).
const entry = `MISO-BUTTER RAMEN
BROTH: 500 ml water, soup sachet, 1 tbsp miso, 1 tsp soy sauce, 1 tsp sesame oil, 1 garlic clove, 1 cm ginger, 1 tsp chilli crisp.
PROTEIN: 1 egg, soft-boiled 6.5 min, halved; 60 g cooked chicken or 4 slices chashu pork.
VEG: 2 spring onions; a handful baby spinach; 50 g sweetcorn; 1 sheet nori.
TOPPINGS: 1 tsp sesame seeds, a knob of butter, chilli crisp.
METHOD (10 min, med-high): 1) Boil water; stir in sachet, miso, soy, garlic, ginger. 2) Add noodles; cook 3 min, loosening. 3) Stir in spinach, sweetcorn for last 30 sec. 4) Pour into warm bowl; top with egg, chicken, onions, nori, butter, sesame. 5) Drizzle sesame oil, chilli crisp. Eat at once.
VARIATIONS: (a) Tom yum: swap miso for tom yum paste, add lime. (b) Carbonara: drain noodles, toss with soup powder, 30 g cheese, raw egg off heat until glossy.
TIPS: (1) Never cook in plain water - the broth is the upgrade. (2) Warm the bowl so soup stays hot. (3) Egg last; eat within 5 min, before noodles go soggy.`;

// The gate accepts 1 to 1000 characters; refuse to write an over-long text.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} characters, limit 1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
