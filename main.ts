// make.fun entry: Rename the Planet
// One line: a funny new name for Mars, with the why in the same breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Renaming Mars 'The Landlord' \u2014 two moons, no breathable air, and the rent's still due.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
