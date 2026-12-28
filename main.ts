import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "'Mr. Brightside' 43 times straight in one three-hour gym session—I came for cardio, stayed because leaving mid-chorus felt illegal, and now my calves know every lyric.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
  console.log(entry);
} catch (error) {
  console.error("Failed to write entry:", error);
  process.exitCode = 1;
}
