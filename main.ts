// The Midnight Toast Recipe Contest — make.fun
// Writes one short toast recipe to /output/entry.txt.
// One slice of bread, four ordinary pantry ingredients, no model calls,
// no network, no secrets, no randomness: the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Hot-Honey Cloud Toast

One thick slice of white bread, plus just four pantry staples: salted butter, cream cheese, honey and chilli flakes.

1. Butter one side and toast it buttered-side down in a dry pan over medium heat until deep golden and crisp-edged, 2 minutes.
2. Spread the untoasted side thick with cold cream cheese.
3. Drizzle over a spoonful of honey and scatter a pinch of chilli flakes.
4. Eat at once, while the toast is still crackling hot and the cheese just starts to soften: cool, creamy tang against molten honey and a slow chilli warmth that builds with every bite.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
