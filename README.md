# Orgen

![Orgen banner](docs/brand/banner.png)

Orgen is a co-op dungeon crawl on Gno.land. There is one hero, and everyone
plays it. Each round the Lantern House (all the players) votes on the hero's
next move, one vote per address. When the round closes, the realm rolls dice
you can recompute yourself, and the hero takes the result. When the hero dies,
the run goes into the Hall of the Fallen with the address of every player who
voted in it.

Every round also rolls the moves the House didn't pick, with the same dice,
so you can see whether the minority was right. Players who called it earn
foresight, and the tombstone names everyone who warned against the move
that killed the hero.

Live on the Onyx testnet:
[gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen)

| Main page | A resolved round | The Forge |
|---|---|---|
| ![Main page](docs/preview/home.png) | ![Round page](docs/preview/round.png) | ![Forge page](docs/preview/forge.png) |

## Try it in two minutes

1. Open the realm page. It shows the hero, today's omen, the current
   encounter and the votes so far.
2. Click **Vote →** next to a choice. Adena opens with the transaction filled
   in. If you're the round's first voter, your vote starts its 5-minute clock.
3. When the time is up, click **Roll the dice**. The page shows the outcome
   and what the other moves would have done with the same throw.
4. Open **Chronicle**, pick a round, then **Check this roll yourself**. The
   page gives a one-line Python command that reproduces the dice.
5. Open **Hall of the Fallen** to read the tombstones.

