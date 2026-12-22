// Filed Under Sent — the forgotten-reply excuse.
//
// Everyone has composed the perfect reply mentally and then
// never typed it. The joke names the exact filing error: the
// brain marked it sent out of confidence, so the excuse is
// both an apology and a small compliment to the texter —
// the reply was brilliant, it just never left the building.
// Relatable first, clever second, as the brief weighs them.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "I read your text, composed a brilliant reply in my head, " +
  "felt very accomplished, and then my brain filed it under " +
  "'sent' out of pure confidence.";

// Gate: one sentence, at most 200 characters. Checked locally.
const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
