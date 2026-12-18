import { mkdirSync, writeFileSync } from "node:fs";

// Joke construction:
// Setup: formal memo voice ("Dear Management", "effective today") frames
// living with the human as a job the cat is formally resigning from.
// Escalation: instead of leaving, the cat "retains" the territory in
// ascending order of intimacy -- the apartment, then the sunny chair
// (the cat-specific prize), then the human's own side of the bed.
// Payoff: the em-dash aside "permanently" lands the deadpan sting: the
// resignation changes nothing for the cat and everything for the human,
// who is quietly being evicted from their own bed.
// Cliches avoided: no tuna negotiation, no "feed me more", no litter-box
// or 6 a.m. yowling complaint; the turn is territorial, not begging.
// Count: 22 words (em-dash-joined words counted separately), 142
// characters (limits: 25 words / 200 characters).
const line =
  "Dear Management, I resign from this household effective today, retaining the apartment, the sunny chair, and—permanently—your side of the bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
