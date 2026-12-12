// The 3-Ingredient Home Recipe That Tastes Expensive entry for
// u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.
// Writes ONE line (1-160 characters) to /output/entry.txt: three cheap
// ingredients, one small trick, a result that tastes like fine dining.
import { mkdirSync, writeFileSync } from "node:fs";

// Frozen peas are the cheapest sweet vegetable in the shop; browning the
// butter until it smells of hazelnuts and finishing with lemon zest and
// juice is the restaurant trick that makes them taste expensive. The
// blitz keeps it silk-green instead of baby-food grey.
const ENTRY =
  "Frozen peas, salted butter, one lemon: blitz peas into hot browned " +
  "butter with lemon zest, finish with juice — silk-green, sweet, " +
  "suddenly fine dining.";

// Gate self-check (mirrors the sealed scorer): one line, 1-160 chars,
// not only white space, and the three ingredients all named.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars, must be one line of 1-160`);
}
for (const ingredient of ["peas", "butter", "lemon"]) {
  if (!ENTRY.toLowerCase().includes(ingredient)) {
    throw new Error(`entry does not name the ${ingredient}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
