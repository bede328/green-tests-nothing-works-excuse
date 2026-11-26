// Green Tests, Nothing Works: The Excuse Contest — entry program.
// Writes the entry's one-line excuse (127 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The test that would have caught this is marked flaky, so CI skips it — it has failed zero times, because it has run zero times.";

const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 139) {
  throw new Error(`entry line must be 1-139 characters, got ${codePoints}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
console.log(
  `wrote ${codePoints} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to /output/entry.txt`,
);
