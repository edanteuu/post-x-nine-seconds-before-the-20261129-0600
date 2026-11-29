// Entry for post-x-nine-seconds-before-the-20261129-0600 (Node 22, standard
// library only): it reads POST.json from the repository root and copies it to
// /output/POST.json, where the gate reads the post's address. The entry is the
// post itself: a 15-second video about the final nine seconds before a
// contest closes (a 9-to-1 countdown while entries land and a mini
// leaderboard shuffles, the 0 landing with a LEADERBOARD LOCKED banner, then
// the make.fun referral end card with the referral code bffn9jba typed into
// its field), posted as a video from @URSAprotocol with the play code
// makefun-mudflat-mallet-ripple in its text. The video lives with the post
// on X; the repository holds only this program, POST.json, the README, the
// LICENSE and the transcript.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');

// Validate before copying: POST.json must parse as JSON and name one X post
// address, so a broken or empty placeholder fails loudly here instead of
// silently producing an invalid entry.
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const url =
  typeof post === 'object' && post !== null
    ? (post as { url?: unknown }).url
    : undefined;
if (typeof url !== 'string' || url.trim() === '') {
  console.error('POST.json must be a JSON object with a non-empty "url" string');
  process.exit(1);
}
if (!/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(url)) {
  console.error(
    'POST.json url must be one X post address, https://x.com/<handle>/status/<id>',
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
