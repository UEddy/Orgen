#!/usr/bin/env python3
"""Recompute Orgen's dice for recorded rounds, with no network.

scripts/testdata/rounds.json holds the inputs that each round's
:verify/N page published on chain: the ballots, the seed input and the
dice the realm rolled. This script rebuilds the ballot digest, the vote
counts, the seed and the dice from those inputs alone, and fails if any
of them differ from what the chain showed.

    python3 scripts/verify_rounds.py              # check the fixtures
    python3 scripts/verify_rounds.py --record 5   # add mainnet round 5

--record reads the :verify/N pages over JSON-RPC (standard library only).
Pass --chain onyx-1 to record from the Onyx testnet game instead.
"""

import argparse
import ast
import base64
import hashlib
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

FIXTURES = Path(__file__).with_name("testdata") / "rounds.json"

CHAINS = {
    "gnoland-1": (
        "https://rpc.gno.land:443",
        "gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen",
    ),
    "onyx-1": (
        "https://rpc.onyx.testnets.gno.land:443",
        "gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen/v2",
    ),
}


def ballot_digest(ballots):
    d = bytes(32)
    for b in ballots:
        d = hashlib.sha256(d + b.encode()).digest()
    return d.hex()


def dice(seed, sides, count, purpose="check"):
    sub = hashlib.sha256(seed + b"/" + purpose.encode()).digest()
    out = []
    for i in range(count):
        h = hashlib.sha256(sub + b":%d:0" % i).digest()
        out.append(int.from_bytes(h[:8], "big") % sides + 1)
    return out


def check(r):
    """Return a list of problems with one recorded round (empty if none)."""
    bad = []
    m = re.fullmatch(
        r"orgen\|run:(\d+)\|round:(\d+)\|counts:([\d,]+)\|ballots:([0-9a-f]{64})\|height:(\d+)",
        r["seed_input"],
    )
    if not m:
        return ["seed input has an unexpected shape"]
    run, rnd, counts, digest, height = m.groups()
    if int(rnd) != r["round"]:
        bad.append(f"seed input names round {rnd}")
    if int(height) != r["height"]:
        bad.append(f"seed input names height {height}")

    if ballot_digest(r["ballots"]) != digest:
        bad.append("ballot digest does not match the ballots")

    counts = [int(c) for c in counts.split(",")]
    tally = [0] * len(counts)
    for b in r["ballots"]:
        choice = int(b.rsplit(":", 1)[1])
        if choice >= len(tally):
            bad.append(f"ballot {b} names a choice the round did not offer")
            continue
        tally[choice] += 1
    if tally != counts:
        bad.append(f"counts {counts} do not match the ballots {tally}")

    seed = hashlib.sha256(r["seed_input"].encode()).digest()
    if seed.hex() != r["seed"]:
        bad.append("seed is not sha256(seed input)")

    c = r.get("check")
    if c:
        got = dice(seed, c["sides"], c["count"])
        if got != c["dice"]:
            bad.append(f"dice {got}, chain showed {c['dice']}")
    return bad


def render(remote, realm, path):
    data = base64.b64encode(f"{realm}:{path}".encode()).decode()
    url = f'{remote}/abci_query?path="vm/qrender"&data=' + urllib.parse.quote(data)
    with urllib.request.urlopen(url, timeout=60) as resp:
        res = json.load(resp)["result"]["response"]["ResponseBase"]
    if res.get("Error"):
        raise SystemExit(f"{path}: {res.get('Log') or res['Error']}")
    return base64.b64decode(res["Data"]).decode()


def parse_verify(page, chain, rnd):
    ballots = ast.literal_eval(re.search(r"lambda d,v:.*?,(\[.*?\]),bytes\(32\)", page).group(1))
    seed_input = re.search(r"^(orgen\|run:.*)$", page, re.M).group(1)
    seed = re.search(r"^([0-9a-f]{64})$", page, re.M).group(1)
    height = int(re.search(r"\|height:(\d+)$", seed_input).group(1))
    r = {
        "chain": chain,
        "round": rnd,
        "height": height,
        "ballots": ballots,
        "seed_input": seed_input,
        "seed": seed,
        "check": None,
    }
    cm = re.search(r"%(\d+)\+1 for i in range\((\d+)\)", page)
    if cm:
        shown = re.search(r"It should print `(\[[\d, ]+\])`", page).group(1)
        r["check"] = {
            "sides": int(cm.group(1)),
            "count": int(cm.group(2)),
            "dice": ast.literal_eval(shown),
        }
    return r


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--record", type=int, nargs="+", metavar="N", help="fetch these rounds' :verify pages and add them")
    ap.add_argument("--chain", default="gnoland-1", choices=sorted(CHAINS))
    args = ap.parse_args()

    rounds = json.loads(FIXTURES.read_text()) if FIXTURES.exists() else []

    if args.record:
        remote, realm = CHAINS[args.chain]
        for n in args.record:
            r = parse_verify(render(remote, realm, f"verify/{n}"), args.chain, n)
            rounds = [x for x in rounds if (x["chain"], x["round"]) != (args.chain, n)]
            rounds.append(r)
            print(f"recorded {args.chain} round {n} (block {r['height']})")
        rounds.sort(key=lambda x: (x["chain"] != "gnoland-1", x["chain"], x["round"]))
        FIXTURES.parent.mkdir(exist_ok=True)
        FIXTURES.write_text("[\n" + ",\n".join(json.dumps(r) for r in rounds) + "\n]\n")

    failed = 0
    for r in rounds:
        bad = check(r)
        c = r.get("check")
        what = f"{c['count']}d{c['sides']} {c['dice']}" if c else "no roll"
        label = f"{r['chain']} round {r['round']:>2} (block {r['height']}): {what}"
        if bad:
            failed += 1
            print(f"FAIL {label}")
            for b in bad:
                print(f"     {b}")
        else:
            print(f"ok   {label}")
    print(f"{len(rounds) - failed} of {len(rounds)} rounds match the chain")
    sys.exit(1 if failed or not rounds else 0)


if __name__ == "__main__":
    main()
