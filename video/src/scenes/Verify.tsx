import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Paper, Stamp, Terminal, TitleBlock, Typed } from "../components";
import { C, F, rise } from "../theme";

// The exact command the live game's :verify/14 page prints, and its output.
const CMD =
  "python3 -c \"import hashlib as h;s=h.sha256(b'orgen|run:1|round:14|counts:0,0,1|ballots:c65aafa518c25018d4be0438f54e742a66be386dd99b62785aa6162833689830|height:1719817').digest();c=h.sha256(s+b'/check').digest();print([int.from_bytes(h.sha256(c+b':%d:0'%i).digest()[:8],'big')%6+1 for i in range(2)])\"";

export const Verify: React.FC = () => {
  const frame = useCurrentFrame();
  const typeStart = 150;
  const typedEnd = typeStart + Math.ceil((CMD.length / 90) * 30);
  return (
    <Paper>
      <AbsoluteFill style={{ padding: "120px 120px", flexDirection: "row", alignItems: "center", gap: 70 }}>
        <TitleBlock
          label="Check the dice"
          title="Don't trust the dice. Check them."
          sub="Each roll comes from public inputs: the votes, a digest of the ballots and the block height. One line of Python rebuilds it."
          width={620}
        />
        <div style={{ width: 1010 }}>
          <div style={rise(frame, 8, 20, 40)}>
            <Terminal title="any computer · no Gno needed">
              <span style={{ color: C.glow }}>$ </span>
              <Typed text={CMD} start={typeStart} cps={90} style={{ fontSize: 25 }} cursor />
              {frame > typedEnd + 10 ? (
                <div style={{ marginTop: 18, fontSize: 52, fontWeight: 600, color: C.chalk, ...rise(frame, typedEnd + 10, 10, 10) }}>[2, 6]</div>
              ) : null}
            </Terminal>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 40, height: 140 }}>
            {frame > typedEnd + 26 ? <Stamp word="MATCHES THE CHAIN" color={C.moss} at={typedEnd + 28} size={0.75} /> : null}
            <div style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 40, color: C.inkSoft, ...rise(frame, typedEnd + 44) }}>
              Round 14 rolled [2 6] on-chain.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
