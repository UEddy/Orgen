import { Easing, continueRender, delayRender, interpolate, staticFile } from "remotion";

// Fonts are served from public/fonts (SIL Open Font License), so the render
// needs no network access.
const loadLocal = (family: string, file: string, style: "normal" | "italic") => {
  if (typeof document === "undefined") return family;
  const handle = delayRender(`Loading ${family}`);
  const face = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, { style, weight: "100 900" });
  face
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
  return family;
};

// The same palette the realm draws with: parchment, ink and dyes.
export const C = {
  paper: "#F4ECDD",
  paperDim: "#E9DDC7",
  ink: "#2A2420",
  inkSoft: "#6E6259",
  madder: "#9E3B2C",
  brass: "#A9822B",
  moss: "#3F6B48",
  woad: "#2F4F6B",
  slate: "#2F3B36",
  chalk: "#EDEAE0",
  glow: "#F2D48A",
  flame: "#E08A2B",
};

export const F = {
  display: loadLocal("Fraunces", "fonts/fraunces.woff2", "normal"),
  serif: loadLocal("EB Garamond", "fonts/ebgaramond-italic.woff2", "italic"),
  sans: loadLocal("Inter", "fonts/inter.woff2", "normal"),
  mono: loadLocal("JetBrains Mono", "fonts/jetbrainsmono.woff2", "normal"),
};

export const FPS = 30;
export const out = Easing.bezier(0.16, 1, 0.3, 1);

// fade and rise in from `start`, over `dur` frames.
export const rise = (frame: number, start: number, dur = 18, dist = 28) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: out,
  }),
  translate: `0px ${interpolate(frame, [start, start + dur], [dist, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: out,
  })}px`,
});

export const clampI = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: out,
  });
