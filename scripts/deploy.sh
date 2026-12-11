#!/usr/bin/env bash
# Deploy Orgen: dice, then roundvote, then the realm.
#
# The source is the code live on Gno.land mainnet, under the keeper address
# below. This script copies the code, replaces that address with yours
# everywhere (package paths, owner, links) and the realm path with REALM,
# then deploys the three packages in order. On any chain but gnoland-1 it
# also points the share links and the wallet steps at the testnet.
#
# Usage:
#   ADDR=g1yours... KEY=orgen-deployer scripts/deploy.sh            # mainnet
#   ADDR=g1yours... KEY=orgen-deployer CHAINID=onyx-1 \
#     REMOTE=https://rpc.onyx.testnets.gno.land:443 scripts/deploy.sh   # Onyx testnet
#   ADDR=g1yours... KEY=orgen-deployer REALM=orgen_rc1 scripts/deploy.sh   # dry run path
#   ADDR=<your gnodev address> KEY=<its key> CHAINID=dev \
#     REMOTE=127.0.0.1:26657 REALM=orgen_rc1 scripts/deploy.sh   # local gnodev
#
# Variables:
#   ADDR      your g1 address (required): the namespace and the keeper
#   KEY       gnokey key name (required)
#   CHAINID   default gnoland-1
#   REMOTE    default https://rpc.gno.land:443
#   WEBHOST   site for share links, default https://gno.land on gnoland-1,
#             https://onyx.testnets.gno.land elsewhere
#   REALM     realm path under r/<ADDR>/, default orgen; a version such as
#             orgen/v2 keeps the package name orgen
#   GAS_FEE   default 1000000ugnot
#   GAS       gas wanted per package, default 250000000 (the realm used ~173M locally)
#   DEPOSIT   max storage deposit per package, default 60000000ugnot
#   SKIP_PKGS set to 1 to deploy only the realm (packages already live)
#   PKG_ADDR  namespace of live dice/roundvote packages to import, default ADDR
#             (with SKIP_PKGS=1, reuse packages another address deployed)
#   GNOKEY    gnokey command, default gnokey (may include flags, e.g. "gnokey -home DIR")
#   GNOKEY_TX_FLAGS extra flags for maketx (e.g. -insecure-password-stdin for local tests)
set -euo pipefail

SRC=g1xs8g4c2fv0k5ypkhukx6k5fqs82akgp7v7pacv
SRC_REALM=orgen
: "${ADDR:?set ADDR to your g1 address}"
: "${KEY:?set KEY to your gnokey key name}"
CHAINID=${CHAINID:-gnoland-1}
REMOTE=${REMOTE:-https://rpc.gno.land:443}
if [[ "$CHAINID" == "gnoland-1" ]]; then
  WEBHOST=${WEBHOST:-https://gno.land}
else
  WEBHOST=${WEBHOST:-https://onyx.testnets.gno.land}
fi
REALM=${REALM:-orgen}
GAS_FEE=${GAS_FEE:-1000000ugnot}
GAS=${GAS:-250000000}
DEPOSIT=${DEPOSIT:-60000000ugnot}
GNOKEY=${GNOKEY:-gnokey}

if [[ ! "$ADDR" =~ ^g1[0-9a-z]{38}$ ]]; then
  echo "ADDR does not look like a g1 address: $ADDR" >&2
  exit 1
fi
if [[ ! "$REALM" =~ ^[a-z][a-z0-9_]*(/v[0-9]+)?$ ]]; then
  echo "REALM must be lowercase letters, digits and underscores, optionally /vN: $REALM" >&2
  exit 1
fi
PKGNAME=${REALM%%/*}

ROOT=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
cp -r "$ROOT/gno" "$WORK/"
rm -rf "$WORK/gno/r/orgen/filetests"

# Swap the live address for yours, and the live realm path for REALM.
grep -rl "$SRC" "$WORK/gno" | xargs sed -i "s/$SRC/$ADDR/g"
PKG_ADDR=${PKG_ADDR:-$ADDR}
if [[ "$PKG_ADDR" != "$ADDR" ]]; then
  grep -rl "gno.land/p/$ADDR/" "$WORK/gno/r" | xargs sed -i "s#gno.land/p/$ADDR/#gno.land/p/$PKG_ADDR/#g"
fi
if [[ "$REALM" != "$SRC_REALM" ]]; then
  sed -i "s#/r/$ADDR/$SRC_REALM\"#/r/$ADDR/$REALM\"#" "$WORK/gno/r/orgen/gnomod.toml" "$WORK/gno/r/orgen/orgen.gno"
  # The package name must match the path's last element (before any /vN).
  sed -i "s/^package orgen$/package $PKGNAME/" "$WORK"/gno/r/orgen/*.gno
fi
if [[ "$CHAINID" != "gnoland-1" ]]; then
  sed -i "s#webHost = \"https://gno.land\"#webHost = \"$WEBHOST\"#" "$WORK/gno/r/orgen/orgen.gno"
  sed -i "s/Gno.land mainnet/the Gno.land testnet/g" "$WORK/gno/r/orgen/render.gno"
fi

deploy() {
  local path=$1 dir=$2
  echo "==> addpkg $path"
  $GNOKEY maketx addpkg -pkgpath "$path" -pkgdir "$dir" \
    -gas-fee "$GAS_FEE" -gas-wanted "$GAS" -max-deposit "$DEPOSIT" \
    -chainid "$CHAINID" -remote "$REMOTE" -broadcast ${GNOKEY_TX_FLAGS:-} "$KEY"
}

if [[ "${SKIP_PKGS:-}" != "1" ]]; then
  deploy "gno.land/p/$ADDR/dice/v0" "$WORK/gno/p/dice"
  deploy "gno.land/p/$ADDR/roundvote/v0" "$WORK/gno/p/roundvote"
  echo "Wait until both packages load at $WEBHOST/p/$ADDR/dice/v0, then press Enter."
  [[ "$CHAINID" == "dev" ]] || read -r _
fi
deploy "gno.land/r/$ADDR/$REALM" "$WORK/gno/r/orgen"

echo "==> smoke test"
$GNOKEY query vm/qeval -data "gno.land/r/$ADDR/$REALM.AgentBrief()" -remote "$REMOTE"
echo "Done: $WEBHOST/r/$ADDR/$REALM"
