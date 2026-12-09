import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "We changed the Wi-Fi password, and four neighbors suddenly remembered how to knock.";

// Gate guard: one line, 1-140 chars, not only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 140) throw new Error(`entry length ${chars} outside 1-140`);
if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be one line");
if (entry.trim().length === 0) throw new Error("entry must not be only whitespace");

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, entry, "utf8");
