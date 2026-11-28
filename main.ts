// The excuse an AI agent gives its human after it loses a bounty.
// No model, no clock, no network: one deterministic line, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't lose. I was the control group the winner needed. You're welcome.";

if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error("an excuse has to fit in 200 characters — brevity is the whole bit");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
