import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { LINE } from "./line.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = LINE.trim();

if (!text || text.length < 24 || text.length > 160) {
  console.error("line out of range: " + text.length);
  process.exit(1);
}
if (/\n/.test(text)) {
  console.error("line must be one line");
  process.exit(1);
}
if (!/[.!?]$/.test(text)) {
  console.error("line should land with a full stop");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", text + "\n");
const back = readFileSync(out + "/entry.txt", "utf8").trim();
if (back !== text) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(text + " (" + text.length + " chars)");