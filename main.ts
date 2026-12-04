// The Headline From Crypto's Last Day
// Writes a single newspaper headline to /output/entry.txt.
// The headline is an obituary-style lede: crypto dies young, and the
// family's request in lieu of flowers is the punchline — fiat, the thing
// crypto spent its whole life trying to replace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HEADLINE =
  "CRYPTO DIES AT 17; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND FIAT";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, HEADLINE, "utf8");
console.log(`Wrote ${HEADLINE.length} characters to ${outPath}`);
console.log(HEADLINE);
