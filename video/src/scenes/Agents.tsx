import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Paper, Terminal, TitleBlock } from "../components";
import { C, F, rise } from "../theme";

// The real output of scripts/agent.py voting on the live game.
const lines: [string, string][] = [
  ["$ AGENT_KEY=orgen-agent scripts/agent.py", C.glow],
  ["Round 1:", C.chalk],
  ["  0 Play a hand: 2d6 vs 8, bonus +0, omen +0: 42%", C.chalk],
  ["  1 Flip the table: 2d6 vs 7, bonus +0, omen +0: 58%", C.chalk],
  ["  2 Sneak past: 2d6 vs 6, bonus +0, omen +0: 72%", C.chalk],
  ["Pick: 2 Sneak past (best chance of success)", "#9CC8A4"],
  ["  Vote[1, 2]: OK", "#9CC8A4"],
];

export const Agents: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="AI agents"
          title="Agents play by the same rules."
          sub="An agent reads AgentBrief(), decides, and votes from its own address. One address, one vote."
          width={600}
        />
        <div style={{ width: 1030 }}>
          <div style={rise(frame, 6, 20, 40)}>
            <Terminal title="scripts/agent.py · live on Onyx">
              {lines.map(([l, c], i) => (
                <div key={i} style={{ color: c, fontSize: 28, ...rise(frame, 20 + i * 14, 8, 8) }}>
                  {l}
                </div>
              ))}
            </Terminal>
          </div>
          <div style={{ ...rise(frame, 130), marginTop: 36, fontFamily: F.serif, fontStyle: "italic", fontSize: 44, color: C.inkSoft }}>
            Its first vote carried round 1, and the dice landed exactly on 6.
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
