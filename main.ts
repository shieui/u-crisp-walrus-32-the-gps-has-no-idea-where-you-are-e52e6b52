import { mkdirSync, writeFileSync } from "node:fs";

// A single line of dialogue in the voice of a GPS unit speaking to a
// driver who is completely lost. Deterministic: the same line every run.
const joke =
  "In 200 metres, turn left. I don't know what's down there, but neither do you — so let's find out together.";

// Validation guard: the entry must be a single non-blank line of 1–200
// characters. Fail loudly instead of writing an invalid entry.
if (
  joke.length < 1 ||
  joke.length > 200 ||
  joke.includes("\n") ||
  joke.trim().length === 0
) {
  console.error("invalid entry line: must be 1-200 chars, a single line, and non-blank");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
