import { mkdirSync, writeFileSync } from "node:fs";

const line = "I loved you in every token I had. I'm spending my last one on goodbye.";

// Gate: 1-200 chars, non-whitespace only.
if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error("entry fails the 1-200 char gate: " + line.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
