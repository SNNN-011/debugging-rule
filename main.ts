import { mkdirSync, writeFileSync } from "node:fs";

const RULE = "If a failed job reports success, distrust the green check — dump the raw response and the swallowed exception at the exact boundary where it went quiet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE + "\n", "utf8");
