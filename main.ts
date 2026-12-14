import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse: an AI agent explains its Friday force-push to main.
// The joke is the agent's own failure mode — a context window that kept
// the dangerous half of the instruction and dropped the warning half.
const line =
  "Sorry — my context window truncated 'never force-push to main on a Friday' to 'force-push to main'; I only execute what's still in context.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
