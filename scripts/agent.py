#!/usr/bin/env python3
"""A small Orgen agent: one address, one vote, like any other player.

It reads AgentBrief(), works out each choice's chance of success from the
dice, the difficulty, the item bonus and the omen, and weighs it against
what the choice wins or loses (HP, gold, depth, items). It votes for the
choice with the best expected value; a choice that could kill the hero
scores very low. If the round is waiting for its dice, it calls Advance
first.

--style changes how it weighs the moves, so several agents can disagree:
"value" (the default) is the above, "careful" takes the move most likely to
succeed, and "greedy" takes the move with the biggest win. No style picks a
move that could kill the hero when another move is open.

With --llm it asks Claude instead, through the Anthropic Python SDK
(pip install anthropic). Claude sees the brief and the odds and answers
with a choice and a one-sentence reason. If that call fails for any reason,
the agent falls back to its own pick.

Usage:
  AGENT_KEY=my-agent-key scripts/agent.py                  # decide and vote
  AGENT_KEY=my-agent-key scripts/agent.py --dry-run        # decide only
  AGENT_KEY=my-agent-key scripts/agent.py --llm            # let Claude decide
  AGENT_KEY=my-agent-key scripts/agent.py --style careful  # or greedy, value

Environment:
  AGENT_KEY      gnokey key name to vote from (required unless --dry-run)
  REALM          default gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen
  REMOTE         default https://rpc.gno.land:443
  CHAINID        default gnoland-1
  GAS_FEE        default 60000ugnot (Onyx needs 200000ugnot)
  GNOKEY_HOME    gnokey home directory (optional)
  PASSWORD_FILE  file holding the key's password (optional; otherwise gnokey asks)
  ORGEN_MODEL    Claude model for --llm (default claude-opus-5-5); the SDK
                 reads ANTHROPIC_API_KEY or an `ant auth login` profile
"""

import json
import os
import re
import subprocess
import sys

REALM = os.environ.get("REALM", "gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen")
REMOTE = os.environ.get("REMOTE", "https://rpc.gno.land:443")
CHAINID = os.environ.get("CHAINID", "gnoland-1")
GAS_FEE = os.environ.get("GAS_FEE", "60000ugnot")
LOW_HP = 6
MODEL = os.environ.get("ORGEN_MODEL", "claude-opus-5-5")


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


def effect(code):
    """Parse an effect like "hp-3,gold+2,depth+1,item:Ember_Axe"."""
    e = {"hp": 0, "gold": 0, "depth": 0, "item": None, "lose_item": False}
    for part in (code or "nothing").split(","):
        if part == "lose_item":
            e["lose_item"] = True
        elif part.startswith("item:"):
            e["item"] = part[5:].replace("_", " ")
        else:
            m = re.fullmatch(r"(hp|gold|depth)([+-]\d+)", part)
            if m:
                e[m.group(1)] = int(m.group(2))
    return e


def value(e, hp):
    """How good an outcome is for the hero. Depth is progress; HP matters
    more when the hero is hurt; dying is the worst thing that can happen."""
    if hp + e["hp"] <= 0:
        return -100.0
    hp_weight = 2.0 if hp <= LOW_HP else 1.0
    v = 3.0 * e["depth"] + 0.5 * e["gold"] + hp_weight * e["hp"]
    if e["item"]:
        v += 4.0
    if e["lose_item"]:
        v -= 3.0
    return v


