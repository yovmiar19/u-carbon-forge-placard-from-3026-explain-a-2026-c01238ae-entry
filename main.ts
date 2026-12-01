// Placard from 3026 — museum wall card for a 2026 household object.
// Deterministic: no network, no randomness, no clock. Writes the placard
// exactly as written below to /output/entry.txt, with no trailing newline,
// so the file is exactly the 209-character single sentence.
// Gate-2 revision: the colon + "it bore" construction replaces the old
// "bearing ... which spent" phrasing, so the subject of "spent its
// evenings" is unambiguously the remote itself, not the five buttons.
import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Television remote control, c. 2026: it bore forty-six buttons, of which the household used five, spent its evenings inside the sofa, and, when it stopped working, was repaired by being struck against the palm.";

// Gate guard: the entry must be UTF-8 text of 1–280 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (
  PLACARD.length < 1 ||
  PLACARD.length > 280 ||
  PLACARD.trim().length === 0 ||
  /[^\x00-\x7F]/.test(PLACARD)
) {
  throw new Error(
    `Invalid placard: length ${PLACARD.length}, must be 1–280 plain-ASCII characters and not only whitespace.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
