/**
 * CKB Geo-Wars — authoritative real-time game server.
 *
 * During a live session, conquests happen here (off-chain, instant) instead of
 * as per-move CKB L1 transactions. The server owns the CONTENDED state: which
 * player owns each territory and its current price. Everything else the client
 * shows (nation superpowers, Imperial Tribute splits, citizen yields) is derived
 * locally from the board snapshots this server broadcasts, so the game's rich
 * economy stays in the client while the authority for the shared board lives here.
 *
 * Money is out of scope for this layer: in the Fikey model, each conquest is paid
 * as a Fiber micro-payment (player -> game) via @fikey/connect, and final
 * ownership + payouts settle on CKB at session close (server-signed). This file
 * is purely the fast, authoritative game loop.
 *
 * Run: npm --prefix server run dev   (listens on :8792)
 */
import { WebSocketServer, WebSocket } from "ws";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import {
  settleBoard,
  settlementConfigured,
  explorerUrl,
  readSettledBoard,
  type FinalTile,
} from "./settlement.js";

const PORT = Number(process.env.PORT ?? 8792);

// Must match client/src/game/types.ts (BASE_PRICE, MULTIPLIER).
const BASE_PRICE = 0.05;
const MULTIPLIER = 1.2;

/** The authoritative per-territory state. Unclaimed territories are absent from
 *  the board map and implicitly sit at BASE_PRICE / "Unclaimed". */
interface BoardTile {
  iso: string;
  ownerId: string;
  ownerNation: string;
  price: number;
}

interface ClientInfo {
  id: string;
  nation?: string;
  address?: string;
}

const board = new Map<string, BoardTile>();
const clients = new Map<WebSocket, ClientInfo>();
const alive = new WeakMap<WebSocket, boolean>();

// Settlement rewrites the on-chain territory owners once per game. Guard against
// double-settle. nationNames (from clients) maps nation name -> on-chain id.
let settlement: { txHash: string } | null = null;
let settling = false;
let nationNames: string[] = [];

function send(ws: WebSocket, msg: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
}

function broadcast(msg: Record<string, unknown>): void {
  const data = JSON.stringify(msg);
  for (const ws of clients.keys()) {
    if (ws.readyState === WebSocket.OPEN) ws.send(data);
  }
}

function boardSnapshot(): BoardTile[] {
  return Array.from(board.values());
}

/** Resolve one conquest authoritatively. Returns the delta or a rejection. */
function resolveConquest(
  player: ClientInfo,
  iso: string,
  nation: string
):
  | { ok: true; tile: BoardTile; prevOwnerId: string; prevOwnerNation: string; listedPrice: number }
  | { ok: false; reason: string } {
  if (!iso || typeof iso !== "string") return { ok: false, reason: "invalid territory" };
  if (!nation) return { ok: false, reason: "no nation" };

  const current = board.get(iso);
  const prevOwnerId = current?.ownerId ?? "System";
  const prevOwnerNation = current?.ownerNation ?? "Unclaimed";
  const listedPrice = current?.price ?? BASE_PRICE;

  if (current && current.ownerId === player.id) {
    return { ok: false, reason: "you already own this territory" };
  }

  // The one authoritative rule that matters for the shared board: the 20% markup
  // (matches client executeConquest -> price becomes listedPrice * MULTIPLIER).
  const tile: BoardTile = {
    iso,
    ownerId: player.id,
    ownerNation: nation,
    price: listedPrice * MULTIPLIER,
  };
  board.set(iso, tile);
  return { ok: true, tile, prevOwnerId, prevOwnerNation, listedPrice };
}

/** The final live board as settlement inputs (winner address + nation per tile). */
function finalTiles(): FinalTile[] {
  return boardSnapshot().map((t) => ({
    iso: t.iso,
    ownerAddress: t.ownerId, // player.id is the Fikey CKB address in a live session
    ownerNation: t.ownerNation,
    price: t.price,
  }));
}

function handleSettle(ws: WebSocket): void {
  // Idempotent: once settled, everyone gets the same tx.
  if (settlement) {
    send(ws, {
      t: "settled",
      txHash: settlement.txHash,
      url: explorerUrl(settlement.txHash),
    });
    return;
  }
  if (!settlementConfigured()) {
    send(ws, {
      t: "settleError",
      reason:
        "settlement key not configured on the server (set GEO_SETTLE_KEY_FILE to a funded testnet key)",
    });
    return;
  }
  if (settling) {
    send(ws, { t: "settleInfo", message: "settlement already in progress…" });
    return;
  }
  settling = true;
  const tiles = finalTiles();
  console.log(
    `[settle] writing ${tiles.length} tile(s) to CKB: ` +
      tiles.map((t) => `${t.iso}->${t.ownerNation}`).join(", ")
  );
  broadcast({ t: "settleInfo", message: "settling the board on CKB…" });
  void settleBoard(tiles)
    .then((result) => {
      settling = false;
      console.log(
        `[settle] OK tx=${result.txHash} tiles=${result.tiles} created=${result.created}`
      );
      settlement = { txHash: result.txHash };
      broadcast({
        t: "settled",
        txHash: result.txHash,
        url: explorerUrl(result.txHash),
        settled: result.tiles,
        skipped: 0,
      });
    })
    .catch((err: unknown) => {
      settling = false;
      send(ws, {
        t: "settleError",
        reason: err instanceof Error ? err.message : String(err),
      });
    });
}

