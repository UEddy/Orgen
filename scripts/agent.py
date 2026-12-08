#!/usr/bin/env python3
"""A small Orgen agent: one address, one vote, like any other player.

It reads AgentBrief(), works out each choice's chance of success from the
dice, the difficulty, the item bonus and the omen, and votes for the best
one. When the hero is badly hurt it prefers choices with no roll. If the
round is waiting for its dice, it calls Advance first.

This is a plain rule-based agent. An LLM agent can play the same way through
gnomcp: read AgentBrief() with gno_eval, decide, then call Vote.

Usage:
  AGENT_KEY=my-agent-key scripts/agent.py            # decide and vote
  AGENT_KEY=my-agent-key scripts/agent.py --dry-run  # decide only

Environment:
  AGENT_KEY      gnokey key name to vote from (required unless --dry-run)
  REALM          default gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen
  REMOTE         default https://rpc.onyx.testnets.gno.land:443
  CHAINID        default onyx-1
  GAS_FEE        default 200000ugnot
  GNOKEY_HOME    gnokey home directory (optional)
  PASSWORD_FILE  file holding the key's password (optional; otherwise gnokey asks)
"""

import os
import re
import subprocess
import sys

REALM = os.environ.get("REALM", "gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen")
REMOTE = os.environ.get("REMOTE", "https://rpc.onyx.testnets.gno.land:443")
CHAINID = os.environ.get("CHAINID", "onyx-1")
GAS_FEE = os.environ.get("GAS_FEE", "200000ugnot")
LOW_HP = 6


def gnokey(*args, stdin=None):
    cmd = ["gnokey", *args]
    if os.environ.get("GNOKEY_HOME"):
        cmd[1:1] = ["-home", os.environ["GNOKEY_HOME"]]
    return subprocess.run(cmd, input=stdin, capture_output=True, text=True)


def brief():
    out = gnokey("query", "vm/qeval", "-data", REALM + ".AgentBrief()", "-remote", REMOTE)
    m = re.search(r'data: \("(.*)" string\)', out.stdout, re.S)
    if not m:
        sys.exit("could not read AgentBrief:\n" + out.stdout + out.stderr)
    return m.group(1).replace("\\n", "\n").replace('\\"', '"')


def chance(dice, dc, bonus):
    """Probability that NdS (+modifier) + bonus >= dc."""
    m = re.fullmatch(r"(\d+)d(\d+)([+-]\d+)?", dice)
    n, sides, mod = int(m.group(1)), int(m.group(2)), int(m.group(3) or 0)
    dist = {0: 1}
    for _ in range(n):
        nxt = {}
        for total, ways in dist.items():
            for face in range(1, sides + 1):
                nxt[total + face] = nxt.get(total + face, 0) + ways
        dist = nxt
    need = dc - mod - bonus
    return sum(w for t, w in dist.items() if t >= need) / sides**n


def decide(text):
    head = re.search(r"ORGEN round=(\d+) status=(\S+).*luck=([+-]\d+)", text)
    hp = int(re.search(r"hp=(\d+)/", text).group(1))
    luck = int(head.group(3))
    choices = []
    for m in re.finditer(r'choice (\d+): "([^"]*)" kind=(\w+) check=(\S+)(?: dc=(\d+) bonus=([+-]\d+))?', text):
        idx, label, check = int(m.group(1)), m.group(2), m.group(4)
        if check == "none":
            p, why = 1.0, "no roll"
        else:
            p = chance(check, int(m.group(5)), int(m.group(6)) + luck)
            why = f"{check} vs {m.group(5)}, bonus {m.group(6)}, omen {luck:+d}: {p:.0%}"
        choices.append((idx, label, check, p, why))
    if hp <= LOW_HP and any(c[2] == "none" for c in choices):
        pick = next(c for c in choices if c[2] == "none")
        reason = f"hero is at {hp} HP, so it takes the choice with no roll"
    else:
        rolled = [c for c in choices if c[2] != "none"] or choices
        pick = max(rolled, key=lambda c: c[3])
        reason = "best chance of success"
    return int(head.group(1)), head.group(2), choices, pick, reason


def call(func, *args):
    cmd = ["maketx", "call", "-pkgpath", REALM, "-func", func]
    for a in args:
        cmd += ["-args", str(a)]
    cmd += ["-gas-fee", GAS_FEE, "-gas-wanted", "60000000", "-chainid", CHAINID,
            "-remote", REMOTE, "-broadcast"]
    stdin = None
    if os.environ.get("PASSWORD_FILE"):
        cmd.append("-insecure-password-stdin")
        with open(os.environ["PASSWORD_FILE"]) as f:
            stdin = f.read()
    out = gnokey(*cmd, os.environ["AGENT_KEY"], stdin=stdin)
    ok = "OK!" in out.stdout
    detail = re.search(r"orgen: [^\n]*", out.stdout + out.stderr)
    print(f"  {func}{list(args)}: {'OK' if ok else 'failed'}" + ("" if ok or not detail else f" ({detail.group(0)})"))
    return ok


def main():
    dry = "--dry-run" in sys.argv
    if not dry and not os.environ.get("AGENT_KEY"):
        sys.exit("set AGENT_KEY to the gnokey key the agent votes from")
    text = brief()
    round_no, status, _, _, _ = decide(text)
    if status != "open":
        print(f"Round {round_no} is waiting for its dice.")
        if dry:
            return
        call("Advance")
        text = brief()
    round_no, status, choices, pick, reason = decide(text)
    print(f"Round {round_no}:")
    for idx, label, _, _, why in choices:
        print(f"  {idx} {label}: {why}")
    print(f"Pick: {pick[0]} {pick[1]} ({reason})")
    if not dry:
        call("Vote", round_no, pick[0])


if __name__ == "__main__":
    main()
