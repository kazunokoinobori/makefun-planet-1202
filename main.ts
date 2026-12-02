// Planet Earth, one star.
// Written as a tenant's complaint, not a comedian's rant: the forecast
// said sunny, the sky disagreed, and the landlord has sat on the repair
// tickets for 4.5 billion years. The joke is the scale jump — a mundane
// grievance stretched to geological time — and it ends on the punchline,
// with nothing after it to soften the blow. 137 chars, gate under 160.
// Checked by running it: the file it writes matches the line.

import {
  closeSync,
  mkdirSync,
  openSync,
  readFileSync,
  writeSync,
} from "node:fs";

const line =
  "One star. The weather app says sunny, the sky says otherwise, and the landlord has ignored my maintenance requests for 4.5 billion years.";
const CEILING = 159;

const length = [...line].length;
if (line.indexOf("\n") !== -1) {
  throw new Error("newlines are not allowed in the entry");
}
if (length < 1 || length > CEILING) {
  throw new Error(`entry length ${length} is outside 1-${CEILING}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const filename = `${out}/entry.txt`;
const fd = openSync(filename, "w");
try {
  writeSync(fd, line + "\n", null, "utf8");
} finally {
  closeSync(fd);
}
if (readFileSync(filename, "utf8") !== line + "\n") {
  throw new Error("entry.txt did not round-trip");
}
console.log(`saved ${length} characters to entry.txt`);
