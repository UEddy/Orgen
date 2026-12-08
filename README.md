# Orgen

**One hero. Every hand on Gno.land. Nobody owns it.**

Orgen is a co-op dungeon crawl that lives entirely on-chain and renders in
gnoweb. Each round the tavern votes on the hero's next move, one vote per
address. When time is up, the realm rolls dice that anyone can re-check, and
the hero lives with the result. When the hero dies, the run goes into the
Hall of the Fallen with the name of every player who carried it.

Two things make it different:

- **The Omen.** If at least half of yesterday's players come back today, the
  hero is lucky tomorrow (+1 to every roll). If almost nobody does, the hero
  is cursed. Coming back is part of the game.
- **The Forge.** Players build the dungeon. Each day anyone can forge one
  encounter from fixed parts; the next day the tavern votes, and the winner
  joins the deck with its forger's name on it, and on any tombstone it causes.

> Test deploy live on the Onyx testnet: [orgen_rc1](https://onyx.testnets.gno.land/r/g1yft3tl5e3e9w36gmns4p8vxnap889udld824lk/orgen_rc1). The final path `orgen` follows on Dec 13.

## Judge it in 2 minutes

1. Open the realm page. You see the hero card, today's omen, the encounter
   and its choices with live votes.
2. Click **Vote →** on a choice. Adena opens with the transaction filled in.
3. Open **Chronicle** and pick any round, then **Check this roll yourself**:
   the page gives a one-line Python command that reproduces the dice.
4. Open **Hall of the Fallen** to read the tombstones.

## How it works

| Piece | What it does |
|---|---|
| Rounds | A fixed list of 2–3 choices, one vote per address, closed after the round length (1 h by default). The most-voted choice is played; ties are broken by a die. |
| Checks | Most choices roll 2d6 against a difficulty. Each carried item of the matching kind (Fight, Sneak, Wits) adds +1, up to +3. The omen adds +1, 0 or −1. |
| Lazy resolution | Nothing runs on a timer. The first vote or **Roll the dice** click after the deadline resolves the round. It resolves at most one round per call, so gas stays flat after any idle period. |
| Death | At 0 HP the run is archived with its depth, rounds, cause, forger and hands, and a new hero is born. |
| Omen | Per-day counters: unique hands and how many also played the day before. O(1) per action. |
| Forge | Foe (12), depth band (3), reward (gold or 12 items), risk (3). One formula sets difficulty, damage and reward, so no card can break the game. |

## Pages

All rendered by the realm in gnoweb:

| Path | Shows |
|---|---|
| `orgen` | The tavern: hero, omen, round, votes, last outcome |
| `orgen:round/N` | One round: tally, roll, outcome, the hands that voted |
| `orgen:verify/N` | The seed input, the seed, and a Python one-liner to recompute the dice |
| `orgen:chronicle` | The story so far |
| `orgen:fallen`, `orgen:fallen/N` | The Hall of the Fallen and one tombstone per hero |
| `orgen:forge` | Today's forge vote, today's proposals, and the forge form |
| `orgen:hand/<addr>` | A player's record and title |
| `orgen:stats` | On-chain counters and omen history |
| `orgen:how` | Rules and fairness |
| `orgen:agent` | The brief for AI agents |

## Fair by construction

- One vote per address per round. Only direct wallet calls count, so a
  contract or script can neither multiply votes nor roll, peek and undo.
- Every roll is reproducible from public inputs:
  `sha256("orgen|run|round|counts|ballot digest|height")`, then one
  `sha256` per die. Anyone can check it without Gno.
- The keeper can change round length, pause, and add official encounters.
  The keeper cannot vote twice, change votes or rolls, or edit the chronicle.
- No money is at stake.

The full checklist is in [SECURITY.md](SECURITY.md).

## Architecture

```
gno.land/p/<addr>/dice/v0        dice notation and verifiable rolls (no state)
gno.land/p/<addr>/roundvote/v0   one time-boxed vote, one ballot per address (no state)
gno.land/r/<addr>/orgen          the game, its pages and read-only getters
```

Other realms can read Orgen through value-returning getters:
`CurrentHero()`, `CurrentRound()`, `GetRun(id)`, `GetHand(addr)` and
`AgentBrief()`.

### Use the packages

```go
import (
	dice "gno.land/p/<addr>/dice/v0"
	"gno.land/p/<addr>/roundvote/v0"
)

r, _ := dice.Roll(dice.Seed("my-game", "round:1"), "2d6+1") // r.Faces, r.Total

vote := roundvote.MustNew(3, start, deadline) // 3 choices
_ = vote.Vote(voter, 2, now)
_ = vote.Close(deadline, 0) // vote.Winner()
```

## Bring your agent

An AI agent can play like anyone else. Read the brief with gnomcp
(`gno_eval` on `AgentBrief()`, or `gno_render` on `orgen:agent`), decide, and
call `Vote(roundNumber, choice)` from the agent's own testnet address. One
address, one vote.

## Gas and storage (measured on gnodev)

| Action | Gas used |
|---|---|
| `Vote` | ~13.0M |
| `Forge` | ~10.6M |
| Keeper setting | ~7.1M |
| Deploy the realm | ~174M gas, 313 KB storage (~31.3 GNOT deposit) |

## Run it locally

```sh
# Install gno, gnokey and gnodev from github.com/gnolang/gno, then:
gno test ./gno/...
gnodev ./gno/p/dice ./gno/p/roundvote ./gno/r/orgen
# open http://127.0.0.1:8888/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen
```

## Deploy it yourself

```sh
ADDR=g1yourAddress KEY=your-gnokey-key scripts/deploy.sh                 # Onyx testnet
ADDR=g1yourAddress KEY=your-gnokey-key REALM=orgen_rc1 scripts/deploy.sh # dry run
```

The script swaps the development address for yours and deploys `dice`,
`roundvote` and the realm in that order. On Onyx, new packages are enabled
by an automatic check before the realm that imports them can be deployed.
The script pauses so you can confirm.

## Credits

Built on Gno.land and its open-source packages: `p/nt/avl`, `p/nt/mux`,
`p/nt/ownable`, `p/moul/txlink` and `r/sys/users` (Gno GPL). Fonts are the
viewer's system fonts. All game text and art are original.
