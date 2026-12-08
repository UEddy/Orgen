// PKGPATH: gno.land/r/demo/main

package main

import (
	"testing"

	"gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen"
)

const (
	alice address = "g1v9kxjcm9qqqqqqqqqqqqqqqqqqqqqqqqhkkcn4"
	bob   address = "g1vfhkyqqqqqqqqqqqqqqqqqqqqqqqqqqq99j5a8"
	carol address = "g1vdshymmvqqqqqqqqqqqqqqqqqqqqqqqqlxn47h"
)

func main(cur realm) {
	for i, who := range []address{alice, bob, carol} {
		testing.SetRealm(testing.NewUserRealm(who))
		orgen.Vote(cross(cur), 1, i%2)
	}
	testing.SkipHeights(800) // 4000 s: past the 1 h deadline
	testing.SetRealm(testing.NewUserRealm(alice))
	orgen.Advance(cross(cur))
	println(orgen.Render(""))
	println("=====")
	println(orgen.Render("verify/1"))
}

// Output:
// # Orgen
//
// *One hero. Every hand on Gno.land. Nobody owns it.*
//
// [🔥 Tavern](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen) · [📜 Chronicle](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:chronicle) · [🪦 Hall of the Fallen](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:fallen) · [⚒️ Forge](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:forge) · [📊 Stats](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:stats) · [❔ How it works](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:how)
//
// ![Ilsa the Last Round, HP 20 of 20, 2 gold, depth 1](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NDAiIGhlaWdodD0iMjMwIiB2aWV3Qm94PSIwIDAgNjQwIDIzMCIgZm9udC1mYW1pbHk9InVpLXNhbnMtc2VyaWYsc3lzdGVtLXVpLC1hcHBsZS1zeXN0ZW0sU2Vnb2UgVUksUm9ib3RvLHNhbnMtc2VyaWYiPjxkZWZzPjxwYXR0ZXJuIGlkPSJoZCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMS4yIiBmaWxsPSIjMWUyYTRhIi8+PC9wYXR0ZXJuPjxsaW5lYXJHcmFkaWVudCBpZD0iaGIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4MT0iMCIgeTE9IjAiIHgyPSI2NDAiIHkyPSIyMzAiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmOGEzZCIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiM4YjVjZjYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmNWM0NTEiLz48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJncmFkaWVudFRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiBmcm9tPSIwIDMyMCAxMTUiIHRvPSIzNjAgMzIwIDExNSIgZHVyPSI4cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0iaGciPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmOGEzZCIgc3RvcC1vcGFjaXR5PSIuNTUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZjhhM2QiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iNjM3IiBoZWlnaHQ9IjIyNyIgcng9IjE4IiBmaWxsPSIjMGIxMDIwIi8+PHJlY3QgeD0iMS41IiB5PSIxLjUiIHdpZHRoPSI2MzciIGhlaWdodD0iMjI3IiByeD0iMTgiIGZpbGw9InVybCgjaGQpIi8+PHJlY3QgeD0iMS41IiB5PSIxLjUiIHdpZHRoPSI2MzciIGhlaWdodD0iMjI3IiByeD0iMTgiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNoYikiIHN0cm9rZS13aWR0aD0iMyIvPjxjaXJjbGUgY3g9IjExMCIgY3k9IjExOCIgcj0iODgiIGZpbGw9InVybCgjaGcpIi8+PGNpcmNsZSBjeD0iMTEwIiBjeT0iMTE4IiByPSI3MiIgZmlsbD0iIzExMTgzMyIgc3Ryb2tlPSIjZmRlMDQ3IiBzdHJva2Utb3BhY2l0eT0iLjM1Ii8+PHBhdGggZD0iTTcwIDE5MCBRNzQgMTIwIDExMCA5OCBRMTQ2IDEyMCAxNTAgMTkwIFoiIGZpbGw9IiNjYThhMDQiLz48cGF0aCBkPSJNODYgMTAwIFE5MCA1OCAxMTAgNTIgUTEzMCA1OCAxMzQgMTAwIFExMjIgOTAgMTEwIDkwIFE5OCA5MCA4NiAxMDAgWiIgZmlsbD0iI2NhOGEwNCIgc3Ryb2tlPSIjZmRlMDQ3IiBzdHJva2Utd2lkdGg9IjIiLz48ZWxsaXBzZSBjeD0iMTEwIiBjeT0iOTIiIHJ4PSIxNyIgcnk9IjE0IiBmaWxsPSIjMDUwNzBmIi8+PGNpcmNsZSBjeD0iMTA0IiBjeT0iOTIiIHI9IjIuMiIgZmlsbD0iI2Y1YzQ1MSIvPjxjaXJjbGUgY3g9IjExNiIgY3k9IjkyIiByPSIyLjIiIGZpbGw9IiNmNWM0NTEiLz48bGluZSB4MT0iMTQ4IiB5MT0iMTQwIiB4Mj0iMTQ4IiB5Mj0iMTU4IiBzdHJva2U9IiM5YWE0YmYiIHN0cm9rZS13aWR0aD0iMiIvPjxyZWN0IHg9IjE0MCIgeT0iMTU4IiB3aWR0aD0iMTYiIGhlaWdodD0iMjAiIHJ4PSI0IiBmaWxsPSIjZjVjNDUxIiBvcGFjaXR5PSIuOTUiLz48Y2lyY2xlIGN4PSIxNDgiIGN5PSIxNjgiIHI9IjE0IiBmaWxsPSIjZjVjNDUxIiBvcGFjaXR5PSIuMjUiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iLjE1Oy40Oy4xNSIgZHVyPSIyLjRzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvY2lyY2xlPjx0ZXh0IHg9IjIyOCIgeT0iNTIiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNmM2U5ZDIiIGZvbnQtd2VpZ2h0PSI3MDAiPklsc2EgdGhlIExhc3QgUm91bmQ8L3RleHQ+PHRleHQgeD0iMjI4IiB5PSI3NiIgZm9udC1zaXplPSIxMyIgZmlsbD0iIzlhYTRiZiIgZm9udC13ZWlnaHQ9IjUwMCI+UnVuIDEgwrcgMSByb3VuZHMgc3Vydml2ZWQgwrcgU2hhbGxvd3M8L3RleHQ+PHRleHQgeD0iMjI4IiB5PSIxMDYiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5YWE0YmYiIGZvbnQtd2VpZ2h0PSI2MDAiPkhQIDIwLzIwPC90ZXh0PjxyZWN0IHg9IjIyOCIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iMjQ1IiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSIyNjIiIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjI3OSIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iMjk2IiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSIzMTMiIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjMzMCIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iMzQ3IiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSIzNjQiIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjM4MSIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iMzk4IiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSI0MTUiIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjQzMiIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iNDQ5IiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSI0NjYiIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjQ4MyIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iNTAwIiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48cmVjdCB4PSI1MTciIHk9IjExNCIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiByeD0iMyIgZmlsbD0iI2VmNDQ0NCIvPjxyZWN0IHg9IjUzNCIgeT0iMTE0IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIzIiBmaWxsPSIjZWY0NDQ0Ii8+PHJlY3QgeD0iNTUxIiB5PSIxMTQiIHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgcng9IjMiIGZpbGw9IiNlZjQ0NDQiLz48Y2lyY2xlIGN4PSIyMzYiIGN5PSIxNTIiIHI9IjgiIGZpbGw9IiNmNWM0NTEiLz48Y2lyY2xlIGN4PSIyMzYiIGN5PSIxNTIiIHI9IjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ExNjIwNyIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48dGV4dCB4PSIyNTAiIHk9IjE1NyIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2YzZTlkMiIgZm9udC13ZWlnaHQ9IjYwMCI+MiBnb2xkPC90ZXh0PjxwYXRoIGQ9Ik0zNTIgMTQ0IGw4IDE0IGgtMTYgeiIgZmlsbD0iIzhiNWNmNiIvPjx0ZXh0IHg9IjM2NiIgeT0iMTU3IiBmb250LXNpemU9IjE0IiBmaWxsPSIjZjNlOWQyIiBmb250LXdlaWdodD0iNjAwIj5EZXB0aCAxPC90ZXh0PjxyZWN0IHg9IjYwNCIgeT0iMjgiIHdpZHRoPSIxMiIgaGVpZ2h0PSI1NiIgcng9IjQiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9Ii43Ii8+PHJlY3QgeD0iNjA0IiB5PSI4NiIgd2lkdGg9IjEyIiBoZWlnaHQ9IjU2IiByeD0iNCIgZmlsbD0iIzZkMjhkOSIgb3BhY2l0eT0iLjciLz48cmVjdCB4PSI2MDQiIHk9IjE0NCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjU2IiByeD0iNCIgZmlsbD0iIzdmMWQxZCIgb3BhY2l0eT0iLjciLz48cGF0aCBkPSJNNTk2IDQyIGwtMTAgLTYgdjEyIHoiIGZpbGw9IiNmNWM0NTEiLz48dGV4dCB4PSIyMjgiIHk9IjE5MiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzlhYTRiZiIgZm9udC13ZWlnaHQ9IjUwMCI+RW1wdHktaGFuZGVkPC90ZXh0Pjwvc3ZnPg==)
//
// > [!NOTE]
// > **No omen today.** Luck is even.
// >
// > Tomorrow's omen: **0 of yesterday's 3 hands** are back today. At least 2 back brings good luck. If none come back, bad luck.
//
// ## Round 2 · A Lantern Left Burning
//
// *Shallows*
//
// > On a ledge above a drop, a lantern burns all by itself.
//
// | | Choice | Check | Votes | |
// |---|---|---|---|---|
// | 0 | Take it | Sneak · 2d6 vs 7 | 0 | [**Vote →**](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen$help&func=Vote&choice=0&roundNumber=2) |
// | 1 | Leave it | no roll | 0 | [**Vote →**](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen$help&func=Vote&choice=1&roundNumber=2) |
// | 2 | Follow its light | Wits · 2d6 vs 8 | 0 | [**Vote →**](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen$help&func=Vote&choice=2&roundNumber=2) |
//
// ⏳ **Voting closes in 1 h** (Feb 14, 01:38 UTC). 0 hands have voted. One vote per address.
//
// ## Last round
//
// The tavern chose **Pay 3 gold** (3 hands). *The king bites each coin and waves the hero through.* (HP 20, 2 gold, depth 1)
//
// [Round 1 in full](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:round/1) · [Check this roll yourself](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:verify/1)
//
// ## First time in the tavern?
//
// 1. Install the [Adena](https://adena.app) wallet and pick the Gno.land testnet.
// 2. Get free test GNOT from the [faucet](https://faucet.gno.land).
// 3. Click **Vote →** next to the move you want. Your name joins this round's hands.
//
// Building an AI agent? Read [the agent brief](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:agent): your agent can join the party with one vote, like anyone else.
//
// =====
// # Check round 1 yourself
//
// [🔥 Tavern](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen) · [📜 Chronicle](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:chronicle) · [🪦 Hall of the Fallen](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:fallen) · [⚒️ Forge](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:forge) · [📊 Stats](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:stats) · [❔ How it works](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/orgen:how)
//
// Orgen's dice come from public inputs, so anyone can recompute them. No Gno needed.
//
// **1. The seed input**, built when the round was rolled at block 923:
//
// ```
// orgen|run:1|round:1|counts:2,1,0|ballots:5f3bd43a5f0b298b164a7076c9eb836f1a13e89edede2bdcee5eb9f3208bc46b|height:923
// ```
//
// **2. The seed** is `sha256(input)`:
//
// ```
// 124fa001a042a2bce6d12d2947c87de32ca1792fa1354cc7fd5818a31db7e21d
// ```
//
// **3. Each purpose gets its own seed:** `sha256(seed + "/" + purpose)`, for `tie`, `check`, `draw` and `birth`.
//
// **4. Die *i*** with *s* sides is `sha256(subseed + ":" + i + ":0")`, first 8 bytes as a big-endian number, mod *s*, plus 1.
//
// This choice needed no roll.
//
// > [!NOTE]
// > **The honest part.** Gno has no hidden on-chain randomness. The inputs include every ballot and the block height, so whoever votes last or triggers the roll has a small say in the result. Orgen has no money at stake, and only direct wallet calls count, so a script cannot roll, peek and undo. If stakes are ever added, commit-reveal comes first.
