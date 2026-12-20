// thinking: Excuse first, so open with an innocent mission (guarding the cookie) rather than a confession.
// thinking: The twist should land fast: guard duty becomes an interrogation, and eating it is destroying evidence.
// thinking: Keep it family-friendly, specific, and well under 120 chars for timing.
// thinking_revised: "crumbled" does double duty (cookie + suspect) and "evidence was delicious" is the punchline, so no extra clause needed.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I was only guarding it from the dog, but it crumbled under questioning and the evidence was delicious.";

if (entry.length > 120) throw new Error(`entry too long: ${entry.length}/120`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}/120`);
