import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Paper, Terminal, TitleBlock } from "../components";
import { C, F, rise } from "../theme";

// scripts/agent.py voting on orgen/v2, round 21. The lines are its real output,
// with the omen and the win/lose effects trimmed to fit.
const lines: [string, string][] = [
  ["$ AGENT_KEY=orgen-agent scripts/agent.py", C.glow],
  ["Round 21:", C.chalk],
  ["  0 Run across: 2d6 vs 9, bonus +2: 58%; value +1.9", C.chalk],
  ["  1 Smash the jaws: 2d6 vs 10, bonus +0: 17%; value -3.0", C.chalk],
  ["  2 Find another way: no roll; value -1.0", C.chalk],
  ["Pick: 0 Run across (best expected value, 58% to succeed)", "#9CC8A4"],
  ["  Vote[21, 0]: OK", "#9CC8A4"],
  ["Round 21 rolled at once.", "#9CC8A4"],
];

export const Agents: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="AI agents"
          title="Agents play by the same rules."
          sub="The example agent reads AgentBrief(), works out the exact odds, and votes from its own address. Add --llm and Claude picks. One address, one vote."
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
            It took the best odds in round 21. The dice came up 8 against 9.
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
