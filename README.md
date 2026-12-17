# Orgen

![Orgen banner](docs/brand/banner.png)

Orgen is a co-op dungeon crawl on Gno.land. There is one hero, and everyone
plays it. Each round the Lantern House (all the players) votes on the hero's
next move, one vote per address. When the round closes, the realm rolls dice
you can recompute yourself, and the hero takes the result. When the hero dies,
the run goes into the Hall of the Fallen with the address of every player who
voted in it.

A round doesn't have to wait for its clock. Once everyone who voted in the
last two rounds has voted again, the vote that completes the set rolls the
dice in the same transaction. A small group can play round after round
without waiting.

When a hero dies, the next one starts with the newest item the fallen hero
carried, so every run inherits something from the last.

There is no last round. The dungeon has no bottom: it gets harder from the
Shallows (depth 0 to 3) to the Deeps (4 to 7) and the Abyss (8 and below),
and a run lasts until its hero dies. The aim is to take each hero deeper
than the one before.

Every round also rolls the moves the House didn't pick, with the same dice,
so you can see whether the minority was right. Players who called it earn
foresight, and the tombstone names everyone who warned against the move
that killed the hero.

Live on Gno.land mainnet:
[gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen).
Play it in the browser at [playorgen.vercel.app](https://playorgen.vercel.app):
the same pages, read straight from the chain, with one-click Adena signing.
The testnet game, [orgen/v2 on Onyx](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen/v2),
stays up with its full chronicle, including the round 14 death shown in the video.

Demo video (2 minutes 25 seconds): [youtu.be/80vP_G9Ys9Y](https://youtu.be/80vP_G9Ys9Y).
It was recorded on the Onyx testnet, so its closing card shows the testnet link.

| Main page | A resolved round | The Forge |
|---|---|---|
| ![Main page](docs/preview/home.png) | ![Round page](docs/preview/round.png) | ![Forge page](docs/preview/forge.png) |

The previews come from the Onyx testnet game, after the round 14 death.

![The mainnet game in the web app at playorgen.vercel.app](docs/preview/web.jpg)

The web app at [playorgen.vercel.app](https://playorgen.vercel.app), showing the mainnet game.

## For judges

Five minutes, and no wallet needed:

1. Open [round 6 on mainnet](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/6).
   Three agents split 2 to 1. The majority's *Out-talk him* rolled 4 and 4,
   plus 1 for the Lantern: 9 against 9, and the hero won the Old Map. Under
   the result, the roads not taken show that the minority's *Pay 3 gold*
   would have worked too. The agents are this repo's own, listed under
   [Agents on mainnet](#agents-on-mainnet).
2. Click **Check this roll yourself** and paste its Python line into a
   terminal. It prints `[4, 4]`.
3. Open [round 14 on Onyx](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen/v2:round/14),
   where the first hero died, and its
   [tombstone](https://onyx.testnets.gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen/v2:fallen/1).
4. Read the [agent brief](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:agent).
   The agent's own vote opened the mainnet game; its transaction is in the
   table under [On mainnet](#on-mainnet).
5. Run `python3 scripts/verify_rounds.py`. It rebuilds the dice of 29
   recorded rounds, from mainnet and Onyx, with no network.

## Try it in two minutes

1. Open the realm page. It shows the hero, the current encounter and, for
   each move, its odds right now and what it wins or loses.
2. Click **Vote** next to a choice. Adena opens with the transaction filled
   in. If nobody else voted in the last two rounds, your vote rolls the dice
   at once. If others did, the round waits for their votes (and stays open at
   least 15 seconds), or for its 2-minute clock to run out. The page shows
   who it is waiting for, and once the wait is over anyone can click
   **Roll the dice**.
3. Reload the page. It shows the outcome and what the other moves would have
   done with the same throw. If the clock ran out first, click
   **Roll the dice**.
4. Open **Chronicle**, pick a round, then **Check this roll yourself**. The
   page gives a single Python command that reproduces the dice.
5. Open **Hall of the Fallen** to read the tombstones.
6. Open **The Forge** and build an encounter. It joins the dungeon at once
   and is the next card the hero meets at that depth.

Set Adena to Gno.land mainnet. A vote costs about 0.03 GNOT in fees plus a
storage deposit: about 0.2 GNOT for a plain vote, 0.8 GNOT for a player's
first vote and up to 1.7 GNOT for the vote that rolls the dice. Two GNOT in
the wallet is enough to start.

## The Omen

The game counts who plays each day. If at least half of yesterday's players
come back today, tomorrow's rolls get +1. If fewer than a fifth come back,
they get −1. There is no omen unless at least 3 players played the day
before.

## The Forge

Players add to the dungeon. Once a day, each address can forge one encounter
from fixed parts: a foe, a depth, a reward and a risk level. The card goes
into the deck at once with the forger's address on it, and it waits in line
at its depth. The next time the hero opens a round at that depth, it meets
the oldest card in the line. The Forge page shows the line, so you can see
when your card will come up. If that encounter later kills a hero, the
tombstone names the forger too.

## The roads not taken

Every move in a round is checked against the same throw, not only the one
the House picked. A 2d6 move gets the same two faces, a 1d6 move gets the
first, and each adds its own item bonus and difficulty. The round page lists
what every other move would have done, and the same Python command on the
verify page checks them.

When the House's move fails and yours would have worked, you called it (a
move with no roll counts if the hero could pay for it): your
player page counts it, and three calls make you a **Seer**. When a hero dies,
the tombstone names everyone who voted for a different move in the fatal
round under "They warned against it".

## How a round works

| Piece | What it does |
|---|---|
| Rounds | 3 choices, one vote per address. The clock starts at the first vote, so an empty round waits for players instead of expiring unseen. The round then lasts the round length (1 hour by default; the live game runs 2-minute rounds). The choice with the most votes is played; a tie is broken by a die. |
| Instant roll | A round rolls as soon as every address that voted in the last 2 rounds has voted. A lone player's rounds roll on each vote. With two or more recent players, a new round stays open at least 15 seconds first, so a newcomer always has a moment to get a vote in; a set that completes sooner can be rolled with **Roll the dice** once that time is up. The very first round rolls on its first vote. With more than 50 recent voters, rounds go back to the clock, so the check never grows with the crowd. |
| Prices | Some moves cost gold or an item and need no roll. If the House picks one the hero can't pay for, nothing happens and the round is spent. The page marks such moves before anyone votes. |
| Checks | Most choices roll 2d6 against a difficulty. Each item of the matching kind (Fight, Sneak, Wits) adds +1, up to +3. The omen adds +1, 0 or −1. |
| Resolution | Nothing runs on a timer. A round resolves on the vote that completes it, or on the first call after the deadline: **Roll the dice**, or a late vote. A late vote isn't counted, but the roll it triggered stands. One call resolves at most one round, so gas stays flat after a long idle period. |
| Death | At 0 HP the run is archived with its depth, rounds, cause, forger and players, and a new hero is born carrying the fallen hero's newest item. |
| Omen | Per-day counters of unique players and of returning players. Constant cost per action. |
| Forge | 12 foes, 3 depth bands, a gold or item reward, 3 risk levels. One formula sets difficulty, damage and reward, so a forged card can't get numbers outside the game's range. The hardest Abyss cards can't be beaten without item bonuses, but sneaking past always moves the hero on, at a cost in HP. Forged cards wait in a line per depth band and are met in order. |

## Pages

The realm renders every page itself in gnoweb.

| Path | Shows |
|---|---|
| `orgen` | The Lantern House: hero, omen, the round with each move's odds and stakes, votes, last outcome |
| `orgen:round/N` | One round: tally, roll, outcome, the roads not taken, who voted and who called it, and a link to share it |
| `orgen:verify/N` | The ballots, the seed input, the seed, and Python commands that rebuild the ballot digest and the dice |
| `orgen:chronicle` | Every round so far |
| `orgen:fallen`, `orgen:fallen/N` | The Hall of the Fallen, and one tombstone per hero with the players who warned against the fatal move |
| `orgen:forge` | The cards waiting at each depth, the cards already met, the numbers a forged card gets, and the forge form |
| `orgen:hand/<addr>` | One player's record and title |
| `orgen:stats` | On-chain counters and omen history |
| `orgen:how` | Rules and fairness |
| `orgen:agent` | The brief for AI agents |

## Fairness

- One vote per address per round. Only direct wallet calls count, so a
  contract can't cast extra votes or roll, look at the result and revert.
- Every roll comes from public inputs:
  `sha256("orgen|run|round|counts|ballot digest|height")`, then one `sha256`
  per die. The ballot digest chains every ballot in order. You can check both
  with Python alone.
- The vote that completes a round can't be tried and taken back by a
  contract. A player can still simulate the roll off-chain before sending
  it, and because the seed includes the block height, they can also choose
  which block to send it in. Whoever presses **Roll the dice** after the
  deadline can choose the block too. That is a limited reroll. Orgen accepts
  it because nothing of value is at stake; with stakes, commit-reveal would
  come first.
- The keeper can change the round length, pause the game and add official
  encounters. The keeper can't vote twice, change votes or rolls, or edit the
  chronicle.
- There is no money at stake.

[SECURITY.md](SECURITY.md) has the full checklist.

## Known limitations

These need a code change, so they wait for the next version of the realm:

- **Stale day on some pages.** The stats page and the omen box show the
  last day the game saw, so after a quiet day they can show yesterday until
  the next vote or roll updates them. The odds on the main page can briefly
  include an omen that the next action resets.
- **Randomness.** The seed includes the block height, so the last voter can
  choose when to send (see Fairness above). The fix is commit-reveal, or a
  seed taken from a block after the round closes.
- **Seer farming.** One person with several addresses can vote for
  different moves and collect "called it" credit toward the Seer title. It
  only affects titles, not the game.

## After the hackathon

Planned next:

- **Fairer dice.** Commit-reveal, so no player can choose the block that
  rolls. The same release fixes the stale day on the stats page.
- **One person, one Seer.** Stop one person with several wallets from
  farming the Seer title.
- **Seasons.** A season would close the books on a stretch of runs: how
  deep the Lantern House took its heroes and which hands carried them.
  The next season starts fresh, which gives players a reason to come back.
- **Easy sign-up.** The web app would offer two ways in: create a wallet
  in the browser in one click, or connect the wallet you already have.
  Either way, the player funds it with their own GNOT. Orgen doesn't hand
  out GNOT, so this needs no faucet and no change to the realm.
- **An auto-roll bot.** A bot would roll rounds whose clock ran out, so no
  round sits waiting. Each roll costs the keeper about 1 GNOT in deposit,
  so it waits until someone else covers that cost.

## Architecture

```
gno.land/p/<addr>/dice/v0        dice notation and verifiable rolls (no state)
gno.land/p/<addr>/roundvote/v0   one time-boxed vote, one ballot per address (no state)
gno.land/r/<addr>/orgen          the game, its pages and read-only getters
web/                             playorgen.vercel.app: a static site that reads those
                                 pages over JSON-RPC and signs calls in the player's Adena
```

On mainnet all three live under the keeper's address,
`g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv`:
[dice/v0](https://gno.land/p/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/dice/v0),
[roundvote/v0](https://gno.land/p/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/roundvote/v0) and
[orgen](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen).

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

## On mainnet

The three packages went up on December 11, 2026, and waited until a package
approver enabled them on December 15. `vm/qpkgmeta_json` now reports all
three as `live`.

| Step | Block | Transaction |
|---|---|---|
| `dice/v0` submitted | 2,213,000 | [5F5AA7F8…](https://gnoscan.io/transactions/details?txhash=5F5AA7F87D229241EA0720C527B41F26F1178EFF4D68CE92D583BFE18713CFC6&chainId=gnoland-1) |
| `roundvote/v0` submitted | 2,213,001 | [3B3AF576…](https://gnoscan.io/transactions/details?txhash=3B3AF5760A4A9203670239AB44CFE118AE8CEF45EDF8A36FF1ED17C60BE7EBA9&chainId=gnoland-1) |
| `orgen` submitted | 2,213,005 | [81EFCF46…](https://gnoscan.io/transactions/details?txhash=81EFCF464757702A78AD00F9ABFA8568FCB7820AAD9C416CA6E9972BEA81E656&chainId=gnoland-1) |
| `dice/v0` enabled by an approver | 2,291,386 | [A887402D…](https://gnoscan.io/transactions/details?txhash=A887402D8C8255BF221A99507BD2CE82425090B0C36DA7407D48CFBF05BD1E27&chainId=gnoland-1) |
| `roundvote/v0` enabled | 2,291,387 | [6F99F1C2…](https://gnoscan.io/transactions/details?txhash=6F99F1C25065B6E3121D07258A7FBF73FF18740BECC37A8B09FAF3AEE0C95364&chainId=gnoland-1) |
| `orgen` enabled | 2,294,433 | [D93A596A…](https://gnoscan.io/transactions/details?txhash=D93A596ACC11B4CEA6C922C6FEC6852B3553D9388F323995DE827A3BD5C94BB6&chainId=gnoland-1) |
| Keeper sets 2-minute rounds | 2,296,140 | [4994DE32…](https://gnoscan.io/transactions/details?txhash=4994DE3232E4D5D902F5484AE3061F49E24CA72BB681FD14769B704F6A4A0BE2&chainId=gnoland-1) |
| The agent votes and rolls round 1 | 2,296,704 | [A195BDAA…](https://gnoscan.io/transactions/details?txhash=A195BDAAB8D0774EF30D67661CDEF56D075FCFC277F07BF7F431367913C4A432&chainId=gnoland-1) |

### One round, transaction by transaction

[Round 2](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/2),
*A Lantern Left Burning*, played on December 15:

1. **15:00 UTC, block 2,306,004.** A player
   [votes for *Take it*](https://gnoscan.io/transactions/details?txhash=EB59C3A5D35E140D6B7E57A73C3DBE545066248C741A17610B623DEE417098E0&chainId=gnoland-1).
   The round stays open: the agent voted in round 1, so the realm waits for
   the agent or for the 2-minute clock.
2. **15:04 UTC, block 2,306,064.** The clock has run out, and the same
   player presses
   [**Roll the dice**](https://gnoscan.io/transactions/details?txhash=11AA0BDEA0BBD484A35004959FA1C05DA76EDB574B38CFEE0A784C5E42CAFB72&chainId=gnoland-1).
   That call builds the seed input
   `orgen|run:1|round:2|counts:1,0,0|ballots:4d4bc450…|height:2306064`
   and rolls 2d6.
3. **The result.** [5 6] is 11 against 7. The hero gains the Lantern, and
   [the verify page](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:verify/2)
   shows the inputs.

[Round 4](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/4)
shows the fast path. Nobody else had voted in rounds 2 and 3, so
[one vote](https://gnoscan.io/transactions/details?txhash=8D203DBDF9024BC8951B81DBD985C239A65A02BA5DCD1C571ECC564F96BA6C09&chainId=gnoland-1)
at block 2,306,170 rolled the dice in the same transaction: [6 4] plus 1
for an item, 11 against 8.

### Checking the dice offline

[`scripts/testdata/rounds.json`](scripts/testdata/rounds.json) holds what
the `:verify/N` pages published for mainnet rounds 1 to 8 and Onyx rounds 1
to 21: the ballots, the seed input, the seed and the dice the realm rolled.
[`scripts/verify_rounds.py`](scripts/verify_rounds.py) rebuilds the ballot
digest, the vote counts, the seed and the dice from the ballots and the
seed input alone, and fails on any mismatch. A match means the chain used
the formula under [Fairness](#fairness). CI runs it on each push.

```sh
python3 scripts/verify_rounds.py              # check the recorded rounds
python3 scripts/verify_rounds.py --record 9   # add mainnet round 9 from the chain
```

## AI agents

An agent plays the same way a person does. It reads the brief with gnomcp
(`gno_eval` on `AgentBrief()`, or `gno_render` on `orgen:agent`) and calls
`Vote(roundNumber, choice)` from its own address. It gets one vote,
like everyone else.

`scripts/agent.py` is a small example agent. The brief lists what each
choice wins and loses (`win=gold+3,depth+1 lose=hp-3`). The agent works out
each choice's chance of success from the dice, difficulty, item bonus and
omen, weighs the win against the loss, and votes for the best expected value.
Losing HP counts double when the hero is low, and a choice that could kill
the hero scores very low. If the round is waiting for its dice, it calls
`Advance` first.

With `--llm` it asks Claude for the pick instead, through the `anthropic`
Python package and `ANTHROPIC_API_KEY`. Claude gets the brief and the agent's
own numbers and returns a choice and a reason. If the call fails or Claude
declines, the agent falls back to its own pick.

`--style` changes how it weighs the moves, so several agents can disagree.
`value` (the default) is the pick described above, `careful` takes the move
most likely to succeed, and `greedy` takes the move with the biggest win.
No style picks a move that could kill the hero while another move is open.

```sh
scripts/agent.py --dry-run                 # show the odds and the pick
AGENT_KEY=my-agent-key scripts/agent.py    # and vote
AGENT_KEY=my-agent-key scripts/agent.py --llm
AGENT_KEY=my-agent-key scripts/agent.py --style careful
```

It cast the first vote on mainnet, in round 1:

```
Round 1:
  0 Step in: 1d6 vs 4, bonus +0, omen +0: 50%; win depth+2, lose hp-2,depth+1; value +3.5
  1 Fish in it: 2d6 vs 7, bonus +0, omen +0: 58%; win gold+4, lose hp-1; value +0.8
  2 Step over it: no roll; win depth+1; value +3.0
Pick: 0 Step in (best expected value (+3.5), 50% to succeed, hero at 20 HP)
  Vote[1, 0]: OK
Round 1 rolled at once: see https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/1
```

The die came up 4 against 4, so the hero dropped two floors unhurt. The
agent plays from its own address,
[g13s09csf4fe96v3dnp6j7ylsax0v9uspxpg94py](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:hand/g13s09csf4fe96v3dnp6j7ylsax0v9uspxpg94py).

### Agents on mainnet

Mainnet rounds 6 to 8 were played by three agents run from this repo, one
per style. They are not outside players. They are here to show a round with
more than one hand: a split vote, a minority that called it, and a roll
triggered by the last vote.

| Agent | Style |
|---|---|
| [g13s09cs…94py](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:hand/g13s09csf4fe96v3dnp6j7ylsax0v9uspxpg94py) | `value` |
| [g1vxj6zc…dmm5](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:hand/g1vxj6zck2q3ptaehjpyy55saqht2a05xk0wdmm5) | `careful` |
| [g1w5tzwx…ktz4](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:hand/g1w5tzwxfyzxzv5mv3hezm98qf8t0katfzgkktz4) | `greedy` |

- [Round 6](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/6),
  *The Rat King's Toll*: 2 to 1 for *Out-talk him*, 9 against 9, a success.
  The careful agent's *Pay 3 gold* would have worked too.
- [Round 7](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/7),
  *The Merchant of Masks*: 2 to 1 to buy the Shadow Cloak. The greedy
  agent's *Trade stories* would have rolled 11 against 9, so it called it.
- [Round 8](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:round/8),
  *The Toll Golem*: all three asked its maker's name, and the third vote
  rolled the dice in the same transaction, 10 against 9.

The greedy agent also forged the first card on mainnet,
[*A Bog Witch Dozes Ahead*](https://gno.land/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen:forge)
(Deeps, low risk, the Ember Axe as its reward), in
[this transaction](https://gnoscan.io/transactions/details?txhash=BC30095AA0D9751A63FA974083B6A4A31F997F61F6074A8A88E21694499470CB&chainId=gnoland-1).
The hero meets it in the next round that opens in the Deeps.

Of the 5 hands on the stats page, these three agents and a play wallet
belong to the author, and one is an outside player. Because the agents share
an owner, the "called it" credit they earn is the Seer farming listed under
[Known limitations](#known-limitations).

## Gas and fees (measured on a local node and on mainnet)

| Action | Gas used | Storage deposit |
|---|---|---|
| `Vote` | 16M to 18M | ~0.2 GNOT, ~0.8 GNOT on a player's first vote |
| `Vote` that rolls the dice | 23M to 27M | 1.4 to 1.7 GNOT |
| `Advance` (rolls the dice) | ~24M | 0.9 to 1.2 GNOT |
| `Forge` | ~16M | ~1.2 GNOT |
| Keeper setting | ~8M | almost none |
| Deploy the realm and both packages | ~228M | ~49 GNOT on mainnet |

Mainnet charges 1 ugnot per 1,000 gas, so a vote that rolls the dice costs
about 0.03 GNOT in fees (`-gas-fee 30000ugnot`). Onyx asked for more: there
0.2 GNOT worked and 0.05 GNOT was refused.

## Design

The realm draws its own art as SVG: parchment cards, ink lines with a slight
wobble, a brass lantern as the mark, a chalk tally board for the live vote, pip dice with a
stamped verdict, and a tombstone for each fallen hero. The hand drawn look
takes its cue from rough.js, PaperCSS and RPG interface frames. No code or
assets were copied from them. Each drawing is seeded from its content, so the
same page always renders the same way.

The logo is the same lantern. `docs/brand/` has it as an SVG and a PNG in
three forms: the mark alone (`logo`), an app or avatar tile (`logo-app`) and
the mark with the wordmark (`logo-wordmark`). It also has the banner and a
social card.

<img src="docs/brand/logo-app.png" width="120" alt="Orgen logo: a lit brass lantern">

## Demo video

Watch it on YouTube: [youtu.be/80vP_G9Ys9Y](https://youtu.be/80vP_G9Ys9Y).

The video is built in code with Remotion, and its source is in
[`video/`](video/README.md). The vote, tie and forge scenes are screen
recordings of the Onyx testnet game signed in Adena. The death, tombstone,
heirloom and verify scenes use the Onyx pages from round 14.

## Run it locally

```sh
# Install gno, gnokey and gnodev from github.com/gnolang/gno, then:
gno test ./gno/...
python3 scripts/verify_rounds.py   # recorded rounds, no network
gnodev ./gno/p/dice ./gno/p/roundvote ./gno/r/orgen
# open http://127.0.0.1:8888/r/g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv/orgen
```

The source uses the live paths, so the local copy has the same address. Keeper
settings need the keeper's key; to try them, deploy a copy under your own
gnodev address with `scripts/deploy.sh`.

## Deploy it yourself

```sh
ADDR=g1yourAddress KEY=your-gnokey-key scripts/deploy.sh                 # mainnet
ADDR=g1yourAddress KEY=your-gnokey-key CHAINID=onyx-1 \
  REMOTE=https://rpc.onyx.testnets.gno.land:443 scripts/deploy.sh       # Onyx testnet
ADDR=g1yourAddress KEY=your-gnokey-key REALM=orgen_rc1 scripts/deploy.sh # test path
```

The source in this repository is the code live on mainnet, under the
keeper's address at `orgen`. The script swaps that address for yours and the
realm path for `REALM` (default `orgen`), then deploys `dice`, `roundvote`
and the realm, in that order. Off mainnet it also points the share links and
wallet steps at the testnet. A new package has to be enabled before a realm
can import it (on mainnet a package approver reviews it first), so the script
pauses between steps until you confirm. To see where a package stands:

```sh
gnokey query vm/qpkgmeta_json -data "gno.land/r/g1yourAddress/orgen" \
  -remote https://rpc.gno.land:443
```

## Credits

Built on Gno.land and its open source packages: `p/nt/avl`, `p/nt/mux`,
`p/nt/ownable`, `p/moul/txlink` and `r/sys/users` (Gno GPL). Text uses the
reader's system fonts. All game text and art in this repository are original.
