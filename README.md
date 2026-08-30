# CKB Geo-Wars

A real-time, multiplayer territory-conquest game on the Nervos CKB blockchain.
Players pledge to a nation, conquer countries on a world map, and every conquest
is a **real micro-payment on Fiber** (CKB's Lightning-style payment network).
When the session ends, the final board **settles on CKB L1** — so the game state
is on-chain and syncs to any device.

**Live:** client on Vercel · game server at `https://ckb-geo-wars.onrender.com`

---

## 1. Why this architecture

The original version wrote **every conquest** as a CKB L1 transaction signed by
JoyID. It worked, but a single conquest cost ~10–20 seconds — three full-chain
cell scans, a fixed 5-second indexer sleep, and a passkey popup — which is fatal
for a game where you click a country and expect it to flip.

The fix is the standard "fast on-chain game" split, and it's the architecture
this repo implements:

| Layer | What it does | Speed |
|---|---|---|
| **Game server** (WebSocket) | Authoritative board. Resolves conquests, broadcasts to all players. | instant |
| **Fikey / Fiber** | The money. Each conquest is a pre-approved micro-payment. | ~125 ms |
| **CKB L1** | Settlement. The final board is written on-chain when the game ends. | once per game |

L1 is used for what it's good at (durable, verifiable state) and nothing else.

---

## 2. Repository layout

```
ckb-geo-wars/
├── client/                    React (CRA + CRACO) frontend
│   └── src/
│       ├── fikey/             ← the Fikey wallet integration (see §4)
│       │   ├── connect.ts       vendored @fikey/connect SDK
│       │   ├── protocol.ts      vendored postMessage contract
│       │   └── session.ts       Fikey singleton, invoices, config
│       ├── net/gameSocket/    WebSocket client for the game server
│       ├── chain/             CKB reads
│       │   ├── boardState/      reads the settled board from L1
│       │   └── format/          ISO + shannon display helpers
│       ├── game/              game rules, economy, tribute, state
│       └── components/        UI (map, panels, wallet button)
├── server/                    authoritative game server (Node + ws)
│   └── src/
│       ├── geo-server.ts        entry point (WS protocol + live board)
│       ├── geo-server/          socket handlers + authoritative board
│       ├── settlement/          writes the final board to CKB
│       └── boardState/          the on-chain state cell + encoding
└── ckb_geo_wars_contract/     Rust type script (CKB VM)
```

---

## 3. How a game flows

```
Connect Fikey        fikey.connect()            → player's CKB address (no keys leave the wallet)
Pledge a nation      (local)                    → you now represent a faction
Enter Game           fikey.startSession()       → approve a spending cap ONCE; opens a Fiber channel
Conquer a country    createInvoice → fikey.pay  → real Fiber payment, no popup
                     → server resolves + broadcasts to every player
End Game & Cash Out  server settles to CKB      → final board written on-chain
                     fikey.cashOut()            → unspent budget returns to your address
Open anywhere        reads the settled cell     → same board, any device
```

---

## 4. How Fikey is used — in detail

[Fikey](https://github.com/Felabs1/fikey) is a **non-custodial session wallet**.
The player approves a spending limit once; after that the game charges them per
action with no wallet popups. The limit is enforced by an on-chain lock script,
not by trust.

### 4.1 The trust boundary

The Fikey **keychain** is a wallet app at its own origin, embedded here as an
iframe. Your game's JavaScript can never read the keys — the browser's
same-origin policy isolates it. All the game gets is an address, session status,
and payment results.

```
┌──────────────────────────────┐          ┌──────────────────────────────┐
│  GEO-WARS (your origin)      │  iframe  │  FIKEY KEYCHAIN (its origin) │
│  src/fikey/connect.ts  ───────────────► │  • holds the player's keys   │
│   • connect / startSession   │ postMsg  │  • funds the vault           │
│   • pay({ invoice })         │ ◄──────► │  • opens the Fiber channel   │
│                              │          │  • signs, pays, settles      │
│  keys NEVER cross this line ─┼──────────┼─►                            │
└──────────────────────────────┘          └──────────────────────────────┘
```

### 4.2 Why the SDK is vendored (temporary)

> **This is a deliberate workaround, not the intended integration.** It exists
> only because the Fikey repo is under a hackathon freeze and cannot be modified
> right now. It goes away as soon as the package is published.

**What it should be.** A game integrates Fikey the way it integrates any SDK:

```sh
npm install @fikey/connect
```
```ts
import { createFikeyConnect } from "@fikey/connect";
```

**Why it isn't, yet.** `@fikey/connect` lives inside the Fikey monorepo and is
still marked `"private": true`, so it cannot be installed from npm — and geo-wars
is a *separate* repo, so it can't use a workspace link either. Publishing it
requires editing that repo's `package.json`, which the hackathon freeze forbids.

**So instead:** the two source files are copied verbatim into
`client/src/fikey/` — `connect.ts` (the SDK) and `protocol.ts` (the postMessage
contract). This is cheap and safe to do because the SDK has **zero runtime
dependencies** — it's pure DOM + `postMessage` — so a copy behaves identically to
an installed package. The only change from upstream is dropping `.js` import
extensions for CRA/webpack resolution.

**The cost.** The copies can drift. If the Fikey protocol changes, these files
must be updated by hand, and nothing will warn you — a protocol mismatch shows up
as a silent failure in the iframe handshake.

**Migrating once Fikey is published** (the package name `@fikey/connect` is
already available on npm, so no rename is expected):

1. In the Fikey repo: drop `"private": true`, add
   `"publishConfig": { "access": "public" }` and `"files": ["dist"]`, then
   `npm publish --access public`.
2. Here: `npm install @fikey/connect`
3. Delete `client/src/fikey/connect.ts` and `client/src/fikey/protocol.ts`
4. In `client/src/fikey/session.ts`, change
   `from "./connect"` → `from "@fikey/connect"`

`session.ts` is *not* vendored — it's this game's own Fikey configuration
(endpoints, cap, invoice minting) and stays either way. That's why the import
swap is a one-line change.

### 4.3 Connecting — `ConnectWallet.tsx`

```ts
const account = await fikey.connect();   // → { address: "ckt1..." }
```

Returns the player's **standard secp256k1 CKB address** — the same address
cash-outs settle back to. This address is also the player's identity on the game
server, so ownership survives reconnects.

### 4.4 Entering a game = starting a session

```ts
const session = await fikey.startSession({
  capCkb: DEFAULT_CAP_CKB,          // 300 CKB — the most the game may ever spend
  hours: DEFAULT_SESSION_HOURS,     // 2
  receiverPubkey: await getReceiverPubkey(),
});
startLiveSession(myNation, address); // join the authoritative game server
```

This is the **only** approval the player ever sees. It funds their vault and
opens a Fiber payment channel. Takes ~60–90 s (real channel open on testnet).

**`receiverPubkey` is discovered, not hardcoded** (`session.ts`). The hosted and
local Fikey deployments run *different* receiver nodes; a stale pubkey opens a
channel to a node that isn't there and silently stalls. So the client asks the
relay:

```ts
const res = await fetch(`${RELAY_URL}/api/health`);
const { receiverPubkey } = await res.json();
```

### 4.5 Charging per conquest — `GameContext.tsx`

Every conquest is a real payment, and it happens **before** the server is told,
so nobody gets a territory they didn't pay for:

```ts
const invoice = await createInvoice(cost, `geo-wars conquer ${iso}`);
const res = await fikey.pay({ invoice, amountCkb: cost });
if (!res.ok) throw new Error(res.error ?? "payment failed");
socket.conquer(iso, nation);   // only now does the board change
```

Invoices are minted on the **game's own receiver node** through the relay's
whitelisted `/rpc-receiver` (`session.ts`). One invoice per payment — they're
single-use. Never expose a raw Fiber node RPC; it controls the node's funds.

### 4.6 Live budget

```ts
fikey.on("session", (s) => setSession(s as FikeySession));
```

Drives the `remaining / cap CKB` readout in the header. Amounts cross the iframe
as **decimal strings of shannons** (postMessage can't carry `bigint`).

### 4.7 Cashing out

```ts
settleGame();                                  // server writes the board to CKB
const { settlementTx } = await fikey.cashOut(); // unspent budget → player's address
```

Two independent settlements: the **game state** (server-signed, §5) and the
**player's money** (Fikey's cooperative channel close, settling to the player's
own address on L1).

### 4.8 Honest limits

- **Payments are one-directional** (player → game). Fikey doesn't do player→player
  payouts yet, so conquest fees go to the game rather than to the previous owner.
- **The cap is the hard guarantee.** During a session, funds are in a Fiber
  channel whose keys live on the operator's node — worst case you lose that
  session's cap, never your wallet balance.
- **On-chain expiry is best-effort** (no trusted clock inside a CKB script). The
  cap, not the expiry, is what actually binds.

---

## 5. Settlement — how game state reaches CKB

When a game ends, the whole final board is written into **one state cell** on CKB
testnet, signed by the server's key.

### 5.1 Why one cell instead of one per territory

Each territory cell locks **610 CKB**, and the deployed type script only accepts
*conquest-shaped* updates (owner must change, price must be exactly ×1.20, and
the cell must already exist). That makes per-territory settlement both wildly
expensive and unable to express an arbitrary final board. One state cell holds
the entire board, always succeeds, and is **re-spent** on each settlement — so
only the first settlement costs capacity; later ones are just fees.

### 5.2 Where it lives, and who may rewrite it

```
lock = secp256k1_blake160 of the settlement key   → only the settler can spend it
type = Type ID (RFC 0022)                         → exactly one such cell can exist
data = compact binary board (below)
```

**This replaced an `AlwaysSuccess` lock with fixed args `"GEOWST01"` and no type
script.** That cell was spendable by *anyone* on testnet, so any user could
rewrite the entire board — every tile, owner and price — and both the server (on
boot) and every browser (on load) would read it back as truth. The lock closes
that. The Type ID closes the second half: without it, an attacker can still
*create* a decoy cell at the settler's lock and win the "newest timestamp" race.

Be explicit about the trade-off: the board is now centrally controlled by the
settlement key. That was already true in practice — the game server is
authoritative — so this makes it honest rather than open. Multi-sig is the
follow-up, and should land before real value moves.

**Finding the cell.** Type ID args are only knowable once the cell exists, so
discovery walks a fallback chain, most trustworthy first:

| # | Source | Trust |
|---|---|---|
| 1 | `GEO_STATE_TYPE_ARGS` / `REACT_APP_GEO_STATE_TYPE_ARGS` | trustless — Type ID guarantees uniqueness |
| 2 | the game server's `/healthz` (`stateTypeArgs`) | trusts the server to name the right cell |
| 3 | the legacy `AlwaysSuccess` cell | migration only — carried into the new cell by the next settlement |

After each settlement the server prints the value to pin:

```
[settle] state cell Type ID args (newly minted): 0x…
[settle]   server: GEO_STATE_TYPE_ARGS=0x…
[settle]   client: REACT_APP_GEO_STATE_TYPE_ARGS=0x…
```

**Migrating an existing board is automatic:** the old cell is `AlwaysSuccess`, so
the server can spend it itself. The next settlement reads the old board, consumes
that cell, and writes the same board into the new locked one. Pin the printed
args afterwards.

### 5.3 Encoding (v1)

CKB charges ~1 CKB per byte, so the format is deliberately tight — owners and
nations are stored once and referenced by index, making each tile 12 bytes:

```
"GEOW" | ver u8 | ts u64le
       | nationCount u8   ( len u8 + utf8 )*
       | ownerCount  u8   ( 32-byte lock hash )*
       | tileCount   u16le( iso 2B | ownerIdx u8 | nationIdx u8 | price u64le )*
```

`0xFF` means "none" (unclaimed owner / nation). Kept in sync between
`server/src/boardState/` and `client/src/chain/boardState/`.

### 5.4 Cross-device sync

This is the payoff. Three things read that cell:

1. **Any browser on load** (`ChainIntegration.tsx` → `fetchSettledBoard`) — open
   the game on a different device and you get the same board. Ownership is
   matched by comparing your address's lock hash to the stored one.
2. **The game server on boot** (`readSettledBoard`) — a restart, redeploy, or
   free-tier spin-down resumes from the last settled board rather than an empty
   map.
3. **The next settlement**, which re-spends the cell.

Because of (2), losing the server's memory is not a data-loss event.

### 5.5 Identity round-trip

Owners are stored on-chain as **lock hashes**. During a live session a player's
identity is their **address**. Settlement therefore accepts either form —
otherwise a board loaded back from chain would fail to re-settle and ownership
would silently reset to unclaimed.

---

## 6. The on-chain contract

`ckb_geo_wars_contract/` — a Rust **type script** (ckb-std) that validates
territory-cell state transitions.

**Deployed (testnet):** `code_hash 0xd285e873…a384b04b`, `hash_type data2`

Cell data (48 bytes + 2-byte ISO suffix):

| offset | size | field |
|---|---|---|
| 0 | 4 | version (= 1) |
| 4 | 32 | owner_id — owner's lock hash; all-zero = unclaimed |
| 36 | 4 | nation_id — 1-based index into the sorted nation list |
| 40 | 8 | price (shannons) |
| 48 | 2 | country ISO |

**Rules enforced** (`validate.rs`):

- *Genesis mint*: output unclaimed, nation 0, price ≠ 0, capacity ≥ 610 CKB
- *Conquest*: `new_price == old_price * 1.2`, owner **must** change, nation ≠ 0,
  capacity ≥ 610 CKB

Territory cells use an **AlwaysSuccess lock** — ownership lives in cell *data*,
not the lock, so anyone may submit a valid conquest and the type script enforces
the rules. Note what is **not** enforced: payment routing to the previous owner,
and a witness binding the buyer's signature to `owner_id`. Both are listed as
next milestones in the contract README.

**This per-territory mode has been retired.** It was unreachable from the UI
once Fikey replaced JoyID (the client had no CKB signer left), and its code
has been removed. The deployed script and the cells it created still exist on
testnet, but nothing reads or writes them. Ownership now lives solely in the
settled board cell described in §5.

---

## 7. Game economy

Client-side (`game/economy.ts`, `game/tribute.ts`), derived from the board:

| Rule | Value |
|---|---|
| Base price | 0.05 CKB |
| Conquest markup | ×1.20 — the previous owner always exits at a profit |
| Imperial Tribute | 2% of each payment, split among Top-3 "hotspot" nations |
| Protocol fee | 1% |
| Kingmaker bonus | 0.5% for knocking a nation out of the Top 3 |
| Season length | 15 minutes |

The **markup rule is the one thing duplicated** into the server
(`resolveConquest`) and the contract (`conquest_payment`), because all three
layers must agree on price. Everything else is display logic derived from the
broadcast board.

---

## 8. Running locally

Four processes. The Fikey stack (wallet + relay + two Fiber nodes) is hosted by
default, so you normally only need the last two.

```sh
# 1. game server (authoritative board + settlement)
cd server
npm install && npm run build
GEO_SETTLE_KEY_FILE=/path/to/funded-testnet.key node dist/geo-server.js   # :8792

# 2. client
cd client
npm install && npm start                                                  # :3000
```

To run the **whole** stack locally (own Fikey wallet, relay, and Fiber nodes),
copy `client/.env.local.example` → `client/.env.local` and uncomment the
localhost URLs, then start the Fikey services per that repo's README.

### Environment variables

**Server**

| Key | Required | Notes |
|---|---|---|
| `GEO_SETTLE_KEY` | yes* | Raw testnet private key (`0x…`) that signs settlement |
| `GEO_SETTLE_KEY_FILE` | yes* | Alternative: path to a key file (accepts fnn `exported-key`) |
| `GEO_STATE_TYPE_ARGS` | no | Type ID args of the state cell (§5.2). Unpinned, discovery falls back to a lock search a decoy could poison — pin it once the first settlement prints it |
| `CKB_RPC_URL` | no | Default `https://testnet.ckbapp.dev/` |
| `PORT` | no | Injected by the host; defaults to 8792 |

\* one of the two. Without it, games play fine but settlement fails.

The settlement key now owns the state cell, so **changing it orphans the board**:
the new key cannot spend the old cell. Migrate deliberately (settle with the old
key, then move) rather than by swapping the env var.

**Client** (CRA inlines these at **build** time — changing one needs a rebuild)

| Key | Notes |
|---|---|
| `REACT_APP_GEO_WS_URL` | e.g. `wss://ckb-geo-wars.onrender.com`. Defaults to `wss://<origin>/geo-ws` on HTTPS, `ws://localhost:8792` in dev |
| `REACT_APP_FIKEY_WALLET_URL` | Defaults to the hosted keychain |
| `REACT_APP_FIKEY_RELAY_URL` | Defaults to the hosted relay |
| `REACT_APP_FIKEY_RECEIVER_PUBKEY` | Auto-discovered; set only to pin a node |
| `REACT_APP_GEO_STATE_TYPE_ARGS` | Type ID args of the settled-board cell (§5.2). Auto-discovered from `/healthz`; set to make board discovery trustless |

---

## 9. Deployment

See [`server/DEPLOY.md`](server/DEPLOY.md) for the full runbook.

- **Server → Render** (free web service). It serves HTTP health and WebSocket on
  one port, because a PaaS exposes a single port and health-checks over plain
  HTTP — a WebSocket-only server would answer `426 Upgrade Required` and be
  marked unhealthy. Build command **must** be
  `npm install --include=dev && npm run build` (Render sets `NODE_ENV=production`,
  which would otherwise skip `typescript`).
- **Client → Vercel.** Set `REACT_APP_GEO_WS_URL` and redeploy.

**Free-tier cold starts:** Render sleeps after ~15 min idle. The client pings
`/healthz` on page load to begin the wake and retries the socket 6× at 5 s,
showing "Waking the game server…" instead of an error. An in-progress *unsettled*
board is lost if it sleeps mid-game; settled state always survives.

**Health check:**

```sh
curl https://ckb-geo-wars.onrender.com/healthz
# {"ok":true,"service":"geo-wars-game-server","players":0,
#  "territories":9,"settlementConfigured":true,"settledTx":"0x…"}
```

`settlementConfigured: false` means the key didn't load and games won't settle.

---

## 10. Game server protocol

WebSocket, JSON messages.

**Client → server**

| Message | Purpose |
|---|---|
| `{t:"join", nation, address, nations[]}` | Join; `address` becomes your identity, `nations` lets the server map nation → on-chain id |
| `{t:"conquer", iso, nation}` | Claim a territory (after the Fiber payment succeeded) |
| `{t:"settle"}` | Write the final board to CKB |

**Server → client**

| Message | Purpose |
|---|---|
| `{t:"welcome", id}` | Your confirmed identity |
| `{t:"board", tiles[]}` | Full authoritative board on join |
| `{t:"delta", tile, prevOwnerId, …}` | One territory changed — broadcast to everyone |
| `{t:"players", count}` | Live player count |
| `{t:"rejected", iso, reason}` | Your conquest was refused |
| `{t:"settleInfo"/"settled"/"settleError"}` | Settlement progress, tx hash, failure |

Settlement is idempotent — once settled, everyone gets the same tx hash.

---

## 11. Security notes

- **The settlement key signs real transactions from an internet-facing host.**
  Fund it with only what settlements need, never a main wallet.
- **The game server is trusted for game state.** It's authoritative during a
  session. Player *money* exposure stays bounded by the Fikey session cap.
- **`paid` is client-reported.** The client pays before telling the server, but
  the server doesn't independently verify settlement. A production deployment
  should confirm the invoice against the receiver node.
- **Territory cells are AlwaysSuccess-locked.** Anyone can author a valid
  conquest transaction. Adding a witness/signature binding is a known milestone.
