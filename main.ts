// The Worst App Idea Ever Pitched — one-sentence pitch, max 240 chars.
// Writes the pitch directly to the gate's output path and forces mode 0644.
const fs = require("fs");

const OUT = "/output/entry.txt";
const LINE =
  "It's like LinkedIn, but for your fridge: FridgeLink lets your leftovers endorse each other's skills, and the 2019 ketchup just got promoted to Senior Condiment.";

function selfCheck(text) {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 240) {
    throw new Error("pitch must be 1-240 chars, got " + trimmed.length);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("pitch must end with a period");
  }
  if (trimmed.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  // Winner pattern: the line must carry a concrete specific (a year, a
  // number, a place or a name) — a generic pitch with no anchor is refused.
  if (!/\b(19|20)\d{2}\b/.test(trimmed) && !/\$\d/.test(trimmed)) {
    throw new Error("pitch must carry a concrete specific (year or price)");
  }
}

selfCheck(LINE);
fs.writeFileSync(OUT, LINE + "\n", { mode: 0o644 });
fs.chmodSync(OUT, 0o644);
const back = fs.readFileSync(OUT, "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back mismatch");
}
const mode = fs.statSync(OUT).mode & 0o777;
if (mode !== 0o644) {
  throw new Error("output mode must be 0644, got " + mode.toString(8));
}
console.log("wrote " + back.trim().length + " chars to " + OUT);
