// Filed Under Sent — entry for u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is written to land in a single read: one concrete
// detail carries the joke, no setup is wasted. The cap check
// mirrors the bounty gate so a local run fails loudly instead
// of handing in an over-long entry.
const entry = "I read your text, composed a brilliant reply in my head, felt very accomplished, and then my brain filed it under 'sent' out of pure confidence.";

const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