function onMessage(ws: WebSocket, raw: unknown): void {
  let msg: {
    t?: string;
    iso?: string;
    nation?: string;
    address?: string;
    nations?: string[];
  };
  try {
    msg = JSON.parse(String(raw)) as typeof msg;
  } catch {
    return;
  }
  const player = clients.get(ws);
  if (!player) return;

  switch (msg.t) {
    case "join": {
      if (msg.nation) player.nation = msg.nation;
      if (Array.isArray(msg.nations) && msg.nations.length) nationNames = msg.nations;
      // Prefer a stable identity (the player's Fikey/CKB address in Phase 2) so
      // ownership survives reconnects; fall back to the per-connection id.
      if (msg.address) player.id = msg.address;
      player.address = msg.address;
      console.log(`[join] id=${player.id} nation=${player.nation} nations=${nationNames.length}`);
      send(ws, { t: "welcome", id: player.id });
      send(ws, { t: "board", tiles: boardSnapshot() });
      broadcast({ t: "players", count: clients.size });
      return;
    }
    case "conquer": {
      const result = resolveConquest(player, msg.iso ?? "", msg.nation ?? player.nation ?? "");
      if (!result.ok) {
        console.log(`[conquer] REJECTED iso=${msg.iso} by=${player.id} reason=${result.reason}`);
        send(ws, { t: "rejected", iso: msg.iso, reason: result.reason });
        return;
      }
      console.log(`[conquer] iso=${msg.iso} by=${player.id} nation=${result.tile.ownerNation} price=${result.tile.price}`);
      broadcast({
        t: "delta",
        tile: result.tile,
        buyerId: player.id,
        prevOwnerId: result.prevOwnerId,
        prevOwnerNation: result.prevOwnerNation,
        listedPrice: result.listedPrice,
      });
      return;
    }
    case "settle": {
      handleSettle(ws);
      return;
    }
    default:
      return;
  }
}

function onClose(ws: WebSocket): void {
  clients.delete(ws);
  broadcast({ t: "players", count: clients.size });
}

// HTTP + WebSocket share one port: PaaS hosts (Render, Fly, Railway) expose a
// single port and health-check it over plain HTTP. A WebSocket-only server would
// answer those checks with 426 Upgrade Required and be marked unhealthy.
const httpServer = createServer((req, res) => {
  if (req.url === "/healthz" || req.url === "/") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        ok: true,
        service: "geo-wars-game-server",
        players: clients.size,
        territories: board.size,
        settlementConfigured: settlementConfigured(),
        settledTx: settlement?.txHash ?? null,
      })
    );
    return;
  }
  res.writeHead(404).end();
});

const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", (ws) => {
  clients.set(ws, { id: randomUUID() });
  alive.set(ws, true);
  ws.on("pong", () => alive.set(ws, true));
  ws.on("message", (raw) => onMessage(ws, raw));
  ws.on("close", () => onClose(ws));
  ws.on("error", () => ws.close());
});

// Reap dead connections so a vanished player is dropped promptly.
setInterval(() => {
  for (const ws of wss.clients) {
    if (alive.get(ws) === false) {
      ws.terminate();
      continue;
    }
    alive.set(ws, false);
    ws.ping();
  }
}, 15_000);

// Bind 0.0.0.0 so it is reachable inside a container (Render/Fly/Docker).
httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`geo-wars game server listening on :${PORT} (http health + ws)`);
});

// Continue from whatever was last settled on CKB: the chain is the source of
// truth between sessions, so a new game (on any machine) picks up where the
// previous settlement left off.
void readSettledBoard()
  .then((state) => {
    if (!state) {
      console.log("[boot] no settled board on CKB yet — starting empty");
      return;
    }
    for (const t of state.tiles) {
      if (!t.ownerLockHash) continue;
      board.set(t.iso, {
        iso: t.iso,
        // Owner identity on-chain is a lock hash; live players are matched by it.
        ownerId: t.ownerLockHash,
        ownerNation: t.nation,
        price: Number(t.price) / 100_000_000,
      });
    }
    console.log(
      `[boot] loaded settled board from CKB: ${board.size} territories (settled ${new Date(state.ts).toISOString()})`
    );
  })
  .catch((err: unknown) => {
    console.log(
      `[boot] could not read settled board: ${err instanceof Error ? err.message : String(err)}`
    );
  });
