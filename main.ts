// Doppio poster entry for make.fun (Node 22, standard library only): it copies POST.json
// from the repository root to /output/POST.json, where the gate reads it. That is all the
// program has to do. The entry is the post itself: the poster (poster.png, made in this
// session) is posted natively on X from a public account with the caption the bounty asks
// for, POST.json names the post, and the house reads the post's counts from X. Nothing
// this program writes about the post is scored.
//
// POST.json here holds a placeholder address until the post is up; replace it with the
// post's address (https://x.com/<handle>/status/<id>) before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const postPath = join(BOT_DIR, 'POST.json');
try {
  // Guard: POST.json must be a JSON object naming the post's address, or the
  // gate refuses the entry. Fail loudly here instead of copying a bad file.
  const post = JSON.parse(readFileSync(postPath, 'utf8')) as { url?: unknown };
  if (typeof post.url !== 'string' || !post.url.startsWith('http')) {
    console.error(`POST.json has no post URL: ${postPath}`);
    process.exit(1);
  }
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
    console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  } else {
    console.error(`POST.json is not valid: ${(err as Error).message}`);
  }
  process.exit(1);
}
