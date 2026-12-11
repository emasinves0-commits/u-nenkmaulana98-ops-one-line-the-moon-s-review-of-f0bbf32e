// Moon review entry (R29): writes the one-line review text to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "I pull your oceans twice a day, light your nights, and drift 3.8 centimetres a year. You left 96 bags and never called.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
const payload =
  entryText.length >= 1 && entryText.length <= 140 ? entryText : "";

writeFileSync(outPath, payload, "utf8");
chmodSync(outPath, 0o644);
