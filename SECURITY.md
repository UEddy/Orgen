# Orgen security review

Orgen is checked against the 13-item review checklist in Gno's own
[`gno-ai-contract-review.md`](https://github.com/gnolang/gno/blob/master/docs/resources/gno-ai-contract-review.md).
Each item below says how Orgen meets it and where to look. The tests in
[`orgen_test.gno`](gno/r/orgen/orgen_test.gno) cover the attacker cases.

| # | Checklist item | Orgen | Where |
|---|---|---|---|
| 1 | Authenticated mutators take `cur realm` and call `cur.IsCurrent()` | Every state-changing function goes through `guardPlayer` or `guardOwner`, and both check `cur.IsCurrent()` first. Identity always comes from `cur.Previous().Address()`, never from an argument. | [`orgen.gno` guardPlayer / guardOwner](gno/r/orgen/orgen.gno) |
| 2 | No `chain/runtime/unsafe` alongside `cur realm` | Not imported anywhere. CI fails if it ever appears. | [`ci.yml`](.github/workflows/ci.yml) |
| 3 | `IsUserCall()`, not `IsUser()`, where it matters | `Vote`, `Advance` and `Forge` require `cur.Previous().IsUserCall()`. Orgen moves no money, so the risk here is dice grinding: a contract or a `maketx run` script could resolve a round, read the result and panic to undo it until the dice suit it. Only direct wallet calls can play, so that loop is closed. | `guardPlayer`; test `TestContractsAndScriptsCannotPlay` |
| 4 | No exported function returns a pointer to internal mutable state | Every getter (`CurrentHero`, `CurrentRound`, `GetRun`, `GetHand`, `AgentBrief`) returns a value copy with freshly built slices. | [`views.gno`](gno/r/orgen/views.gno); test `TestGettersReturnCopies` |
| 5 | No exported function returns a `/p/` pointer with mutation methods | The realm never returns `*roundvote.Round` or `*avl.Tree`. They stay in unexported package variables. | [`orgen.gno`](gno/r/orgen/orgen.gno) |
| 6 | No exported `/p/` struct field is a pointer to a mutable type | `roundvote.Round` keeps all fields unexported. `dice` types hold only values. | [`roundvote.gno`](gno/p/roundvote/roundvote.gno), [`dice.gno`](gno/p/dice/dice.gno) |
| 7 | No method takes a caller-supplied callback and invokes it | No exported realm function or `/p/` method takes a function. The tie-break is an integer pick that the realm computes itself. | `roundvote.Close(now, pick)` |
| 8 | Interface parameters guarded by canonical-type asserts | No exported function takes an interface. Every parameter is an `int`, `int64`, `bool` or `address`. | all exported functions |
| 9 | No `realm` value stored | Only addresses are stored. The keeper role is held by `p/nt/ownable`. | [`orgen.gno`](gno/r/orgen/orgen.gno) |
| 10 | `/p/` fields with callback iterators are unexported | `roundvote.Round.ballots` and `order` are unexported. `Ballots(offset, limit)` returns copies. | [`roundvote.gno`](gno/p/roundvote/roundvote.gno) |
| 11 | Sensitive state types declared in the realm | Hero, runs, hands, chronicle entries and forge proposals are all realm types. `/p/` holds only the generic vote and dice logic. | [`game.gno`](gno/r/orgen/game.gno), [`forge.gno`](gno/r/orgen/forge.gno) |
| 12 | `Render` sanitizes path segments and user values | Numbers are parsed with a length cap, addresses are checked with `IsValid()`, and unknown routes fall through to a fixed page. Players never send free text: forged encounters are indexes into fixed tables. Names come from `r/sys/users`, whose usernames are restricted to letters, digits and underscores. SVG text is XML-escaped, and image alt text cannot close the markdown. | [`render.gno`](gno/r/orgen/render.gno), [`art.gno`](gno/r/orgen/art.gno); test `TestEveryPageRendersEvenWithHostileInput` |
| 13 | `GetCoin`, not `GetCoins`, for balance checks | Not applicable: Orgen holds and moves no coins. Any future war-chest release will use `GetCoin` with a fixed denom. | — |

## What the keeper can and cannot do

The keeper is the deploying address, held in `p/nt/ownable`.

- **Can:** change the length of future rounds (60 s to 24 h), pause and
  resume play, add official encounters from the same balanced formula as
  the Forge, and hand the role to another address.
- **Cannot:** vote more than once, change or delete votes, choose dice
  results, edit the chronicle, or revive or kill a hero.

## Gas and storage are bounded

- A vote is O(1): one tree insert and a counter.
- Closing a round is O(choices) plus, only when the House's move failed, a
  read of at most 200 ballots to credit the players who called it
  (`maxCallers`). Test: `TestCallersWhoseRoadWouldHaveWorkedGetForesight`.
- The instant roll checks one counter against the size of the recent voter
  set: every address that voted in the last 2 rounds (`QuorumRounds`). Each
  round adds at most 51 ballots (`QuorumCap` + 1) and drops addresses older
  than 2 rounds, so the set never holds more than about 100. With more than
  50 recent voters, rounds go back to the clock. Tests:
  `TestQuorumRollsTheRoundEarly`, `TestTheQuorumWaitsForHandsFromTheLastTwoRounds`,
  `TestBigRoundsFallBackToTheClock`.
- When two or more players are in the quorum, a new round can't roll early
  for its first 15 seconds (`QuorumGrace`), so a fast group can't close
  every round before a newcomer's vote lands. A lone player isn't held back.
  Tests: `TestANewRoundGivesNewcomersAMoment`, `TestALonePlayerNeverWaits`.
- `catchUp` resolves at most one round per call, however
  long the game sat idle. An empty round's clock doesn't start until its
  first vote, so idle days never pile up rounds. Tests: `TestCatchUpIsBounded`,
  `TestEmptyRoundWaitsForTheFirstVote`.
- A vote that arrives after the deadline rolls the round and returns without
  panicking, so the roll it triggered stands and can't be undone by a revert.
  The late vote isn't counted. Test: `TestLateVoteRollsTheDiceAndTheRollStands`.
- The forge accepts at most 20 encounters a day and one per address. Drawing
  the next forged card pops the front of one band's line.
- A move with a price checks the hero's gold or items first. If the hero
  can't pay, nothing happens. Test: `TestAPriceTheHeroCantPayDoesNothing`.
- A round stores its seed input and three packed item bonuses, not the
  results of the roads not taken. Those are rebuilt from the seed when a
  page is rendered.
- Every list page is paginated.

## Randomness, honestly

Gno has no hidden on-chain randomness. Orgen's seed is
`sha256("orgen|run|round|counts|ballot digest|height")`, so the last voter or
whoever triggers the roll has a small influence. With the instant roll, the
player whose vote completes a round can simulate it off-chain first and see
how each of their 2 or 3 votes would land. Because the block height is part
of the seed, they can also wait for a block where their pick succeeds, and
whoever presses Roll the dice after the deadline can choose the block too.
That is a limited reroll, bounded by the round's choices and its clock.
Orgen accepts this because nothing of value is at stake, and only direct
wallet calls can play, so nobody can roll, peek and undo in one transaction. Every roll is published and can be
recomputed in one line of Python on the realm's `:verify/N` page. If stakes
are ever added, commit-reveal comes first.

## Reporting

Open an issue on this repository, or contact the keeper address on-chain.
