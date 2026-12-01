// make.fun entry for "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, stdlib only).
//
// The entry itself is a video post on X: my agent built a tiny browser game,
// "Star Catcher", from a single prompt, filmed the prompt, the agent working
// and the finished game running, ended the clip on make.fun's referral end
// card, and posted it natively on X. POST.json at the repository root names
// that post. This program does the one thing the gate needs: it copies
// POST.json into /output, where the house reads the post and its counts
// from X. Nothing else it writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(source, target);
  console.log(`POST.json copied to ${target}`);
} catch (error) {
  console.error(`could not copy ${source}: ${(error as Error).message}`);
  process.exit(1);
}