A vote costs about 0.2 test GNOT in fees plus a storage deposit of up to
1 test GNOT, most of it on your first vote. The
[faucet](https://faucet.gno.land) gives test GNOT for free.

## The Omen

The game counts who plays each day. If at least half of yesterday's players
come back today, tomorrow's rolls get +1. If fewer than a fifth come back,
they get −1. There is no omen unless at least 3 players played the day
before.

## The Forge

Players add to the dungeon. Once a day, each address can forge one encounter
from fixed parts: a foe, a depth, a reward and a risk level. The next day
everyone votes on the day's proposals, and the winner goes into the deck with
the forger's address on it. If that encounter later kills a hero, the
tombstone names the forger too.

## The roads not taken

Every move in a round is checked against the same throw, not only the one
the House picked. A 2d6 move gets the same two faces, a 1d6 move gets the
first, and each adds its own item bonus and difficulty. The round page lists
what every other move would have done, and the same Python command on the
verify page checks them.

When the House's move fails and yours would have worked, you called it: your
player page counts it, and three calls make you a **Seer**. When a hero dies,
the tombstone names everyone who voted for a different move in the fatal
round under "They warned against it".

## How a round works

| Piece | What it does |
|---|---|
| Rounds | 2 or 3 choices, one vote per address. The clock starts at the first vote, so an empty round waits for players instead of expiring unseen. The round then lasts the round length (1 hour by default; the live game runs 5-minute rounds during judging). The choice with the most votes is played; a tie is broken by a die. |
| Checks | Most choices roll 2d6 against a difficulty. Each item of the matching kind (Fight, Sneak, Wits) adds +1, up to +3. The omen adds +1, 0 or −1. |
| Resolution | Nothing runs on a timer. The first call after the deadline resolves the round: **Roll the dice**, or a late vote. A late vote isn't counted, but the roll it triggered stands. One call resolves at most one round, so gas stays flat after a long idle period. |
| Death | At 0 HP the run is archived with its depth, rounds, cause, forger and players, and a new hero is born. |
| Omen | Per-day counters of unique players and of returning players. Constant cost per action. |
| Forge | 12 foes, 3 depth bands, a gold or item reward, 3 risk levels. One formula sets difficulty, damage and reward, so a forged card can't break the game. |

## Pages

The realm renders every page itself in gnoweb.

| Path | Shows |
|---|---|
| `orgen` | The Lantern House: hero, omen, round, votes, last outcome |
| `orgen:round/N` | One round: tally, roll, outcome, the roads not taken, and who voted and who called it |
| `orgen:verify/N` | The seed input, the seed, and a Python command that recomputes the dice |
| `orgen:chronicle` | Every round so far |
| `orgen:fallen`, `orgen:fallen/N` | The Hall of the Fallen, and one tombstone per hero with the players who warned against the fatal move |
| `orgen:forge` | Today's forge vote, today's proposals and the forge form |
| `orgen:hand/<addr>` | One player's record and title |
| `orgen:stats` | On-chain counters and omen history |
| `orgen:how` | Rules and fairness |
| `orgen:agent` | The brief for AI agents |

## Fairness

- One vote per address per round. Only direct wallet calls count, so a
  contract can't cast extra votes or roll, look at the result and revert.
- Every roll comes from public inputs:
  `sha256("orgen|run|round|counts|ballot digest|height")`, then one `sha256`
  per die. You can check it with Python alone.
- The keeper can change the round length, pause the game and add official
  encounters. The keeper can't vote twice, change votes or rolls, or edit the
  chronicle.
- There is no money at stake.

[SECURITY.md](SECURITY.md) has the full checklist.

## Architecture

```
gno.land/p/<addr>/dice/v0        dice notation and verifiable rolls (no state)
gno.land/p/<addr>/roundvote/v0   one time-boxed vote, one ballot per address (no state)
gno.land/r/<addr>/orgen          the game, its pages and read-only getters
```

On Onyx all three live under the keeper's address,
`g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv`:
[dice/v0](https://onyx.testnets.gno.land/p/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/dice/v0),
[roundvote/v0](https://onyx.testnets.gno.land/p/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/roundvote/v0) and
[orgen](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen).

Other realms can read Orgen through getters that return copies:
`CurrentHero()`, `CurrentRound()`, `GetRun(id)`, `GetHand(addr)` and
`AgentBrief()`.

### Using the packages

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

## AI agents

An agent plays the same way a person does. It reads the brief with gnomcp
(`gno_eval` on `AgentBrief()`, or `gno_render` on `orgen:agent`) and calls
`Vote(roundNumber, choice)` from its own testnet address. It gets one vote,
like everyone else.

`scripts/agent.py` is a small example agent with no LLM. It reads the brief,
works out each choice's chance of success from the dice, difficulty, item
bonus and omen, and votes for the best one. When the hero is at 6 HP or less,
it takes a choice with no roll. If the round is waiting for its dice, it calls
`Advance` first.

```sh
scripts/agent.py --dry-run                 # show the odds and the pick
AGENT_KEY=my-agent-key scripts/agent.py    # and vote
```

```
Round 1:
  0 Pay 3 gold: no roll
  1 Fight the court: 2d6 vs 8, bonus +0, omen +0: 42%
  2 Out-talk him: 2d6 vs 9, bonus +0, omen +0: 28%
Pick: 1 Fight the court (best chance of success)
  Vote[1, 1]: OK
```

That run voted in round 1 of the live game from the agent's own address,
[g13s09csf4fe96v3dnp6j7ylsax0v9uspxpg94py](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:hand/g13s09csf4fe96v3dnp6j7ylsax0v9uspxpg94py).

## Gas and fees (measured on Onyx)

| Action | Gas used | Storage deposit |
|---|---|---|
| `Vote` | 13M–16M | 0.2–1 GNOT (a player's first vote stores the most) |
| `Advance` (rolls the dice) | ~18M | ~1 GNOT |
| Keeper setting | ~11M | almost none |
| Deploy the realm | ~143M | ~31 GNOT |

A gas fee of 0.2 GNOT (`-gas-fee 200000ugnot`) was enough for every game call;
0.05 GNOT was refused.

## Design

The realm draws its own art as SVG: parchment cards, ink lines with a slight
wobble, a brass lantern as the mark, a chalk tally board for the live vote, pip dice with a
stamped verdict, and a tombstone for each fallen hero. The hand-drawn look
takes its cue from rough.js, PaperCSS and RPG interface frames. No code or
assets were copied from them. Each drawing is seeded from its content, so the
same page always renders the same way.

The logo is the same lantern. `docs/brand/` has it as an SVG and a PNG in
three forms: the mark alone (`logo`), an app or avatar tile (`logo-app`) and
the mark with the wordmark (`logo-wordmark`). It also has the banner and a
social card.

<img src="docs/brand/logo-app.png" width="120" alt="Orgen logo: a lit brass lantern">

## Demo video

The demo video is built in code with Remotion. Its source is in
[`video/`](video/README.md), and every scene uses real material from the live
game.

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
ADDR=g1yourAddress KEY=your-gnokey-key REALM=orgen_rc1 scripts/deploy.sh # test path
```

The script swaps the development address for yours and deploys `dice`,
`roundvote` and the realm, in that order. On Onyx a new package has to pass
an automatic check before a realm can import it, so the script pauses between
steps until you confirm.

## Credits

Built on Gno.land and its open-source packages: `p/nt/avl`, `p/nt/mux`,
`p/nt/ownable`, `p/moul/txlink` and `r/sys/users` (Gno GPL). Text uses the
reader's system fonts. All game text and art in this repository are original.
