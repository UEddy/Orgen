# Orgen demo video

The demo video, made with [Remotion](https://www.remotion.dev), is on YouTube at [youtu.be/80vP_G9Ys9Y](https://youtu.be/80vP_G9Ys9Y). It runs about 2 minutes 25 seconds at 1920×1080 and 30 fps. The narration is `public/voiceover.mp3`, and `NARRATION` in `src/scenes/index.ts` turns it on or off.

Every scene uses real material from `orgen/v2` on the Onyx testnet, recorded before the game moved to mainnet. The closing card still shows the testnet link and faucet; the live game is now at [gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen).

The scenes:
- screen recordings of a solo vote, a two-player round with a tie, and a forged card, signed in the Adena wallet;
- page captures of round 14, where Maelis fell, the stone in the Hall of the Fallen, and the next hero carrying the Shadow Cloak;
- the verify command for round 14 and what it prints;
- the example agent's output from round 21, trimmed to fit.

```sh
npm i
npx remotion studio                         # preview and edit
npx remotion render OrgenDemo out/orgen-demo.mp4
node stills.mjs                             # one still per scene, in out/stills
```

If Chrome can't be downloaded, point Remotion at a local one with `--browser-executable=/path/to/chrome`. For `stills.mjs`, set `BROWSER_EXECUTABLE` instead.

| File | What it holds |
|---|---|
| `src/scenes/` | One file per scene |
| `src/scenes/index.ts` | Scene order and length |
| `src/components.tsx` | Parchment, lantern, dice, stamp, terminal and browser frame |
| `public/footage/` | Screen recordings from the live game |
| `public/shots/` | Page captures from the live game |
| `public/fonts/` | Fraunces, EB Garamond, Inter and JetBrains Mono (SIL Open Font License) |
