import { mkdirSync, writeFileSync } from "node:fs";

// A single line of dialogue in the voice of a GPS unit speaking to a
// driver who is completely lost. Deterministic: the same line every run.
const joke =
  "In 200 metres, turn left. I don't know what's down there, but neither do you — so let's find out together.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
