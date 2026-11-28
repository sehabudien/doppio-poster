# Doppio poster — post it on X

[![make.fun](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/sehabudien/doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/sehabudien/doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for [Doppio](https://heydoppio.com/?ref=makefun), the AI note taker
for meetings, classes and calls — entered in the make.fun bounty
[Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

## The poster

`poster.png` (1200×675) is code-drawn: `poster.html` (HTML + CSS, rendered to PNG
with headless Chrome in this session). Dark plum background, the official Doppio
logo unaltered, and one clear hook: **"Never take meeting notes again."**

Only facts from the brief are on it: AI note taker in 60+ languages (even
mid-sentence), no bot joins your call, audio never stored, summary and action
items right after the meeting, free 2 hours a month, no card.

## The post

The poster goes up on X from the public account [@mn_seha](https://x.com/mn_seha),
with this exact caption (the sponsor's required text, plus a make.fun play code):

> AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio makefun-pampas-helium-delta

Most engagement (likes + reposts + quotes) wins the $2. `POST.json` at the
repo root holds the post's address once it is up; `main.ts` copies it to
`/output/POST.json`, which is all the program has to do.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
