# Orgen demo video

The demo video, made with [Remotion](https://www.remotion.dev). It runs about 2 minutes 20 seconds at 1920×1080 and 30 fps. The vote and roll scenes are screen recordings of the live realm on Onyx, signed in the Adena wallet. The narration is `public/voiceover.mp3`, and `NARRATION` in `src/scenes/index.ts` turns it on or off.

Most scenes use real material from the live game on the Onyx testnet:
- page screenshots;
- round 1's roll ([1 5], 6 against 6);
- the exact verify command and what it prints;
- the agent's real output.

The tombstone, omen and forge scenes use the realm's own drawing code with example data, and the video labels them as examples.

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
| `public/shots/` | Screenshots from the live game |
| `public/fonts/` | Fraunces, EB Garamond, Inter and JetBrains Mono (SIL Open Font License) |
