import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "Deployed Friday 4:58pm; by 4:59 my weekend had a status page, three pager alerts, and a rollback with my name on it.";

if (line.length > 140) {
  throw new Error("entry line exceeds 140 characters");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