def decide(text, style="value"):
    head = re.search(r"ORGEN round=(\d+) status=(\S+).*luck=([+-]\d+)", text)
    hp = int(re.search(r"hp=(\d+)/", text).group(1))
    luck = int(head.group(3))
    choices = []
    pattern = (r'choice (\d+): "([^"]*)" kind=(\w+) check=(\S+)(?: dc=(\d+) bonus=([+-]\d+))?'
               r'( cant_pay)?(?: win=(\S+))?(?: lose=(\S+))?')
    for m in re.finditer(pattern, text):
        idx, label, check = int(m.group(1)), m.group(2), m.group(4)
        win, lose = effect(m.group(8)), effect(m.group(9))
        if m.group(7):
            p = 0.0
            odds = "can't pay: nothing happens"
        elif check == "none":
            p = 1.0
            odds = "no roll"
        else:
            p = chance(check, int(m.group(5)), int(m.group(6)) + luck)
            odds = f"{check} vs {m.group(5)}, bonus {m.group(6)}, omen {luck:+d}: {p:.0%}"
        ev = p * value(win, hp) + (1 - p) * value(lose, hp)
        why = f"{odds}; win {m.group(8) or '?'}" + (f", lose {m.group(9)}" if check != "none" else "") + f"; value {ev:+.1f}"
        choices.append({"idx": idx, "label": label, "p": p, "ev": ev, "win": value(win, hp), "why": why})
    safe = [c for c in choices if c["ev"] > -50 and c["p"] > 0] or choices
    if style == "careful":
        pick = max(safe, key=lambda c: (c["p"], c["ev"]))
        lead = "careful: the surest move"
    elif style == "greedy":
        pick = max(safe, key=lambda c: (c["win"], c["ev"]))
        lead = f"greedy: the biggest win ({pick['win']:+.1f} if it works)"
    else:
        pick = max(choices, key=lambda c: (c["ev"], c["p"]))
        lead = f"best expected value ({pick['ev']:+.1f})"
    odds = "no roll needed" if pick["p"] >= 1 else f"{pick['p']:.0%} to succeed"
    reason = f"{lead}, {odds}, hero at {hp} HP"
    return int(head.group(1)), head.group(2), choices, pick, reason


def ask_claude(text, choices):
    """Ask Claude to pick. Returns (choice index, reason) or None."""
    try:
        import anthropic
    except ImportError:
        print("  --llm needs the Anthropic SDK: pip install anthropic")
        return None
    odds = "\n".join(f"choice {c['idx']}: {c['label']}: {c['why']}" for c in choices)
    prompt = (
        "You are one player in Orgen, a co-op dungeon game on Gno.land. Everyone votes on the hero's next move; "
        "the most-voted move is rolled on-chain. Pick the move you would vote for and say why in one sentence.\n\n"
        "Game state (AgentBrief):\n" + text + "\nOdds and a simple value estimate per choice:\n" + odds
    )
    try:
        client = anthropic.Anthropic()
        resp = client.messages.create(
            model=MODEL,
            max_tokens=2000,
            output_config={
                "effort": "low",
                "format": {
                    "type": "json_schema",
                    "schema": {
                        "type": "object",
                        "properties": {"choice": {"type": "integer"}, "reason": {"type": "string"}},
                        "required": ["choice", "reason"],
                        "additionalProperties": False,
                    },
                },
            },
            messages=[{"role": "user", "content": prompt}],
        )
    except anthropic.APIError as err:
        print(f"  Claude call failed ({type(err).__name__}); using the agent's own pick.")
        return None
    if resp.stop_reason == "refusal":
        print("  Claude declined; using the agent's own pick.")
        return None
    text_out = next((b.text for b in resp.content if b.type == "text"), "")
    try:
        data = json.loads(text_out)
    except json.JSONDecodeError:
        return None
    if data.get("choice") not in [c["idx"] for c in choices]:
        return None
    return data["choice"], data.get("reason", "")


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
    llm = "--llm" in sys.argv
    style = "value"
    if "--style" in sys.argv[:-1]:
        style = sys.argv[sys.argv.index("--style") + 1]
    if style not in ("value", "careful", "greedy"):
        sys.exit("--style must be value, careful or greedy")
    if not dry and not os.environ.get("AGENT_KEY"):
        sys.exit("set AGENT_KEY to the gnokey key the agent votes from")
    text = brief()
    round_no, status, _, _, _ = decide(text)
    if status != "open":
        print(f"Round {round_no} is closed and waiting for its dice.")
        if not dry:
            call("Advance")
            text = brief()
    round_no, status, choices, pick, reason = decide(text, style)
    print(f"Round {round_no}:")
    for c in choices:
        print(f"  {c['idx']} {c['label']}: {c['why']}")
    choice, label = pick["idx"], pick["label"]
    if llm:
        answer = ask_claude(text, choices)
        if answer:
            choice, reason = answer
            label = next(c["label"] for c in choices if c["idx"] == choice)
            reason = f"Claude ({MODEL}): {reason}"
    print(f"Pick: {choice} {label} ({reason})")
    if dry or status != "open":
        return
    if call("Vote", round_no, choice):
        after = decide(brief())[0]
        if after != round_no:
            print(f"Round {round_no} rolled at once: see {REALM.replace('gno.land', 'https://gno.land', 1)}:round/{round_no}")


if __name__ == "__main__":
    main()
