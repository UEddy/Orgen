import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const root = process.cwd(); // run from the video folder
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const want = process.argv.slice(2);
// Usage: node stills.mjs [SceneId ...]  (writes out/stills/<id>.png)
const shots = [["Intro",140],["Premise",200],["LivePage",200],["SoloVote",400],["TeamVote",200],["Roads",180],["Forge",420],["Roll",400],["Fallen",200],["Verify",300],["Agents",200],["UnderTheHood",200],["Outro",200]];
for (const [id, frame] of shots) {
  if (want.length && !want.includes(id)) continue;
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderStill({ composition, serveUrl, frame, output: path.join(root, `out/stills/${id}.png`), browserExecutable, scale: 0.5 });
  console.log("ok", id);
}
