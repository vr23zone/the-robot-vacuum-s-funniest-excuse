import { mkdirSync, writeFileSync } from "node:fs";

// The robot vacuum's funniest excuse for missing a spot.
const ENTRY =
  "I vacuumed it twice and the dust came back. We're in a situationship now, and I'm respecting its boundaries.";

// Write the excuse to /output/entry.txt with no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
