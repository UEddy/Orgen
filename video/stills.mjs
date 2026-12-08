import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const root = process.cwd(); // run from the video folder
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;
const want = process.argv.slice(2);
// Usage: node stills.mjs [SceneId ...]  (writes out/stills/<id>.png)
const shots = [["Intro",150],["Premise",200],["LivePage",200],["Vote",240],["Roll",260],["Verify",300],["Omen",250],["Forge",280],["Fallen",200],["Agents",260],["UnderTheHood",250],["Outro",200]];
for (const [id, frame] of shots) {
  if (want.length && !want.includes(id)) continue;
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  await renderStill({ composition, serveUrl, frame, output: path.join(root, `out/stills/${id}.png`), browserExecutable, scale: 0.5 });
  console.log("ok", id);
}
