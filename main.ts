import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "New at Tony's: the 'Fridge Clean-Out' pizza — anchovies, gummy bears, and pickle juice from 2019. It's the only pizza that comes with a waiver.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Keep the script location resolvable for any future asset lookups.
void dirname(fileURLToPath(import.meta.url));
