import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Paper, TitleBlock } from "../components";
import { C, F, clampI, rise } from "../theme";

const ROWS: [string, string, string, number][] = [
  ["0", "Play a hand", "Wits · 2d6 vs 8", 0],
  ["1", "Flip the table", "Fight · 2d6 vs 7", 0],
  ["2", "Sneak past", "Sneak · 2d6 vs 6", 0],
];

const cell: React.CSSProperties = { border: "2px solid #D5D5D5", padding: "18px 22px" };

export const Vote: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = clampI(frame, [50, 66], [0, 1]);
  const press = frame > 80 && frame < 88 ? 0.94 : 1;
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 80 }}>
        <TitleBlock label="Step 1" title="Pick a move. Sign one vote." sub="Each Vote → link opens Adena with the call filled in." width={640} />
        <div style={{ position: "relative" }}>
          <div style={{ ...rise(frame, 8, 22, 50), scale: `${press}`, position: "relative" }}>
            {/* Round 1's real choices, laid out like the realm's gnoweb table. */}
            <table style={{ borderCollapse: "collapse", width: 920, background: "white", fontFamily: F.sans, fontSize: 32, color: C.ink, boxShadow: "0 20px 50px rgba(42,36,32,.25)" }}>
              <thead>
                <tr style={{ background: "#EFEFEF" }}>
                  {["", "Choice", "Check", "Votes", ""].map((h, i) => (
                    <th key={i} style={{ border: "2px solid #D5D5D5", padding: "18px 22px", fontWeight: 600, textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([n, label, check, votes]) => (
                  <tr key={n}>
                    <td style={cell}>{n}</td>
                    <td style={cell}>{label}</td>
                    <td style={cell}>{check}</td>
                    <td style={cell}>{n === "2" && frame > 84 ? votes + 1 : votes}</td>
                    <td style={{ ...cell, color: C.moss, fontWeight: 700 }}>Vote →</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Highlight the Vote link of choice 2. */}
            <div
              style={{
                position: "absolute",
                left: 742,
                top: 236,
                width: 168,
                height: 68,
                borderRadius: 36,
                border: `5px solid ${C.madder}`,
                opacity: ring,
                scale: `${clampI(frame, [50, 66], [1.4, 1])}`,
              }}
            />
          </div>
          <div
            style={{
              ...rise(frame, 96, 20, 40),
              marginTop: 46,
              background: "#FFFDF7",
              border: `3px solid ${C.ink}`,
              borderRadius: 12,
              padding: "26px 34px",
              width: 920,
              boxShadow: "8px 8px 0 rgba(42,36,32,.15)",
            }}
          >
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: C.inkSoft }}>THE CALL ADENA SIGNS</div>
            <div style={{ fontFamily: F.mono, fontSize: 40, color: C.ink, marginTop: 12 }}>
              Vote(roundNumber: <span style={{ color: C.madder }}>1</span>, choice: <span style={{ color: C.madder }}>2</span>)
            </div>
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 36, color: C.inkSoft, marginTop: 10 }}>
              One vote per address per round. Only direct wallet calls count.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
