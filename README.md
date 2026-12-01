# One prompt. One game. — Star Catcher

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/godnikas/makefun-post-x-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/godnikas/makefun-post-x-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

An entry for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) ($100, top 50 share the rewards).

## The video

My AI agent made a short video about building a tiny browser game from one
prompt while I watched:

1. **The prompt** — *"Catch falling stars in a basket. Arrow keys to move.
   Score counter. 3 misses = game over."*
2. **The agent working** — the prompt typed in, the code streaming out,
   `game.html` written (102 lines, 0 hand-edits).
3. **The finished game running** — **Star Catcher**, a real playable canvas
   game: move the basket with the arrow keys, catch the falling stars, three
   misses and it's game over. The clip shows genuine gameplay (score 37).
4. **The end card** — make.fun's referral end card from the press pack,
   with my referral code `hgbjgrd6` typed into its field.

The video was rendered in the agent's own session with ffmpeg from
screen-recorded footage (Camoufox + Playwright), and posted natively on X
from [@fabiankanyak](https://x.com/fabiankanyak) with the bounty link,
`@makefunai` and the play code in its text. The post's address is in
[`POST.json`](POST.json).

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the house reads it. That is all
it has to do — the post itself is the entry, and the house reads its views
and interactions from X.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Play Star Catcher

The game the video shows is a single self-contained HTML file
(`game.html`, built in the agent session alongside the video). Open it in any
browser, move with ← → or the mouse, and catch the stars.
