// SPDX-License-Identifier: MIT
// One-sentence excuse from the keys that locked themselves inside.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "In our defense, we were napping in your coat pocket when the latch clicked, so rescuing you and the melting ice cream felt like the spare key's job.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
